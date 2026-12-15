using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>
/// What to wear next, in one step: the game's files know everything that a job can wear, and the cards of items know what it costs
/// and what the player has.
/// </summary>
public sealed class UpgradeTool(GameFiles files, HttpClient http, ItemCards cards, ILiveGame? game)
{
    private const int MostCandidates = 30;
    private const int MostNow = 2;
    private const int MostWays = 3;

    /// <summary>What the model calls a place, its numbers in the game's list of worn gear, and what it is called in a published set.</summary>
    private static readonly (string Name, int[] Slots, string[] InSet)[] Places =
    [
        ("weapon", [0], ["weapon"]), ("shield", [1], ["shield"]), ("head", [2], ["head"]), ("body", [3], ["body"]), ("hands", [4], ["hands"]), ("legs", [6], ["legs"]),
        ("feet", [7], ["feet"]), ("earrings", [8], ["earrings"]), ("necklace", [9], ["necklace"]), ("bracelets", [10], ["bracelets"]), ("ring", [11, 12], ["right ring", "left ring"]),
    ];

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "find_upgrade",
            "What the player can wear next instead of what they wear now, for their job and level: what they can pay for right now, the next steps after that, " +
            "who sells it where, costs with how many they have, market prices, and at the highest level the best in slot. Use it for \"find a better weapon\" and " +
            "\"what should I upgrade?\". It looks at their gear and money itself, so you need no other tool and no search for this. " +
            "When what they wear is already the best, with the same stats or materia as `bestInSlot`, say only that, in one sentence. When only those differ, say only what to change.",
            Schema.Object(Schema.Choice("slot", "What they ask about, or any for the one that is furthest behind.", ["any", .. Places.Select(place => place.Name)])),
            async (arguments, ct) => (await FindAsync(arguments.Text("slot"), ct).ConfigureAwait(false)).ToJsonString()),
    ];

    private async Task<JsonObject> FindAsync(string? asked, CancellationToken ct)
    {
        if (await game!.GetBelongingsAsync([], ct).ConfigureAwait(false) is not { } player || files.FindJob(player.Job) is not { } job)
            return new JsonObject { ["problem"] = "No character is in the world." };
        var place = Places.FirstOrDefault(place => place.Name == asked);
        if (place.Name is null)
        {
            var behind = player.Worn.Where(worn => Places.Any(one => one.Slots.Contains(worn.Slot))).MinBy(worn => worn.ItemLevel);
            place = behind is null ? Places[0] : Places.First(one => one.Slots.Contains(behind.Slot));
        }

        // Of two rings, the lower one is what a new ring replaces. Most rings can't be worn twice.
        var here = player.Worn.Where(worn => place.Slots.Contains(worn.Slot)).OrderBy(worn => worn.ItemLevel).ToArray();
        var better = files.FindGear(job.Id, player.Level, place.Slots, here.FirstOrDefault()?.ItemLevel ?? 0)
            .Where(item => here.All(worn => worn.Name != item.Name)).Take(MostCandidates).ToArray();

        var reading = cards.DescribeAsync(better, ct);
        var pricing = ReadPricesAsync([.. better.Where(item => item.CanTrade).Select(item => item.Id)], player.World, ct);
        var choosing = player.Level >= files.HighestLevel ? ReadBestAsync(job, place.InSet, player.Kept, ct) : Task.FromResult<(JsonArray?, string?)>((null, null));
        var (described, mine) = await reading.ConfigureAwait(false);
        var prices = await pricing.ConfigureAwait(false);
        var (best, set) = await choosing.ConfigureAwait(false);

        var answer = Describe(job, player.Level, place.Name, here, described, mine, prices, best, set, files.Zones);
        if (Places.All(one => one.Name != asked))
            answer["whyThisSlot"] = "Nothing else they wear has a lower item level. When it has nothing better either, all of their gear is as high as it gets.";
        return answer;
    }

    /// <param name="cards">Of everything better, best first.</param>
    /// <param name="prices">The lowest price on the player's world and on their data center.</param>
    public static JsonObject Describe(
        JobMatch job, int level, string place, IReadOnlyList<WornItem> here, IReadOnlyList<JsonObject> cards, Belongings? mine,
        IReadOnlyDictionary<uint, (double? World, double? DataCenter)> prices, JsonArray? best, string? set, Zones zones)
    {
        var gil = mine?.Have.GetValueOrDefault(1u) ?? 0;
        var found = cards.Select(card =>
        {
            var id = (uint)card["id"]!;
            var price = prices.GetValueOrDefault(id);
            var ways = ItemTools.List(card["ways"]).OfType<JsonObject>().Select(way => (Way: way, Now: ItemCards.CanPay(way)
                || ((string?)way["how"] is "market" && (price.World <= gil || price.DataCenter <= gil)))).OrderBy(way => way.Now ? 0 : 1).ToArray();
            var kept = mine?.Kept?.Items.GetValueOrDefault(id);
            var has = kept is not null || mine?.Have.GetValueOrDefault(id) > 0;
            return (Has: has, Now: ways.Any(way => way.Now), How: (string?)ways.FirstOrDefault().Way?["how"], Item: ItemTools.Tidy(new JsonObject
            {
                ["item"] = card["name"]!.DeepClone(),
                ["itemLevel"] = card["itemLevel"]?.DeepClone(),
                ["hasOne"] = kept,
                ["card"] = $"/item/{id}",
                ["ways"] = has ? null : new JsonArray([.. ways.Take(MostWays).Select(way => DescribeWay(way.Way, price, zones))]),
                ["note"] = card["note"]?.DeepClone(),
            }));
        }).ToArray();

        var now = found.Where(one => one is { Has: false, Now: true }).Take(MostNow).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["job"] = $"{job.Name} {level}",
            ["slot"] = place,
            ["wears"] = new JsonArray([.. here.Select(worn => ItemTools.Tidy(new JsonObject
            {
                ["item"] = worn.Name, ["itemLevel"] = worn.ItemLevel, ["stats"] = worn.Stats, ["materia"] = worn.Materia,
            }))]),
            ["nothingBetter"] = found.Length == 0 ? "No item for this job and level has a higher item level." : null,
            ["hasButDoesNotWear"] = List(found.Where(one => one.Has).Take(1)),
            ["canPayForNow"] = List(now),
            // The best of each kind, so a shop isn't hidden behind five duties.
            ["later"] = List(found.Where(one => one is { Has: false, Now: false }).GroupBy(one => one.How).Select(kind => kind.First())
                .OrderByDescending(one => ItemTools.Number(one.Item["itemLevel"]))),
            ["bestInSlot"] = best,
            ["notSeen"] = mine is null ? null : (mine.Kept ?? Kept.From(null)).Unseen,
            ["source"] = found.Length == 0 ? set : "https://www.garlandtools.org/",
        });

        static JsonArray? List(IEnumerable<(bool Has, bool Now, string? How, JsonObject Item)> items) =>
            items.Select(one => (JsonNode?)one.Item).ToArray() is { Length: > 0 } list ? new JsonArray(list) : null;
    }

    private static JsonObject DescribeWay(JsonObject way, (double? World, double? DataCenter) price, Zones zones)
    {
        var place = way["place"];
        var isMarket = (string?)way["how"] is "market";
        return ItemTools.Tidy(new JsonObject
        {
            ["how"] = way["how"]!.DeepClone(),
            ["by"] = way["by"]?.DeepClone(),
            ["costs"] = way["costs"] is JsonArray costs
                ? string.Join(", ", costs.Select(cost => $"{cost!["amount"]} {cost["name"]}{(cost["have"] is { } have ? $" (has {have})" : "")}")) : null,
            ["where"] = place is null ? null : $"{place["zone"]} ({place["x"]}, {place["y"]})",
            ["flag"] = place is null ? null : zones.Find($"{place["zone"]}")?.Flag((double)place["x"]!, (double)place["y"]!),
            ["cheapestOnTheirWorld"] = isMarket ? price.World : null,
            ["cheapestOnTheirDataCenter"] = isMarket ? price.DataCenter : null,
        });
    }

    /// <summary>The lowest price of each item, high quality when there is one.</summary>
    private async Task<IReadOnlyDictionary<uint, (double? World, double? DataCenter)>> ReadPricesAsync(uint[] items, string? world, CancellationToken ct)
    {
        if (items.Length == 0 || world is null || files.FindMarket(world) is not { } market)
            return new Dictionary<uint, (double?, double?)>();
        try
        {
            var page = await Sites.ReadAsync(http, $"https://universalis.app/api/v2/aggregated/{Uri.EscapeDataString(market)}/{string.Join(',', items)}", ct).ConfigureAwait(false);
            return ItemTools.List(page?["results"]).OfType<JsonObject>().ToDictionary(one => (uint)one["itemId"]!, one => (Price(one, "world"), Price(one, "dc")));
        }
        catch (InvalidOperationException)
        {
            // Without prices the market is still one of the ways.
            return new Dictionary<uint, (double?, double?)>();
        }

        static double? Price(JsonObject item, string where) =>
            ItemTools.Number(item["hq"]?["minListing"]?[where]?["price"]) ?? ItemTools.Number(item["nq"]?["minListing"]?[where]?["price"]);
    }

    private async Task<(JsonArray? Best, string? Source)> ReadBestAsync(JobMatch job, string[] inSet, Kept? kept, CancellationToken ct)
    {
        GearSheet? sheet = null;
        try
        {
            sheet = await new BestInSlotSheets(files, http).ReadAsync(job, null, ct).ConfigureAwait(false);
        }
        catch (InvalidOperationException)
        {
            // The next steps are right without it.
        }

        if (sheet is null)
            return (null, null);
        var choices = sheet.Sets.SelectMany(set => inSet.Where(set.Gear.ContainsKey).Select(slot => (Set: set.Name, Gear: set.Gear[slot])))
            .GroupBy(one => one.Gear)
            .Select(one => (JsonNode?)ItemTools.Tidy(new JsonObject
            {
                ["item"] = one.Key.ToString(),
                ["inSets"] = string.Join(" / ", one.Select(choice => choice.Set).Distinct()),
                ["hasOne"] = one.Key.Id is { } id ? kept?.Items.GetValueOrDefault(id) : null,
            }));
        return (new JsonArray([.. choices]), sheet.Source);
    }
}
