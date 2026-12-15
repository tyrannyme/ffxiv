using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game;

/// <summary>An ultimate that has its own best-in-slot sheets.</summary>
/// <param name="Short">What players and the site call it.</param>
/// <param name="Duty">Its number in the game's ContentFinderCondition sheet.</param>
/// <param name="Level">Everybody has this level in it.</param>
public sealed record Ultimate(string Short, string Name, uint Duty, int Level)
{
    public static readonly IReadOnlyList<Ultimate> All =
    [
        new("ucob", "The Unending Coil of Bahamut", 280, 70),
        new("uwu", "The Weapon's Refrain", 539, 70),
        new("tea", "The Epic of Alexander", 694, 80),
        new("dsr", "Dragonsong's Reprise", 788, 90),
        new("top", "The Omega Protocol", 908, 90),
        new("fru", "Futures Rewritten", 1006, 100),
        new("dmu", "Dancing Mad", 1094, 100),
    ];

    public static Ultimate? Find(string name) =>
        All.FirstOrDefault(one => one.Short.Equals(name.Trim(), StringComparison.OrdinalIgnoreCase) || one.Name.Equals(name.Trim(), StringComparison.OrdinalIgnoreCase));
}

/// <param name="Id">Null for an item that the author made up: it stands for any piece with such stats.</param>
/// <param name="RelicStats">What to put on a relic, in the words of <see cref="ChosenStats"/>.</param>
public sealed record SheetItem(uint? Id, string Name, int ItemLevel, string? Materia, string? RelicStats)
{
    public override string ToString() => $"{Name} (i{ItemLevel}){(Id is null ? ", or another piece with these stats" : "")}{(RelicStats is null ? "" : $", stats: {RelicStats}")}{(Materia is null ? "" : $", materia: {Materia}")}";
}

/// <param name="Heading">What it stands below in the sheet, such as "No Relic". Sets often have the same name below different headings.</param>
/// <param name="Gear">By place: weapon, shield, head, body, hands, legs, feet, earrings, necklace, bracelets, right ring, left ring.</param>
public sealed record SheetSet(string Name, string? Heading, string? Note, IReadOnlyDictionary<string, SheetItem> Gear, string? Food);

/// <param name="MadeFor">The item level sync that the author used.</param>
public sealed record GearSheet(string? Name, string? Note, string? Updated, int? MadeFor, IReadOnlyList<SheetSet> Sets, string Source);

/// <summary>The best-in-slot sheets that the Balance keeps on xivgear.app. The names of everything in a set come from the game's files.</summary>
public sealed class BestInSlotSheets(GameFiles files, HttpClient http)
{
    private const int LongestNote = 300;

    private static readonly (string Key, string Name)[] Slots =
    [
        ("Weapon", "weapon"), ("OffHand", "shield"), ("Head", "head"), ("Body", "body"), ("Hand", "hands"), ("Legs", "legs"), ("Feet", "feet"),
        ("Ears", "earrings"), ("Neck", "necklace"), ("Wrist", "bracelets"), ("RingRight", "right ring"), ("RingLeft", "left ring"),
    ];

    /// <summary>Every set of a job's sheet, or null when the job has no such sheet.</summary>
    /// <param name="fight">Null for the current savage tier.</param>
    public async Task<GearSheet?> ReadAsync(JobMatch job, Ultimate? fight, CancellationToken ct)
    {
        var place = fight is null ? "current" : $"ultimate/{fight.Short}";
        var name = job.Short.ToLowerInvariant();
        return await Sites.ReadAsync(http, $"https://staticbis.xivgear.app/{name}/{place}.json", ct).ConfigureAwait(false) is JsonObject sheet
            ? Parse(sheet, $"https://xivgear.app/?page=bis|{name}|{place.Replace('/', '|')}", files) : null;
    }

    public static GearSheet Parse(JsonObject sheet, string source, GameFiles files)
    {
        var madeUp = ItemTools.List(sheet["customItems"]).OfType<JsonObject>().GroupBy(item => $"{item["fakeId"]}").ToDictionary(item => item.Key, item => item.First());
        var sets = new List<SheetSet>();
        string? heading = null;
        // A sheet with one set can be that set itself. Some entries are only headings between the sets.
        foreach (var set in sheet["sets"] is JsonArray list ? list.OfType<JsonObject>() : [sheet])
        {
            if (set["items"] is not JsonObject { Count: > 0 } items)
            {
                heading = string.Join(": ", new[] { Text(set["name"])?.Trim('-', ' '), Text(set["description"]) }.Where(part => part is { Length: > 0 }));
                continue;
            }

            sets.Add(new SheetSet(
                Text(set["name"]) ?? "", heading is { Length: > 0 } ? heading : null, set == sheet ? null : Text(set["description"]),
                Slots.Select(slot => (slot.Name, Item: FindItem(items[slot.Key] as JsonObject))).Where(slot => slot.Item is not null).ToDictionary(slot => slot.Name, slot => slot.Item!),
                FindReal(set["food"])?.Name));
        }

        return new GearSheet(
            Text(sheet["name"]), Text(sheet["description"]),
            ItemTools.Number(sheet["timestamp"]) is { } time ? DateTimeOffset.FromUnixTimeMilliseconds((long)time).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture) : null,
            (int?)ItemTools.Number(sheet["ilvlSync"]), sets, source);

        SheetItem? FindItem(JsonObject? entry)
        {
            if (entry is null)
                return null;
            var materia = ItemTools.List(entry["materia"]).OfType<JsonObject>().Select(socket => FindReal(socket["id"])?.Name).OfType<string>()
                .GroupBy(name => name).Select(same => same.Count() > 1 ? $"{same.Key} ×{same.Count()}" : same.Key);
            var stats = (entry["relicStats"] as JsonObject ?? []).Where(stat => ItemTools.Number(stat.Value) > 0).Select(stat => $"{ChosenStats.FindName(stat.Key)} {stat.Value}");
            if (FindReal(entry["id"]) is { } item)
                return new SheetItem(item.Id, item.Name, (int)item.ItemLevel, Join(materia), Join(stats));
            return madeUp.GetValueOrDefault($"{entry["id"]}") is { } custom && Text(custom["name"]) is { } name
                ? new SheetItem(null, name, (int)(ItemTools.Number(custom["ilvl"]) ?? 0), Join(materia), Join(stats)) : null;
        }

        ItemMatch? FindReal(JsonNode? id) => uint.TryParse($"{id}", NumberStyles.None, CultureInfo.InvariantCulture, out var number) ? files.FindItem(number) : null;

        static string? Join(IEnumerable<string> parts) => string.Join(", ", parts) is { Length: > 0 } text ? text : null;

        static string? Text(JsonNode? node) => $"{node}".Trim() is { Length: > 0 } text ? text.Length > LongestNote ? $"{text[..LongestNote]}…" : text : null;
    }
}
