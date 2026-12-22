using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>Answers when something is, and what the player still has to do, without the internet and on the player's clock.</summary>
public sealed class TimeTools(GameFiles files, PlayerClock clock, ILiveGame? game)
{
    /// <summary>The clock only knows the next change to or from summer time, so it would be wrong further ahead.</summary>
    internal static readonly TimeSpan Ahead = TimeSpan.FromDays(60);

    private const int Most = 10;

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool(
            "game",
            "get_schedule",
            "What is when, worked out at once: weather now and next in any zone, gathering nodes that are only there at certain hours, ocean fishing boats and their routes, "
                + "and other fixed times, such as resets, GATEs, Cosmic Exploration, the Jumbo Cactpot and the housing lottery. Also gives the time and moon in Eorzea. All times are on the player's clock.",
            Schema.Object(
                Schema.Choice("about", null, "weather", "nodes", "boats", "events").Required(),
                Schema.Text("place", "A zone, or a spot in one. Where the player is when left out, and for nodes everywhere."),
                Schema.Text("at", "From which moment on, on the player's clock: 2026-12-16 20:00, or 20:00 for the next time it is that. Now when left out."),
                Schema.Text("find", "Only the next times of this: a weather, an item, a job or kind of node (unspoiled, ephemeral, legendary), or a boat's line, stop or time of day.")),
            (arguments, ct) => GetScheduleAsync(arguments, DateTimeOffset.UtcNow, ct)),
        new Tool(
            "game",
            "get_catch_times",
            "When and where one item can be fished, speared, mined or logged: the spots, the next times on the player's clock, and for a fish the bait, weather and fish to catch first.",
            Schema.Object(Schema.Text("item", "The item's name or ID.").Required()),
            (arguments, _) => Task.FromResult<ToolResult>(DescribeCatch(arguments.Need("item"), DateTimeOffset.UtcNow))),
        new Tool(
            "game",
            "ingame_get_open_tasks",
            "What the player has left today and this week: duty roulettes, Allied Society quests, hunt bills, treasure map, tomestones, custom deliveries, Wondrous Tails, Doman Enclave, "
                + "Challenge Log, Masked Carnivale, levequests, retainers, squadron, company voyages and the player's housing lottery entry. Reads the game as it is now, and says what it can't know.",
            Schema.Object(Schema.Flag("challengeLog", "Also name the open entries of the Challenge Log.")),
            async (arguments, ct) => game is null || await game.GetOpenTasksAsync(ct).ConfigureAwait(false) is not { } tasks
                ? LiveGame.NoCharacter
                : tasks.Describe(clock, DateTimeOffset.UtcNow, arguments.Flag("challengeLog"))),
    ];

    private async Task<ToolResult> GetScheduleAsync(JsonObject arguments, DateTimeOffset now, CancellationToken ct)
    {
        var (about, place, at, find) = (arguments.Need("about"), arguments.Text("place"), arguments.Text("at"), arguments.Text("find"));
        JsonObject? state = null;
        if (game is not null && (about == "events" || (about == "weather" && place is null)))
            state = await game.GetRaidModeAsync(ct).ConfigureAwait(false);
        return DescribeSchedule(about, place, at, find, state, now);
    }

    internal string DescribeSchedule(string about, string? place, string? at, string? find, JsonObject? state, DateTimeOffset now)
    {
        var from = now;
        if (at is not null)
        {
            if (clock.Parse(at, now) is not { } asked)
                return $"\"{at}\" isn't a time. Write it as 2026-12-16 20:00 or 20:00.";
            if (asked < now - TimeSpan.FromMinutes(1) || asked > now + Ahead)
                return $"That is {(asked < now ? "over" : "too far ahead")}. Ask for a time in the next {Ahead.Days} days.";
            from = asked;
        }

        var almanac = files.Almanac;
        var when = at is null ? "Now it is" : $"{clock.Describe(from, now)}, it will be";
        var text = new StringBuilder($"{when} {EorzeaClock.DescribeTime(from)} in Eorzea, with a {EorzeaClock.FindMoonPhase(from)} (day {EorzeaClock.FindDay(from)} of 32).\n");
        IEnumerable<string> lines;
        switch (about)
        {
            case "weather":
                place ??= (string?)state?["session"]?["territory"];
                if (place is null)
                    return "No character is in the world, so name a zone.";
                if (almanac.FindZone(place) is not { } zone)
                    return $"There is no forecast for \"{place}\". Duties have their own weather, and other zones go by their name on the map.";
                text.AppendLine($"Weather in {zone.Name}{(find is null ? "" : $", only {find}")}:");
                lines = DescribeWeather(zone, find, from, now);
                if (zone.ChangesWithStory)
                    text.AppendLine("(Until the player has finished the story that changes this zone, they can see another weather here.)");
                break;
            case "nodes":
                var within = place is null ? null : almanac.FindZone(place);
                if (place is not null && within is null)
                    return $"There is no zone called \"{place}\".";
                lines = DescribeNodes(within, find, from, now);
                break;
            case "boats":
                text.AppendLine("Ocean fishing boats leave from Dryskthota in Limsa Lominsa. Boarding is open for 15 minutes from each time on. A route is named after its last stop and the time of day there:");
                lines = DescribeBoats(almanac, find, from, now);
                break;
            case "events":
                var region = (string?)state?["player"]?["world"] is { } world ? files.FindRegion(world)?.Id : null;
                lines = FixedTimes.Describe(clock, region, now, all: true, at is null ? null : from)
                    .Where(line => find is null || line.Contains(find, StringComparison.OrdinalIgnoreCase)).DefaultIfEmpty($"No fixed time is called \"{find}\".");
                break;
            default:
                throw new ArgumentException("\"about\" must be weather, nodes, boats or events.");
        }

        return text.AppendJoin('\n', lines).ToString().TrimEnd();
    }

    private IEnumerable<string> DescribeWeather(WeatherZone zone, string? find, DateTimeOffset from, DateTimeOffset now)
    {
        var first = EorzeaClock.FindWeatherStart(from);
        // Two of the same in a row are one line.
        var spells = new List<(string? Name, Window When)>();
        for (var start = first; start < from + Ahead && spells.Count < (find is null ? 9 : 2000); start += EorzeaClock.WeatherPeriod)
        {
            var name = zone.FindWeather(start)?.Name;
            if (find is not null && name?.Contains(find, StringComparison.OrdinalIgnoreCase) != true)
                continue;
            if (spells.Count > 0 && spells[^1] is var last && last.Name == name && last.When.End == start)
                spells[^1] = (name, new(last.When.Start, start + EorzeaClock.WeatherPeriod));
            else if (spells.Count == (find is null ? 9 : 5))
                break;
            else
                spells.Add((name, new(start, start + EorzeaClock.WeatherPeriod)));
        }

        if (spells.Count == 0)
            return [$"None in the next {Ahead.Days} days. Possible here: {string.Join(", ", zone.Chances.Select(chance => chance.Name).Distinct())}."];
        return spells.Take(find is null ? 8 : 5).Select(spell => $"- {spell.Name ?? "not known, the game's table has a gap"}: {DescribeWindow(spell.When, from, now)}");
    }

    private IEnumerable<string> DescribeNodes(WeatherZone? zone, string? find, DateTimeOffset from, DateTimeOffset now)
    {
        var items = find is null ? [] : files.FindItems(find, int.MaxValue).Select(item => item.Id).ToHashSet();
        var found = files.Almanac.Nodes
            .Where(node => node.Hours.Count > 0 && (zone is null || node.Zone == zone.Name))
            .Where(node => find is null || node.Items.Any(items.Contains)
                || $"{node.Kind} {node.Job} {node.Zone} {node.Spot}".Contains(find, StringComparison.OrdinalIgnoreCase))
            .Select(node => (Node: node, When: EorzeaClock.FindWindows(node.Hours, from).First()))
            .ToArray();
        if (found.Length == 0)
            return ["No node with special hours matches. Others are there all day: look them up with get_catch_times."];
        var open = found.Where(one => one.When.Start <= from).OrderByDescending(one => one.Node.Level).ThenBy(one => one.When.End).ToArray();
        var next = found.Where(one => one.When.Start > from).OrderBy(one => one.When.Start).ThenByDescending(one => one.Node.Level).ToArray();
        return
        [
            $"Open {(from == now ? "now" : "then")}: {open.Length}{(open.Length > Most ? $", the {Most} of the highest level" : "")}",
            .. open.Take(Most).Select(Describe),
            $"Next to open{(next.Length > Most ? $", the first {Most} of {next.Length}" : "")}:",
            .. next.Take(Most).Select(Describe),
        ];

        string Describe((GatheringNode Node, Window When) one) =>
            $"- {DescribeWindow(one.When, from, now)}: {DescribeNode(one.Node)}: {string.Join(", ", one.Node.Items.Select(files.FindItem).OfType<ItemMatch>().Select(item => item.Name))}";
    }

    private IEnumerable<string> DescribeBoats(Almanac almanac, string? find, DateTimeOffset from, DateTimeOffset now)
    {
        var words = (find ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries);
        return FindBoats(almanac, from, line => words.All(word => line.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .Take(find is null ? 8 : 5)
            .Select(boat => $"- {DescribeBoarding(boat.Leaves, now)}: {boat.Line}")
            .DefaultIfEmpty("No boat matches.");
    }

    /// <summary>The boats of both lines from the one that is boarding on, for one turn of their table.</summary>
    internal static IEnumerable<(DateTimeOffset Leaves, string Line)> FindBoats(Almanac almanac, DateTimeOffset from, Func<string, bool> matches)
    {
        var boarding = FixedTimes.Boats;
        var first = boarding.OpenUntil(from) is null ? boarding.NextAfter(from) : boarding.NextAfter(from) - boarding.Every;
        for (var turn = 0; turn < almanac.Voyages.Count; turn++)
        {
            var leaves = first + boarding.Every * turn;
            var (indigo, ruby) = almanac.FindVoyages(leaves);
            foreach (var line in new[] { DescribeVoyage("Indigo", indigo), DescribeVoyage("Ruby", ruby) }.Where(matches))
                yield return (leaves, line);
        }
    }

    private string DescribeBoarding(DateTimeOffset start, DateTimeOffset now) =>
        start <= now ? $"boarding now, until {clock.Describe(start + FixedTimes.Boats.Lasts, now)}" : clock.Describe(start, now);

    private static string DescribeVoyage(string line, Voyage voyage) =>
        $"{line} route, {voyage.Route} {voyage.Stops[^1].TimeOfDay}: {string.Join(", then ", voyage.Stops.Select(stop => $"{stop.Name} ({stop.TimeOfDay})"))}";

    /// <summary>The item with this name that is gathered or fished. Null with a problem when there is none, or more than one.</summary>
    internal static ItemMatch? FindCaught(GameFiles files, string asked, out string problem)
    {
        problem = "";
        if (files.FindItem(asked) is { } exact)
            return exact;
        var caught = files.Almanac.Nodes.SelectMany(node => node.Items).Concat(files.Almanac.FishingPlaces.SelectMany(place => place.Fish)).ToHashSet();
        var matches = files.FindItems(asked, int.MaxValue).Where(match => caught.Contains(match.Id)).Take(Most).ToArray();
        if (matches.Length == 1)
            return matches[0];
        problem = matches.Length == 0 ? $"Nothing that is gathered or fished is called \"{asked}\". search_items finds the right name."
            : $"Several match, so ask for one of them: {string.Join(", ", matches.Select(match => match.Name))}.";
        return null;
    }

    /// <summary>The spot that is known best for a fish. Some facts only hold for one place, so that comes first.</summary>
    internal static FishingPlace? FindSpot(Almanac almanac, uint fish)
    {
        var needs = almanac.Fish.GetValueOrDefault(fish);
        var places = almanac.FishingPlaces.Where(place => place.Fish.Contains(fish)).ToArray();
        return places.FirstOrDefault(place => place.Id == needs?.Spot) ?? places.FirstOrDefault();
    }

    /// <summary>Where the ocean fishing boats stop to catch it. Empty for every other fish.</summary>
    internal static IReadOnlySet<string> FindStops(Almanac almanac, uint fish)
    {
        var places = almanac.FishingPlaces.Where(place => place.Fish.Contains(fish)).Select(place => place.Id).ToHashSet();
        return almanac.Voyages.SelectMany(pair => pair.Indigo.Stops.Concat(pair.Ruby.Stops)).Where(stop => stop.Places.Any(places.Contains)).Select(stop => stop.Name).ToHashSet();
    }

    internal string DescribeCatch(string asked, DateTimeOffset now)
    {
        var almanac = files.Almanac;
        if (FindCaught(files, asked, out var problem) is not { } item)
            return problem;

        var text = new StringBuilder();
        var nodes = almanac.Nodes.Where(node => node.Items.Contains(item.Id)).OrderBy(node => node.Hours.Count > 0).ThenBy(node => node.Level).ToArray();
        if (nodes.Length > 0)
        {
            text.AppendLine($"{item.Name} is gathered from{(nodes.Length > 5 ? $", among {nodes.Length} places" : "")}:");
            foreach (var node in nodes.Take(5))
            {
                var times = node.Hours.Count == 0 ? "there all day" : string.Join("; ", EorzeaClock.FindWindows(node.Hours, now).Take(3).Select(window => DescribeWindow(window, now, now)));
                text.AppendLine($"- {DescribeNode(node)}: {times}");
            }
        }

        var places = almanac.FishingPlaces.Where(place => place.Fish.Contains(item.Id)).ToArray();
        if (places.Length > 0 || almanac.Fish.ContainsKey(item.Id))
            DescribeFish(text, almanac, item, places, now);
        return text.Length > 0 ? text.ToString().TrimEnd() : $"{item.Name} isn't gathered or fished in the open world. get_item_sources says how to get it.";
    }

    private void DescribeFish(StringBuilder text, Almanac almanac, ItemMatch item, FishingPlace[] places, DateTimeOffset now)
    {
        var page = $"https://www.garlandtools.org/db/#item/{item.Id}";
        var onBoats = FindStops(almanac, item.Id);
        if (onBoats.Count > 0)
        {
            text.AppendLine($"{item.Name} is only caught from the ocean fishing boats, at {string.Join(" and ", onBoats)}. The next that stop there:");
            foreach (var (leaves, line) in FindBoats(almanac, now, line => onBoats.Any(stop => line.Contains(stop, StringComparison.Ordinal))).Take(5))
                text.AppendLine($"- {DescribeBoarding(leaves, now)}: {line}");
            text.AppendLine($"At which time of day it bites, and whether it needs the spectral current, isn't known here. Its page has that: {page}");
            return;
        }

        var needs = almanac.Fish.GetValueOrDefault(item.Id);
        var best = FindSpot(almanac, item.Id);
        if (best is not null)
        {
            text.AppendLine($"{item.Name} is {(best.IsSpearfishing ? "speared" : "fished")} at:");
            foreach (var place in places.OrderBy(place => place == best ? 0 : 1).Take(5))
                text.AppendLine($"- {place.Spot}, {place.Zone} ({place.X:0.0}, {place.Y:0.0}){Near(place.Zone, place.X, place.Y)}, level {place.Level}");
        }

        if (needs is null || needs.Disputed)
        {
            text.AppendLine(almanac.AnytimeFish.Contains(item.Id)
                ? "It needs no certain time or weather."
                : $"It needs a certain time or weather, and which isn't known for sure. Say so, and that its page may know: {page}");
        }
        else
        {
            text.AppendLine(DescribeTimes(almanac, needs, best, now, 4));
        }

        if (needs is null)
            return;
        if (DescribeBait(needs) is { Length: > 0 } bait)
            text.AppendLine(bait);
        foreach (var (id, count) in needs.First)
        {
            // Spearfishing has two kinds: fish from another spot make this one appear, and fish from this spot give the status.
            var reason = best is not { IsSpearfishing: true } ? $"for Fisher's Intuition{(needs.IntuitionSeconds is { } lasts ? $", which lasts {lasts} seconds" : "")}"
                : best.Fish.Contains(id) ? "in the same node, for Spearfisher's Intuition"
                : $"in the same zone, so that {best.Spot} appears as a swimming shadow. Truth of Oceans finds it";
            text.AppendLine($"First catch {count} × {NameItem(id)} {reason}. "
                + (almanac.Fish.GetValueOrDefault(id) is { Disputed: false } other
                    ? $"For {NameItem(id)}: {DescribeTimes(almanac, other, almanac.FishingPlaces.FirstOrDefault(place => place.Id == other.Spot && place.Fish.Contains(id)) ?? best, now, 2)} {DescribeBait(other)} {DescribeHelp(other)}".TrimEnd()
                    : ""));
        }

        string[] hints =
        [
            .. needs.Tug.Length > 0 ? [$"{needs.Tug} tug"] : Array.Empty<string>(),
            .. needs.Hookset.Length > 0 ? [$"{needs.Hookset} Hookset"] : Array.Empty<string>(),
        ];
        if (hints.Length > 0)
            text.AppendLine($"{string.Join(", ", hints)}.");
        if (DescribeHelp(needs) is { Length: > 0 } help)
            text.AppendLine(help);
        text.AppendLine("The conditions are what players found out, from Carbuncle Plushy's fish tracker.");
    }

    private string DescribeBait(FishNeeds fish) => fish.Bait.Count == 0 ? ""
        : $"Bait: {string.Join(", then mooch ", fish.Bait.Select(step => string.Join(" or ", step.Select(NameItem))))}.";

    /// <summary>The actions without which a fish doesn't bite.</summary>
    private static string DescribeHelp(FishNeeds fish) => string.Join(" ",
    [
        .. fish.Snagging ? ["Needs Snagging."] : Array.Empty<string>(),
        .. fish.Lure.Length > 0 ? [$"Needs {fish.Lure} Lure."] : Array.Empty<string>(),
    ]);

    /// <summary>What a fish needs and when that is next, in one line.</summary>
    private string DescribeTimes(Almanac almanac, FishNeeds fish, FishingPlace? place, DateTimeOffset now, int count)
    {
        if (fish.Hours.IsAlways && !fish.HasWeather)
            return "It needs no certain time or weather.";
        var zone = place is null ? null : almanac.FindZone(place.Territory);
        string[] needs =
        [
            .. fish.Hours.IsAlways ? Array.Empty<string>() : [$"{DescribeHour(fish.Hours.Start)} to {DescribeHour(fish.Hours.Start + fish.Hours.Length)} in Eorzea"],
            .. fish.Weather.Count > 0 ? [string.Join(" or ", fish.Weather.Select(NameWeather).Distinct())] : Array.Empty<string>(),
            .. fish.WeatherBefore.Count > 0 ? [$"right after {string.Join(" or ", fish.WeatherBefore.Select(NameWeather).Distinct())}"] : Array.Empty<string>(),
        ];
        if (fish.HasWeather && zone is null)
            return $"Needs {string.Join(", ", needs)}. The weather there can't be forecast.";
        var windows = Almanac.FindBites(fish, zone, now, Ahead).Take(count).Select(window => DescribeWindow(window, now, now)).ToArray();
        return $"Needs {string.Join(", ", needs)}. Next: {(windows.Length > 0 ? string.Join("; ", windows) : $"not in the next {Ahead.Days} days")}.";

        string NameWeather(uint id) => zone?.Chances.FirstOrDefault(chance => chance.Id == id)?.Name
            ?? almanac.Zones.SelectMany(other => other.Chances).FirstOrDefault(chance => chance.Id == id)?.Name ?? "another weather";
        static string DescribeHour(int minute) => $"{minute / 60 % 24:D2}:{minute % 60:D2}";
    }

    private string DescribeWindow(Window window, DateTimeOffset from, DateTimeOffset now) => window.Start <= from
        ? $"{(from == now ? "now, " : "")}until {clock.Describe(window.End, now)}"
        : $"{clock.Describe(window.Start, now)}, for {Math.Round((window.End - window.Start).TotalMinutes)} min";

    private string DescribeNode(GatheringNode node) =>
        $"{node.Job} {node.Level}, {(node.Hours.Count > 0 ? $"{node.Kind.ToString().ToLowerInvariant()} node at " : "")}{node.Spot}, {node.Zone} ({node.X:0.0}, {node.Y:0.0}){Near(node.Zone, node.X, node.Y)}{(node.Book is null ? "" : $", needs {node.Book}")}";

    private string Near(string name, double x, double y) => files.Zones.Find(name) is not { } zone ? ""
        : $" [{zone.Flag(x, y)}]{(zone.FindAetheryte(x, y) is { } aetheryte ? $" near the {aetheryte.Name} aetheryte ({aetheryte.Button})" : "")}";

    private string NameItem(uint id) => files.FindItem(id)?.Name ?? "an unknown item";
}
