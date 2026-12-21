using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>What a finished item sells for on the player's world, of the quality that people buy.</summary>
/// <param name="Cheapest">The lowest offer now.</param>
/// <param name="Usual">What people paid lately, on average.</param>
internal sealed record Sale(long? Cheapest, long? Usual, double PerDay, bool IsHighQuality)
{
    /// <summary>What one will bring. An offer far above what people pay says nothing, and neither does an old sale when there are cheaper offers.</summary>
    public long? Each => Cheapest is { } now && Usual is { } usual ? Math.Min(now, usual) : Cheapest ?? Usual;
}

/// <summary>
/// What the player can craft, what is missing for it, and whether to buy or make each part. The recipes are the game's, what the player has comes
/// from the running game, prices from Universalis and merchants from Garland Tools.
/// </summary>
public sealed class CraftTools(GameFiles files, HttpClient http, ItemCards cards, ILiveGame? game)
{
    public const int MostAtOnce = 999;
    private const int MostPrices = 100;
    private const int MostFound = 8;
    private const int MostAlmost = 4;
    private static readonly TimeSpan PriceAge = TimeSpan.FromMinutes(10);

    private readonly ConcurrentDictionary<(string World, uint Item), (MarketPrice Price, DateTimeOffset At)> offers = new();
    private readonly ConcurrentDictionary<(string World, uint Item), (Sale Sale, DateTimeOffset At)> sales = new();

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "plan_craft",
            "Everything for crafting one item: what the player still misses, also of the parts of its parts, and for each whether buying, making or gathering it is best, " +
            "with prices on their world and what the finished item sells for. Use it for \"can I make X?\", \"what do I need for X?\" and \"buy or craft?\". " +
            "It looks at their bags, saddlebag, crafter levels and books itself. End with a link to its `card` on a line of its own: the card has the whole list, " +
            "so say only whether it's worth it and what to do first.",
            Schema.Object(Schema.Text("item", "The exact name or the ID.").Required(), Schema.Integer("amount", "How many they want. 1 when left out.")),
            async (arguments, ct) => (await PlanAsync(arguments.Need("item"), arguments.Integer("amount", 1, 1, MostAtOnce), ct).ConfigureAwait(false)).ToJsonString()),

        new Tool("game", "find_crafts",
            "What the player can craft right now with what is in their bags and saddlebag, or else what they are closest to. Use it for \"what can I make?\", " +
            "\"what should I craft to sell?\" and \"what can I craft to level?\". For one of them, link to its `card` on a line of its own.",
            Schema.Object(
                Schema.Text("job", "A crafter, such as Weaver. All of them when left out."),
                Schema.Text("query", "Words from the item's name."),
                Schema.Choice("best", "value puts first what sells for the most, level what is closest to the crafter's level. value when left out.", "value", "level")),
            async (arguments, ct) => (await FindAsync(arguments.Text("job"), arguments.Text("query"), arguments.Text("best") is "level", ct).ConfigureAwait(false)).ToJsonString()),
    ];

    /// <summary>For the card: the whole plan, with what the player chose on it.</summary>
    public async Task<JsonObject> DescribeAsync(uint id, int amount, IReadOnlySet<uint> craft, IReadOnlySet<uint> buy, CancellationToken ct)
    {
        if (files.FindItem(id) is not { } item || !files.Recipes.Find(id).Any())
            return Problem("There is no recipe for that.");
        if (await GetWorkshopAsync(ct).ConfigureAwait(false) is not { } workshop)
            return Problem("Your bags can’t be seen until you’re in the game.");

        var recipe = CraftPlanner.Choose(files.Recipes, workshop, id)!;
        var parts = CraftPlanner.FindParts(files.Recipes, workshop, recipe);
        var pricing = ReadPricesAsync(workshop.World, parts, ct);
        var selling = ReadSalesAsync(workshop.World, [id], ct);
        var sold = await FindMerchantsAsync(parts, ct).ConfigureAwait(false);
        var (prices, note) = await pricing.ConfigureAwait(false);
        var plan = new CraftPlanner(files.Recipes, workshop, prices, sold.ToDictionary(one => one.Key, one => one.Value.Each), files.Almanac.Nodes, Gatherers) { AlwaysCraft = craft, AlwaysBuy = buy }
            .Plan(recipe, amount);
        return Describe(item, plan, workshop, (await selling.ConfigureAwait(false)).Sales.GetValueOrDefault(id), sold, note);
    }

    private async Task<JsonObject> PlanAsync(string asked, int amount, CancellationToken ct)
    {
        if (files.FindItem(asked) is not { } item)
        {
            var problem = Problem("No item has exactly that name.");
            problem["closest"] = new JsonArray([.. files.FindItems(asked, 8).Select(match => JsonValue.Create(match.Name))]);
            return problem;
        }

        if (!files.Recipes.Find(item.Id).Any())
            return Problem($"{item.Name} can't be crafted. get_item_sources says how to get it.");
        var none = new HashSet<uint>();
        var card = await DescribeAsync(item.Id, amount, none, none, ct).ConfigureAwait(false);
        return card.ContainsKey("problem") ? card : ForModel(card);
    }

    /// <summary>The same plan without what only the page needs.</summary>
    private static JsonObject ForModel(JsonObject card)
    {
        var lines = ItemTools.List(card["lines"]).OfType<JsonObject>().ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["item"] = card["name"]!.DeepClone(),
            ["amount"] = card["amount"]!.DeepClone(),
            ["card"] = (long)card["amount"]! == 1 ? $"/craft/{card["id"]}" : $"/craft/{card["id"]}/{card["amount"]}",
            ["madeBy"] = $"{card["job"]} {card["level"]}",
            ["cantMakeIt"] = card["blocked"]?.DeepClone(),
            ["hasEverything"] = lines.All(line => (string)line["how"]! == "have"),
            ["costOfWhatIsMissing"] = card["cost"]?.DeepClone(),
            ["sellsFor"] = card["sells"]?.DeepClone(),
            ["missing"] = new JsonArray([.. lines.Where(line => (string)line["how"]! != "have").Select(line => (JsonNode?)ItemTools.Tidy(new JsonObject
            {
                ["item"] = line["name"]!.DeepClone(),
                ["missing"] = line["missing"]!.DeepClone(),
                ["canFetch"] = line["elsewhere"]?.DeepClone(),
                ["for"] = line["for"]?.DeepClone(),
                ["best"] = line["how"]!.DeepClone(),
                ["cost"] = line["cost"]?.DeepClone(),
                ["toBuy"] = line["buy"]?.DeepClone(),
                ["toCraft"] = line["craft"]?.DeepClone(),
                ["cantCraft"] = line["blocked"]?.DeepClone(),
                ["merchant"] = line["by"]?.DeepClone(),
                ["gatherAs"] = line["gather"]?.DeepClone(),
            }))]),
            ["has"] = string.Join(", ", lines.Where(line => (string)line["how"]! == "have").Select(line => $"{line["need"]} {line["name"]}")),
            ["inTheSaddlebag"] = string.Join(", ", lines.Where(line => line["saddlebag"] is not null).Select(line => $"{line["saddlebag"]} {line["name"]}")) is { Length: > 0 } stored ? stored : null,
            ["notSeen"] = card["notSeen"]?.DeepClone(),
            ["note"] = card["note"]?.DeepClone(),
            ["source"] = card["world"] is null ? null : $"https://universalis.app/market/{card["id"]}",
        });
    }

    private async Task<JsonObject> FindAsync(string? jobName, string? query, bool isForLevels, CancellationToken ct)
    {
        uint? job = null;
        if (jobName is not null && (job = files.FindJob(jobName)?.Id) is not (>= Recipes.FirstCrafter and < Recipes.FirstCrafter + 8))
            return Problem("That is not a crafter.");
        if (await GetWorkshopAsync(ct).ConfigureAwait(false) is not { } workshop)
            return Problem("No character is in the world.");

        var words = (query ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        var able = files.Recipes.All.Where(recipe => (job is null || recipe.Job == job) && workshop.CanMake(recipe))
            .Select(recipe => (Recipe: recipe, Item: files.FindItem(recipe.Item), Times: recipe.Parts.Min(part => workshop.Count(part.Item) / part.Amount)))
            .Where(one => one.Item is not null && words.All(word => one.Item.Name.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .GroupBy(one => one.Recipe.Item).Select(same => same.MaxBy(one => one.Times)).ToArray();
        // The crafter is behind its own recipes by as many levels as it is above them.
        int Distance(Recipe recipe) => workshop.Levels[recipe.Job] - recipe.Level;
        var ready = able.Where(one => one.Times > 0 && (isForLevels || one.Item!.CanTrade)).OrderBy(one => Distance(one.Recipe)).ThenBy(one => one.Item!.CanTrade ? 0 : 1).ThenByDescending(one => one.Times).Take(MostPrices).ToArray();
        var (selling, note) = await ReadSalesAsync(workshop.World, [.. ready.Select(one => one.Recipe.Item)], ct).ConfigureAwait(false);
        if (!isForLevels)
            ready = [.. ready.OrderByDescending(one => Worth(selling.GetValueOrDefault(one.Recipe.Item), one.Times * one.Recipe.Makes))];

        var answer = new JsonObject
        {
            ["canMakeNow"] = new JsonArray([.. ready.Take(MostFound).Select(one => (JsonNode?)ItemTools.Tidy(new JsonObject
            {
                ["item"] = one.Item!.Name,
                ["card"] = $"/craft/{one.Item.Id}",
                ["madeBy"] = Crafter(one.Recipe),
                ["enoughFor"] = one.Times * one.Recipe.Makes,
                ["sellsFor"] = DescribeSale(selling.GetValueOrDefault(one.Recipe.Item)),
            }))]),
            ["inAll"] = ready.Length,
            ["notSeen"] = NotSeen(workshop),
            ["note"] = note,
        };
        if (ready.Length == 0)
        {
            answer["closest"] = new JsonArray([.. able.Select(one => (one.Recipe, one.Item, Missing: one.Recipe.Parts.Where(part => workshop.Count(part.Item) < part.Amount).ToArray()))
                // Having only the crystals for something is not close to it.
                .Where(one => one.Missing.Length > 0 && one.Missing.Length * 2 <= one.Recipe.Parts.Count)
                .OrderBy(one => one.Missing.Length).ThenBy(one => Distance(one.Recipe)).Take(MostAlmost)
                .Select(one => (JsonNode?)new JsonObject
                {
                    ["item"] = one.Item!.Name,
                    ["card"] = $"/craft/{one.Item.Id}",
                    ["madeBy"] = Crafter(one.Recipe),
                    ["missing"] = string.Join(", ", one.Missing.Select(part => $"{part.Amount - workshop.Count(part.Item)} {files.FindItem(part.Item)?.Name}")),
                })]);
        }

        return ItemTools.Tidy(answer);

        // What sells within a day counts. The hundredth chair waits for a buyer.
        static double Worth(Sale? sale, long amount) => (sale?.Each ?? 0) * Math.Min(amount, sale?.PerDay ?? 0);
    }

    private JsonObject Describe(
        ItemMatch item, CraftPlan plan, Workshop workshop, Sale? sale, IReadOnlyDictionary<uint, (long Each, JsonObject Way)> sold, string? note) => ItemTools.Tidy(new JsonObject
    {
        ["id"] = item.Id,
        ["name"] = item.Name,
        ["picture"] = Picture(item),
        ["amount"] = plan.Amount,
        ["makes"] = plan.Recipe.Makes > 1 ? plan.Recipe.Makes : null,
        ["job"] = JobName(plan.Recipe),
        ["level"] = plan.Recipe.Level,
        ["stars"] = plan.Recipe.Stars > 0 ? plan.Recipe.Stars : null,
        ["blocked"] = WhyNot(plan.Recipe, workshop),
        ["cost"] = plan.Cost,
        ["gil"] = workshop.Gil,
        ["sells"] = item.CanTrade ? DescribeSale(sale) : null,
        ["world"] = workshop.World is { } world ? files.FindMarket(world) : null,
        ["lines"] = new JsonArray([.. plan.Lines.Select(line => (JsonNode?)DescribeLine(line, workshop, sold))]),
        ["notSeen"] = NotSeen(workshop),
        ["note"] = note,
    });

    private JsonObject DescribeLine(CraftLine line, Workshop workshop, IReadOnlyDictionary<uint, (long Each, JsonObject Way)> sold)
    {
        var item = files.FindItem(line.Item);
        var way = line.How == How.Merchant ? sold[line.Item].Way : null;
        return ItemTools.Tidy(new JsonObject
        {
            ["id"] = line.Item,
            ["name"] = item?.Name ?? "Something",
            ["picture"] = item is null ? null : Picture(item),
            ["need"] = line.Need,
            ["have"] = line.Bags,
            ["saddlebag"] = line.Saddlebag > 0 ? line.Saddlebag : null,
            ["missing"] = line.Missing,
            ["elsewhere"] = line.Missing > 0 ? workshop.OnRetainers?.GetValueOrDefault(line.Item) : null,
            ["for"] = line.Missing > 0 && line.For.Count > 0 ? string.Join(" and ", line.For.Select(one => files.FindItem(one)?.Name)) : null,
            ["how"] = line.How.ToString().ToLowerInvariant(),
            ["cost"] = line.How is How.Merchant or How.Market or How.Craft ? line.Cost : null,
            ["buy"] = line.Buy,
            ["craft"] = line.Craft,
            ["canCraft"] = line.Recipe is { } recipe && line.Missing > 0 && workshop.CanMake(recipe) ? true : null,
            ["crafter"] = line.Recipe is { } made && line.Missing > 0 ? Crafter(made) : null,
            ["blocked"] = line.Recipe is { } wanted && line.Missing > 0 ? WhyNot(wanted, workshop) : null,
            ["by"] = way?["by"]?.DeepClone(),
            ["place"] = way?["place"]?.DeepClone(),
            ["gather"] = line.Missing > 0 && line.Node is { } node ? $"{node.Job} {node.Level} in {node.Zone}" : null,
        });
    }

    private static JsonObject? DescribeSale(Sale? sale) => sale?.Each is not { } each ? null : ItemTools.Tidy(new JsonObject
    {
        ["each"] = each,
        ["cheapestNow"] = sale.Cheapest,
        ["usually"] = sale.Usual,
        ["perDay"] = Math.Round(sale.PerDay, 1),
        ["highQuality"] = sale.IsHighQuality ? true : null,
    });

    private string? WhyNot(Recipe recipe, Workshop workshop)
    {
        var level = workshop.Levels.GetValueOrDefault(recipe.Job);
        return level < recipe.Level ? level == 0 ? $"You don’t have {JobName(recipe)} yet" : $"Your {JobName(recipe)} is {level}, this needs {recipe.Level}"
            : !workshop.Locked.Contains(recipe.Id) ? workshop.NeedsSpecialist(recipe) ? $"Only for a specialist {JobName(recipe)}" : null : recipe.Book is { } book ? $"Needs {book}" : "Needs a quest first";
    }

    private static string? NotSeen(Workshop workshop) =>
        (workshop.Saddlebag, workshop.OnRetainers) switch
        {
            (null, null) => "The saddlebag can't be seen until they open it once after logging in, and nobody looked at the retainers.",
            (null, _) => "The saddlebag can't be seen until they open it once after logging in. What is with retainers isn't counted.",
            (_, null) => "Retainers weren't looked at.",
            _ => "What is with retainers isn't counted.",
        };

    private string JobName(Recipe recipe) => files.FindJob(recipe.Job)?.Name ?? "Crafter";
    private string Crafter(Recipe recipe) => $"{JobName(recipe)} {recipe.Level}";
    private static string Picture(ItemMatch item) => $"/game/icon/{item.Icon}.png";
    private static JsonObject Problem(string text) => new() { ["problem"] = text };

    private Dictionary<string, uint> Gatherers => new[] { "Miner", "Botanist" }.Select(name => files.FindJob(name)).OfType<JobMatch>().ToDictionary(job => job.Name, job => job.Id);

    private async Task<Workshop?> GetWorkshopAsync(CancellationToken ct)
    {
        try
        {
            return game is null ? null : await game.GetWorkshopAsync(ct).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            return null;
        }
    }

    /// <summary>The merchants that stand somewhere, with the price of one. The game's files name shops without a place too.</summary>
    private async Task<IReadOnlyDictionary<uint, (long Each, JsonObject Way)>> FindMerchantsAsync(IReadOnlyList<uint> items, CancellationToken ct)
    {
        var sold = items.Where(files.Recipes.IsSold).Select(files.FindItem).OfType<ItemMatch>().ToArray();
        if (sold.Length == 0)
            return new Dictionary<uint, (long, JsonObject)>();
        var (described, _) = await cards.DescribeAsync(sold, ct).ConfigureAwait(false);
        return described.SelectMany(card => ItemTools.List(card["ways"]).OfType<JsonObject>()
                .Where(way => (string?)way["how"] is "gil" && way["place"] is not null)
                .Select(way => (Id: (uint)card["id"]!, Each: ItemTools.Number(way["costs"]?[0]?["amount"]), Way: way)).Take(1))
            .Where(one => one.Each is not null)
            .ToDictionary(one => one.Id, one => ((long)one.Each!, one.Way));
    }

    private const string NoPrices = "Universalis can’t be reached right now, so prices are missing.";

    /// <summary>What is for sale now on the player's world.</summary>
    private async Task<(IReadOnlyDictionary<uint, MarketPrice> Prices, string? Note)> ReadPricesAsync(string? world, IReadOnlyList<uint> items, CancellationToken ct)
    {
        if (world is null || files.FindMarket(world) is not { } market)
            return (new Dictionary<uint, MarketPrice>(), "There are no market prices for this world.");
        var now = DateTimeOffset.UtcNow;
        var wanted = FindTradable(items);
        var missing = wanted.Where(id => !offers.TryGetValue((market, id), out var price) || now - price.At > PriceAge).ToArray();
        string? note = null;
        if (missing.Length > 0)
        {
            try
            {
                var page = await Sites.ReadAsync(http, $"https://universalis.app/api/v2/{Uri.EscapeDataString(market)}/{string.Join(',', missing)}?listings=30&entries=0", ct).ConfigureAwait(false);
                // For one item it answers without a list.
                foreach (var id in missing)
                    offers[(market, id)] = (ReadOffers((missing.Length == 1 ? page : page?["items"]?[$"{id}"]) as JsonObject), now);
            }
            catch (InvalidOperationException)
            {
                note = NoPrices;
            }
        }

        return (wanted.Where(id => offers.ContainsKey((market, id))).ToDictionary(id => id, id => offers[(market, id)].Price), note);
    }

    private async Task<(IReadOnlyDictionary<uint, Sale> Sales, string? Note)> ReadSalesAsync(string? world, IReadOnlyList<uint> items, CancellationToken ct)
    {
        var wanted = FindTradable(items);
        if (wanted.Length == 0 || world is null || files.FindMarket(world) is not { } market)
            return (new Dictionary<uint, Sale>(), null);
        var now = DateTimeOffset.UtcNow;
        var missing = wanted.Where(id => !sales.TryGetValue((market, id), out var sale) || now - sale.At > PriceAge).ToArray();
        string? note = null;
        if (missing.Length > 0)
        {
            try
            {
                var page = await Sites.ReadAsync(http, $"https://universalis.app/api/v2/aggregated/{Uri.EscapeDataString(market)}/{string.Join(',', missing)}", ct).ConfigureAwait(false);
                foreach (var one in ItemTools.List(page?["results"]).OfType<JsonObject>())
                    sales[(market, (uint)one["itemId"]!)] = (ReadSale(one), now);
            }
            catch (InvalidOperationException)
            {
                note = NoPrices;
            }
        }

        return (wanted.Where(id => sales.ContainsKey((market, id))).ToDictionary(id => id, id => sales[(market, id)].Sale), note);
    }

    private uint[] FindTradable(IReadOnlyList<uint> items) => [.. items.Distinct().Where(id => files.FindItem(id)?.CanTrade is true).Take(MostPrices)];

    /// <summary>Only amounts and prices. Who sells it is nobody's business.</summary>
    internal static MarketPrice ReadOffers(JsonObject? page) => new([.. ItemTools.List(page?["listings"]).OfType<JsonObject>()
        .Select(offer => (Each: (long)(ItemTools.Number(offer["pricePerUnit"]) ?? 0), Amount: (int)(ItemTools.Number(offer["quantity"]) ?? 0)))
        .Where(offer => offer is { Each: > 0, Amount: > 0 }).OrderBy(offer => offer.Each)]);

    internal static Sale ReadSale(JsonObject item)
    {
        var high = Read("hq", true);
        return high.Each is null ? Read("nq", false) : high;

        Sale Read(string quality, bool isHigh)
        {
            return new(Whole("minListing"), Whole("averageSalePrice"), ItemTools.Number(item[quality]?["dailySaleVelocity"]?["world"]?["quantity"]) ?? 0, isHigh);

            long? Whole(string price) => ItemTools.Number(item[quality]?[price]?["world"]?["price"]) is { } found ? (long)Math.Round(found) : null;
        }
    }
}
