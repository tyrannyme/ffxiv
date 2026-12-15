using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Sockets;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Chats;
using AgentXiv.Game;

namespace AgentXiv.Server;

public sealed record AppOptions
{
    public const int DefaultPort = 7414;

    /// <summary>The folder with index.html.</summary>
    public required string WebRoot { get; init; }
    public required string DataFolder { get; init; }
    public required IProtector Protector { get; init; }
    public required GameFiles Files { get; init; }
    public required Action<string, Exception> OnError { get; init; }
    public int Port { get; init; } = DefaultPort;
    public OpenAiEndpoints OpenAi { get; init; } = new();
}

/// <summary>Agent XIV without the game around it: the interface, its API and the agent.</summary>
public sealed class App : IDisposable
{
    private const string ContentPolicy =
        "default-src 'self'; connect-src 'self' blob:; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'";

    private static readonly Dictionary<string, string> ContentTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        [".html"] = "text/html; charset=utf-8",
        [".js"] = "text/javascript; charset=utf-8",
        [".css"] = "text/css; charset=utf-8",
        [".json"] = "application/json",
        [".svg"] = "image/svg+xml",
        [".png"] = "image/png",
        [".webp"] = "image/webp",
        [".woff2"] = "font/woff2",
        [".jpg"] = "image/jpeg",
        [".gif"] = "image/gif",
        [".pdf"] = "application/pdf",
        [".txt"] = "text/plain; charset=utf-8",
    };

    private readonly AppOptions options;
    private readonly string webRoot;
    private readonly HttpClient http = new(new SocketsHttpHandler { PooledConnectionLifetime = TimeSpan.FromMinutes(10) })
    {
        // An answer can stream for a long time.
        Timeout = Timeout.InfiniteTimeSpan,
        DefaultRequestHeaders = { { "User-Agent", "AgentXIV" } },
    };

    private readonly CredentialStore store;
    private readonly SignIn signIn;
    private readonly Agent agent;
    private readonly ChatStore chatStore;
    private readonly ChatService chats;
    private readonly LocalServer server;

    public App(AppOptions options)
    {
        this.options = options;
        webRoot = Path.GetFullPath(options.WebRoot) + Path.DirectorySeparatorChar;
        store = new CredentialStore(options.DataFolder, options.Protector);
        signIn = new SignIn(http, store, options.OpenAi);
        agent = new Agent(http, signIn, options.OpenAi, options.Files.CreateTools());
        chatStore = new ChatStore(options.DataFolder);
        chats = new ChatService(
            chatStore, agent, async ct => (await store.ReadAsync(ct).ConfigureAwait(false)).ActiveClientId, options.OnError);
        server = Listen(options.Port);
    }

    public string Address => $"http://127.0.0.1:{server.Port}/";

    private string RedirectUri => $"{Address}auth/callback";

    public void Dispose()
    {
        server.Dispose();
        chats.Dispose();
        http.Dispose();
        store.Dispose();
    }

    private LocalServer Listen(int port)
    {
        try
        {
            return new LocalServer(port, HandleAsync, options.OnError);
        }
        catch (SocketException) when (port != 0)
        {
            // Another program has the port, or a second copy of the game.
            return new LocalServer(0, HandleAsync, options.OnError);
        }
    }

    private async Task HandleAsync(Request request, Response response, CancellationToken ct)
    {
        response.Headers["X-Content-Type-Options"] = "nosniff";
        response.Headers["Referrer-Policy"] = "no-referrer";
        response.Headers["Content-Security-Policy"] = ContentPolicy;
        if (RequestGuard.GetRefusal(request, server.Port) is { } refusal)
        {
            await response.TextAsync(403, refusal).ConfigureAwait(false);
            return;
        }

        try
        {
            switch (request.Method, request.Path)
            {
                case ("GET", "/auth/callback"):
                    await FinishSignInAsync(request, response, ct).ConfigureAwait(false);
                    return;
                case ("GET", "/api/account"):
                    await response.JsonAsync(200, Describe(await store.ReadAsync(ct).ConfigureAwait(false))).ConfigureAwait(false);
                    return;
                case ("POST", "/api/sign-in"):
                    var url = await signIn.StartAsync(RedirectUri, (string?)request.Json()["account"], ct).ConfigureAwait(false);
                    await response.JsonAsync(200, new JsonObject { ["url"] = url }).ConfigureAwait(false);
                    return;
                case ("POST", "/api/sign-out"):
                    var revoked = await signIn.SignOutAsync(ct).ConfigureAwait(false);
                    chats.Announce(new JsonObject { ["type"] = "account" });
                    await response.JsonAsync(200, new JsonObject { ["revoked"] = revoked }).ConfigureAwait(false);
                    return;
                case ("GET", "/api/models"):
                    var models = new JsonArray();
                    foreach (var (id, name) in await agent.GetModelsAsync(ct).ConfigureAwait(false))
                        models.Add(new JsonObject { ["id"] = id, ["name"] = name });
                    await response.JsonAsync(200, models).ConfigureAwait(false);
                    return;
                case ("GET", "/api/stream"):
                    await response.StartEventsAsync().ConfigureAwait(false);
                    await foreach (var change in chats.WatchAsync(request.Query.GetValueOrDefault("chat"), ct).ConfigureAwait(false))
                        await response.EventAsync(change, ct).ConfigureAwait(false);
                    return;
            }
        }
        catch (PlanException problem) when (!response.Started)
        {
            await response.JsonAsync(502, Describe(problem)).ConfigureAwait(false);
            return;
        }

        if (request.Path.StartsWith("/api/chats/", StringComparison.Ordinal))
        {
            await ChangeChatAsync(request, response).ConfigureAwait(false);
            return;
        }

        if (request.Method is not ("GET" or "HEAD"))
            return;
        if (request.Path.StartsWith("/game/", StringComparison.Ordinal))
            await ServeGamePictureAsync(request.Path, response).ConfigureAwait(false);
        else if (chatStore.FindFile(request.Path) is { } file)
            await ServeChatFileAsync(file, response, ct).ConfigureAwait(false);
        else
            await ServeFileAsync(request.Path, response, ct).ConfigureAwait(false);
    }

    private async Task FinishSignInAsync(Request request, Response response, CancellationToken ct)
    {
        string? problem = null;
        var first = (await store.ReadAsync(ct).ConfigureAwait(false)).Accounts.Count == 0;
        try
        {
            await signIn.FinishAsync(request.Query, ct).ConfigureAwait(false);
        }
        catch (SignInException error)
        {
            problem = error.Message;
        }
        catch (PlanException)
        {
            problem = "ChatGPT can't be reached right now. Check your connection, then start again.";
        }

        chats.Announce(new JsonObject { ["type"] = "account" });
        // Leaves the code out of the page's address and its history.
        await response.RedirectAsync(problem is null ? first ? "/?signed-in=first" : "/" : $"/?sign-in-problem={Uri.EscapeDataString(problem)}").ConfigureAwait(false);
    }

    /// <summary>Handles /api/chats/{id} and /api/chats/{id}/{action}.</summary>
    private async Task ChangeChatAsync(Request request, Response response)
    {
        var parts = request.Path.Split('/');
        if (parts.Length is not (4 or 5 or 6) || !Guid.TryParseExact(parts[3], "D", out _))
            return;
        var id = parts[3];
        switch (request.Method, parts.ElementAtOrDefault(4))
        {
            case ("POST", "messages"):
                var body = request.Json();
                var text = ((string?)body["text"] ?? "").Trim();
                var uploads = (body["files"] as JsonArray ?? []).OfType<JsonObject>().Select(ReadUpload).ToArray();
                if (text.Length == 0 && uploads.Length == 0)
                    throw new BadRequestException(400, "Write a message first.");
                chats.Send(
                    id,
                    text,
                    uploads,
                    (string?)body["model"] is { Length: > 0 } model ? model : throw new BadRequestException(400, "Choose a model."),
                    (string?)body["reasoning"] ?? "medium",
                    (bool?)body["steer"] == true);
                break;
            case ("POST", "stop"):
                await chats.StopAsync(id).ConfigureAwait(false);
                break;
            case ("POST", "retry"):
                chats.Retry(id);
                break;
            case ("PATCH", null):
                var change = request.Json();
                chats.Change(id, chat => chat with
                {
                    Title = (string?)change["title"] is { Length: > 0 and <= 120 } title ? title : chat.Title,
                    Pinned = (bool?)change["pinned"] ?? chat.Pinned,
                    Model = (string?)change["model"] ?? chat.Model,
                    Reasoning = (string?)change["reasoning"] ?? chat.Reasoning,
                });
                break;
            case ("DELETE", "queue") when parts.Length == 6:
                chats.Unqueue(id, parts[5]);
                break;
            case ("DELETE", null):
                await chats.DeleteAsync(id).ConfigureAwait(false);
                break;
            default:
                return;
        }

        await response.JsonAsync(200, new JsonObject()).ConfigureAwait(false);
    }

    /// <summary>Files arrive as data URLs: data:image/png;base64,…</summary>
    private static Upload ReadUpload(JsonObject file)
    {
        var url = (string?)file["url"] ?? "";
        var comma = url.IndexOf(',');
        try
        {
            if (url.StartsWith("data:", StringComparison.Ordinal) && comma > 0)
                return new Upload((string?)file["filename"] ?? "Attachment", (string?)file["mediaType"] ?? "", Convert.FromBase64String(url[(comma + 1)..]));
        }
        catch (FormatException)
        {
            // Handled below.
        }

        throw new BadRequestException(400, "That file couldn't be read.");
    }

    private static async Task ServeChatFileAsync(string file, Response response, CancellationToken ct)
    {
        response.Headers["Cache-Control"] = "private, max-age=31536000, immutable";
        // Nothing in a file can act as our page.
        response.Headers["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'; sandbox";
        await response.BytesAsync(200, ContentTypes[Path.GetExtension(file)], await File.ReadAllBytesAsync(file, ct).ConfigureAwait(false)).ConfigureAwait(false);
    }

    private static JsonObject Describe(PlanException problem) => new()
    {
        ["type"] = "problem",
        ["problem"] = problem.Problem.ToString(),
        ["code"] = problem.Code,
        ["requestId"] = problem.RequestId,
    };

    /// <summary>Who is signed in, without any token.</summary>
    private static JsonObject Describe(Credentials credentials) => new()
    {
        ["signedIn"] = credentials.Active?.AccessToken is not null,
        ["canUsePlan"] = credentials.Active?.CanUsePlan ?? false,
        ["account"] = credentials.Active?.ClientId,
        ["email"] = credentials.Active?.Email,
    };

    private async Task ServeGamePictureAsync(string path, Response response)
    {
        var parts = path.Split('/');
        if (parts.Length != 4 || !parts[3].EndsWith(".png", StringComparison.Ordinal)
            || !uint.TryParse(parts[3].AsSpan(0, parts[3].Length - 4), NumberStyles.None, CultureInfo.InvariantCulture, out var id))
            return;
        var picture = parts[2] switch
        {
            "icon" => options.Files.GetIcon(id),
            "duty" => options.Files.GetDutyPicture(id),
            _ => null,
        };
        if (picture is null)
            return;
        // The same picture until a game patch, so a day is short enough.
        response.Headers["Cache-Control"] = "private, max-age=86400";
        await response.BytesAsync(200, "image/png", picture).ConfigureAwait(false);
    }

    private async Task ServeFileAsync(string path, Response response, CancellationToken ct)
    {
        var file = Path.GetFullPath(Path.Combine(webRoot, path == "/" ? "index.html" : path.TrimStart('/')));
        if (!file.StartsWith(webRoot, StringComparison.Ordinal)
            || !ContentTypes.TryGetValue(Path.GetExtension(file), out var contentType)
            || !File.Exists(file))
            return;
        // Vite puts a hash in the name of everything under assets.
        response.Headers["Cache-Control"] = path.StartsWith("/assets/", StringComparison.Ordinal)
            ? "private, max-age=31536000, immutable"
            : "no-cache";
        await response.BytesAsync(200, contentType, await File.ReadAllBytesAsync(file, ct).ConfigureAwait(false)).ConfigureAwait(false);
    }
}
