using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game;

/// <summary>Something the player wears. Slot is its place in the game's list of worn gear. Stats are the ones they put on a relic.</summary>
public sealed record WornItem(int Slot, string Name, int ItemLevel, string? Stats = null, string? Materia = null);

/// <summary>Where the player stands: the numbers of the zone and of the map they see, and the place in the world.</summary>
public sealed record Standing(uint Zone, uint Map, double X, double Z);

/// <summary>What a card needs from the running game.</summary>
/// <param name="Job">Its number, because its letters differ between languages.</param>
/// <param name="Have">How many the player has of each item that was asked for.</param>
public sealed record Belongings(uint Job, IReadOnlyList<WornItem> Worn, IReadOnlyDictionary<uint, long> Have, int Level = 0, string? World = null, Standing? At = null)
{
    /// <summary>Their gear and items that they don't wear. Null when nobody looked.</summary>
    public Kept? Kept { get; init; }
}

/// <summary>
/// The card of an item in an answer. The AI only names the item: every number here is from the game's files, the running
/// game or Garland Tools.
/// </summary>
public sealed class ItemCards(GameFiles files, HttpClient http, ILiveGame? game)
{
    private const uint Gil = 1;
    private const int MostWays = 8;
    private const int PagesAtOnce = 8;
    private static readonly TimeSpan PageAge = TimeSpan.FromHours(6);

    /// <summary>The way that is shown first when the player can't pay for any right now.</summary>
    private static readonly string[] Order = ["gil", "exchange", "craft", "gather", "duty", "quest", "market", "other"];

    private readonly ConcurrentDictionary<uint, (JsonObject Sources, DateTimeOffset At)> pages = new();

    public async Task<JsonObject> DescribeAsync(uint id, CancellationToken ct) =>
        files.FindItem(id) is { } item
            ? (await DescribeAsync([item], ct).ConfigureAwait(false)).Cards[0]
            : new JsonObject { ["problem"] = "The game has no such item." };

    /// <summary>The cards of some items, and what the player has of these items and of everything they cost.</summary>
    public async Task<(JsonObject[] Cards, Belongings? Mine)> DescribeAsync(IReadOnlyList<ItemMatch> items, CancellationToken ct)
    {
        using var turns = new SemaphoreSlim(PagesAtOnce);
        var pages = await Task.WhenAll(items.Select(async item =>
        {
            await turns.WaitAsync(ct).ConfigureAwait(false);
            try
            {
                return await ReadAsync(item, ct).ConfigureAwait(false);
            }
            catch (InvalidOperationException)
            {
                return null;
            }
            finally
            {
                turns.Release();
            }
        })).ConfigureAwait(false);

        Belongings? mine = null;
        try
        {
            if (game is not null)
                mine = await game.GetBelongingsAsync([.. pages.OfType<JsonObject>().SelectMany(FindCosts).Concat(items.Select(item => item.Id)).Append(Gil).Distinct()], ct).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            // The cards are still right without what the player has.
        }

        return ([.. items.Select((item, index) =>
        {
            var card = Create(item, pages[index] ?? [], mine, files);
            if (pages[index] is null)
                card["note"] = "Garland Tools can't be reached right now, so how to get it is missing.";
            return card;
        })], mine);
    }

    /// <summary>Whether the player has everything that a way costs. A recipe also needs the job and its level, so it is never sure.</summary>
    public static bool CanPay(JsonObject way) => (string?)way["how"] is "gil" or "exchange" && ItemTools.List(way["costs"]) is { Count: > 0 } costs
        && costs.All(cost => ItemTools.Number(cost!["have"]) >= ItemTools.Number(cost["amount"]));

    private async Task<JsonObject> ReadAsync(ItemMatch item, CancellationToken ct)
    {
        if (pages.TryGetValue(item.Id, out var known) && DateTimeOffset.UtcNow - known.At < PageAge)
            return known.Sources;
        var page = await ItemTools.ReadSourcesAsync(http, item, files, ct).ConfigureAwait(false) ?? [];
        pages[item.Id] = (page, DateTimeOffset.UtcNow);
        return page;
    }

