using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game.Reminders;

/// <summary>
/// What the player waits for. The AI says what it is, and this works out when that is, watches for it and says so. The words come from here,
/// apart from those of a plain reminder at a time, which are the player's own.
/// </summary>
/// <param name="hasPhone">Whether XIV ntfy is there to reach their phone.</param>
public sealed class ReminderBook(GameFiles files, ReminderStore store, PlayerClock clock, ILiveGame? game, Func<bool>? hasPhone = null)
{
    public const int Most = 10;

    private const int LongestWords = 80;
    private const string NotInGame = "Log in first: this one is about your character.";
    /// <summary>The summoning bell on the game's map.</summary>
    private const uint BellIcon = 60_425;

    /// <summary>What only the game knows is looked at this often.</summary>
    private static readonly TimeSpan LookEvery = TimeSpan.FromSeconds(15);

    /// <summary>How long one that has come stays on the page, unless it is still up then.</summary>
    private static readonly TimeSpan StaysFor = TimeSpan.FromHours(1);

    /// <summary>Later than this it is worth saying when it was.</summary>
    private static readonly TimeSpan Late = TimeSpan.FromMinutes(2);

    private readonly Occasions occasions = new(files, clock);
    private DateTimeOffset lastLook;

    /// <summary>One was added, taken away or came true.</summary>
    public event Action? Changed;

