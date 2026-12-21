using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

/// <param name="Below">It is this weather when the roll is below this number, and not below that of the weather before it.</param>
public sealed record WeatherChance(int Below, uint Id, string Name, uint Icon = 0);

/// <param name="ChangesWithStory">Until the player is far enough in the story, they can see another weather here.</param>
public sealed record WeatherZone(uint Territory, string Name, IReadOnlyList<WeatherChance> Chances, bool ChangesWithStory)
{
    /// <summary>The weather at a moment, or null when the game's table has nothing for it.</summary>
    public WeatherChance? FindWeather(DateTimeOffset time)
    {
        var roll = EorzeaClock.RollWeather(time);
        return Chances.FirstOrDefault(chance => roll < chance.Below);
    }
}

public enum NodeKind { Regular, Unspoiled, Legendary, Ephemeral }

/// <param name="Book">The folklore book it needs.</param>
public sealed record GatheringNode(
    NodeKind Kind, string Job, int Level, string Zone, string Spot, double X, double Y, string? Book, IReadOnlyList<DailyHours> Hours, IReadOnlyList<uint> Items);

public sealed record FishingPlace(uint Id, string Spot, uint Territory, string Zone, double X, double Y, int Level, bool IsSpearfishing, IReadOnlyList<uint> Fish);

/// <param name="Places">The numbers of its two FishingPlaces: before and during the spectral current.</param>
public sealed record VoyageStop(string Name, string TimeOfDay, IReadOnlyList<uint> Places);

public sealed record Voyage(string Route, IReadOnlyList<VoyageStop> Stops);

/// <summary>What a fish needs. Disputed when two sources don't agree on its time or weather.</summary>
/// <param name="Bait">What to use in order: the bait, then each fish to mooch. Each can be one of several.</param>
/// <param name="First">How many of which fish to catch first, for Fisher's Intuition or to make a swimming shadow appear.</param>
/// <param name="Spot">The FishingPlace this is known for.</param>
public sealed record FishNeeds(
    uint Id, bool Disputed, DailyHours Hours, IReadOnlyList<uint> Weather, IReadOnlyList<uint> WeatherBefore, IReadOnlyList<uint[]> Bait,
    IReadOnlyList<(uint Id, int Count)> First, int? IntuitionSeconds, string Hookset, string Tug, bool Snagging, string Lure, uint? Spot)
{
    public bool HasWeather => Weather.Count + WeatherBefore.Count > 0;

    /// <summary>Reads Game/fish.tsv, which names its source.</summary>
    public static IReadOnlyDictionary<uint, FishNeeds> ReadAll()
    {
        using var reader = new StreamReader(typeof(FishNeeds).Assembly.GetManifestResourceStream("fish.tsv")!);
        return reader.ReadToEnd().Split('\n').Where(line => line.Length > 0 && char.IsAsciiDigit(line[0])).Select(Parse).ToDictionary(fish => fish.Id);
    }

    internal static FishNeeds Parse(string line)
    {
        var cells = line.Split('\t');
        return new(
            Number(cells[0]), cells[1] == "1",
            DailyHours.Between(double.Parse(cells[2], CultureInfo.InvariantCulture), double.Parse(cells[3], CultureInfo.InvariantCulture)),
            Numbers(cells[4], ' '), Numbers(cells[5], ' '),
            [.. Words(cells[6], ' ').Select(step => Numbers(step, '|'))],
            [.. Words(cells[7], ' ').Select(step => Numbers(step, 'x')).Select(pair => (pair[0], (int)pair[1]))],
            cells[8].Length > 0 ? (int)Number(cells[8]) : null,
            cells[9], cells[10], cells[11] == "1", cells[12],
            cells[13].Length > 0 ? Number(cells[13]) : null);

        static uint Number(string text) => uint.Parse(text, CultureInfo.InvariantCulture);
        static string[] Words(string text, char between) => text.Split(between, StringSplitOptions.RemoveEmptyEntries);
        static uint[] Numbers(string text, char between) => [.. Words(text, between).Select(Number)];
    }
}

