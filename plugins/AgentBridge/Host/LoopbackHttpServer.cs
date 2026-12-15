using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using AgentBridge.Actions;
using AgentBridge.Capture;
using AgentBridge.Events;
using AgentBridge.GameState;
using AgentBridge.Navigation;
using Dalamud.Game.ClientState.Objects.Enums;
using Dalamud.Game.Inventory;
using Dalamud.Plugin.Services;

namespace AgentBridge.Host;

/// <summary>
/// The HTTP API. Listens on 127.0.0.1 only and runs every game read and action on the framework thread.
/// </summary>
public sealed class LoopbackHttpServer : IDisposable
{
    public const int DefaultPort = 7920;

    private readonly GameStateService gameState;
    private readonly NavigationService navigation;
    private readonly PlayerActionService playerActions;
    private readonly QuestService quests;
    private readonly ScreenshotService screenshots;
    private readonly GameEventLog eventLog;
    private readonly IFramework framework;
    private readonly IPluginLog log;
    private readonly string? token;
    private readonly string version;

    private HttpListener? listener;
    private CancellationTokenSource? cts;
    private Task? acceptLoop;
    private int disposed;

    /// <summary>
    /// Marks a transport failure that happened only while returning a response. Keeping this
    /// distinct prevents Wine's HttpListener disconnect behavior from being reported as a bridge
    /// or game-state failure.
    /// </summary>
    private sealed class ClientDisconnectedException(Exception innerException)
        : Exception("The loopback HTTP client disconnected before the response completed.", innerException);

    public LoopbackHttpServer(
        GameStateService gameState,
        NavigationService navigation,
        PlayerActionService playerActions,
        QuestService quests,
        ScreenshotService screenshots,
        GameEventLog eventLog,
        IFramework framework,
        IPluginLog log,
        int port,
        string? token,
        string version)
    {
        this.gameState = gameState;
        this.navigation = navigation;
        this.playerActions = playerActions;
        this.quests = quests;
        this.screenshots = screenshots;
        this.eventLog = eventLog;
        this.framework = framework;
        this.log = log;
        this.token = string.IsNullOrWhiteSpace(token) ? null : token.Trim();
        this.version = version;
        Port = port is > 0 and < 65536 ? port : DefaultPort;
    }

    public int Port { get; }

    public bool IsListening => listener?.IsListening == true;

    public string BaseUrl => $"http://127.0.0.1:{Port}/";

    public string? LastError { get; private set; }

