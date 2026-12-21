using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game.Goals;

/// <summary>
/// What the player wants, how far they are and what they can do for it today. The AI or a button says what to count, and every number
/// comes from the running game.
/// </summary>
public sealed class GoalBook(GameFiles files, GoalStore store, UnlockTools unlocks, ItemCards cards, ILiveGame? game)
{
    /// <summary>More than these aren't goals anymore, and they stand next to the chats.</summary>
    public const int Most = 5;

    private const int LongestName = 60;
    private const int LongestHow = 160;
    private const string NotInGame = "Goals are kept for each character, so log in first.";

    /// <summary>Something was pinned or dropped.</summary>
    public event Action? Changed;

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "ingame_goals",
            "What the player wants and works towards, pinned next to their chats, with how far they are and what's left to do for it today: list, pin or drop. " +
            "Pin when they ask for it or say yes to it. First find out what it really takes, such as from get_item_sources or plan_unlock, because the game counts only the parts you give. " +
            "Each has a `card`: end with a link to it on a line of its own after pinning, or when they ask how far they are.",
            Schema.Object(
                Schema.Choice("action", null, "list", "pin", "drop").Required(),
                Schema.Text("name", "What they want, as the game calls it: a mount, a minion, an item or a job. Otherwise a few words, such as Trusted with the dwarves."),
                Schema.List("parts", "To pin: what has to come together, up to four.", Schema.Object(
                    Schema.Choice("kind", "item counts items and currencies. society is the rank with an Allied Society. level is a job's level. unlock is the quests left to a duty, job or quest. achievement is one, by its name or title.", "item", "society", "level", "unlock", "achievement").Required(),
                    Schema.Text("name", "The full name of the item, the society, the job, or what is unlocked.").Required(),
                    Schema.Integer("amount", "How many items, the rank from 1 to 8, or the level. The highest rank when left out."))),
                Schema.List("today", "To pin: which daily and weekly things bring them closer. Only those that really do.",
                    new JsonObject { ["type"] = "string", ["enum"] = new JsonArray([.. OpenTasks.Sources.Select(source => JsonValue.Create(source))]) }),
                Schema.Text("how", "To pin: what to do for it, in one short sentence.")),
            RunAsync),
    ];

    private async Task<ToolResult> RunAsync(JsonObject arguments, CancellationToken ct)
    {
        switch (arguments.Need("action"))
        {
            case "pin":
                var parts = new List<GoalPart>();
                foreach (var part in (arguments["parts"] as JsonArray ?? []).OfType<JsonObject>())
                    parts.Add(await FindPartAsync(part, ct).ConfigureAwait(false));
                var today = (arguments["today"] as JsonArray ?? []).Select(source => source?.ToString() ?? "").Where(OpenTasks.Sources.Contains);
                var pinned = await PinAsync(arguments.Need("name"), parts, today, arguments.Text("how"), ct).ConfigureAwait(false);
                var goal = (await DescribeAsync(ct).ConfigureAwait(false))["goals"]!.AsArray().OfType<JsonObject>().Single(one => (string?)one["id"] == pinned);
                if (files.FindThing((string)goal["name"]!) is null)
                    goal["note"] = "The game has nothing with exactly this name, so this counts as done when its parts are there. If it is a mount, a minion or an item, pin it again under its full name and drop this one.";
                return goal.ToJsonString();
            case "drop":
                var name = arguments.Need("name");
                var goals = await ReadGoalsAsync(ct).ConfigureAwait(false);
                if (goals.FirstOrDefault(goal => goal.Name.Equals(name, StringComparison.OrdinalIgnoreCase)) is not { } dropped)
                    throw new InvalidOperationException($"They have no goal called {name}. Theirs: {string.Join(", ", goals.Select(goal => goal.Name))}.");
                await DropAsync(dropped.Id, ct).ConfigureAwait(false);
                return $"{dropped.Name} isn't pinned anymore.";
            default:
                return (await DescribeAsync(ct).ConfigureAwait(false)).ToJsonString();
        }
    }

    /// <summary>The names from the model are matched with the game's, and what is kept are the game's own.</summary>
    private async Task<GoalPart> FindPartAsync(JsonObject part, CancellationToken ct)
    {
        var name = part.Need("name");
        switch (part.Need("kind"))
        {
            case "item":
                var item = files.FindItem(name) ?? throw new InvalidOperationException($"The game has no item called {name}.");
                return new(GoalKind.Item, item.Id, item.Name, part.Integer("amount", 1, 1, int.MaxValue), Icon(item.Icon));
            case "society":
                var society = files.Societies.FirstOrDefault(one => one.Name.Equals(name, StringComparison.OrdinalIgnoreCase))
                    ?? files.Societies.FirstOrDefault(one => one.Name.Contains(name, StringComparison.OrdinalIgnoreCase) || name.Contains(one.Name, StringComparison.OrdinalIgnoreCase))
                    ?? throw new InvalidOperationException($"There is no society called {name}. These are: {string.Join(", ", files.Societies.Select(one => one.Name))}.");
                return new(GoalKind.Society, society.Id, society.Name, part.Integer("amount", society.HighestRank, 1, society.HighestRank), Icon(society.Icon));
            case "level":
                var job = files.FindJob(name) ?? throw new InvalidOperationException($"There is no job called {name}.");
                return new(GoalKind.Level, job.Id, job.Name, part.Integer("amount", files.HighestLevel, 1, files.HighestLevel), Icon(62_100 + job.Id));
            case "achievement":
                return await FindAchievementAsync(files.FindAchievement(name) ?? throw new InvalidOperationException($"There is no achievement or title called {name}."), ct).ConfigureAwait(false);
            default:
                var plan = await unlocks.PlanAsync(name, ct).ConfigureAwait(false);
                if ((string?)plan["card"] is not { } address)
                    throw new InvalidOperationException($"{plan["problem"]} {plan["next"]} {plan["closest"]?.ToJsonString()}".Trim());
                return await FindUnlockAsync(address["/unlock/".Length..], ct).ConfigureAwait(false);
        }
    }

    private async Task<GoalPart> FindAchievementAsync(AchievementMatch achievement, CancellationToken ct)
    {
        if (game is null || (await game.GetAchievementsAsync([achievement.Id], ct).ConfigureAwait(false))?.Complete?.Contains(achievement.Id) == true)
            throw new InvalidOperationException(game is null ? NotInGame : $"They already have {achievement.Name}.");
        var need = (await game.GetAchievementProgressAsync([achievement.Id], ct).ConfigureAwait(false)).TryGetValue(achievement.Id, out var progress) ? progress.Need : 1;
        return new(GoalKind.Achievement, achievement.Id, achievement.Name, need, Icon(achievement.Icon));
    }

    /// <param name="what">As in the address of its card: "duty/281".</param>
    private async Task<GoalPart> FindUnlockAsync(string what, CancellationToken ct)
    {
        if (what.Split('/') is not [var word, var number] || !Enum.TryParse<UnlockKind>(word, ignoreCase: true, out var kind) || !uint.TryParse(number, NumberStyles.None, CultureInfo.InvariantCulture, out var id))
            throw new InvalidOperationException("The game has nothing like that to unlock.");
        var card = await unlocks.DescribeAsync(kind, id, ct).ConfigureAwait(false);
        if ((string?)card["name"] is not { } name)
            throw new InvalidOperationException((string?)card["problem"] ?? NotInGame);
        if (card.ContainsKey("isOpen"))
            throw new InvalidOperationException("They have already unlocked it.");
        return new(GoalKind.Unlock, id, name, CountSteps(card), (string?)card["picture"], kind);
    }

    private static long CountSteps(JsonObject card) => ItemTools.List(card["steps"]).Sum(step => (long?)step!["count"] ?? 1);

    /// <summary>The player pressed the button on a card. An item takes what its best offer costs, or itself.</summary>
    public async Task PinAsync(uint? item, string? unlock, uint? achievement, CancellationToken ct)
    {
        if (achievement is { } one)
        {
            var match = files.FindAchievement(one) ?? throw new InvalidOperationException("The game has no such achievement.");
            await PinAsync(match.Name, [await FindAchievementAsync(match, ct).ConfigureAwait(false)], [], match.Text, ct).ConfigureAwait(false);
            return;
        }

        if (unlock is not null)
        {
            var part = await FindUnlockAsync(unlock, ct).ConfigureAwait(false);
            await PinAsync(part.Name, [part], [], null, ct).ConfigureAwait(false);
            return;
        }

        if (item is not { } id || files.FindItem(id) is not { } wanted)
            throw new InvalidOperationException("The game has no such item.");
        var ways = ItemTools.List((await cards.DescribeAsync(id, ct).ConfigureAwait(false))["ways"]).OfType<JsonObject>().ToArray();
        // Of several prices, the one that they have most of already.
        var way = ways.Where(one => (string?)one["how"] is "gil" or "exchange" && one["by"] is not null && ItemTools.List(one["costs"]).Count > 0)
            .MaxBy(one => ItemTools.List(one["costs"]).Average(cost => Math.Min(1, (ItemTools.Number(cost!["have"]) ?? 0) / Math.Max(1, ItemTools.Number(cost["amount"]) ?? 1)))) ?? ways.FirstOrDefault();
        var costs = (string?)way?["how"] is "gil" or "exchange" ? ItemTools.List(way["costs"]).OfType<JsonObject>() : [];
        GoalPart[] parts = [.. costs.Select(cost => files.FindItem((string?)cost["name"] ?? "") is { } price ? new GoalPart(GoalKind.Item, price.Id, price.Name, (long)(ItemTools.Number(cost["amount"]) ?? 1), Icon(price.Icon)) : null).OfType<GoalPart>()];
        var how = ((string?)way?["how"], (string?)way?["by"]) switch
        {
            ("gil" or "exchange", { } by) => $"{by}{((string?)way!["place"]?["zone"] is { } zone ? $" in {zone}" : "")} has it.",
            ("duty", { } by) => $"It comes from {by}.",
            ("quest", { } by) => $"The quest {by} gives it.",
            ("craft", { } by) => $"{by} can make it.",
            _ => null,
        };
        await PinAsync(wanted.Name, parts.Length > 0 ? parts : [new(GoalKind.Item, wanted.Id, wanted.Name, 1, Icon(wanted.Icon))], [], how, ct).ConfigureAwait(false);
    }

    private async Task<string> PinAsync(string name, IReadOnlyList<GoalPart> parts, IEnumerable<string> today, string? how, CancellationToken ct)
    {
        if (parts.Count is 0 or > 4)
            throw new InvalidOperationException("Give one to four parts, so that the game has something to count.");
        var thing = files.FindThing(name);
        if (game is null || await game.GetStandingsAsync(thing is null ? [] : [thing], ct).ConfigureAwait(false) is not { } now)
            throw new InvalidOperationException(NotInGame);
        // Several of an item are a goal too.
        if (thing is not null && now.Owned.Contains(thing) && !parts.Any(part => part.Kind == GoalKind.Item && part.Id == thing.Id && part.Need > 1))
            throw new InvalidOperationException($"They already have {thing.Name}.");

        var title = Shorten(thing?.Name ?? name, LongestName);
        var id = Guid.NewGuid().ToString("N")[..8];
        var picture = thing is null ? parts.Select(part => part.Picture).FirstOrDefault(one => one is not null) : Icon(thing.Icon);
        string[] sources = [.. today.Concat(parts.SelectMany(part => part.Kind switch
        {
            GoalKind.Society => [OpenTasks.AlliedQuestsSource],
            GoalKind.Item => files.FindSources(part.Id),
            _ => Array.Empty<string>(),
        })).Distinct()];
        store.Change(now.Character, goals =>
        {
            if (goals.Any(goal => goal.Name.Equals(title, StringComparison.OrdinalIgnoreCase)))
                goals = [.. goals.Where(goal => !goal.Name.Equals(title, StringComparison.OrdinalIgnoreCase))];
            if (goals.Count >= Most)
                throw new InvalidOperationException($"There is room for {Most} goals. Drop one of these first: {string.Join(", ", goals.Select(goal => goal.Name))}.");
            return [.. goals, new Goal(id, title, picture, thing, parts, sources, how is null ? null : Shorten(how, LongestHow), DateTimeOffset.UtcNow)];
        });
        Changed?.Invoke();
        return id;
    }

    public async Task DropAsync(string id, CancellationToken ct)
    {
        if (game is null || await game.GetStandingsAsync([], ct).ConfigureAwait(false) is not { } now)
            throw new InvalidOperationException(NotInGame);
        store.Change(now.Character, goals => [.. goals.Where(goal => goal.Id != id)]);
        Changed?.Invoke();
    }

    private async Task<IReadOnlyList<Goal>> ReadGoalsAsync(CancellationToken ct) =>
        game is not null && await game.GetStandingsAsync([], ct).ConfigureAwait(false) is { } now ? store.Read(now.Character) : throw new InvalidOperationException(NotInGame);

    /// <summary>One line for the note that comes with every message, or null without goals.</summary>
    public async Task<string?> SummarizeAsync(CancellationToken ct)
    {
        var goals = ItemTools.List((await DescribeAsync(ct).ConfigureAwait(false))["goals"]).OfType<JsonObject>().ToArray();
        return goals.Length == 0 ? null : $"Goals they pinned: {string.Join(", ", goals.Select(goal => $"{goal["name"]} ({(goal.ContainsKey("isDone") ? "done, they have it now" : $"{goal["percent"]}%")})"))}.";
    }

    /// <summary>Every goal, how far it is and what is left for it today. For the page and for the AI.</summary>
    public async Task<JsonObject> DescribeAsync(CancellationToken ct)
    {
        if (game is null || await game.GetStandingsAsync([], ct).ConfigureAwait(false) is not { } me)
            return new JsonObject { ["problem"] = NotInGame };
        var goals = store.Read(me.Character);
        if (goals.Count == 0)
            return new JsonObject { ["goals"] = new JsonArray() };

        var standings = await game.GetStandingsAsync([.. goals.Select(goal => goal.Thing).OfType<GameThing>().Distinct()], ct).ConfigureAwait(false) ?? me;
        var tasks = await game.GetOpenTasksAsync(ct).ConfigureAwait(false);
        var parts = goals.SelectMany(goal => goal.Parts).ToArray();
        uint[] items = [.. parts.Where(part => part.Kind == GoalKind.Item).Select(part => part.Id).Distinct()];
        var have = await Holdings.ReadAsync(game, items, ct).ConfigureAwait(false);
        uint[] achievements = [.. parts.Where(part => part.Kind == GoalKind.Achievement).Select(part => part.Id).Distinct()];
        var complete = achievements.Length > 0 ? (await game.GetAchievementsAsync(achievements, ct).ConfigureAwait(false))?.Complete : null;
        var progress = achievements.Length > 0 ? await game.GetAchievementProgressAsync([.. achievements.Where(id => complete?.Contains(id) != true)], ct).ConfigureAwait(false) : null;
        var levels = parts.Any(part => part.Kind == GoalKind.Level) ? (await game.GetJourneyAsync([], [], ct).ConfigureAwait(false))?.Levels : null;

        var described = new JsonArray();
        foreach (var goal in goals)
        {
            var steps = new List<(GoalPart Part, double Done, string Text)>();
            foreach (var part in goal.Parts)
                steps.Add(await MeasureAsync(part).ConfigureAwait(false));
            var isThere = steps.All(step => step.Done >= 1);
            // A mount is done when they have it. A job, or five of an item, when the parts are there.
            var isDone = goal.Thing is null or { Kind: ThingKind.Job } || goal.Parts.Any(part => part.Kind == GoalKind.Item && goal.Thing is { Kind: ThingKind.Item } && part.Id == goal.Thing.Id)
                ? isThere : standings.Owned.Contains(goal.Thing);
            described.Add(ItemTools.Tidy(new JsonObject
            {
                ["id"] = goal.Id,
                ["card"] = $"/goal/{goal.Id}",
                ["name"] = goal.Name,
                ["picture"] = goal.Picture,
                ["percent"] = isDone ? 100 : (int)(steps.Average(step => step.Done) * 100),
                ["isDone"] = isDone ? true : null,
                // Everything has come together, and they only have to go and get it.
                ["isReady"] = !isDone && isThere ? true : null,
                ["how"] = goal.How,
                ["parts"] = new JsonArray([.. steps.Select(step => ItemTools.Tidy(new JsonObject
                {
                    ["name"] = step.Part.Name,
                    ["picture"] = step.Part.Picture,
                    ["percent"] = (int)(step.Done * 100),
                    ["text"] = step.Text,
                }))]),
                ["today"] = isThere || isDone || tasks is null ? null : new JsonArray([.. goal.Today.Select(source => tasks.Find(source, DateTimeOffset.UtcNow)).OfType<(string Text, bool IsDone)>().OrderBy(task => task.IsDone)
                    .Select(task => ItemTools.Tidy(new JsonObject { ["text"] = task.Text, ["isDone"] = task.IsDone ? true : null }))]),
            }));
        }

        return new JsonObject { ["goals"] = described };

        async Task<(GoalPart, double, string)> MeasureAsync(GoalPart part)
        {
            switch (part.Kind)
            {
                case GoalKind.Item:
                    var count = have(part.Id);
                    return (part, Share(count, part.Need), $"{Math.Min(count, part.Need):N0} of {part.Need:N0}");
                case GoalKind.Society:
                    var (rank, points) = standings.Societies.GetValueOrDefault(part.Id);
                    var ranks = files.SocietyRanks;
                    if (rank >= part.Need)
                        return (part, 1, ranks[(int)part.Need - 1].Name);
                    var total = ranks.Take((int)part.Need - 1).Sum(one => one.Needs);
                    return rank == 0 ? (part, 0, "Not unlocked yet") : (part, Share(ranks.Take(rank - 1).Sum(one => one.Needs) + points, total),
                        $"{ranks[rank - 1].Name}, {points:N0} of {ranks[rank - 1].Needs:N0}{(part.Need > rank + 1 ? $", on the way to {ranks[(int)part.Need - 1].Name}" : $" to {ranks[rank].Name}")}");
                case GoalKind.Level:
                    var level = levels?.GetValueOrDefault(part.Id) ?? 0;
                    return (part, Share(level, part.Need), $"Level {level} of {part.Need}");
                case GoalKind.Achievement:
                    return complete?.Contains(part.Id) == true ? (part, 1, "Complete")
                        : progress?.TryGetValue(part.Id, out var at) == true ? (part, Share(at.Have, at.Need), $"{at.Have:N0} of {at.Need:N0}") : (part, 0, "Can’t be read right now");
                default:
                    var card = await unlocks.DescribeAsync(part.Opens!.Value, part.Id, ct).ConfigureAwait(false);
                    var left = card.ContainsKey("isOpen") ? 0 : CountSteps(card);
                    return card.ContainsKey("problem") ? (part, 0, "Can’t be read right now")
                        : (part, left == 0 ? 1 : Share(Math.Max(0, part.Need - left), part.Need), left == 0 ? "Unlocked" : $"{left} {(left == 1 ? "step" : "steps")} left{DescribeNext(card)}");
            }
        }

        static double Share(double have, double need) => need <= 0 ? 1 : Math.Clamp(have / need, 0, 1);
    }

    private static string DescribeNext(JsonObject card) => ItemTools.List(card["steps"]).FirstOrDefault() is JsonObject next && (string?)next["name"] is { } name
        ? $", next: {name}{((string?)next["place"]?["zone"] is { } zone ? $" in {zone}" : "")}" : "";

    private static string? Icon(uint icon) => icon > 0 ? $"/game/icon/{icon}.png" : null;

    private static string Shorten(string text, int longest)
    {
        var line = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        return line.Length <= longest ? line : $"{line[..(longest - 1)].TrimEnd()}…";
    }
}
