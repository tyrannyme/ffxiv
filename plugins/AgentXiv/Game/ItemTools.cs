using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>
/// Where items come from (Garland Tools) and what they sell for (Universalis). Players keep both sites up to date.
/// The model names an item and a world, and only the game's own number and name for them go into an address.
/// </summary>
public sealed class ItemTools(GameFiles files, HttpClient http)
{
    private const int MostOfAKind = 6;

    private static readonly string[] Crafters =
        ["Carpenter", "Blacksmith", "Armorer", "Goldsmith", "Leatherworker", "Weaver", "Alchemist", "Culinarian"];

    private static readonly string[] Gathering = ["Miner, mining", "Miner, quarrying", "Botanist, logging", "Botanist, harvesting"];

    private static readonly string[] Societies = ["Amalj'aa", "Sylphic", "Kobold", "Sahagin", "Ixali"];

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "get_item_sources",
            "How to get an item: who sells it and for what, where to gather it, its recipe, and the duties, quests and monsters that give it. " +
            "Use it for \"how do I get X?\", and before you name a shop, a place or a cost. For player prices use get_market_prices.",
            Schema.Object(Schema.Text("item", "The exact name or the ID, from search_items or the game.").Required()),
            (arguments, ct) => AnswerAsync(arguments, async item =>
            {
                if (await ReadSourcesAsync(http, item, files, ct).ConfigureAwait(false) is not { } sources)
                    return Problem($"Garland Tools doesn't know {item.Name}.");
                // As a link in an answer this becomes a card.
                sources["card"] = $"/item/{item.Id}";
                return sources;
            })),

        new Tool("game", "get_market_prices",
            "What an item sells for on the market boards of a world, a data center or a region, with the cheapest offers and the latest sales. " +
            "Use the player's current world unless they name another, and the data center to find the cheapest world. " +
            "Players collect these prices, so say how old they are when it's more than a few hours.",
            Schema.Object(
                Schema.Text("item", "The exact name or the ID, from search_items or the game.").Required(),
                Schema.Text("where", "A world, a data center or a region, such as North-America.").Required(),
                Schema.Flag("hqOnly", "Only high quality offers.")),
            (arguments, ct) => AnswerAsync(arguments, async item =>
            {
                if (!item.CanTrade)
                    return Problem($"{item.Name} can't be traded, so it is never on the market board.");
                var asked = arguments.Need("where");
                if (files.FindMarket(asked) is not { } market)
                    return Problem("There is no world, data center or region with that name.");
                var hq = arguments.Flag("hqOnly") ? "&hq=true" : "";
                var page = await Sites.ReadAsync(
                    http, $"https://universalis.app/api/v2/{Uri.EscapeDataString(market)}/{item.Id}?listings=8&entries=5{hq}", ct).ConfigureAwait(false) as JsonObject;
                return page is null
                    ? Problem($"Universalis has no prices for {item.Name} on {market}.")
                    : DescribePrices(page, item, market, DateTimeOffset.UtcNow);
            })),
    ];

    /// <summary>How to get an item, or null when Garland Tools doesn't know it.</summary>
    internal static async Task<JsonObject?> ReadSourcesAsync(HttpClient http, ItemMatch item, GameFiles files, CancellationToken ct) =>
        await Sites.ReadAsync(http, $"https://www.garlandtools.org/db/doc/item/en/3/{item.Id}.json", ct).ConfigureAwait(false) is JsonObject page
            ? DescribeSources(page, item, files) : null;

    private async Task<ToolResult> AnswerAsync(JsonObject arguments, Func<ItemMatch, Task<JsonObject>> describe)
    {
        var asked = arguments.Need("item");
        if (files.FindItem(asked) is { } item)
            return (await describe(item).ConfigureAwait(false)).ToJsonString();
        var problem = Problem("No item has exactly that name.");
        problem["closest"] = new JsonArray([.. files.FindItems(asked, 8).Select(match => JsonValue.Create(match.Name))]);
        return problem.ToJsonString();
    }

    private static JsonObject Problem(string text) => new() { ["problem"] = text };

    /// <summary>Takes what a player needs from Garland's page of an item. Leaves out what the item itself can buy.</summary>
    public static JsonObject DescribeSources(JsonObject page, ItemMatch item, GameFiles files)
    {
        var entry = page["item"] as JsonObject ?? [];
        var named = new Dictionary<(string, string), JsonObject>();
        foreach (var partial in List(page["partials"]).OfType<JsonObject>())
        {
            if (partial["obj"] is JsonObject about)
                named[($"{partial["type"]}", $"{partial["id"]}")] = about;
        }

        var answer = new JsonObject
        {
            ["item"] = item.Name,
            ["id"] = item.Id,
            ["picture"] = $"/game/icon/{item.Icon}.png",
            ["canTrade"] = item.CanTrade,
        };

        if (List(entry["vendors"]).Count > 0 && Number(entry["price"]) is { } price)
            answer["soldForGil"] = new JsonObject { ["price"] = price, ["by"] = People(entry["vendors"], Person) };

        // Shops the game no longer uses are filled with potions for 999 scrips. They have no seller, but neither have some real
        // ones, so only what is also sold for gil is left out.
        var isSold = answer.ContainsKey("soldForGil");
        Add("exchanges", List(entry["tradeShops"]).OfType<JsonObject>()
            .Where(shop => !isSold || List(shop["npcs"]).Count > 0)
            .OrderBy(shop => List(shop["npcs"]).Count > 0 ? 0 : 1)
            .SelectMany(shop => List(shop["listings"])
                .OfType<JsonObject>()
                .Where(offer => List(offer["item"]).OfType<JsonObject>().Any(gives => $"{gives["id"]}" == $"{item.Id}"))
                .Select(offer => new JsonObject
                {
                    ["shop"] = Copy(shop["shop"]),
                    ["gives"] = Amounts(offer["item"]),
                    ["costs"] = Amounts(offer["currency"]),
                    ["by"] = People(shop["npcs"], Person),
                }))
            .DistinctBy(offer => $"{offer["gives"]?.ToJsonString()}{offer["costs"]?.ToJsonString()}{offer["by"]?.ToJsonString()}"));

        Add("recipes", List(entry["craft"]).OfType<JsonObject>().Select(recipe => (JsonNode?)Tidy(new JsonObject
        {
            ["job"] = Number(recipe["job"]) is { } job and >= 8 and < 16 ? Crafters[(int)job - 8] : null,
            ["level"] = Copy(recipe["lvl"]),
            ["stars"] = Copy(recipe["stars"]),
            ["makes"] = Copy(recipe["yield"]) ?? 1,
            ["craftsmanship"] = Copy(recipe["craftsmanshipReq"]),
            ["control"] = Copy(recipe["controlReq"]),
            ["needsBook"] = ItemName(recipe["unlockId"]),
            ["ingredients"] = Amounts(recipe["ingredients"]),
        })));

        Add("gathering", Find("nodes", "node", node => new JsonObject
        {
            ["job"] = Number(node["t"]) is { } kind and >= 0 and < 4 ? Gathering[(int)kind] : null,
            ["spot"] = Copy(node["n"]),
            ["zone"] = Place(node["z"]),
            ["level"] = Copy(node["l"]),
            ["kind"] = Copy(node["lt"]),
            ["eorzeaHours"] = Copy(node["ti"]),
        }));
        Add("fishing", Find("fishingSpots", "fishing", spot => new JsonObject
        {
            ["spot"] = Copy(spot["n"]), ["zone"] = Place(spot["z"]), ["level"] = Copy(spot["l"]), ["x"] = Copy(spot["x"]), ["y"] = Copy(spot["y"]),
            ["aetheryte"] = Aetheryte(spot["z"], spot["x"], spot["y"])?.Name, ["teleport"] = Aetheryte(spot["z"], spot["x"], spot["y"])?.Button, ["flag"] = Flag(spot["z"], spot["x"], spot["y"]),
        }));
        Add("duties", Find("instances", "instance", duty => new JsonObject
        {
            ["name"] = Copy(duty["n"]), ["kind"] = Copy(duty["t"]), ["level"] = Copy(duty["min_lvl"]), ["itemLevel"] = Copy(duty["min_ilvl"]),
        }));
        Add("quests", Find("quests", "quest", quest => new JsonObject { ["name"] = Copy(quest["n"]), ["where"] = Copy(quest["l"]) }));
        Add("monsters", Find("drops", "mob", mob => new JsonObject { ["name"] = Copy(mob["n"]), ["level"] = Copy(mob["l"]), ["zone"] = Place(mob["z"]) }));
        Add("fates", Find("fates", "fate", fate => new JsonObject { ["name"] = Copy(fate["n"]), ["level"] = Copy(fate["l"]), ["zone"] = Place(fate["z"]) }));
        Add("achievements", Find("achievements", "achievement", achievement => new JsonObject { ["name"] = Copy(achievement["n"]) }));
        Add("insideOf", List(entry["loot"]).Concat(List(entry["treasure"])).Select(ItemName));
        Add("fromAetherialReduction", List(entry["reducedFrom"]).Select(ItemName));
        Add("fromDesynthesis", List(entry["desynthedFrom"]).Select(ItemName));
        Add("grownFrom", List(entry["seeds"]).Select(ItemName));
        if (List(entry["ventures"]).Count > 0)
            answer["retainersBringIt"] = true;
        if (List(entry["voyages"]).Count > 0)
            answer["companyVoyagesBringIt"] = true;

        if (answer.Count == 4)
            answer["problem"] = "Garland Tools lists no way to get it. It may come from an event, the online store or an old patch.";
        answer["source"] = $"https://www.garlandtools.org/db/#item/{item.Id}";
        return answer;

        // A long list is cut, and says how long it was.
        void Add(string name, IEnumerable<JsonNode?> entries)
        {
            var found = entries.OfType<JsonNode>().ToArray();
            if (found.Length == 0)
                return;
            answer[name] = new JsonArray(found[..Math.Min(found.Length, MostOfAKind)]);
            if (found.Length > MostOfAKind)
                answer[$"{name}InAll"] = found.Length;
        }

        IEnumerable<JsonNode?> Find(string list, string type, Func<JsonObject, JsonObject> describe) =>
            List(entry[list]).Select(id => $"{id}").Distinct().Where(id => named.ContainsKey((type, id))).Select(id => Tidy(describe(named[(type, id)])));

        JsonArray People(JsonNode? ids, Func<JsonObject, JsonObject> describe) => new([.. List(ids)
            .Select(id => named.GetValueOrDefault(("npc", $"{id}"))).OfType<JsonObject>().OrderBy(Trouble).Take(MostOfAKind).Select(person => (JsonNode?)Tidy(describe(person)))]);

        // How hard it is to buy from somebody. A city or a field has its own aetheryte, and a housing ward has not. The vendors of
        // these societies only sell to a player who did their quests.
        int Trouble(JsonObject person) => Societies.Any(society => $"{person["n"]}".StartsWith(society, StringComparison.Ordinal)) ? 2
            : Aetheryte(person["l"], List(person["c"]).ElementAtOrDefault(0), List(person["c"]).ElementAtOrDefault(1))?.X is null ? 1 : 0;

        JsonObject Person(JsonObject person) => new()
        {
            ["name"] = Copy(person["n"]),
            ["zone"] = Place(person["l"]),
            // In the housing wards this is only the number of a plot.
            ["spot"] = Place(person["a"]) is { } spot && !int.TryParse($"{spot}", out _) ? spot : null,
            ["x"] = Number(List(person["c"]).ElementAtOrDefault(0)),
            ["y"] = Number(List(person["c"]).ElementAtOrDefault(1)),
            ["aetheryte"] = Aetheryte(person["l"], List(person["c"]).ElementAtOrDefault(0), List(person["c"]).ElementAtOrDefault(1))?.Name,
            ["teleport"] = Aetheryte(person["l"], List(person["c"]).ElementAtOrDefault(0), List(person["c"]).ElementAtOrDefault(1))?.Button,
            ["flag"] = Flag(person["l"], List(person["c"]).ElementAtOrDefault(0), List(person["c"]).ElementAtOrDefault(1)),
        };

        JsonArray Amounts(JsonNode? list) => new([.. List(list).OfType<JsonObject>().Select(part => (JsonNode?)Tidy(new JsonObject
        {
            ["name"] = ItemName(part["id"]),
            ["amount"] = Copy(part["amount"]),
            ["hq"] = Number(part["hq"]) is 1 ? true : null,
        }))]);

        JsonNode? ItemName(JsonNode? id) => Number(id) is > 0 and <= uint.MaxValue and var number ? files.FindItem((uint)number)?.Name : null;
        ZoneAetheryte? Aetheryte(JsonNode? zone, JsonNode? x, JsonNode? y) => Number(x) is { } left && Number(y) is { } top
            ? files.Zones.Find($"{Place(zone)}")?.FindAetheryte(left, top) : null;
        string? Flag(JsonNode? zone, JsonNode? x, JsonNode? y) => Number(x) is { } left && Number(y) is { } top ? files.Zones.Find($"{Place(zone)}")?.Flag(left, top) : null;
        JsonNode? Place(JsonNode? id) => Number(id) is > 0 and <= uint.MaxValue and var number ? files.FindPlace((uint)number) : null;
    }

    /// <summary>Leaves out the names of retainers and buyers: nobody needs them to find a price.</summary>
    public static JsonObject DescribePrices(JsonObject page, ItemMatch item, string market, DateTimeOffset now)
    {
        var answer = new JsonObject
        {
            ["item"] = item.Name,
            ["id"] = item.Id,
            ["where"] = market,
            ["cheapest"] = Price("minPriceNQ"),
            ["cheapestHq"] = Price("minPriceHQ"),
            ["usuallySellsFor"] = Price("averagePriceNQ"),
            ["usuallySellsForHq"] = Price("averagePriceHQ"),
            ["soldPerDay"] = Number(page["regularSaleVelocity"]) is { } speed ? Math.Round(speed, 1) : null,
            ["offers"] = new JsonArray([.. List(page["listings"]).OfType<JsonObject>().Select(offer => (JsonNode?)Describe(offer))]),
            ["latestSales"] = new JsonArray([.. List(page["recentHistory"]).OfType<JsonObject>().Select(sale =>
            {
                var described = Describe(sale);
                described["hoursAgo"] = Hours(Number(sale["timestamp"]) * 1000);
                return (JsonNode?)described;
            })]),
            ["checkedHoursAgo"] = Hours(Number(page["lastUploadTime"])),
            ["source"] = $"https://universalis.app/market/{item.Id}",
        };
        return Tidy(answer);

        JsonNode? Price(string name) => Number(page[name]) is > 0 and var price ? Math.Round(price) : null;

        JsonNode? Hours(double? milliseconds) =>
            milliseconds is > 0 and var time ? Math.Max(0, Math.Round((now.ToUnixTimeMilliseconds() - time) / 3_600_000, 1)) : null;

        static JsonObject Describe(JsonObject sale) => Tidy(new JsonObject
        {
            ["each"] = Copy(sale["pricePerUnit"]),
            ["amount"] = Copy(sale["quantity"]),
            ["hq"] = (bool?)sale["hq"] is true ? true : null,
            ["world"] = Copy(sale["worldName"]),
        });
    }

    internal static JsonArray List(JsonNode? node) => node as JsonArray ?? [];

    private static JsonNode? Copy(JsonNode? node) => node?.DeepClone();

    /// <summary>Garland writes some numbers as text.</summary>
    internal static double? Number(JsonNode? node) =>
        node is JsonValue value && double.TryParse(value.ToString(), NumberStyles.Float, CultureInfo.InvariantCulture, out var number) ? number : null;

    internal static JsonObject Tidy(JsonObject described)
    {
        foreach (var name in described.Where(field => field.Value is null).Select(field => field.Key).ToArray())
            described.Remove(name);
        return described;
    }
}