    public void Start()
    {
        if (IsListening)
            return;

        LastError = null;
        var httpListener = new HttpListener
        {
            // Wine's httpapi.dll does not implement HttpCancelHttpRequest. Let HttpListener
            // swallow writes to clients that have already gone away instead of aborting the
            // request through that native API.
            IgnoreWriteExceptions = true,
        };
        // A "+" or "*" prefix would listen on every network interface.
        httpListener.Prefixes.Add($"http://127.0.0.1:{Port}/");

        try
        {
            httpListener.Start();
        }
        catch (Exception ex)
        {
            LastError = ex.Message;
            httpListener.Close();
            throw;
        }

        listener = httpListener;
        cts = new CancellationTokenSource();
        acceptLoop = Task.Run(() => AcceptLoopAsync(cts.Token));
        log.Information("Loopback HTTP listening on {BaseUrl} (token {Token})", BaseUrl, this.token is null ? "off" : "on");
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref disposed, 1) != 0)
            return;

        try { cts?.Cancel(); }
        catch { /* ignore */ }

        try
        {
            if (listener is { IsListening: true })
                listener.Stop();
        }
        catch { /* ignore */ }

        try { listener?.Close(); }
        catch { /* ignore */ }

        listener = null;

        try
        {
            acceptLoop?.Wait(TimeSpan.FromSeconds(2));
        }
        catch { /* ignore */ }

        cts?.Dispose();
        cts = null;
        acceptLoop = null;

        log.Information("Loopback HTTP stopped.");
    }

    private async Task AcceptLoopAsync(CancellationToken ct)
    {
        var http = listener;
        if (http is null)
            return;

        while (!ct.IsCancellationRequested && http.IsListening)
        {
            HttpListenerContext context;
            try
            {
                // Do not WaitAsync(ct) here: cancelling that leaves GetContextAsync running and
                // throws ObjectDisposedException as an unobserved task fault on Stop().
                context = await http.GetContextAsync().ConfigureAwait(false);
            }
            catch (ObjectDisposedException)
            {
                break;
            }
            catch (HttpListenerException ex)
            {
                // Stop()/Close() ends the loop. Wine may also surface transient
                // listener failures while the socket is still healthy (notably
                // when clients disappear during territory loads). Do not strand
                // an otherwise-listening endpoint with a dead accept loop.
                if (ct.IsCancellationRequested || disposed != 0 || !http.IsListening)
                    break;

                log.Warning(
                    ex,
                    "HTTP accept failed while listener remained active; retrying (error {ErrorCode})",
                    ex.ErrorCode);
                try
                {
                    await Task.Delay(TimeSpan.FromMilliseconds(250), ct).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    break;
                }

                continue;
            }
            catch (Exception ex)
            {
                if (ct.IsCancellationRequested || disposed != 0)
                    break;
                log.Warning(ex, "HTTP accept failed");
                continue;
            }

            if (ct.IsCancellationRequested || disposed != 0)
                break;

            _ = Task.Run(() => HandleRequestAsync(context, ct), CancellationToken.None);
        }
    }

    private async Task HandleRequestAsync(HttpListenerContext context, CancellationToken ct)
    {
        var request = context.Request;
        var response = context.Response;

        var isHead = request.HttpMethod.Equals("HEAD", StringComparison.OrdinalIgnoreCase);

        try
        {
            if (!IsLoopback(request))
            {
                await WriteErrorAsync(response, isHead, 403, "forbidden", "Non-loopback clients are not allowed.").ConfigureAwait(false);
                return;
            }

            var refusal = RequestGuard.GetRefusal(
                request.Headers["Host"],
                request.Headers["Origin"],
                request.Headers["Sec-Fetch-Site"]);
            if (refusal is not null)
            {
                await WriteErrorAsync(response, isHead, 403, "forbidden", refusal).ConfigureAwait(false);
                return;
            }

            if (!Authorize(request))
            {
                await WriteErrorAsync(response, isHead, 401, "unauthorized", "Missing or invalid token.").ConfigureAwait(false);
                return;
            }

            var isGet = request.HttpMethod.Equals("GET", StringComparison.OrdinalIgnoreCase);
            var isPost = request.HttpMethod.Equals("POST", StringComparison.OrdinalIgnoreCase);
            if (!isGet && !isHead && !isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET for reads and POST for actions.").ConfigureAwait(false);
                return;
            }

            if (request.HasEntityBody)
            {
                await WriteErrorAsync(response, isHead, 413, "body_not_allowed", "Send arguments in the query string. Request bodies are not read.").ConfigureAwait(false);
                return;
            }

            if (request.RawUrl is { Length: > RequestGuard.MaxUrlLength })
            {
                await WriteErrorAsync(response, isHead, 414, "url_too_long", $"The URL must be at most {RequestGuard.MaxUrlLength} characters.").ConfigureAwait(false);
                return;
            }

            var path = NormalizePath(request.Url?.AbsolutePath ?? "/");
            var query = ParseQuery(request.Url?.Query);

            var handled = await RouteAsync(path, query, response, isHead, isPost, ct).ConfigureAwait(false);
            if (!handled)
                await WriteErrorAsync(response, isHead, 404, "not_found", $"No route for {path}").ConfigureAwait(false);
        }
        catch (ClientDisconnectedException)
        {
            log.Debug(
                "HTTP client disconnected before response completed: {Method} {Path}",
                request.HttpMethod,
                request.Url?.AbsolutePath ?? "");
        }
        catch (Exception ex)
        {
            // The path only: the query string can hold the token.
            log.Error(ex, "HTTP request failed: {Method} {Path}", request.HttpMethod, request.Url?.AbsolutePath ?? "");
            try
            {
                await WriteErrorAsync(response, isHead, 500, "internal_error", ex.Message).ConfigureAwait(false);
            }
            catch
            {
                // The response may already be closed. Never call HttpListenerResponse.Abort()
                // here: Wine implements it through the unavailable HttpCancelHttpRequest API.
            }
        }
    }

    private async Task<bool> RouteAsync(
        string path,
        Dictionary<string, string> query,
        HttpListenerResponse response,
        bool isHead,
        bool isPost,
        CancellationToken ct)
    {
        // ── Screenshots (GET or POST) ─────────────────────────────────────
        if (path is "/v1/screenshot")
        {
            return await RouteScreenshotAsync(query, response, isHead, ct).ConfigureAwait(false);
        }

        // ── Navigation / travel / interact (POST actions; status is GET) ──
        if (path.StartsWith("/v1/nav", StringComparison.Ordinal)
            || path.StartsWith("/v1/travel", StringComparison.Ordinal)
            || path.StartsWith("/v1/interact", StringComparison.Ordinal)
            || path is "/v1/duty/leave")
        {
            return await RouteNavAsync(path, query, response, isHead, isPost).ConfigureAwait(false);
        }

        // ── Map pin, target, emote, gearset, achievements, quests ─────────
        // "/v1/target" is matched exactly because "/v1/targets" is a read handled below.
        if (path.StartsWith("/v1/map", StringComparison.Ordinal)
            || path is "/v1/target" or "/v1/target/clear"
            || path.StartsWith("/v1/emote", StringComparison.Ordinal)
            || path.StartsWith("/v1/gearset", StringComparison.Ordinal)
            || path.StartsWith("/v1/achievement", StringComparison.Ordinal)
            || path.StartsWith("/v1/quest", StringComparison.Ordinal))
        {
            return await RoutePlayerActionsAsync(path, query, response, isHead, isPost).ConfigureAwait(false);
        }

        if (isPost)
        {
            await WriteErrorAsync(
                response,
                isHead,
                405,
                "method_not_allowed",
                "POST is used for /v1/nav/*, /v1/travel/*, /v1/interact/*, /v1/map/*, /v1/target/*, /v1/emote, /v1/gearsets/equip, and /v1/screenshot.")
                .ConfigureAwait(false);
            return true;
        }

        switch (path)
        {
            case "/":
            case "/v1":
                await WriteJsonAsync(response, 200, BuildIndex(), isHead).ConfigureAwait(false);
                return true;

            case "/v1/health":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Health, () => new
                {
                    ok = true,
                    version,
                    listening = IsListening,
                    port = Port,
                    loggedIn = gameState.GetSession().IsLoggedIn,
                    playerLoaded = gameState.GetPlayer().IsLoaded,
                }, h => AgentFormat.Health(h!)).ConfigureAwait(false);
                return true;

            case "/v1/freshness":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Freshness, gameState.GetFreshness, AgentFormat.Freshness).ConfigureAwait(false);
                return true;

            case "/v1/session":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Session, gameState.GetSession, AgentFormat.Session).ConfigureAwait(false);
                return true;

            case "/v1/player":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Player, gameState.GetPlayer, AgentFormat.Player).ConfigureAwait(false);
                return true;

            case "/v1/conditions":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Conditions, gameState.GetConditions, AgentFormat.Conditions).ConfigureAwait(false);
                return true;

            case "/v1/environment":
            case "/v1/world":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Conditions, () =>
                {
                    var env = gameState.GetEnvironment();
                    var cond = gameState.GetConditions();
                    return new { Environment = env, Conditions = cond };
                }, pair =>
                {
                    var (envText, envFacts) = AgentFormat.Environment(pair.Environment);
                    var (condText, condFacts) = AgentFormat.Conditions(pair.Conditions);
                    return (
                        envText + "\n" + condText,
                        new { environment = envFacts, conditions = condFacts });
                }).ConfigureAwait(false);
                return true;

            case "/v1/targets":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Targets, gameState.GetTargets, AgentFormat.Targets).ConfigureAwait(false);
                return true;

            case "/v1/nearby":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nearby, () =>
                {
                    var maxDistance = ParseByte(query, "maxDistance", 50);
                    var limit = ParseInt(query, "limit", GameStateService.DefaultNearbyLimit);
                    var playersOnly = ParseBool(query, "playersOnly", false);
                    ObjectKind? kind = null;
                    if (query.TryGetValue("kind", out var kindRaw) && !string.IsNullOrWhiteSpace(kindRaw)
                        && Enum.TryParse<ObjectKind>(kindRaw, ignoreCase: true, out var parsed))
                        kind = parsed;

                    return gameState.GetNearby(kind, maxDistance, limit, playersOnly);
                }, AgentFormat.Nearby).ConfigureAwait(false);
                return true;

            case "/v1/party":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Party, gameState.GetParty, AgentFormat.Party).ConfigureAwait(false);
                return true;

            case "/v1/social/friends":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Friends, () =>
                {
                    query.TryGetValue("q", out var q);
                    var contentId = ParseUlong(query, "contentId");
                    return gameState.GetFriends(q, contentId);
                }, AgentFormat.SocialRoster).ConfigureAwait(false);
                return true;

            case "/v1/social/free-company":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.FreeCompanyMembers, () =>
                {
                    query.TryGetValue("q", out var q);
                    var contentId = ParseUlong(query, "contentId");
                    return gameState.GetFreeCompanyMembers(q, contentId);
                }, AgentFormat.SocialRoster).ConfigureAwait(false);
                return true;

            case "/v1/buddies":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Buddies, gameState.GetBuddies, AgentFormat.Buddies).ConfigureAwait(false);
                return true;

            case "/v1/duty":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Duty, gameState.GetDuty, AgentFormat.Duty).ConfigureAwait(false);
                return true;

            case "/v1/raid-mode":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Duty, () =>
                    new
                    {
                        Session = gameState.GetSession(),
                        Player = gameState.GetPlayer(),
                        Duty = gameState.GetDuty(),
                        Targets = gameState.GetTargets(),
                    }, snapshot =>
                {
                    var (sessionText, sessionFacts) = AgentFormat.Session(snapshot.Session);
                    var (playerText, playerFacts) = AgentFormat.Player(snapshot.Player);
                    var (dutyText, dutyFacts) = AgentFormat.Duty(snapshot.Duty);
                    var (targetText, targetFacts) = AgentFormat.Targets(snapshot.Targets);
                    return (
                        $"{sessionText}\n{playerText}\n{dutyText}\n{targetText}",
                        new
                        {
                            session = sessionFacts,
                            player = playerFacts,
                            duty = dutyFacts,
                            targets = targetFacts,
                        });
                }).ConfigureAwait(false);
                return true;

            case "/v1/duty-unlocks":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () =>
                {
                    query.TryGetValue("ids", out var idsRaw);
                    var ids = (idsRaw ?? "")
                        .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                        .Select(part => uint.TryParse(part, NumberStyles.Integer, CultureInfo.InvariantCulture, out var id) ? id : 0u);
                    return gameState.GetDutyUnlocks(ids);
                }, AgentFormat.DutyUnlocks).ConfigureAwait(false);
                return true;

            case "/v1/fates":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Fates, gameState.GetFates, AgentFormat.Fates).ConfigureAwait(false);
                return true;

            case "/v1/inventory":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Inventory, () =>
                {
                    IReadOnlyList<GameInventoryType>? types = null;
                    if (query.TryGetValue("types", out var typesRaw) && !string.IsNullOrWhiteSpace(typesRaw))
                    {
                        var parsed = new List<GameInventoryType>();
                        foreach (var part in typesRaw.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
                        {
                            if (Enum.TryParse<GameInventoryType>(part, ignoreCase: true, out var t))
                                parsed.Add(t);
                        }

                        if (parsed.Count > 0)
                            types = parsed;
                    }

                    var snap = gameState.GetInventory(types);
                    query.TryGetValue("q", out var q);
                    if (string.IsNullOrWhiteSpace(q))
                        query.TryGetValue("name", out q);
                    return gameState.FilterInventory(snap, q);
                }, AgentFormat.Inventory, touchLive: false).ConfigureAwait(false);
                return true;

            case "/v1/currency":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Currency, () =>
                {
                    var snap = gameState.GetCurrency();
                    query.TryGetValue("q", out var q);
                    if (string.IsNullOrWhiteSpace(q))
                        query.TryGetValue("name", out q);
                    return gameState.FilterCurrency(snap, q);
                }, AgentFormat.Currency, touchLive: false).ConfigureAwait(false);
                return true;

            case "/v1/equipment":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Equipment, gameState.GetEquipment, AgentFormat.Equipment).ConfigureAwait(false);
                return true;

            case "/v1/aetherytes":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Aetherytes, gameState.GetAetherytes, AgentFormat.Aetherytes).ConfigureAwait(false);
                return true;

            case "/v1/job-gauge":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.JobGauge, gameState.GetJobGauge, AgentFormat.JobGauge).ConfigureAwait(false);
                return true;

            case "/v1/unlocks":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, gameState.GetUnlockState, AgentFormat.Unlocks).ConfigureAwait(false);
                return true;

            case "/v1/unlock-catalog":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () =>
                {
                    query.TryGetValue("kind", out var kind);
                    if (string.IsNullOrWhiteSpace(kind))
                        query.TryGetValue("type", out kind);
                    kind ??= "";
                    query.TryGetValue("q", out var q);
                    if (string.IsNullOrWhiteSpace(q))
                        query.TryGetValue("name", out q);
                    var unlockedOnly = true;
                    if (query.ContainsKey("unlocked"))
                        unlockedOnly = ParseBool(query, "unlocked", true);
                    else if (query.ContainsKey("unlockedOnly"))
                        unlockedOnly = ParseBool(query, "unlockedOnly", true);
                    var limit = ParseInt(query, "limit", unlockedOnly ? 150 : 50);
                    return gameState.SearchUnlockCatalog(kind, q, limit, unlockedOnly);
                }, AgentFormat.UnlockCatalog).ConfigureAwait(false);
                return true;

            case "/v1/chat":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Chat, () =>
                {
                    var limit = ParseInt(query, "limit", 40);
                    query.TryGetValue("type", out var type);
                    if (string.IsNullOrWhiteSpace(type))
                        query.TryGetValue("channel", out type);
                    return gameState.GetChat(limit, type);
                }, AgentFormat.Chat, touchLive: false).ConfigureAwait(false);
                return true;

            case "/v1/events":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Events, () =>
                {
                    var limit = ParseInt(query, "limit", 40);
                    long? since = null;
                    if (query.TryGetValue("since", out var sinceRaw) && long.TryParse(sinceRaw, NumberStyles.Integer, CultureInfo.InvariantCulture, out var sinceId))
                        since = sinceId;
                    query.TryGetValue("kinds", out var kindsRaw);
                    if (string.IsNullOrWhiteSpace(kindsRaw))
                        query.TryGetValue("kind", out kindsRaw);
                    IReadOnlyCollection<string>? kinds = null;
                    if (!string.IsNullOrWhiteSpace(kindsRaw))
                    {
                        kinds = kindsRaw
                            .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                            .Where(k => k.Length > 0)
                            .ToArray();
                    }

                    query.TryGetValue("q", out var q);
                    if (string.IsNullOrWhiteSpace(q))
                        query.TryGetValue("text", out q);
                    return eventLog.Query(limit, since, kinds, q);
                }, AgentFormat.Events, touchLive: false).ConfigureAwait(false);
                return true;

            case "/v1/market-board":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.MarketBoard, gameState.GetMarketBoard, AgentFormat.Market, touchLive: false).ConfigureAwait(false);
                return true;

            case "/v1/party-finder":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.PartyFinder, gameState.GetPartyFinder, AgentFormat.PartyFinder, touchLive: false).ConfigureAwait(false);
                return true;

            case "/v1/game-gui":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.GameGui, gameState.GetGameGui, AgentFormat.GameGui).ConfigureAwait(false);
                return true;

            case "/v1/game-config":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.GameConfig, gameState.GetGameConfigSample, AgentFormat.GameConfig).ConfigureAwait(false);
                return true;

            case "/v1/input":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Input, () =>
                {
                    var detail = ParseBool(query, "detail", false);
                    return gameState.GetInput(includeKeyboardScan: detail);
                }, AgentFormat.Input).ConfigureAwait(false);
                return true;

            case "/v1/state":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.State, () =>
                {
                    var includeNearby = ParseBool(query, "nearby", false);
                    var includeInventory = ParseBool(query, "inventory", false);
                    var maxDistance = ParseByte(query, "maxDistance", 50);
                    var limit = ParseInt(query, "limit", GameStateService.DefaultNearbyLimit);
                    return gameState.Capture(includeNearby, maxDistance, limit, includeInventory);
                }, AgentFormat.State).ConfigureAwait(false);
                return true;

            case "/v1/examine":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Examine, gameState.GetExamine, AgentFormat.Examine, touchLive: false).ConfigureAwait(false);
                return true;
        }

        // /v1/unlocks/{kind}/{rowId}
        if (path.StartsWith("/v1/unlocks/", StringComparison.Ordinal)
            && path.Length > "/v1/unlocks/".Length)
        {
            var rest = path["/v1/unlocks/".Length..];
            var parts = rest.Split('/', StringSplitOptions.RemoveEmptyEntries);
            if (parts.Length == 2 && uint.TryParse(parts[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out var rowId))
            {
                var kind = parts[0];
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () => gameState.QueryUnlock(kind, rowId), AgentFormat.UnlockQuery).ConfigureAwait(false);
                return true;
            }
        }

        // /v1/objects/{entityId}/appearance
        if (path.StartsWith("/v1/objects/", StringComparison.Ordinal)
            && path.EndsWith("/appearance", StringComparison.Ordinal))
        {
            var idPart = path["/v1/objects/".Length..^"/appearance".Length];
            if (uint.TryParse(idPart.TrimEnd('/'), NumberStyles.Integer, CultureInfo.InvariantCulture, out var appearanceEntityId))
            {
                await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Appearance,
                    () => gameState.GetAppearance(appearanceEntityId),
                    AgentFormat.Appearance).ConfigureAwait(false);
                return true;
            }
        }

        // /v1/objects/{entityId}
        if (path.StartsWith("/v1/objects/", StringComparison.Ordinal)
            && uint.TryParse(path["/v1/objects/".Length..], NumberStyles.Integer, CultureInfo.InvariantCulture, out var entityId))
        {
            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Object, () =>
            {
                var obj = gameState.GetObjectByEntityId(entityId);
                return new ObjectLookupResult(obj is not null, entityId, obj);
            }, AgentFormat.ObjectLookup).ConfigureAwait(false);
            return true;
        }

        // Query-style unlock: /v1/unlock-query?kind=mount&rowId=1
        if (path is "/v1/unlock-query")
        {
            query.TryGetValue("kind", out var kind);
            kind ??= "mount";
            var rowId = ParseUInt(query, "rowId", 0);
            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () => gameState.QueryUnlock(kind, rowId), AgentFormat.UnlockQuery).ConfigureAwait(false);
            return true;
        }

        return false;
    }

    private object BuildIndex()
    {
        return new
        {
            name = "Agent Bridge",
            version,
            baseUrl = BaseUrl,
            auth = token is null ? "none" : "bearer_or_x_agentbridge_token",
            note = "Loopback only (127.0.0.1). Answers are written for a language model. Add ?format=raw to a read for the full data.",
            responseShape = new
            {
                text = "The answer in plain English.",
                source = "Which part of the game state it came from.",
                freshness = "How old the data is, or why there is none.",
                facts = "Ids, names and numbers for follow-up requests.",
            },
            endpoints = new object[]
            {
                new { method = "GET", path = "/v1/health" },
                new { method = "GET", path = "/v1/freshness" },
                new { method = "GET", path = "/v1/session" },
                new { method = "GET", path = "/v1/player" },
                new { method = "GET", path = "/v1/conditions" },
                new { method = "GET", path = "/v1/environment" },
                new { method = "GET", path = "/v1/targets" },
                new { method = "GET", path = "/v1/nearby", query = "maxDistance,limit,playersOnly,kind" },
                new { method = "GET", path = "/v1/party" },
                new { method = "GET", path = "/v1/social/friends", query = "q,contentId" },
                new { method = "GET", path = "/v1/social/free-company", query = "q,contentId" },
                new { method = "GET", path = "/v1/buddies" },
                new { method = "GET", path = "/v1/duty" },
                new { method = "GET", path = "/v1/raid-mode", note = "Session, player, duty and targets, all read in the same frame." },
                new { method = "GET", path = "/v1/duty-unlocks", query = "ids", note = "Comma-separated Content Finder Condition row IDs." },
                new { method = "GET", path = "/v1/fates" },
                new { method = "GET", path = "/v1/inventory", query = "types,q" },
                new { method = "GET", path = "/v1/currency", query = "q" },
                new { method = "GET", path = "/v1/equipment" },
                new { method = "GET", path = "/v1/aetherytes" },
                new { method = "GET", path = "/v1/job-gauge" },
                new { method = "GET", path = "/v1/unlocks" },
                new { method = "GET", path = "/v1/unlock-catalog", query = "kind,q,limit,unlocked", note = "Use kind=duty for Content Finder Condition unlocks." },
                new { method = "GET", path = "/v1/unlocks/{kind}/{rowId}", note = "Use kind=duty with a ContentFinderCondition row ID." },
                new { method = "GET", path = "/v1/chat", query = "limit,type" },
                new { method = "GET", path = "/v1/events", query = "limit,since,kinds,q" },
                new { method = "GET", path = "/v1/market-board" },
                new { method = "GET", path = "/v1/party-finder" },
                new { method = "GET", path = "/v1/game-gui" },
                new { method = "GET", path = "/v1/game-config" },
                new { method = "GET", path = "/v1/input", query = "detail" },
                new { method = "GET", path = "/v1/objects/{entityId}" },
                new { method = "GET", path = "/v1/objects/{entityId}/appearance" },
                new { method = "GET", path = "/v1/examine" },
                new { method = "GET", path = "/v1/state", query = "nearby,inventory,maxDistance,limit" },
                new { method = "GET", path = "/v1/nav/status" },
                new { method = "POST", path = "/v1/nav/stop" },
                new { method = "POST", path = "/v1/nav/move", query = "x,y,z,fly,range" },
                new { method = "POST", path = "/v1/nav/approach", query = "name,range,fly" },
                new { method = "POST", path = "/v1/nav/move-to-entity", query = "entityId,fly,range" },
                new { method = "POST", path = "/v1/nav/move-to-target", query = "fly,range" },
                new { method = "POST", path = "/v1/nav/move-to-flag", query = "fly" },
                new { method = "GET", path = "/v1/map/flag" },
                new { method = "POST", path = "/v1/map/flag", query = "x,y,z|here=1,openMap" },
                new { method = "POST", path = "/v1/map/flag/clear" },
                new { method = "POST", path = "/v1/target", query = "entityId|name,slot=hard|soft|focus" },
                new { method = "POST", path = "/v1/target/clear", query = "slot=hard|soft|focus|all" },
                new { method = "GET", path = "/v1/emotes", query = "q,limit,unlocked" },
                new { method = "POST", path = "/v1/emote", query = "id|name" },
                new { method = "GET", path = "/v1/gearsets", query = "q,limit" },
                new { method = "POST", path = "/v1/gearsets/equip", query = "index|name" },
                new { method = "GET", path = "/v1/achievements", query = "q,limit" },
                new { method = "GET", path = "/v1/achievements/{id}", query = "requestProgress" },
                new { method = "GET", path = "/v1/quests", note = "Accepted quests." },
                new { method = "GET", path = "/v1/quests/search", query = "q,limit,acceptedOnly" },
                new { method = "GET", path = "/v1/quests/msq" },
                new { method = "GET", path = "/v1/quests/{id}" },
                new { method = "GET", path = "/v1/quests/{id}/gate" },
                new { method = "POST", path = "/v1/travel/teleport", query = "aetheryteId,subIndex" },
                new { method = "POST", path = "/v1/travel/aethernet", query = "name" },
                new { method = "POST", path = "/v1/travel/home" },
                new { method = "POST", path = "/v1/travel/fc" },
                new { method = "POST", path = "/v1/travel/apartment" },
                new { method = "POST", path = "/v1/travel/world", query = "name" },
                new { method = "POST", path = "/v1/travel/li", query = "args" },
                new { method = "POST", path = "/v1/travel/address", query = "city,ward,plot|apartment,world,subdivision" },
                new { method = "POST", path = "/v1/travel/instance", query = "number" },
                new { method = "POST", path = "/v1/travel/abort" },
                new { method = "POST", path = "/v1/interact", query = "entityId|name" },
                new { method = "POST", path = "/v1/interact/entrance" },
                new { method = "POST", path = "/v1/interact/confirm-yes" },
                new { method = "POST", path = "/v1/duty/leave" },
                new { method = "GET", path = "/v1/screenshot", query = "hideHud,format=json|png" },
            },
        };
    }

    private async Task<bool> RouteScreenshotAsync(
        Dictionary<string, string> query,
        HttpListenerResponse response,
        bool isHead,
        CancellationToken ct)
    {
        var hideHud = ParseBool(query, "hideHud", false) || ParseBool(query, "hideUI", false);
        var asJson = WantsRaw(query)
                     || (query.TryGetValue("format", out var f)
                         && f.Equals("json", StringComparison.OrdinalIgnoreCase));

        ScreenshotResult result;
        try
        {
            result = await screenshots.CaptureAsync(hideHud, ct).ConfigureAwait(false);
            gameState.Freshness.TouchLiveRead(FreshnessKeys.Screenshot);
        }
        catch (OperationCanceledException)
        {
            await WriteErrorAsync(response, isHead, 503, "shutting_down", "Plugin is unloading.").ConfigureAwait(false);
            return true;
        }
        catch (Exception ex)
        {
            log.Error(ex, "Screenshot failed");
            await WriteErrorAsync(response, isHead, 500, "screenshot_failed", ex.Message).ConfigureAwait(false);
            return true;
        }

        if (!result.Ok || result.PngBytes is null)
        {
            await WriteErrorAsync(response, isHead, 500, "screenshot_failed", result.Text).ConfigureAwait(false);
            return true;
        }

        if (asJson)
        {
            var meta = gameState.Freshness.GetMeta(FreshnessKeys.Screenshot);
            var (text, facts) = AgentFormat.Screenshot(result);
            await WriteJsonAsync(response, 200, new AgentResponse(text, "screenshot", AgentFormat.FormatFreshness(meta), facts), isHead)
                .ConfigureAwait(false);
            return true;
        }

        try
        {
            response.StatusCode = 200;
            response.ContentType = "image/png";
            response.ContentLength64 = result.PngBytes.Length;
            response.Headers["Cache-Control"] = "no-store";
            // Header values are ASCII, but a path can hold any character. format=json always has it.
            if (result.Path is not null && Ascii.IsValid(result.Path))
                response.Headers["X-AgentBridge-Path"] = result.Path;
            response.Headers["X-AgentBridge-Width"] = result.Width.ToString(CultureInfo.InvariantCulture);
            response.Headers["X-AgentBridge-Height"] = result.Height.ToString(CultureInfo.InvariantCulture);
            if (!isHead)
                await response.OutputStream.WriteAsync(result.PngBytes, CancellationToken.None).ConfigureAwait(false);
            response.Close();
        }
        catch (Exception ex) when (IsClientDisconnect(ex))
        {
            throw new ClientDisconnectedException(ex);
        }

        return true;
    }

    private async Task<bool> RoutePlayerActionsAsync(
        string path,
        Dictionary<string, string> query,
        HttpListenerResponse response,
        bool isHead,
        bool isPost)
    {
        // GET /v1/map/flag
        if (path is "/v1/map/flag")
        {
            if (isPost)
            {
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    var openMap = ParseBool(query, "openMap", false);
                    if (ParseBool(query, "here", false))
                        return playerActions.SetMapFlagHere(openMap);
                    if (!TryParseVec3(query, out var x, out var y, out var z))
                        return NavActionResult.Fail("Need x,y,z or here=1.");
                    return playerActions.SetMapFlag(x, y, z, openMap);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Nav,
                    () => playerActions.GetMapFlag(),
                    AgentFormat.MapFlag)
                .ConfigureAwait(false);
            return true;
        }

        if (path is "/v1/map/flag/clear")
        {
            if (!isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use POST to clear the map pin.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Nav,
                    () => playerActions.ClearMapFlag(),
                    AgentFormat.NavAction)
                .ConfigureAwait(false);
            return true;
        }

        // POST /v1/target  POST /v1/target/clear
        if (path is "/v1/target")
        {
            if (!isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET /v1/targets to read; POST /v1/target to set.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Targets, () =>
            {
                query.TryGetValue("slot", out var slot);
                slot ??= "hard";
                uint? entityId = null;
                if (query.ContainsKey("entityId"))
                {
                    var id = ParseUInt(query, "entityId", 0);
                    if (id > 0)
                        entityId = id;
                }

                query.TryGetValue("name", out var name);
                return playerActions.SetTarget(entityId, name, slot);
            }, AgentFormat.NavAction).ConfigureAwait(false);
            return true;
        }

        if (path is "/v1/target/clear")
        {
            if (!isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use POST to clear targets.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Targets, () =>
            {
                query.TryGetValue("slot", out var slot);
                return playerActions.ClearTarget(slot ?? "hard");
            }, AgentFormat.NavAction).ConfigureAwait(false);
            return true;
        }

        // GET /v1/emotes  POST /v1/emote
        if (path is "/v1/emotes")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET /v1/emotes to search; POST /v1/emote to play.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Player, () =>
            {
                query.TryGetValue("q", out var q);
                if (string.IsNullOrWhiteSpace(q))
                    query.TryGetValue("name", out q);
                var unlockedOnly = ParseBool(query, "unlocked", false)
                    || ParseBool(query, "unlockedOnly", false);
                var limit = ParseInt(query, "limit", unlockedOnly ? 200 : 25);
                return playerActions.SearchEmotes(q, limit, unlockedOnly);
            }, AgentFormat.EmoteSearch).ConfigureAwait(false);
            return true;
        }

        if (path is "/v1/emote")
        {
            if (!isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use POST /v1/emote?id= or ?name=.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Player, () =>
            {
                ushort? id = null;
                if (query.ContainsKey("id") || query.ContainsKey("emoteId"))
                {
                    var raw = ParseUInt(query, query.ContainsKey("id") ? "id" : "emoteId", 0);
                    if (raw is > 0 and <= ushort.MaxValue)
                        id = (ushort)raw;
                }

                query.TryGetValue("name", out var name);
                return playerActions.ExecuteEmote(id, name);
            }, AgentFormat.NavAction).ConfigureAwait(false);
            return true;
        }

        // GET /v1/gearsets  POST /v1/gearsets/equip
        if (path is "/v1/gearsets")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET to list; POST /v1/gearsets/equip to switch.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Player, () =>
            {
                query.TryGetValue("q", out var q);
                if (string.IsNullOrWhiteSpace(q))
                    query.TryGetValue("name", out q);
                var limit = ParseInt(query, "limit", 40);
                return playerActions.ListGearsets(q, limit);
            }, AgentFormat.GearsetList).ConfigureAwait(false);
            return true;
        }

        if (path is "/v1/gearsets/equip")
        {
            if (!isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use POST /v1/gearsets/equip?index= or ?name=.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Player, () =>
            {
                int? index = null;
                if (query.ContainsKey("index") || query.ContainsKey("id"))
                {
                    var i = ParseInt(query, query.ContainsKey("index") ? "index" : "id", -1);
                    if (i >= 0)
                        index = i;
                }

                query.TryGetValue("name", out var name);
                return playerActions.EquipGearset(index, name);
            }, AgentFormat.NavAction).ConfigureAwait(false);
            return true;
        }

        // GET /v1/achievements  GET /v1/achievements/{id}
        if (path is "/v1/achievements")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET for achievement search.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () =>
            {
                query.TryGetValue("q", out var q);
                if (string.IsNullOrWhiteSpace(q))
                    query.TryGetValue("name", out q);
                var limit = ParseInt(query, "limit", 25);
                return playerActions.SearchAchievements(q, limit);
            }, AgentFormat.AchievementSearch).ConfigureAwait(false);
            return true;
        }

        if (path.StartsWith("/v1/achievements/", StringComparison.Ordinal)
            && uint.TryParse(path["/v1/achievements/".Length..].TrimEnd('/'), NumberStyles.Integer, CultureInfo.InvariantCulture, out var achId))
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET for achievement detail.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () =>
            {
                var requestProgress = ParseBool(query, "requestProgress", true);
                return playerActions.GetAchievement(achId, requestProgress);
            }, AgentFormat.AchievementDetail).ConfigureAwait(false);
            return true;
        }

        // ── Quests ───────────────────────────────────────────────────────
        if (path is "/v1/quests")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET /v1/quests for journal.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Unlocks,
                    () => quests.GetJournal(),
                    AgentFormat.QuestJournal)
                .ConfigureAwait(false);
            return true;
        }

        if (path is "/v1/quests/search")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET /v1/quests/search?q=.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Unlocks, () =>
            {
                query.TryGetValue("q", out var q);
                if (string.IsNullOrWhiteSpace(q))
                    query.TryGetValue("name", out q);
                var limit = ParseInt(query, "limit", 25);
                var acceptedOnly = ParseBool(query, "acceptedOnly", false)
                                   || ParseBool(query, "accepted", false);
                return quests.Search(q, limit, acceptedOnly);
            }, AgentFormat.QuestSearch).ConfigureAwait(false);
            return true;
        }

        if (path is "/v1/quests/msq")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET /v1/quests/msq.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Unlocks,
                    () => quests.GetMsq(),
                    AgentFormat.Msq)
                .ConfigureAwait(false);
            return true;
        }

        // /v1/quests/{id}/gate  then /v1/quests/{id}
        if (path.StartsWith("/v1/quests/", StringComparison.Ordinal)
            && path.EndsWith("/gate", StringComparison.Ordinal))
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET for quest gates.")
                    .ConfigureAwait(false);
                return true;
            }

            var idPart = path["/v1/quests/".Length..^"/gate".Length];
            if (!uint.TryParse(idPart, NumberStyles.Integer, CultureInfo.InvariantCulture, out var gateId))
            {
                await WriteErrorAsync(response, isHead, 400, "bad_input", "Need numeric quest id.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Unlocks,
                    () => quests.CheckGate(gateId),
                    AgentFormat.QuestGate)
                .ConfigureAwait(false);
            return true;
        }

        if (path.StartsWith("/v1/quests/", StringComparison.Ordinal)
            && uint.TryParse(path["/v1/quests/".Length..].TrimEnd('/'), NumberStyles.Integer, CultureInfo.InvariantCulture, out var questId))
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET for quest detail.")
                    .ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(
                    response,
                    query,
                    isHead,
                    FreshnessKeys.Unlocks,
                    () => quests.GetQuest(questId),
                    AgentFormat.QuestDetail)
                .ConfigureAwait(false);
            return true;
        }

        await WriteErrorAsync(response, isHead, 404, "not_found", $"No route for {path}").ConfigureAwait(false);
        return true;
    }

    private async Task<bool> RouteNavAsync(
        string path,
        Dictionary<string, string> query,
        HttpListenerResponse response,
        bool isHead,
        bool isPost)
    {
        if (path is "/v1/nav/status" or "/v1/nav" or "/v1/travel/status")
        {
            if (isPost)
            {
                await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use GET for status.").ConfigureAwait(false);
                return true;
            }

            await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () => navigation.GetStatus(), AgentFormat.NavStatus)
                .ConfigureAwait(false);
            return true;
        }

        if (!isPost)
        {
            await WriteErrorAsync(response, isHead, 405, "method_not_allowed", "Use POST for navigation/travel actions.").ConfigureAwait(false);
            return true;
        }

        switch (path)
        {
            case "/v1/nav/stop":
            case "/v1/travel/abort":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () => navigation.Stop(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;

            case "/v1/nav/move":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    if (!TryParseVec3(query, out var x, out var y, out var z))
                        return NavActionResult.Fail("Need x, y, z query parameters.");
                    var fly = ParseBool(query, "fly", false);
                    float? range = query.ContainsKey("range") ? ParseFloat(query, "range", 0) : null;
                    if (range is <= 0)
                        range = null;
                    return navigation.MoveTo(x, y, z, fly, range);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/nav/approach":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    query.TryGetValue("name", out var name);
                    if (string.IsNullOrWhiteSpace(name))
                        return NavActionResult.Fail("Need name= (NPC / object name).");
                    var fly = ParseBool(query, "fly", false);
                    var range = query.ContainsKey("range")
                        ? ParseFloat(query, "range", NavigationService.DefaultApproachRange)
                        : NavigationService.DefaultApproachRange;
                    if (range <= 0)
                        range = NavigationService.DefaultApproachRange;
                    return navigation.ApproachByName(name, range, fly);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/nav/move-to-entity":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    var entityId = ParseUInt(query, "entityId", 0);
                    if (entityId == 0)
                        return NavActionResult.Fail("Need entityId.");
                    var fly = ParseBool(query, "fly", false);
                    // Default approach range so we don't walk into stall collision.
                    float? range = query.ContainsKey("range")
                        ? ParseFloat(query, "range", NavigationService.DefaultApproachRange)
                        : NavigationService.DefaultApproachRange;
                    if (range is <= 0)
                        range = NavigationService.DefaultApproachRange;
                    return navigation.MoveToEntity(entityId, fly, range);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/nav/move-to-target":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    var fly = ParseBool(query, "fly", false);
                    float? range = query.ContainsKey("range")
                        ? ParseFloat(query, "range", NavigationService.DefaultApproachRange)
                        : NavigationService.DefaultApproachRange;
                    if (range is <= 0)
                        range = NavigationService.DefaultApproachRange;
                    return navigation.MoveToTarget(fly, range);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/nav/move-to-flag":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    var fly = ParseBool(query, "fly", false);
                    return navigation.MoveToMapFlag(fly);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/travel/teleport":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () =>
                {
                    var id = ParseUInt(query, "aetheryteId", 0);
                    if (id == 0)
                        return NavActionResult.Fail("Need aetheryteId (Aetheryte sheet row).");
                    var sub = (byte)Math.Clamp(ParseInt(query, "subIndex", 0), 0, 255);
                    return navigation.TeleportAetheryte(id, sub);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/travel/aethernet":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () =>
                {
                    query.TryGetValue("name", out var name);
                    return navigation.Aethernet(name ?? string.Empty);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/travel/home":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () => navigation.TeleportHome(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;

            case "/v1/travel/fc":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () => navigation.TeleportFc(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;

            case "/v1/travel/apartment":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () => navigation.TeleportApartment(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;

            case "/v1/travel/world":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () =>
                {
                    query.TryGetValue("name", out var name);
                    return navigation.ChangeWorld(name ?? string.Empty);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/travel/li":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () =>
                {
                    query.TryGetValue("args", out var args);
                    return navigation.Li(args ?? string.Empty);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/travel/address":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () =>
                {
                    query.TryGetValue("city", out var city);
                    query.TryGetValue("world", out var world);
                    var ward = ParseInt(query, "ward", 0);
                    // "apartment" is either the apartment number itself or a flag next to "plot".
                    var plot = ParseInt(query, "plot", 0);
                    var isApt = ParseBool(query, "apartment", false) || ParseBool(query, "isApartment", false);
                    if (plot == 0)
                    {
                        plot = ParseInt(query, "apartment", 0);
                        isApt |= plot > 0;
                    }

                    var sub = ParseBool(query, "subdivision", false);
                    return navigation.TravelAddress(world, city ?? string.Empty, ward, plot, isApt, sub);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/travel/instance":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Travel, () =>
                {
                    var n = ParseInt(query, "number", 0);
                    if (n <= 0)
                        return NavActionResult.Fail("Need number (>= 1).");
                    return navigation.ChangeInstance(n);
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/interact":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () =>
                {
                    if (query.TryGetValue("entityId", out _) && ParseUInt(query, "entityId", 0) is var id and > 0)
                        return navigation.Interact(id);
                    query.TryGetValue("name", out var name);
                    if (!string.IsNullOrWhiteSpace(name))
                        return navigation.InteractByName(name);
                    return NavActionResult.Fail("Need entityId or name.");
                }, AgentFormat.NavAction).ConfigureAwait(false);
                return true;

            case "/v1/interact/entrance":
            case "/v1/interact/enter-house":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () => navigation.EnterHouse(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;

            case "/v1/interact/confirm-yes":
            case "/v1/interact/yes":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () => navigation.ConfirmYes(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;

            case "/v1/duty/leave":
            case "/v1/interact/leave-duty":
                await WriteAgentAsync(response, query, isHead, FreshnessKeys.Nav, () => navigation.LeaveDuty(), AgentFormat.NavAction)
                    .ConfigureAwait(false);
                return true;
        }

        return false;
    }

    private static bool TryParseVec3(Dictionary<string, string> query, out float x, out float y, out float z)
    {
        x = ParseFloat(query, "x", float.NaN);
        y = ParseFloat(query, "y", float.NaN);
        z = ParseFloat(query, "z", float.NaN);
        return float.IsFinite(x) && float.IsFinite(y) && float.IsFinite(z);
    }

    private static float ParseFloat(Dictionary<string, string> query, string key, float defaultValue)
    {
        if (!query.TryGetValue(key, out var raw)
            || !float.TryParse(raw, NumberStyles.Float, CultureInfo.InvariantCulture, out var v)
            || !float.IsFinite(v))
            return defaultValue;
        return v;
    }

    private static bool WantsRaw(Dictionary<string, string> query) =>
        query.TryGetValue("format", out var f)
        && f.Equals("raw", StringComparison.OrdinalIgnoreCase);

    private async Task WriteAgentAsync<T>(
        HttpListenerResponse response,
        Dictionary<string, string> query,
        bool isHead,
        string source,
        Func<T> read,
        Func<T, (string Text, object? Facts)> format,
        bool touchLive = true)
    {
        if (disposed != 0)
        {
            await WriteErrorAsync(response, isHead, 503, "shutting_down", "Plugin is unloading.").ConfigureAwait(false);
            return;
        }

        object payload;
        try
        {
            // The game thread can stall for a long time while loading. Give up after a few seconds
            // instead of holding the connection, and make sure a call that was given up on never
            // runs later: the client was told it did not happen.
            var claimed = 0;
            var runTask = framework.RunOnFrameworkThread(() =>
            {
                if (Interlocked.Exchange(ref claimed, 1) != 0)
                    throw new OperationCanceledException();
                if (disposed != 0)
                    throw new ObjectDisposedException(nameof(LoopbackHttpServer));

                var data = read();
                if (touchLive)
                    gameState.Freshness.TouchLiveRead(source);
                var meta = gameState.Freshness.GetMeta(source);

                if (WantsRaw(query))
                    return (object)new ApiEnvelope<T>(data, meta);

                var (text, facts) = format(data);
                return new AgentResponse(text, source, AgentFormat.FormatFreshness(meta), facts);
            });

            var finished = await Task.WhenAny(runTask, Task.Delay(TimeSpan.FromSeconds(4))).ConfigureAwait(false);
            if (finished != runTask && Interlocked.Exchange(ref claimed, 1) == 0)
            {
                _ = runTask.ContinueWith(static t => _ = t.Exception, TaskScheduler.Default);
                log.Warning("Framework read timed out for {Source} after 4s", source);
                await WriteErrorAsync(
                    response,
                    isHead,
                    503,
                    "framework_timeout",
                    $"Game thread did not answer for {source} within 4s (client may be loading or stuck).").ConfigureAwait(false);
                return;
            }

            payload = await runTask.ConfigureAwait(false);
        }
        catch (Exception ex) when (ex is ObjectDisposedException or OperationCanceledException)
        {
            await WriteErrorAsync(response, isHead, 503, "shutting_down", "Plugin is unloading.").ConfigureAwait(false);
            return;
        }
        catch (Exception ex)
        {
            log.Error(ex, "Framework read failed for {Source}", source);
            await WriteErrorAsync(response, isHead, 500, "framework_error", ex.Message).ConfigureAwait(false);
            return;
        }

        await WriteJsonAsync(response, 200, payload, isHead).ConfigureAwait(false);
    }

    private static async Task WriteJsonAsync(HttpListenerResponse response, int statusCode, object payload, bool isHead = false)
    {
        try
        {
            var json = JsonSerializer.Serialize(payload, JsonOptions.ForHttp);
            var bytes = Encoding.UTF8.GetBytes(json);
            response.StatusCode = statusCode;
            response.ContentType = "application/json; charset=utf-8";
            response.ContentEncoding = Encoding.UTF8;
            response.ContentLength64 = bytes.Length;
            response.Headers["Cache-Control"] = "no-store";
            if (!isHead)
                await response.OutputStream.WriteAsync(bytes).ConfigureAwait(false);
            response.Close();
        }
        catch (Exception ex) when (IsClientDisconnect(ex))
        {
            throw new ClientDisconnectedException(ex);
        }
    }

    private static bool IsClientDisconnect(Exception exception) =>
        exception is IOException
            or HttpListenerException
            or ObjectDisposedException
            or SEHException;

    private static async Task WriteErrorAsync(HttpListenerResponse response, bool isHead, int statusCode, string code, string message)
    {
        await WriteJsonAsync(response, statusCode, new
        {
            error = code,
            message,
        }, isHead).ConfigureAwait(false);
    }

    private bool Authorize(HttpListenerRequest request)
    {
        if (token is null)
            return true;

        var auth = request.Headers["Authorization"];
        if (!string.IsNullOrEmpty(auth)
            && auth.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase)
            && RequestGuard.TokenMatches(token, auth["Bearer ".Length..]))
            return true;

        return RequestGuard.TokenMatches(token, request.Headers["X-AgentBridge-Token"])
               || RequestGuard.TokenMatches(token, request.QueryString["token"]);
    }

    private static bool IsLoopback(HttpListenerRequest request)
    {
        try
        {
            var addr = request.RemoteEndPoint?.Address;
            if (addr is null)
                return false;
            if (IPAddress.IsLoopback(addr))
                return true;
            // IPv4-mapped IPv6 loopback
            if (addr.IsIPv4MappedToIPv6 && IPAddress.IsLoopback(addr.MapToIPv4()))
                return true;
            return false;
        }
        catch
        {
            return false;
        }
    }

    private static string NormalizePath(string path)
    {
        var trimmed = path.TrimEnd('/');
        return trimmed.Length == 0 ? "/" : trimmed;
    }

    private static Dictionary<string, string> ParseQuery(string? query)
    {
        var dict = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        if (string.IsNullOrEmpty(query))
            return dict;

        var q = query.StartsWith('?') ? query[1..] : query;
        foreach (var part in q.Split('&', StringSplitOptions.RemoveEmptyEntries))
        {
            var eq = part.IndexOf('=');
            if (eq <= 0)
            {
                dict[DecodeQueryComponent(part)] = string.Empty;
                continue;
            }

            var key = DecodeQueryComponent(part[..eq]);
            var value = DecodeQueryComponent(part[(eq + 1)..]);
            dict[key] = value;
        }

        return dict;
    }

    /// <summary>
    /// application/x-www-form-urlencoded treats '+' as space; Uri.UnescapeDataString does not.
    /// </summary>
    private static string DecodeQueryComponent(string raw) =>
        Uri.UnescapeDataString(raw.Replace('+', ' '));

    private static bool ParseBool(Dictionary<string, string> query, string key, bool defaultValue)
    {
        if (!query.TryGetValue(key, out var raw) || string.IsNullOrWhiteSpace(raw))
            return defaultValue;
        return raw.Equals("1", StringComparison.OrdinalIgnoreCase)
               || raw.Equals("true", StringComparison.OrdinalIgnoreCase)
               || raw.Equals("yes", StringComparison.OrdinalIgnoreCase)
               || raw.Equals("on", StringComparison.OrdinalIgnoreCase);
    }

    private static int ParseInt(Dictionary<string, string> query, string key, int defaultValue)
    {
        if (!query.TryGetValue(key, out var raw) || !int.TryParse(raw, NumberStyles.Integer, CultureInfo.InvariantCulture, out var value))
            return defaultValue;
        return value;
    }

    private static uint ParseUInt(Dictionary<string, string> query, string key, uint defaultValue)
    {
        if (!query.TryGetValue(key, out var raw) || !uint.TryParse(raw, NumberStyles.Integer, CultureInfo.InvariantCulture, out var value))
            return defaultValue;
        return value;
    }

    private static ulong? ParseUlong(Dictionary<string, string> query, string key)
    {
        if (!query.TryGetValue(key, out var raw) || !ulong.TryParse(raw, NumberStyles.Integer, CultureInfo.InvariantCulture, out var value) || value == 0)
            return null;
        return value;
    }

    private static byte? ParseByte(Dictionary<string, string> query, string key, byte? defaultValue)
    {
        if (!query.TryGetValue(key, out var raw) || string.IsNullOrWhiteSpace(raw))
            return defaultValue;
        if (raw is "null" or "none" or "-")
            return null;
        var value = ParseFloat(query, key, float.NaN);
        return float.IsNaN(value) ? defaultValue : (byte)Math.Clamp(MathF.Ceiling(value), 0, 255);
    }
}