/// <summary>What the game's files say about weather, gathering, fishing and the boats, as far as it has to do with time.</summary>
/// <param name="AnytimeFish">Fish that the game lists without a time or weather. It says that others have one, but not which.</param>
public sealed record Almanac(
    IReadOnlyList<WeatherZone> Zones,
    IReadOnlyList<GatheringNode> Nodes,
    IReadOnlyList<FishingPlace> FishingPlaces,
    IReadOnlyList<(Voyage Indigo, Voyage Ruby)> Voyages,
    IReadOnlyDictionary<uint, FishNeeds> Fish,
    IReadOnlySet<uint> AnytimeFish)
{
    private static readonly TimeSpan BoatEvery = TimeSpan.FromHours(2);

    /// <summary>The zones whose weather follows the table, by TerritoryIntendedUse: cities, fields, housing, Eureka, Bozja, the island, Cosmic Exploration and Occult Crescent.</summary>
    private static readonly uint[] WeatherUses = [0, 1, 13, 21, 41, 48, 49, 60, 61];

    /// <summary>
    /// The boats that leave at this moment or were the last to leave. The table of 144 starts 136 boats before 1970:
    /// https://github.com/priestkos/ocean-fishing and https://github.com/Ottermandias/GatherBuddy agree on all of them for both lines (2026-12-15).
    /// </summary>
    public (Voyage Indigo, Voyage Ruby) FindVoyages(DateTimeOffset time) =>
        Voyages[(int)(((time - DateTimeOffset.UnixEpoch).Ticks / BoatEvery.Ticks + 136) % Voyages.Count)];

    public WeatherZone? FindZone(uint territory) => Zones.FirstOrDefault(zone => zone.Territory == territory);

    /// <summary>The zone with this name, or the one that a spot with this name is in.</summary>
    public WeatherZone? FindZone(string name)
    {
        var asked = name.Trim();
        if (asked.Length == 0)
            return null;
        return Find(Zones, zone => zone.Name)
            ?? (Find(FishingPlaces, place => place.Spot) is { } place ? FindZone(place.Territory) : null)
            ?? (Find(Nodes, node => node.Spot) is { } node ? Zones.FirstOrDefault(zone => zone.Name == node.Zone) : null);

        T? Find<T>(IEnumerable<T> all, Func<T, string> read) where T : class => all
            .Where(one => read(one).Contains(asked, StringComparison.OrdinalIgnoreCase))
            .MinBy(one => read(one).Length);
    }

    /// <summary>When a fish bites in this zone, earliest first, for as far ahead as given.</summary>
    public static IEnumerable<Window> FindBites(FishNeeds fish, WeatherZone? zone, DateTimeOffset from, TimeSpan ahead)
    {
        Window? last = null;
        foreach (var piece in FindPieces())
        {
            if (last is { } open && piece.Start <= open.End)
            {
                last = open with { End = piece.End };
                continue;
            }

            if (last is { } done)
                yield return done;
            last = piece;
        }

        if (last is { } final)
            yield return final;

        IEnumerable<Window> FindPieces()
        {
            foreach (var hours in EorzeaClock.FindWindows([fish.Hours], from).TakeWhile(hours => hours.Start < from + ahead))
            {
                for (var start = EorzeaClock.FindWeatherStart(hours.Start); start < hours.End; start += EorzeaClock.WeatherPeriod)
                {
                    var end = start + EorzeaClock.WeatherPeriod;
                    if (end > from && Allows(fish.Weather, start) && Allows(fish.WeatherBefore, start - EorzeaClock.WeatherPeriod))
                        yield return new Window(start > hours.Start ? start : hours.Start, end < hours.End ? end : hours.End);
                }
            }
        }

        bool Allows(IReadOnlyList<uint> weathers, DateTimeOffset time) =>
            weathers.Count == 0 || (zone?.FindWeather(time) is { } weather && weathers.Contains(weather.Id));
    }

    public static Almanac Read(GameData data)
    {
        var zones = data.GetExcelSheet<TerritoryType>()!
            .Where(zone => WeatherUses.Contains(zone.TerritoryIntendedUse.RowId) && zone.WeatherRate.RowId > 0)
            .Select(zone => new WeatherZone(
                zone.RowId,
                zone.PlaceName.ValueNullable?.Name.ExtractText() ?? "",
                ReadChances(zone.WeatherRate.Value),
                zone.IndividualWeather.RowId > 0))
            .Where(zone => zone.Name.Length > 0 && zone.Chances.Count > 0)
            .DistinctBy(zone => zone.Name)
            .ToArray();
        return new Almanac(zones, ReadNodes(data), ReadFishingPlaces(data), ReadVoyages(data), FishNeeds.ReadAll(),
            data.GetExcelSheet<FishingNoteInfo>()!.Where(fish => fish is { TimeRestriction: 0, WeatherRestriction: 0 }).Select(fish => fish.Item.RowId).ToHashSet());
    }

    private static WeatherChance[] ReadChances(WeatherRate rate)
    {
        var below = 0;
        return [.. rate.Rate.Zip(rate.Weather)
            .Where(pair => pair.First > 0)
            .Select(pair => new WeatherChance(below += pair.First, pair.Second.RowId, pair.Second.Value.Name.ExtractText(), (uint)pair.Second.Value.Icon))];
    }

    private static GatheringNode[] ReadNodes(GameData data)
    {
        var transient = data.GetExcelSheet<GatheringPointTransient>()!;
        var positions = data.GetExcelSheet<ExportedGatheringPoint>()!;
        var gathered = data.GetExcelSheet<GatheringItem>()!;
        // Some items of a node are only listed the other way around.
        var hidden = data.GetSubrowExcelSheet<GatheringItemPoint>()!.SelectMany(rows => rows)
            .ToLookup(row => row.GatheringPoint.RowId, row => row.RowId);
        return [.. data.GetExcelSheet<GatheringPoint>()!
            // Mining, quarrying, logging and harvesting, in the open world.
            .Where(point => point.TerritoryType.ValueNullable?.TerritoryIntendedUse.RowId == 1 && point.GatheringPointBase.Value.GatheringType.RowId < 4)
            .GroupBy(point => (Base: point.GatheringPointBase.RowId, Zone: point.TerritoryType.RowId, Place: point.PlaceName.RowId))
            .Select(points =>
            {
                var point = points.First();
                var found = point.GatheringPointBase.Value;
                var position = positions.GetRow(points.Key.Base);
                var map = point.TerritoryType.Value.Map.Value;
                return new GatheringNode(
                    // GatheringPointType has only pictures. 2, 4 and 5 are how the game's log marks them.
                    point.Type switch { 2 => NodeKind.Unspoiled, 4 => NodeKind.Ephemeral, 5 => NodeKind.Legendary, _ => NodeKind.Regular },
                    found.GatheringType.RowId < 2 ? "Miner" : "Botanist",
                    found.GatheringLevel,
                    point.TerritoryType.Value.PlaceName.Value.Name.ExtractText(),
                    point.PlaceName.Value.Name.ExtractText(),
                    ToMap(position.X, map.OffsetX, map.SizeFactor),
                    ToMap(position.Y, map.OffsetY, map.SizeFactor),
                    point.GatheringSubCategory.ValueNullable?.Item.ValueNullable?.Name.ExtractText() is { Length: > 0 } book ? book : null,
                    ReadHours(transient.GetRow(point.RowId)),
                    [.. found.Item.Select(item => item.RowId).Concat(points.SelectMany(one => hidden[one.RowId]))
                        .Select(id => gathered.GetRowOrDefault(id)?.Item.RowId ?? 0).Where(id => id > 0).Distinct()]);
            })
            .Where(node => node.Items.Count > 0)];
    }

    /// <summary>The hours of a node. The sheets write them as 1300 for 13:00, and 160 for two hours.</summary>
    private static DailyHours[] ReadHours(GatheringPointTransient times)
    {
        if (times.GatheringRarePopTimeTable is { RowId: > 0, ValueNullable: { } table })
            return [.. table.StartTime.Zip(table.Duration).Where(pair => pair.First < 2400 && pair.Second > 0).Select(pair => new DailyHours(ToMinutes(pair.First), ToMinutes(pair.Second)))];
        var (start, end) = (times.EphemeralStartTime, times.EphemeralEndTime);
        return start == end || start > 2400 || end > 2400 ? [] : [DailyHours.Between(start / 100, end / 100)];

        static int ToMinutes(ushort time) => time / 100 * 60 + time % 100;
    }

    private static FishingPlace[] ReadFishingPlaces(GameData data)
    {
        var spearfish = data.GetExcelSheet<SpearfishingItem>()!;
        return
        [
            .. data.GetExcelSheet<FishingSpot>()!
                .Where(spot => spot.TerritoryType.ValueNullable is not null)
                .Select(spot => Create(
                    spot.RowId, spot.PlaceName.ValueNullable, spot.TerritoryType.Value, spot.X, spot.Z, spot.GatheringLevel, false, spot.Item.Select(item => item.RowId))),
            .. data.GetExcelSheet<SpearfishingNotebook>()!
                .Where(spot => spot.TerritoryType.ValueNullable is not null && spot.GatheringPointBase.ValueNullable is not null)
                .Select(spot => Create(
                    spot.GatheringPointBase.RowId, spot.PlaceName.ValueNullable, spot.TerritoryType.Value, spot.X, spot.Y, spot.GatheringLevel, true,
                    spot.GatheringPointBase.Value.Item.Select(item => spearfish.GetRowOrDefault(item.RowId)?.Item.RowId ?? 0))),
        ];

        static FishingPlace Create(uint id, PlaceName? name, TerritoryType zone, int x, int y, int level, bool spear, IEnumerable<uint> fish) => new(
            id, name?.Name.ExtractText() ?? "", zone.RowId, zone.PlaceName.ValueNullable?.Name.ExtractText() ?? "",
            // These are already on the map's picture of 2048 pixels.
            ToMap(x - 1024, 0, zone.Map.Value.SizeFactor, 1), ToMap(y - 1024, 0, zone.Map.Value.SizeFactor, 1),
            level, spear, [.. fish.Where(item => item > 0)]);
    }

    private static (Voyage Indigo, Voyage Ruby)[] ReadVoyages(GameData data)
    {
        // Unknown0 is the route of the Ruby line.
        return [.. data.GetExcelSheet<IKDRouteTable>()!.Select(row => (Create(row.Route.RowId), Create(row.Unknown0)))];

        Voyage Create(uint id)
        {
            var route = data.GetExcelSheet<IKDRoute>()!.GetRow(id);
            return new Voyage(route.Name.ExtractText(), [.. route.Spot.Zip(route.Time).Select(stop => new VoyageStop(
                stop.First.Value.PlaceName.Value.Name.ExtractText(),
                stop.Second.Value.TimeOfDay switch { 1 => "day", 2 => "sunset", 3 => "night", _ => "unknown time" },
                [stop.First.Value.SpotMain.RowId, stop.First.Value.SpotSub.RowId]))]);
        }
    }

    /// <summary>From a place in the world to what the player sees on the map, with one digit.</summary>
    private static double ToMap(float position, short offset, ushort sizeFactor, double? scale = null)
    {
        var size = sizeFactor / 100.0;
        return Math.Round(41 / size * (((position + offset) * (scale ?? size) + 1024) / 2048) + 1, 1);
    }
}
