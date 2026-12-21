using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Sockets;
using System.Text;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Chats;
using AgentXiv.Game;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Diary;
using AgentXiv.Game.Duties;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using AgentXiv.Game.Parties;
using AgentXiv.Game.Reminders;
using AgentXiv.Game.Rotations;
using AgentXiv.Game.Story;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Server;

public sealed record AppOptions
{
    /// <summary>A second copy of the game uses this port too.</summary>
    public const int DefaultPort = Variant.Port;

    /// <summary>The folder with index.html.</summary>
    public required string WebRoot { get; init; }
    public required string DataFolder { get; init; }
    public required IProtector Protector { get; init; }
    public required GameFiles Files { get; init; }

    /// <summary>The running game. The interface and the guides work without it.</summary>
    public ILiveGame? Game { get; init; }
    public required Action<string, Exception> OnError { get; init; }

    /// <summary>Tells the player about an answer that stopped, while they may be looking at the game.</summary>
    public Action<PlanProblem>? OnAnswerFailed { get; init; }

    /// <summary>Says in the game, and on their phone, that what the player waited for is there.</summary>
    public Action<Reminder>? OnReminder { get; init; }

    /// <summary>Whether something can reach their phone.</summary>
    public Func<bool>? HasPhone { get; init; }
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
    private readonly RaidGuides guides;
    private readonly ItemCards cards;
    private readonly CraftTools crafts;
    private readonly DiaryBook diary;
    private readonly UnlockTools unlocks;
    private readonly StoryTools story;
    private readonly PartyCards parties;
    private readonly OutfitCards outfits;
    private readonly DutyCards duties;
    private readonly GoalBook goals;
    private readonly ReminderBook reminders;
    private readonly ClosestFinder closest;
    private readonly RotationTools rotations;
    private readonly CancellationTokenSource closing = new();
    private readonly PlayerClock clock = new();
    private readonly AgentName name;
    private readonly Moment moment;
    private readonly Portraits portraits;
    private readonly ChatStore chatStore;
    private readonly ChatService chats;
    private readonly LocalServer server;

    public App(AppOptions options)
    {
        this.options = options;
        webRoot = Path.GetFullPath(options.WebRoot) + Path.DirectorySeparatorChar;
        store = new CredentialStore(options.DataFolder, options.Protector);
        guides = new RaidGuides(options.Files.FightNames, Path.Combine(options.DataFolder, "guides"));
        cards = new ItemCards(options.Files, http, options.Game);
        crafts = new CraftTools(options.Files, http, cards, options.Game);
        diary = new DiaryBook(options.Files, new DiaryStore(options.DataFolder), clock);
        unlocks = new UnlockTools(options.Files, options.Game);
        story = new StoryTools(options.Files, options.Game);
        parties = new PartyCards(options.Files, options.Game);
        outfits = new OutfitCards(options.Files, options.Game);
        duties = new DutyCards(options.Files, options.Game);
        goals = new GoalBook(options.Files, new GoalStore(options.DataFolder), unlocks, cards, options.Game);
        closest = new ClosestFinder(options.Files, cards, options.Game);
        rotations = new RotationTools(options.Files, new RotationGuides(http), new RotationStore(options.DataFolder), options.Game);
        reminders = new ReminderBook(options.Files, new ReminderStore(options.DataFolder), clock, options.Game, options.HasPhone);
        name = new AgentName(options.DataFolder);
        signIn = new SignIn(http, store, options.OpenAi);
        agent = new Agent(http, signIn, options.OpenAi, AgentTools.Create(options.Files, guides, http, cards, crafts, diary, unlocks, story, goals, reminders, closest, rotations, clock, options.Game, name));
        portraits = new Portraits(http, Path.Combine(options.DataFolder, "portraits"));
        moment = new Moment(clock, options.Files, options.Game, name, goals, reminders);
        chatStore = new ChatStore(options.DataFolder);
        chats = new ChatService(
            chatStore, agent, ReadInstructions(), moment.DescribeAsync, async ct => (await store.ReadAsync(ct).ConfigureAwait(false)).ActiveClientId, options.OnError, options.Files.FindOwnIcon);
        name.Changed += custom => chats.Announce(new JsonObject { ["type"] = "name", ["custom"] = custom });
        goals.Changed += () => chats.Announce(new JsonObject { ["type"] = "goals" });
        reminders.Changed += () => chats.Announce(new JsonObject { ["type"] = "reminders" });
        reminders.Due += reminder => chats.Announce(new JsonObject { ["type"] = "reminders", ["due"] = reminder.Told });
        reminders.Due += options.OnReminder;
        chats.AnswerFailed += options.OnAnswerFailed;
        server = Listen(options.Port);
        _ = Task.Run(WatchRemindersAsync);
    }

