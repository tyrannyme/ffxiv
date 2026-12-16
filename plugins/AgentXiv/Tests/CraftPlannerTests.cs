using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class CraftPlannerTests
{
    private const uint Chair = 100;
    private const uint Nut = 101;
    private const uint Plank = 102;
    private const uint Log = 103;
    private const uint Dust = 104;
    private const uint Carpenter = 8;
    private const uint Botanist = 17;

    /// <summary>A chair takes two planks and a nut. Three planks take two logs and dust. Everything takes dust.</summary>
    private static readonly Recipes Book = new(
        [
            new Recipe(1, Chair, 1, Carpenter, 50, 0, [new Part(Plank, 2), new Part(Nut, 1), new Part(Dust, 1)]),
            new Recipe(2, Plank, 3, Carpenter, 40, 0, [new Part(Log, 2), new Part(Dust, 1)]),
        ],
        new HashSet<uint>());

    private static readonly GatheringNode Tree = new(NodeKind.Regular, "Botanist", 30, "Moon Harbor", "Quiet Pier", 1, 1, null, [], [Log]);

    private static Workshop Player(int level = 50, Dictionary<uint, long>? bags = null, Dictionary<uint, long>? saddlebag = null, uint[]? locked = null) =>
        new("Moonworld", bags ?? [], saddlebag, new Dictionary<uint, int> { [Carpenter] = level, [Botanist] = 30 }, (locked ?? []).ToHashSet());

    private static CraftPlan Plan(Workshop player, (uint Item, long Each)[] market, long amount = 1, uint[]? craft = null, uint[]? buy = null, (uint Item, long Each)[]? merchants = null) =>
        new CraftPlanner(
            Book, player, market.ToDictionary(one => one.Item, one => new MarketPrice([(one.Each, 999)])), (merchants ?? []).ToDictionary(one => one.Item, one => one.Each), [Tree],
            new Dictionary<string, uint> { ["Botanist"] = Botanist })
        {
            AlwaysCraft = (craft ?? []).ToHashSet(), AlwaysBuy = (buy ?? []).ToHashSet(),
        }.Plan(Book.Find(Chair).Single(), amount);

    private static string[] Show(CraftPlan plan) => [.. plan.Lines.Select(line => $"{line.Item} {line.How} {line.Missing}/{line.Need} {line.Cost}".TrimEnd())];

    [Fact]
    public void Makes_a_part_when_that_is_cheaper_and_then_needs_its_parts()
    {
        var plan = Plan(Player(), [(Plank, 100), (Nut, 5), (Log, 20), (Dust, 1)]);

        // The dust comes last, because the planks take some too.
        Assert.Equal(["102 Craft 2/2 41", "103 Market 2/2 40", "101 Market 1/1 5", "104 Market 2/2 2"], Show(plan));
        Assert.Equal(47, plan.Cost);
        Assert.Equal([Plank], plan.Lines.Single(line => line.Item == Log).For);
    }

    [Fact]
    public void Buys_a_part_when_that_is_cheaper()
    {
        var plan = Plan(Player(), [(Plank, 15), (Nut, 5), (Log, 20), (Dust, 1)]);

        Assert.Equal(["102 Market 2/2 30", "101 Market 1/1 5", "104 Market 1/1 1"], Show(plan));
        Assert.Equal(36, plan.Cost);
    }

    [Fact]
    public void Does_what_the_player_chose()
    {
        (uint, long)[] market = [(Plank, 15), (Nut, 5), (Log, 20), (Dust, 1)];

        Assert.Equal(How.Craft, Plan(Player(), market, craft: [Plank]).Lines[0].How);
        Assert.Equal(How.Market, Plan(Player(), [(Plank, 999), (Nut, 5), (Log, 20), (Dust, 1)], buy: [Plank]).Lines[0].How);
        // It can't be made by them, whatever they chose.
        Assert.Equal(How.Market, Plan(Player(level: 39), market, craft: [Plank]).Lines[0].How);
    }

    [Fact]
    public void Uses_what_is_in_the_bags_and_the_saddlebag_first()
    {
        var plan = Plan(Player(bags: new() { [Plank] = 1, [Nut] = 9, [Dust] = 5 }, saddlebag: new() { [Plank] = 3 }), []);

        Assert.All(plan.Lines, line => Assert.Equal(How.Have, line.How));
        Assert.Equal((1, 1), (plan.Lines[0].Bags, plan.Lines[0].Saddlebag));
        Assert.Equal(0, plan.Cost);
    }

    [Fact]
    public void Doesn_t_count_the_same_thing_twice()
    {
        // The dust in the bags is enough for the chair or for the planks, and not for both.
        var plan = Plan(Player(bags: new() { [Dust] = 1 }), [(Nut, 5), (Log, 20), (Dust, 7)]);

        Assert.Contains("104 Market 1/2 7", Show(plan));
        Assert.Equal(5 + 40 + 7, plan.Cost);
    }

    [Theory]
    [InlineData(1, 2)]
    [InlineData(2, 4)]
    [InlineData(3, 4)]
    public void Crafts_as_often_as_it_takes_when_one_craft_gives_more(long chairs, long logs) =>
        Assert.Equal(logs, Plan(Player(), [(Nut, 5), (Log, 20), (Dust, 1)], chairs).Lines.Single(line => line.Item == Log).Need);

    [Fact]
    public void Buys_from_whoever_is_cheaper()
    {
        var plan = Plan(Player(level: 10), [(Plank, 15), (Nut, 5), (Dust, 1)], merchants: [(Plank, 14), (Nut, 6)]);

        Assert.Equal(["102 Merchant 2/2 28", "101 Market 1/1 5", "104 Market 1/1 1"], Show(plan));
    }

    [Fact]
    public void Gathers_what_nobody_sells()
    {
        var plan = Plan(Player(), [(Nut, 5), (Dust, 1)]);

        Assert.Equal(["102 Craft 2/2", "103 Gather 2/2 0", "101 Market 1/1 5", "104 Market 2/2 2"], Show(plan));
        Assert.Equal(7, plan.Cost);
    }

    [Fact]
    public void Says_when_a_price_is_missing()
    {
        var plan = Plan(Player(), [(Plank, 15), (Dust, 1)]);

        Assert.Equal(How.Other, plan.Lines.Single(line => line.Item == Nut).How);
        Assert.Null(plan.Cost);
    }

    [Fact]
    public void Needs_the_book_for_a_recipe()
    {
        Assert.True(Player().CanMake(Book.All[1]));
        Assert.False(Player(locked: [2]).CanMake(Book.All[1]));
        Assert.Equal(How.Market, Plan(Player(locked: [2]), [(Plank, 999), (Nut, 5), (Log, 1), (Dust, 1)]).Lines[0].How);
    }

    [Fact]
    public void Knows_what_only_specialists_make()
    {
        var recipe = Book.All[0] with { IsForSpecialists = true };

        Assert.False(Player().CanMake(recipe));
        Assert.True((Player() with { Specialties = new HashSet<uint> { Carpenter } }).CanMake(recipe));
    }

    [Fact]
    public void Pays_more_when_the_cheap_ones_are_gone()
    {
        var price = new MarketPrice([(10, 2), (50, 1)]);

        Assert.Equal(20, price.Cost(2));
        Assert.Equal(70, price.Cost(3));
        Assert.Equal(170, price.Cost(5));
        Assert.Null(new MarketPrice([]).Cost(1));
    }

    [Fact]
    public void Reads_prices_without_the_sellers()
    {
        var offers = CraftTools.ReadOffers(JsonNode.Parse("""
            { "listings": [{ "pricePerUnit": 90, "quantity": 2, "retainerName": "Somebody" }, { "pricePerUnit": 79, "quantity": 5 }, { "pricePerUnit": 0, "quantity": 5 }] }
            """)!.AsObject());

        Assert.Equal([(79, 5), (90, 2)], offers.Offers);
        Assert.Empty(CraftTools.ReadOffers(null).Offers);
    }

    [Fact]
    public void Knows_what_it_sells_for()
    {
        // People pay 700, so the only offer at a million says nothing.
        var sale = CraftTools.ReadSale(JsonNode.Parse("""
            { "itemId": 100, "nq": { "minListing": { "world": { "price": 400 } } },
              "hq": { "minListing": { "world": { "price": 1000000 } }, "averageSalePrice": { "world": { "price": 700.4 } }, "dailySaleVelocity": { "world": { "quantity": 2.5 } } } }
            """)!.AsObject());
        var plain = CraftTools.ReadSale(JsonNode.Parse("""{ "itemId": 100, "nq": { "minListing": { "world": { "price": 400 } } }, "hq": {} }""")!.AsObject());

        Assert.Equal((700, true, 2.5), (sale.Each, sale.IsHighQuality, sale.PerDay));
        Assert.Equal((400, false), (plain.Each, plain.IsHighQuality));
    }
}