    /// <summary>Every item that some way to get it costs.</summary>
    private IEnumerable<uint> FindCosts(JsonObject sources) => ItemTools.List(sources["exchanges"]).SelectMany(offer => ItemTools.List(offer!["costs"]))
        .Concat(ItemTools.List(sources["recipes"]).SelectMany(recipe => ItemTools.List(recipe!["ingredients"])))
        .Select(cost => files.FindItem((string?)cost!["name"] ?? "")?.Id ?? 0).Where(id => id > 0);

    /// <param name="sources">What <see cref="ItemTools.DescribeSources"/> says.</param>
    public static JsonObject Create(ItemMatch item, JsonObject sources, Belongings? mine, GameFiles files)
    {
        var gear = files.FindGear(item.Id);
        var ways = new List<JsonObject>();

        if (sources["soldForGil"] is JsonObject sold && ItemTools.Number(sold["price"]) is { } price)
            Add("gil", Best(sold["by"]), [Cost(Gil, files.FindItem(Gil)?.Name ?? "Gil", price)]);
        foreach (var offer in ItemTools.List(sources["exchanges"]).OfType<JsonObject>())
        {
            var gives = ItemTools.List(offer["gives"]).OfType<JsonObject>().FirstOrDefault(one => (string?)one["name"] == item.Name);
            Add("exchange", Best(offer["by"]), Costs(offer["costs"]), ItemTools.Number(gives?["amount"]));
        }

        foreach (var recipe in ItemTools.List(sources["recipes"]).OfType<JsonObject>())
            Add("craft", Named((string?)recipe["job"] is { } job ? $"{job} {recipe["level"]}".Trim() : null), Costs(recipe["ingredients"]), ItemTools.Number(recipe["makes"]));
        foreach (var node in files.Almanac.Nodes.Where(node => node.Items.Contains(item.Id)).Take(2))
            Add("gather", new JsonObject { ["name"] = $"{node.Job} {node.Level}", ["zone"] = node.Zone, ["x"] = node.X, ["y"] = node.Y });
        foreach (var spot in ItemTools.List(sources["fishing"]).OfType<JsonObject>().Take(2))
            Add("gather", new JsonObject { ["name"] = $"Fisher {spot["level"]}".Trim(), ["zone"] = spot["zone"]?.DeepClone(), ["x"] = spot["x"]?.DeepClone(), ["y"] = spot["y"]?.DeepClone() });
        foreach (var duty in ItemTools.List(sources["duties"]).Take(3))
            Add("duty", Named((string?)duty!["name"]));
        foreach (var quest in ItemTools.List(sources["quests"]).Take(2))
            Add("quest", Named((string?)quest!["name"]));
        foreach (var other in new[] { "fates", "monsters", "achievements" }.SelectMany(kind => ItemTools.List(sources[kind]).Take(1)))
            Add("other", Named((string?)other!["name"]));
        foreach (var other in new[] { "insideOf", "fromAetherialReduction", "fromDesynthesis", "grownFrom" }.SelectMany(kind => ItemTools.List(sources[kind]).Take(1)))
            Add("other", Named(other?.ToString()));
        if (item.CanTrade)
            Add("market", null);

        return ItemTools.Tidy(new JsonObject
        {
            ["id"] = item.Id,
            ["name"] = item.Name,
            ["picture"] = Picture(item),
            ["kind"] = item.Category.Length > 0 ? item.Category : null,
            ["itemLevel"] = gear is null ? null : item.ItemLevel,
            ["level"] = gear is null ? null : item.EquipLevel,
            ["yours"] = FindWorn(),
            ["ways"] = new JsonArray([.. ways.OrderBy(way => CanPay(way) ? 0 : 1).ThenBy(way => Array.IndexOf(Order, (string)way["how"]!)).Take(MostWays)]),
        });

        void Add(string how, JsonObject? by, JsonObject[]? costs = null, double? makes = null)
        {
            ways.Add(ItemTools.Tidy(new JsonObject
            {
                ["how"] = how,
                ["gives"] = makes > 1 ? makes : null,
                ["costs"] = costs is { Length: > 0 } ? new JsonArray([.. costs]) : null,
                ["by"] = by?["name"]?.DeepClone(),
                ["place"] = FindPlace(by),
            }));
        }

        JsonObject? FindWorn()
        {
            // Of two rings, the lower one is what a new ring replaces.
            var worn = gear is null || mine is null || !gear.Jobs.Contains(mine.Job) ? null
                : mine.Worn.Where(one => gear.Slots.Contains(one.Slot)).MinBy(one => one.ItemLevel);
            return worn is null ? null : new JsonObject { ["name"] = worn.Name, ["itemLevel"] = worn.ItemLevel };
        }

        JsonObject? FindPlace(JsonObject? by)
        {
            if (by is null || (string?)by["zone"] is not { } zone || ItemTools.Number(by["x"]) is not { } x || ItemTools.Number(by["y"]) is not { } y)
                return null;
            return DescribePlace(files, zone, x, y, mine?.At);
        }

        JsonObject[] Costs(JsonNode? list) => [.. ItemTools.List(list).OfType<JsonObject>()
            .Select(cost => ((string?)cost["name"] ?? "", Amount: ItemTools.Number(cost["amount"]) ?? 1))
            .Where(cost => cost.Item1.Length > 0)
            .Select(cost => Cost(files.FindItem(cost.Item1)?.Id ?? 0, cost.Item1, cost.Amount))];

        JsonObject Cost(uint id, string name, double amount) => ItemTools.Tidy(new JsonObject
        {
            ["name"] = name,
            ["picture"] = files.FindItem(id) is { } cost ? Picture(cost) : null,
            ["amount"] = amount,
            ["have"] = mine is not null && mine.Have.TryGetValue(id, out var have) ? have : null,
        });

        // Somebody on a map helps more than somebody in a house.
        static JsonObject? Best(JsonNode? people) =>
            ItemTools.List(people).OfType<JsonObject>().OrderBy(person => person["aetheryte"] is not null ? 0 : person["x"] is not null ? 1 : 2).FirstOrDefault();
        static JsonObject? Named(string? name) => name is null ? null : new JsonObject { ["name"] = name };
        static string Picture(ItemMatch item) => $"/game/icon/{item.Icon}.png";
    }

    /// <summary>A spot for a card, with its map and how close the player is.</summary>
    internal static JsonObject DescribePlace(GameFiles files, string zone, double x, double y, Standing? at)
    {
        var map = files.FindMap(zone);
        var known = files.Zones.Find(zone);
        return ItemTools.Tidy(new JsonObject
        {
            ["zone"] = zone,
            ["x"] = Math.Round(x, 1),
            ["y"] = Math.Round(y, 1),
            ["picture"] = map is null ? null : $"/game/map/{map.Value.Id}.png",
            ["size"] = map?.Size,
            ["aetheryte"] = known?.FindAetheryte(x, y)?.Id,
            ["near"] = known is null ? null : FindNear(known, x, y, at),
        });
    }

    /// <summary>"here" is close enough to see the person. On another floor of the zone it is another map.</summary>
    private static string? FindNear(Zone zone, double x, double y, Standing? at)
    {
        if (at is null || at.Zone != zone.Id)
            return null;
        var (left, top) = zone.ToMap(at.X, at.Z);
        return at.Map == zone.MapId && Math.Sqrt(Math.Pow(left - x, 2) + Math.Pow(top - y, 2)) <= 1 ? "here" : "zone";
    }
}