    public string Address => $"http://127.0.0.1:{server.Port}/";

    private string RedirectUri => $"{Address}auth/callback";

    public void Dispose()
    {
        closing.Cancel();
        server.Dispose();
        chats.Dispose();
        http.Dispose();
        store.Dispose();
    }

    /// <summary>Looks every few seconds whether something the player waits for is there.</summary>
    private async Task WatchRemindersAsync()
    {
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(5));
        try
        {
            while (await timer.WaitForNextTickAsync(closing.Token).ConfigureAwait(false))
            {
                try
                {
                    await reminders.CheckAsync(DateTimeOffset.UtcNow, closing.Token).ConfigureAwait(false);
                }
                catch (TimeoutException)
                {
                    // The game is loading.
                }
                catch (Exception error) when (error is not OperationCanceledException)
                {
                    options.OnError("A reminder couldn't be checked", error);
                }
            }
        }
        catch (OperationCanceledException)
        {
            // The plugin closes.
        }
    }

    private LocalServer Listen(int port)
    {
        // Another program can have the port, or a second copy of the game. Every tenth is tried in order, so that the
        // address stays the same for bookmarks and what the browser remembers, and the Dev copy keeps its own.
        for (var next = port; next != 0 && next < port + 100; next += 10)
        {
            try
            {
                return new LocalServer(next, HandleAsync, options.OnError);
            }
            catch (SocketException)
            {
                // Taken.
            }
        }

        return new LocalServer(0, HandleAsync, options.OnError);
    }

    private static string ReadInstructions()
    {
        using var reader = new StreamReader(typeof(App).Assembly.GetManifestResourceStream("instructions.md")!);
        return reader.ReadToEnd();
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
                    agent.ForgetModels();
                    chats.Announce(new JsonObject { ["type"] = "account" });
                    await response.JsonAsync(200, new JsonObject { ["revoked"] = revoked }).ConfigureAwait(false);
                    return;
                case ("GET", "/api/models"):
                    var models = await agent.GetModelsAsync(ct).ConfigureAwait(false);
                    chats.ForgetFirstDefault(models);
                    await response.JsonAsync(200, models.Describe()).ConfigureAwait(false);
                    return;
                case ("GET" or "POST", "/api/name"):
                    if (request.Method == "POST" && !name.Set((string?)request.Json()["name"] ?? ""))
                        throw new BadRequestException(400, AgentName.Problem);
                    await response.JsonAsync(200, new JsonObject { ["custom"] = name.Custom, ["normal"] = AgentName.Normal, ["longest"] = AgentName.Longest }).ConfigureAwait(false);
                    return;
                case ("GET", "/api/character"):
                    await response.JsonAsync(200, await DescribeCharacterAsync(ct).ConfigureAwait(false)).ConfigureAwait(false);
                    return;
                case ("GET", "/api/dev/moment") when Variant.IsDev:
                    // To compare with the game's own windows: what the AI gets with a message, and what is left to do.
                    var left = options.Game is { } running ? await running.GetOpenTasksAsync(ct).ConfigureAwait(false) : null;
                    await response.BytesAsync(200, "text/plain; charset=utf-8", Encoding.UTF8.GetBytes(
                        $"{await moment.DescribeAsync(ct).ConfigureAwait(false)}\n\n{left?.Describe(clock, DateTimeOffset.UtcNow, withChallenges: true)}\n\n{await DescribeReadingsAsync(ct).ConfigureAwait(false)}")).ConfigureAwait(false);
                    return;
                case ("GET", "/api/map"):
                    // A spot at (x, y) is (x - 1) / size of the width from the left, and (y - 1) / size of the height from the top.
                    await response.JsonAsync(200, options.Files.FindMap(request.Query.GetValueOrDefault("zone") ?? "") is { } map
                        ? new JsonObject { ["picture"] = $"/game/map/{map.Id}.png", ["size"] = map.Size }
                        : []).ConfigureAwait(false);
                    return;
                case ("GET", "/api/search"):
                    await response.JsonAsync(200, new JsonArray([.. chatStore.Search(request.Query.GetValueOrDefault("q") ?? "").Select(id => JsonValue.Create(id))])).ConfigureAwait(false);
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
            await ChangeChatAsync(request, response, ct).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "item", var wanted] && uint.TryParse(wanted, NumberStyles.None, CultureInfo.InvariantCulture, out var item))
        {
            await response.JsonAsync(200, await cards.DescribeAsync(item, ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "craft", var made] && uint.TryParse(made, NumberStyles.None, CultureInfo.InvariantCulture, out var recipe))
        {
            var amount = int.TryParse(request.Query.GetValueOrDefault("amount"), NumberStyles.None, CultureInfo.InvariantCulture, out var asks) ? Math.Clamp(asks, 1, CraftTools.MostAtOnce) : 1;
            await response.JsonAsync(200, await crafts.DescribeAsync(recipe, amount, ReadIds("craft"), ReadIds("buy"), ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;

            HashSet<uint> ReadIds(string list) => [.. ReadNumbers(request.Query.GetValueOrDefault(list) ?? "")];
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "diary", var page] && long.TryParse(page, NumberStyles.None, CultureInfo.InvariantCulture, out var session))
        {
            await response.JsonAsync(200, diary.Describe(session, DateTimeOffset.UtcNow)).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "unlock", var kind, var what]
            && kind is "duty" or "job" or "quest" && uint.TryParse(what, NumberStyles.None, CultureInfo.InvariantCulture, out var opened))
        {
            await response.JsonAsync(200, await unlocks.DescribeAsync(Enum.Parse<UnlockKind>(kind, ignoreCase: true), opened, ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "story", var told])
        {
            await response.JsonAsync(200, await story.DescribeAsync([.. ReadNumbers(told)], ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "parties", var full] && uint.TryParse(full, NumberStyles.None, CultureInfo.InvariantCulture, out var run))
        {
            await response.JsonAsync(200, await parties.DescribeAsync(run, ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;
        }

        // The page makes every place with coordinates a link, also one that the AI wrote as plain words.
        if (request.Method == "GET" && request.Path == "/api/zones")
        {
            await response.JsonAsync(200, new JsonArray([.. options.Files.Zones.Names.Select(name => JsonValue.Create(name))])).ConfigureAwait(false);
            return;
        }

        // So that the page can put an item's picture in front of its name.
        if (request.Method == "GET" && request.Path == "/api/items")
        {
            await response.JsonAsync(200, options.Files.DescribeItems()).ConfigureAwait(false);
            return;
        }

        if (request.Method == "POST" && request.Path == "/api/flag")
        {
            // Like the teleport button: only a press on our own page gets here.
            var spot = request.Json();
            string? problem = "Your game is still busy loading. Try again in a moment.";
            try
            {
                if (options.Game is { } game)
                    problem = await game.SetFlagAsync(spot.Need("zone"), spot.NeedNumber("x"), spot.NeedNumber("y"), ct).ConfigureAwait(false);
            }
            catch (TimeoutException)
            {
            }
            catch (ArgumentException)
            {
                problem = "That spot isn't on the map. Ask again and you'll get a better pin.";
            }

            await response.JsonAsync(200, problem is null ? new JsonObject { ["set"] = true } : new JsonObject { ["problem"] = problem }).ConfigureAwait(false);
            return;
        }

        if (request.Method is "GET" or "POST" && request.Path.Split('/') is ["", "api", "teleport", var asked] && uint.TryParse(asked, NumberStyles.None, CultureInfo.InvariantCulture, out var aetheryte))
        {
            // The guard lets only our own page send a POST, and the page does so only when the player presses the button.
            JsonObject? place;
            try
            {
                place = options.Game is { } game ? await game.TeleportAsync(aetheryte, request.Method == "POST", ct).ConfigureAwait(false) : null;
            }
            catch (TimeoutException)
            {
                place = null;
            }

            await response.JsonAsync(200, place ?? new JsonObject { ["problem"] = "Your game is still busy loading. Try again in a moment." }).ConfigureAwait(false);
            return;
        }

        if (request.Path.Split('/') is ["", "api", "inventory", "changes" or "plans", var cardId, .. var rest]
            && (request.Method, request.Path.Split('/')[3], rest) is ("GET", _, []) or ("POST", "changes", ["back"]) or ("POST", "plans", ["move"]))
        {
            // As with teleporting, only the player's button on our own page can move something here.
            JsonObject? card;
            try
            {
                card = options.Game?.Organizer is not { } organizer ? null : (request.Method, request.Path.Split('/')[3]) switch
                {
                    ("GET", "changes") => await ChangeCard.DescribeAsync(organizer, cardId, ct).ConfigureAwait(false),
                    ("GET", _) => await StoringPlan.DescribeAsync(organizer, cardId, ct).ConfigureAwait(false),
                    (_, "changes") => await ChangeCard.PutBackAsync(organizer, cardId, ct).ConfigureAwait(false),
                    _ => await StoringPlan.MoveAsync(organizer, cardId, (request.Json()["items"] as JsonArray)?.Select(item => item?.ToString() ?? "").ToArray(), ct).ConfigureAwait(false),
                };
            }
            catch (TimeoutException)
            {
                card = null;
            }

            await response.JsonAsync(200, card ?? new JsonObject { ["problem"] = "Your game is still busy loading. Try again in a moment." }).ConfigureAwait(false);
            return;
        }

        if (request.Path == "/api/goals" || (request.Method == "DELETE" && request.Path.StartsWith("/api/goals/", StringComparison.Ordinal)))
        {
            await response.JsonAsync(200, await ChangeGoalsAsync(request, ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;
        }

        if ((request.Method == "GET" && request.Path == "/api/reminders") || (request.Method == "DELETE" && request.Path.StartsWith("/api/reminders/", StringComparison.Ordinal)))
        {
            if (request.Method == "DELETE")
                reminders.Drop(request.Path["/api/reminders/".Length..]);
            JsonObject waiting;
            try
            {
                waiting = await reminders.DescribeAsync(ct).ConfigureAwait(false);
            }
            catch (TimeoutException)
            {
                // The page keeps what it has.
                waiting = [];
            }

            await response.JsonAsync(200, waiting).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "closest", var nearly])
        {
            await response.JsonAsync(200, await closest.DescribeAsync(nearly, ct).ConfigureAwait(false)).ConfigureAwait(false);
            return;
        }

        if (request.Method == "GET" && request.Path.Split('/') is ["", "api", "rotation", var rotation])
        {
            await response.JsonAsync(200, rotations.Describe(rotation)).ConfigureAwait(false);
            return;
        }

        if (request.Path.Split('/') is ["", "api", "outfit", var clothes, .. var button] && ((request.Method is "GET" or "POST" && button is []) || (request.Method == "POST" && button is ["plate"])))
        {
            // As with teleporting, only the player's buttons on our own page can open the fitting window or put something on a glamour plate.
            JsonObject? outfit = null;
            try
            {
                outfit = request.Method == "GET" ? await outfits.DescribeAsync(clothes, ct).ConfigureAwait(false)
                    : button is ["plate"] ? await outfits.FillPlateAsync(clothes, ct).ConfigureAwait(false)
                    : await outfits.TryOnAsync(clothes, ct).ConfigureAwait(false) is { } trouble ? new JsonObject { ["problem"] = trouble } : new JsonObject { ["shown"] = true };
            }
            catch (TimeoutException)
            {
            }

            await response.JsonAsync(200, outfit ?? new JsonObject { ["problem"] = "Your game is still busy loading. Try again in a moment." }).ConfigureAwait(false);
            return;
        }

        if (request.Path.Split('/') is ["", "api", "duty", var picked, .. var pressed] && (request.Method, pressed) is ("GET", []) or ("POST", ["join" or "leave" or "open"]))
        {
            // As with teleporting, only the player's buttons on our own page can join or leave a queue or open the game's window.
            JsonObject? queue = null;
            try
            {
                queue = await (pressed switch
                {
                    [] => duties.DescribeAsync(picked, ct),
                    ["join"] => duties.JoinAsync(picked, ct),
                    ["leave"] => duties.LeaveAsync(ct),
                    _ => duties.OpenAsync(picked, ct),
                }).ConfigureAwait(false);
            }
            catch (TimeoutException)
            {
            }

            await response.JsonAsync(200, queue ?? new JsonObject { ["problem"] = "Your game is still busy loading. Try again in a moment." }).ConfigureAwait(false);
            return;
        }

        if (request.Method == "DELETE" && request.Path.Split('/') is ["", "api", "raid", "guides", var unwanted] && uint.TryParse(unwanted, NumberStyles.None, CultureInfo.InvariantCulture, out var duty))
        {
            guides.Delete(duty);
            await response.JsonAsync(200, new JsonObject()).ConfigureAwait(false);
            return;
        }

        if (request.Method is not ("GET" or "HEAD"))
            return;
        if (request.Path.StartsWith("/api/raid/", StringComparison.Ordinal))
        {
            await AnswerRaidModeAsync(request.Path.Split('/')[3..], response, ct).ConfigureAwait(false);
            return;
        }

        if (request.Path.StartsWith("/game/", StringComparison.Ordinal))
            await ServeGamePictureAsync(request, response).ConfigureAwait(false);
        else if ((chatStore.FindFile(request.Path) ?? portraits.FindFile(request.Path)) is { } file)
            await ServeChatFileAsync(file, response, ct).ConfigureAwait(false);
        else
            await ServeFileAsync(request.Path, response, ct).ConfigureAwait(false);
    }

    /// <summary>What a few tools that only read say about the character now, and how much is stored where.</summary>
    private async Task<string> DescribeReadingsAsync(CancellationToken ct)
    {
        if (options.Game is not { } game)
            return "";
        var texts = new List<string>();
        foreach (var tool in game.Tools.Where(tool => tool.Name is "ingame_get_situation" or "ingame_get_player" or "ingame_get_currency"))
            texts.Add($"{tool.Name}\n{(string?)JsonNode.Parse((await tool.Run([], ct).ConfigureAwait(false)).Text)?["text"]}");
        if (game.Organizer is { } organizer && await organizer.ReadStorageAsync(ct).ConfigureAwait(false) is { } storage)
        {
            texts.Add(string.Join('\n', storage.Places.Select(place => $"{place.Name}: {place.Items.Count} stacks, such as {string.Join(", ", place.Items.Take(place.Items.Count > 100 ? 6 : 100).Concat(place.Items.Where(item => item.Role is not null).Take(3)))}")
                .Concat(storage.Unknown.Select(place => $"Unknown: {place}"))));
        }

        if (await game.GetStandingsAsync([], ct).ConfigureAwait(false) is { } standings)
        {
            texts.Add(string.Join('\n', options.Files.Societies.Select(society => (society.Name, At: standings.Societies.GetValueOrDefault(society.Id))).Where(society => society.At.Rank > 0)
                .Select(society => $"{society.Name}: rank {society.At.Rank}, {options.Files.SocietyRanks[society.At.Rank - 1].Name}, {society.At.Points} reputation")));
        }

        return string.Join("\n\n", texts);
    }

    /// <summary>The player's goals, after what they pressed. With a problem next to them when that didn't work.</summary>
    private async Task<JsonObject> ChangeGoalsAsync(Request request, CancellationToken ct)
    {
        string? problem = null;
        try
        {
            try
            {
                if (request.Method == "POST")
                    await goals.PinAsync((uint?)request.Json()["item"], (string?)request.Json()["unlock"], (uint?)request.Json()["achievement"], ct).ConfigureAwait(false);
                else if (request.Method == "DELETE")
                    await goals.DropAsync(request.Path["/api/goals/".Length..], ct).ConfigureAwait(false);
            }
            catch (InvalidOperationException error)
            {
                problem = error.Message;
            }

            var now = await goals.DescribeAsync(ct).ConfigureAwait(false);
            if (problem is not null)
                now["problem"] = problem;
            return now;
        }
        catch (TimeoutException)
        {
            return new JsonObject { ["problem"] = "Your game is still busy loading. Try again in a moment." };
        }
    }

    /// <summary>Who the player is, for the card under the chats. Empty while no character is in the world.</summary>
    private async Task<JsonObject> DescribeCharacterAsync(CancellationToken ct)
    {
        JsonObject? state = null;
        try
        {
            if (options.Game is { } game)
                state = await game.GetRaidModeAsync(ct).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            // The game is loading. The page asks again and keeps the card meanwhile.
            return new JsonObject { ["loading"] = true };
        }

        if (state?["player"] is not { } player || (string?)player["name"] is not { } name)
            return [];
        var job = options.Files.FindJob((string?)player["job"] ?? "");
        var portrait = portraits.Find(name, (string?)player["homeWorld"] ?? (string?)player["world"] ?? "");
        return new JsonObject
        {
            ["name"] = name,
            ["job"] = (string?)player["job"],
            ["jobName"] = job?.Name,
            ["jobIcon"] = job is null ? null : $"/game/icon/{62_100 + job.Id}.png",
            ["role"] = job?.Role,
            ["level"] = (int?)player["level"],
            ["itemLevel"] = (int?)state["itemLevel"],
            ["world"] = (string?)player["world"],
            ["companyTag"] = (string?)player["companyTag"],
            ["location"] = (string?)state["session"]?["territory"],
            ["picture"] = portrait.Picture,
            ["page"] = portrait.Page,
            ["looking"] = portrait.Looking,
        };
    }

    /// <summary>
    /// /api/raid/duties and /api/raid/guides/{number} come with the plugin. /api/raid/now and /api/raid/unlocks read the
    /// running game, and are empty while no character is in the world.
    /// </summary>
    private async Task AnswerRaidModeAsync(string[] path, Response response, CancellationToken ct)
    {
        JsonNode? answer;
        switch (path)
        {
            case ["duties"]:
                answer = guides.DescribeDuties();
                break;
            case ["guides", var id]:
                answer = uint.TryParse(id, NumberStyles.None, CultureInfo.InvariantCulture, out var duty) ? guides.Find(duty) : null;
                if (answer is null)
                    return;
                break;
            case ["now" or "unlocks"]:
                try
                {
                    answer = options.Game is not { } game ? null
                        : path[0] == "now" ? await game.GetRaidModeAsync(ct).ConfigureAwait(false)
                        : await game.GetDutyUnlocksAsync(guides.Ids, ct).ConfigureAwait(false);
                }
                catch (TimeoutException)
                {
                    // The game is loading. The page asks again soon.
                    answer = null;
                }

                break;
            default:
                return;
        }

        await response.JsonAsync(200, answer ?? new JsonObject()).ConfigureAwait(false);
    }

    private async Task FinishSignInAsync(Request request, Response response, CancellationToken ct)
    {
        string? problem = null;
        var first = (await store.ReadAsync(ct).ConfigureAwait(false)).Accounts.Count == 0;
        try
        {
            await signIn.FinishAsync(request.Query, ct).ConfigureAwait(false);
            agent.ForgetModels();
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
    private async Task ChangeChatAsync(Request request, Response response, CancellationToken ct)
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
                    throw new BadRequestException(400, "Type something first, or add a file.");
                string? messageId = null;
                if (body["id"] is { } wanted)
                    messageId = Guid.TryParseExact($"{wanted}", "D", out var known) ? known.ToString() : throw new BadRequestException(400, "That is no ID for a message.");
                clock.Read(body["clock"]);
                var isSent = chats.Send(
                    id,
                    text,
                    uploads,
                    // Without a model the account's default answers.
                    (string?)body["model"] ?? "",
                    (string?)body["reasoning"] ?? "",
                    (bool?)body["steer"] == true,
                    messageId);
                if (!isSent)
                    throw new BadRequestException(400, "That file didn't open. Add it again, or try another one.");
                break;
            case ("POST", "stop"):
                await chats.StopAsync(id).ConfigureAwait(false);
                break;
            case ("POST", "sum-up"):
                try
                {
                    await chats.SumUpAsync(id, ct).ConfigureAwait(false);
                }
                catch (PlanException problem)
                {
                    await response.JsonAsync(502, Describe(problem)).ConfigureAwait(false);
                    return;
                }

                break;
            case ("POST", "retry"):
                if (request.Body.Length > 0)
                    clock.Read(request.Json()["clock"]);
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

    /// <summary>
    /// Files arrive as data URLs: data:image/png;base64,…
    /// A message that waits can also keep a file it has, by its address here. The chat knows which those are.
    /// </summary>
    private static IEnumerable<uint> ReadNumbers(string list) =>
        list.Split(',').Select(id => uint.TryParse(id, NumberStyles.None, CultureInfo.InvariantCulture, out var found) ? found : 0).Where(id => id > 0);

    private static Upload ReadUpload(JsonObject file)
    {
        var url = (string?)file["url"] ?? "";
        var comma = url.IndexOf(',');
        if (url.StartsWith("/files/", StringComparison.Ordinal))
            return new Upload("", "", [], url);
        try
        {
            if (url.StartsWith("data:", StringComparison.Ordinal) && comma > 0)
                return new Upload((string?)file["filename"] ?? "Attachment", (string?)file["mediaType"] ?? "", Convert.FromBase64String(url[(comma + 1)..]));
        }
        catch (FormatException)
        {
            // Handled below.
        }

        throw new BadRequestException(400, "That file didn't open. Add it again, or try another one.");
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

    /// <summary>Serves /game/icon/{number}.png, /game/duty/{number}.png, /game/zone/{number}.png, /game/map/{number}.png and /game/item-icon?name={name}.</summary>
    private async Task ServeGamePictureAsync(Request request, Response response)
    {
        var parts = request.Path.Split('/');
        var picture = parts switch
        {
            [_, _, "icon", var file] when ReadNumber(file) is { } id => options.Files.GetIcon(id),
            [_, _, "duty", var file] when ReadNumber(file) is { } id => options.Files.GetDutyPicture(id),
            [_, _, "zone", var file] when ReadNumber(file) is { } id => options.Files.GetZonePicture(id),
            [_, _, "map", var file] when ReadNumber(file) is { } id => options.Files.GetMap(id),
            [_, _, "item-icon"] when options.Files.FindItemIcon(request.Query.GetValueOrDefault("name") ?? "") is { } id => options.Files.GetIcon(id),
            _ => null,
        };
        if (picture is null)
            return;
        // The same picture until a game patch, so a day is short enough.
        response.Headers["Cache-Control"] = "private, max-age=86400";
        await response.BytesAsync(200, "image/png", picture).ConfigureAwait(false);

        static uint? ReadNumber(string file) =>
            file.EndsWith(".png", StringComparison.Ordinal) && uint.TryParse(file.AsSpan(0, file.Length - 4), NumberStyles.None, CultureInfo.InvariantCulture, out var id) ? id : null;
    }

    /// <summary>The icon with "DEV" over it, for the browser's tab and the page.</summary>
    private static byte[] AddDevBadge(byte[] icon) => Encoding.UTF8.GetBytes($"""
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
          <image href="data:image/png;base64,{Convert.ToBase64String(icon)}" width="64" height="64"/>
          <rect y="36" width="64" height="28" rx="6" fill="#d6248a"/>
          <text x="32" y="59" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="bold" fill="#fff">DEV</text>
        </svg>
        """);

    private async Task ServeFileAsync(string path, Response response, CancellationToken ct)
    {
        var file = Path.GetFullPath(Path.Combine(webRoot, path == "/" ? "index.html" : path.TrimStart('/')));
        if (!file.StartsWith(webRoot, StringComparison.Ordinal)
            || !ContentTypes.TryGetValue(Path.GetExtension(file), out var contentType)
            || !File.Exists(file))
            return;
        var content = await File.ReadAllBytesAsync(file, ct).ConfigureAwait(false);
        if (Variant.IsDev && path == "/")
            content = Encoding.UTF8.GetBytes(Encoding.UTF8.GetString(content).Replace("<title>Agent XIV</title>", $"<title>{Variant.Name}</title>", StringComparison.Ordinal));
        if (Variant.IsDev && path == "/favicon.png")
            (contentType, content) = (ContentTypes[".svg"], AddDevBadge(content));
        // Vite puts a hash in the name of everything under assets.
        response.Headers["Cache-Control"] = path.StartsWith("/assets/", StringComparison.Ordinal)
            ? "private, max-age=31536000, immutable"
            : "no-cache";
        await response.BytesAsync(200, contentType, content).ConfigureAwait(false);
    }
}