    /// <summary>It is time, and what to say is in it.</summary>
    public event Action<Reminder>? Due;

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "tell_me_when",
            "Tells the player when something they wait for is there, in the game, on this page and on their phone when they have XIV ntfy: add, list or drop. Use it for \"tell me when\" and \"remind me\". " +
            "It works out the time itself, so look nothing up first. Each has a `card`: end with a link to it on a line of its own after adding one, and leave out the time and place, which the card has.",
            Schema.Object(
                Schema.Choice("action", null, "add", "list", "drop").Required(),
                Schema.Choice("about", "time is any moment on their clock. event is a reset, a GATE, Fashion Report, the Jumbo Cactpot or another fixed time. weather is one in a zone. "
                    + "catch is a fish that bites or an item that can be gathered. boat is ocean fishing. retainers, voyages and squadron are back. items is when they have enough of an item or currency. level is a job's level.",
                    "time", "event", "weather", "catch", "boat", "retainers", "voyages", "squadron", "items", "level"),
                Schema.Text("name", "The event, weather, item or job. For time, what to say then, in a few words. For a boat, a stop, route or time of day, or nothing for any. For retainers, one of them, or nothing for all. To drop: its name from the list."),
                Schema.Text("place", "For weather: the zone."),
                Schema.Text("at", "For time: 20:00 for the next time it is that, or 2026-12-16 20:00."),
                Schema.Integer("amount", "For items and level: how many, or which level."),
                Schema.Integer("minutesBefore", "To hear about it that long before. Use 5 when they have to get there first, such as for a fish or a boat."),
                Schema.Flag("everyTime", "They want to hear about every one from now on, and not only the next.")),
            RunAsync),
    ];

    private async Task<ToolResult> RunAsync(JsonObject arguments, CancellationToken ct)
    {
        switch (arguments.Need("action"))
        {
            case "add":
                var id = await AddAsync(arguments, DateTimeOffset.UtcNow, ct).ConfigureAwait(false);
                var added = (await DescribeAsync(ct).ConfigureAwait(false))["reminders"]!.AsArray().OfType<JsonObject>().Single(one => (string?)one["id"] == id);
                added["tellsThem"] = hasPhone?.Invoke() == true ? "In the game's chat and on this page. On their phone too while the game is in the background." : "In the game's chat and on this page.";
                return ForModel(added).ToJsonString();
            case "drop":
                var name = arguments.Need("name");
                if (store.Read().FirstOrDefault(one => one.Name.Equals(name, StringComparison.OrdinalIgnoreCase)) is not { } dropped)
                    throw new InvalidOperationException($"They wait for nothing called {name}. They wait for: {string.Join(", ", store.Read().Select(one => one.Name).DefaultIfEmpty("nothing"))}.");
                Drop(dropped.Id);
                return $"They won't hear about {dropped.Name}.";
            default:
                var all = await DescribeAsync(ct).ConfigureAwait(false);
                foreach (var one in all["reminders"]!.AsArray().OfType<JsonObject>())
                    ForModel(one);
                return all.ToJsonString();
        }
    }

    /// <summary>The names from the model are matched with the game's, and what is kept are the game's own.</summary>
    internal async Task<string> AddAsync(JsonObject arguments, DateTimeOffset now, CancellationToken ct)
    {
        var kind = Enum.TryParse<ReminderKind>(arguments.Need("about"), ignoreCase: true, out var asked) ? asked : throw new ArgumentException("\"about\" must be one of the choices.");
        var name = arguments.Text("name") ?? "";
        var before = arguments.Integer("minutesBefore", 0, 0, 120);
        var every = arguments.Flag("everyTime");
        var reminder = new Reminder(Guid.NewGuid().ToString("N")[..8], kind, "", 0, 0, "", 0, before, every, null, null);
        switch (kind)
        {
            case ReminderKind.Time:
                var at = arguments.Need("at");
                if (clock.Parse(at, now) is not { } moment)
                    throw new InvalidOperationException($"\"{at}\" isn't a time. Write it as 2026-12-16 20:00 or 20:00.");
                if (moment < now.AddMinutes(-1))
                    throw new InvalidOperationException("That is over.");
                if (every && at.Trim().Length > 8)
                    throw new InvalidOperationException("A date comes only once. For every day, give only the hour.");
                reminder = reminder with { Name = Shorten(arguments.Need("name")), Words = at.Trim(), Next = new(moment, moment) };
                break;
            case ReminderKind.Event:
                var region = await FindRegionAsync(ct).ConfigureAwait(false);
                if (Occasions.FindEvents(arguments.Need("name"), region) is not [var time, ..])
                    throw new InvalidOperationException($"No fixed time is called \"{name}\". These are: {string.Join(", ", FixedTimes.All.Append(FixedTimes.FindJumboCactpot(region)).OfType<FixedTimes.FixedTime>().Select(one => one.Name).Distinct())}.");
                reminder = reminder with { Name = time.Name, Words = time.Name, Thing = region ?? 0 };
                break;
            case ReminderKind.Weather:
                var zone = files.Almanac.FindZone(arguments.Need("place")) ?? throw new InvalidOperationException($"There is no forecast for \"{arguments.Text("place")}\".");
                var chance = zone.Chances.FirstOrDefault(one => one.Name.Equals(arguments.Need("name"), StringComparison.OrdinalIgnoreCase))
                    ?? throw new InvalidOperationException($"{zone.Name} never has \"{name}\". It has: {string.Join(", ", zone.Chances.Select(one => one.Name).Distinct())}.");
                reminder = reminder with { Name = $"{chance.Name} in {zone.Name}", Icon = chance.Icon, Words = chance.Name, Thing = zone.Territory };
                break;
            case ReminderKind.Catch:
                var item = TimeTools.FindCaught(files, arguments.Need("name"), out var problem) ?? throw new InvalidOperationException(problem);
                if (TimeTools.FindStops(files.Almanac, item.Id) is { Count: > 0 } stops)
                    throw new InvalidOperationException($"{item.Name} is only caught from the ocean fishing boats, at {string.Join(" and ", stops)}. Use about boat with that stop.");
                if (!occasions.Find(kind, item.Id, "", now).Any())
                    throw new InvalidOperationException($"No time is known for {item.Name}: get_catch_times says whether it is there all day, needs something that isn't known for sure, or isn't gathered at all.");
                reminder = reminder with { Name = item.Name, Icon = item.Icon, Thing = item.Id };
                break;
            case ReminderKind.Boat:
                if (!occasions.Find(kind, 0, name, now).Any())
                    throw new InvalidOperationException($"No boat matches \"{name}\". get_schedule has their routes, stops and times of day.");
                reminder = reminder with { Name = name.Length == 0 ? "Ocean fishing" : $"Ocean fishing, {Shorten(name)}", Words = name };
                break;
            case ReminderKind.Retainers or ReminderKind.Voyages or ReminderKind.Squadron:
                var (character, tasks) = (await FindCharacterAsync(ct).ConfigureAwait(false), await game!.GetOpenTasksAsync(ct).ConfigureAwait(false));
                var errands = FindErrands(kind, "", tasks) ?? throw new InvalidOperationException(kind == ReminderKind.Voyages
                    ? "The voyages aren't known yet. They can open the Estate side of Timers once, and then ask again." : "The game doesn't know that yet. For retainers, they can use a summoning bell once and ask again.");
                var one = kind == ReminderKind.Retainers && name.Length > 0 ? errands.FirstOrDefault(errand => errand.Name.Equals(name, StringComparison.OrdinalIgnoreCase))
                    ?? throw new InvalidOperationException($"They have no retainer called {name}. Theirs: {string.Join(", ", errands.Select(errand => errand.Name))}.") : null;
                var back = FindBack(one is null ? errands : [one], now);
                if (back is null && !every)
                    throw new InvalidOperationException($"Nobody is away right now: {(errands.Any(errand => errand.Back <= now) ? "they're back already" : "nothing is under way")}. Say that instead.");
                reminder = reminder with
                {
                    Character = character, Words = one?.Name ?? "", Next = back, Icon = kind == ReminderKind.Retainers ? BellIcon : 0,
                    Name = kind switch { ReminderKind.Voyages => "Company voyages", ReminderKind.Squadron => "Squadron mission", _ => one?.Name ?? "Your retainers" },
                };
                break;
            case ReminderKind.Items:
                var wanted = files.FindItem(arguments.Need("name")) ?? throw new InvalidOperationException($"The game has no item called {name}.");
                reminder = reminder with { Character = await FindCharacterAsync(ct).ConfigureAwait(false), Thing = wanted.Id, Amount = arguments.Integer("amount", 1, 1, int.MaxValue), Icon = wanted.Icon, EveryTime = false, MinutesBefore = 0 };
                reminder = reminder with { Name = reminder.Amount == 1 ? wanted.Name : $"{reminder.Amount:N0} × {wanted.Name}" };
                break;
            case ReminderKind.Level:
                var job = files.FindJob(arguments.Need("name")) ?? throw new InvalidOperationException($"There is no job called {name}.");
                reminder = reminder with { Character = await FindCharacterAsync(ct).ConfigureAwait(false), Thing = job.Id, Amount = arguments.Integer("amount", files.HighestLevel, 1, files.HighestLevel), Icon = 62_100 + job.Id, EveryTime = false, MinutesBefore = 0 };
                reminder = reminder with { Name = $"{job.Name} {reminder.Amount}" };
                break;
        }

        if (kind is ReminderKind.Items or ReminderKind.Level && await CountAsync(reminder, ct).ConfigureAwait(false) is { } have && have >= reminder.Amount)
            throw new InvalidOperationException($"They're there already: {(kind == ReminderKind.Items ? $"they have {have:N0}" : $"level {have}")}. Say that instead.");
        if (kind is ReminderKind.Event or ReminderKind.Weather or ReminderKind.Catch or ReminderKind.Boat)
        {
            var first = occasions.Find(kind, reminder.Thing, reminder.Words, now).Cast<Window?>().FirstOrDefault()
                ?? throw new InvalidOperationException($"{reminder.Name} doesn't come in the next {TimeTools.Ahead.Days} days.");
            if (first.Start <= now && !every)
                throw new InvalidOperationException($"{reminder.Name} is up right now, until {clock.Describe(first.End, now)}. Say that instead. With everyTime they hear about the next ones.");
            reminder = reminder with { Next = first.Start > now ? first : FindNext(reminder, first, now) };
        }

        store.Change(all =>
        {
            // The same again is a change of mind.
            Reminder[] others = [.. all.Where(other => !(other.Kind == reminder.Kind && other.Name.Equals(reminder.Name, StringComparison.OrdinalIgnoreCase)))];
            if (others.Count(other => !other.IsOver) >= Most)
                throw new InvalidOperationException($"There is room for {Most}. Drop one of these first: {string.Join(", ", others.Where(other => !other.IsOver).Select(other => other.Name))}.");
            return [.. others, reminder];
        });
        Changed?.Invoke();
        return reminder.Id;
    }

    public void Drop(string id)
    {
        store.Change(all => [.. all.Where(one => one.Id != id)]);
        Changed?.Invoke();
    }

    /// <summary>Says what is due, and works out when the next one is. Somebody has to call this all the time.</summary>
    public async Task CheckAsync(DateTimeOffset now, CancellationToken ct)
    {
        var all = store.Read();
        if (all.Count == 0)
            return;
        var due = new List<(Reminder Before, Reminder After)>();
        if (now - lastLook >= LookEvery && all.Any(one => one is { Character: not null, IsOver: false }))
        {
            lastLook = now;
            foreach (var one in all.Where(one => one is { Character: not null, IsOver: false }))
            {
                if (await LookAsync(one, now, ct).ConfigureAwait(false) is { } seen && seen != one)
                    due.Add((one, seen));
            }
        }

        var news = new List<Reminder>();
        var next = store.Read().Select(one => due.FirstOrDefault(pair => pair.Before == one).After ?? one).Select(one => Check(one, now, news)).OfType<Reminder>().ToArray();
        if (next.SequenceEqual(store.Read()))
            return;
        // Something can have been added or dropped meanwhile.
        store.Change(current => [.. current.Select(one => next.FirstOrDefault(other => other.Id == one.Id) ?? (all.Any(known => known.Id == one.Id) ? null : one)).OfType<Reminder>()]);
        Changed?.Invoke();
        foreach (var one in news)
            Due?.Invoke(one);
    }

    /// <summary>Null when it has been on the page for long enough.</summary>
    private Reminder? Check(Reminder one, DateTimeOffset now, List<Reminder> news)
    {
        if (one.IsOver)
            return now > one.ToldAt + StaysFor && !(one.Next?.End > now) ? null : one;
        if (one.Next is not { } next || now < next.Start.AddMinutes(-one.MinutesBefore))
            return one;
        // The game was off, and what they waited for has come and gone. There will be another.
        if (next.End > next.Start && now >= next.End)
            return one with { Next = FindNext(one, next, now) };
        var told = one with { ToldAt = now, Told = Say(one, next, now) };
        news.Add(told);
        return one.EveryTime ? told with { Next = FindNext(one, next, now) } : told;
    }

    /// <summary>The one after this, or null when only the game knows.</summary>
    private Window? FindNext(Reminder one, Window last, DateTimeOffset now) =>
        occasions.Find(one.Kind, one.Thing, one.Words, last.End > last.Start ? last.End : (last.Start > now ? last.Start : now).AddSeconds(1)).Cast<Window?>().FirstOrDefault(window => window!.Value.Start > last.Start && window.Value.End >= now);

    /// <summary>What the running game says about it now. Null when it can't say.</summary>
    private async Task<Reminder?> LookAsync(Reminder one, DateTimeOffset now, CancellationToken ct)
    {
        if (game is null || await game.GetStandingsAsync([], ct).ConfigureAwait(false) is not { } me || me.Character != one.Character)
            return null;
        if (one.Kind is ReminderKind.Items or ReminderKind.Level)
            return await CountAsync(one, ct).ConfigureAwait(false) >= one.Amount ? one with { Next = new(now, now) } : one;
        if (FindErrands(one.Kind, one.Words, await game.GetOpenTasksAsync(ct).ConfigureAwait(false)) is not { } errands)
            return null;
        // Somebody who is back stays the reason to say so, until that was said.
        if (FindBack(errands, now) is not { } back)
            return one.Next?.Start > now ? one with { Next = null } : one;
        var isSaid = one.ToldAt is { } told && back.Start <= told.AddMinutes(one.MinutesBefore + 1);
        return isSaid ? one : one with { Next = back };
    }

    private async Task<long?> CountAsync(Reminder one, CancellationToken ct) => one.Kind == ReminderKind.Items
        ? (await game!.GetBelongingsAsync([one.Thing], ct).ConfigureAwait(false))?.Have.GetValueOrDefault(one.Thing)
        : (await game!.GetJourneyAsync([], [], ct).ConfigureAwait(false))?.Levels.GetValueOrDefault(one.Thing);

    private static IReadOnlyList<OpenTasks.Errand>? FindErrands(ReminderKind kind, string whose, OpenTasks? tasks) => kind switch
    {
        ReminderKind.Retainers => tasks?.Retainers?.Where(one => whose.Length == 0 || one.Name == whose).ToArray(),
        ReminderKind.Voyages => tasks?.Voyages,
        ReminderKind.Squadron => tasks?.Squadron is { } squad ? [new("The squadron", squad.Mission)] : null,
        _ => null,
    };

    /// <summary>When the last of them is back, or null when nobody is away.</summary>
    private static Window? FindBack(IReadOnlyList<OpenTasks.Errand> errands, DateTimeOffset now) =>
        errands.Where(errand => errand.Back > now).Max(errand => errand.Back) is { } back ? new(back, back) : null;

    private async Task<ulong> FindCharacterAsync(CancellationToken ct) =>
        game is not null && await game.GetStandingsAsync([], ct).ConfigureAwait(false) is { } me ? me.Character : throw new InvalidOperationException(NotInGame);

    private async Task<uint?> FindRegionAsync(CancellationToken ct) =>
        game is not null && (string?)(await game.GetRaidModeAsync(ct).ConfigureAwait(false))?["player"]?["world"] is { } world ? files.FindRegion(world)?.Id : null;

    private string Say(Reminder one, Window next, DateTimeOffset now)
    {
        var until = next.End > next.Start ? $", until {clock.DescribeTime(next.End)}" : "";
        var minutes = (int)Math.Ceiling((next.Start - now).TotalMinutes);
        var when = minutes > 0 ? $"in {minutes} min" : "now";
        var spot = FindPlace(one) is { } place ? $" at {place.Spot} in {place.Zone}" : "";
        var late = now - next.Start > Late && next.End == next.Start && one.Kind is ReminderKind.Time or ReminderKind.Event ? $" That was at {clock.DescribeTime(next.Start)}." : "";
        return one.Kind switch
        {
            ReminderKind.Time => $"{one.Name}{(minutes > 0 ? $" ({when})" : "")}{(late.Length > 0 ? $".{late}" : "")}",
            ReminderKind.Event => $"{one.Name}: {(late.Length > 0 ? $"it’s over.{late}" : $"{when}{until}.")}",
            ReminderKind.Weather => $"{one.Name} {when}{until}.",
            ReminderKind.Catch => $"{one.Name} {(occasions.FindNode(one.Thing) is null ? "bites" : "can be gathered")} {when}{spot}{until}.",
            ReminderKind.Boat => $"{one.Name}: boarding {when}{until}.",
            ReminderKind.Retainers => minutes > 0 ? $"{(one.Words.Length > 0 ? one.Name : "All your retainers")} will be back {when}." : one.Words.Length > 0 ? $"{one.Name} is back." : "All your retainers are back.",
            ReminderKind.Voyages => minutes > 0 ? $"The last of your company’s voyages is back {when}." : "All of your company’s voyages are back.",
            ReminderKind.Squadron => minutes > 0 ? $"Your squadron is back {when}." : "Your squadron is back from its mission.",
            ReminderKind.Items => $"You have {(one.Amount == 1 ? "" : $"{one.Amount:N0} ")}{files.FindItem(one.Thing)?.Name} now.",
            _ => $"Your {one.Name[..one.Name.LastIndexOf(' ')]} is level {one.Amount} now.",
        };
    }

    private (string Spot, string Zone, double X, double Y)? FindPlace(Reminder one) => one.Kind != ReminderKind.Catch ? null
        : occasions.FindNode(one.Thing) is { } node ? (node.Spot, node.Zone, node.X, node.Y)
        : TimeTools.FindSpot(files.Almanac, one.Thing) is { } spot ? (spot.Spot, spot.Zone, spot.X, spot.Y) : null;

    /// <summary>One line for the note that comes with every message, or null without any.</summary>
    public string? Summarize(DateTimeOffset now) => store.Read().Where(one => !one.IsOver).ToArray() is { Length: > 0 } waiting
        ? $"You'll tell them about: {string.Join("; ", waiting.Select(one => $"{one.Name}{(one.EveryTime ? ", every time" : "")}{(one.Next is { } next && one.Kind is not (ReminderKind.Items or ReminderKind.Level) ? $", {clock.Describe(next.Start, now)}" : "")}"))}." : null;

    /// <summary>Everything they wait for, the next one first. For the page and for the AI.</summary>
    public async Task<JsonObject> DescribeAsync(CancellationToken ct)
    {
        var all = store.Read();
        var me = game is null || all.Count == 0 ? null : await game.GetStandingsAsync([], ct).ConfigureAwait(false);
        var described = new JsonArray();
        var now = DateTimeOffset.UtcNow;
        Standing? at = null;
        if (me is not null && all.Any(one => one.Kind == ReminderKind.Catch))
            at = (await game!.GetBelongingsAsync([], ct).ConfigureAwait(false))?.At;
        foreach (var one in all.Where(one => one.Character is null || me is null || one.Character == me.Character).OrderBy(one => one.Next?.Start ?? DateTimeOffset.MaxValue))
        {
            var place = FindPlace(one);
            var have = me is not null && !one.IsOver && one.Kind is ReminderKind.Items or ReminderKind.Level ? await CountAsync(one, ct).ConfigureAwait(false) : null;
            described.Add(ItemTools.Tidy(new JsonObject
            {
                ["id"] = one.Id,
                ["card"] = $"/reminder/{one.Id}",
                ["name"] = one.Name,
                ["kind"] = one.Kind.ToString().ToLowerInvariant(),
                ["picture"] = one.Icon > 0 ? $"/game/icon/{one.Icon}.png" : null,
                ["at"] = one.Kind is ReminderKind.Items or ReminderKind.Level ? null : one.Next?.Start.ToUnixTimeSeconds(),
                ["until"] = one.Next is { } next && next.End > next.Start ? next.End.ToUnixTimeSeconds() : null,
                ["minutesBefore"] = one.MinutesBefore > 0 ? one.MinutesBefore : null,
                ["everyTime"] = one.EveryTime ? true : null,
                ["have"] = have,
                ["need"] = one.Amount > 0 ? one.Amount : null,
                // What they were told stays to read for a while, also when there will be a next one.
                ["told"] = one.ToldAt is { } told && (one.IsOver || now - told < StaysFor) ? one.Told : null,
                ["isOver"] = one.IsOver ? true : null,
                ["spot"] = place?.Spot,
                ["place"] = place is var (_, zone, x, y) ? ItemCards.DescribePlace(files, zone, x, y, at) : null,
            }));
        }

        return new JsonObject { ["reminders"] = described };
    }

    /// <summary>The model gets a time as a link, and no pictures.</summary>
    private JsonObject ForModel(JsonObject one)
    {
        var now = DateTimeOffset.UtcNow;
        foreach (var field in new[] { "at", "until" })
        {
            if ((long?)one[field] is { } seconds)
                one[field] = clock.Describe(DateTimeOffset.FromUnixTimeSeconds(seconds), now);
        }

        one.Remove("picture");
        one.Remove("place");
        return one;
    }

    private static string Shorten(string text)
    {
        var line = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        return line.Length <= LongestWords ? line : $"{line[..(LongestWords - 1)].TrimEnd()}…";
    }
}
