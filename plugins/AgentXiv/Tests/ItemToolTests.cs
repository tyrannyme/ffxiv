using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Looks;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>A few items and places that don't exist.</summary>
internal static class MadeUpGame
{
    public static readonly GameFiles Files = new(null!, new GameNames(
        [
            new ItemMatch(100, "Moon Chair", 1, "Furnishing", 1, 0, true),
            new ItemMatch(101, "Moon Nut", 2, "Other", 1, 0, true),
            new ItemMatch(102, "Moon Plank", 3, "Lumber", 1, 0, true),
        ],
        new Dictionary<uint, string> { [7] = "Moon Harbor", [8] = "Quiet Pier" },
        ["Moonworld", "North-America"],
        [new JobMatch(200, "MKN", "Moon Knight", "tank")],
        Zones: [new Zone(1, 2, "Moon Harbor", 0, 0, 100, [new ZoneAetheryte(3, "Old Pier", 30, 30), new ZoneAetheryte(4, "Harbor Gate", 12, 12)])],
        FightNames: new Names(),
        Gear: new Dictionary<uint, GearMatch> { [100] = new([11, 12], new HashSet<uint> { 200 }) },
        Syncs: new Dictionary<uint, int> { [539] = 1, [1094] = 0 },
        Dyes: [new Dye(1, "Moon Black", 0x101010, [101]), new Dye(2, "Moon Red", 0xA01020, [])],
        Societies: [new Society(5, "Moon Rabbits", 7, 3, 101)],
        Achievements: [new AchievementMatch(40, "Hop to It", "Hop 300 times.", 9, 10, 0, "the Hopper")]));

    private sealed class Names : IFightNames
    {
        public JsonObject? FindDuty(string name) => name is "Moon Harbor (Savage)" ? new() { ["id"] = "cfc:99999", ["cfcId"] = 99999u, ["name"] = name } : null;

        public IReadOnlyList<uint> FindEnemies(string name) => name is "Moon Rabbit" ? [7, 8] : [];

        public string? FindCast(string name) => name.Equals("big hop", StringComparison.OrdinalIgnoreCase) ? "Big Hop" : null;
    }
}

public sealed class ItemToolTests
{
    private static readonly ItemMatch Chair = MadeUpGame.Files.FindItem(100)!;

    [Fact]
    public void Lists_the_items_for_the_page_each_kind_once()
    {
        var all = MadeUpGame.Files.DescribeItems();

        Assert.Equal("""["Furnishing","Other","Lumber"]""", all["kinds"]!.ToJsonString());
        Assert.Equal("[102,3,0,2,0]", all["items"]!["Moon Plank"]!.ToJsonString());
    }

    [Fact]
    public void Says_who_sells_an_item_for_what_and_where()
    {
        var page = JsonNode.Parse("""
            {
              "item": {
                "id": 100, "price": 99999,
                "tradeShops": [{ "shop": "Nut Exchange", "npcs": [5], "listings": [
                  { "item": [{ "id": "102", "amount": 1 }], "currency": [{ "id": "101", "amount": 9 }] },
                  { "item": [{ "id": "100", "amount": 1 }], "currency": [{ "id": "101", "amount": 300 }] }] }],
                "tradeCurrency": [{ "shop": "Buys chairs", "npcs": [5], "listings": [
                  { "item": [{ "id": "102", "amount": 5 }], "currency": [{ "id": "100", "amount": 1 }] }] }],
                "craft": [{ "job": 8, "lvl": 50, "ingredients": [{ "id": 102, "amount": 3 }] }]
              },
              "partials": [{ "type": "npc", "id": "5", "obj": { "i": 5, "n": "Mona", "l": 7, "a": 8, "c": ["13.9", 13.49] } }]
            }
            """)!.AsObject();

        var sources = ItemTools.DescribeSources(page, Chair, MadeUpGame.Files);

        // The other offer and what the chair itself buys are not ways to get it.
        var exchange = Assert.Single(sources["exchanges"]!.AsArray())!;
        Assert.Equal("""[{"name":"Moon Nut","amount":300}]""", exchange["costs"]!.ToJsonString());
        Assert.Equal("""[{"name":"Mona","zone":"Moon Harbor","spot":"Quiet Pier","x":13.9,"y":13.49,"aetheryte":"Harbor Gate","teleport":"/teleport/4","flag":"/flag/Moon-Harbor/13.9/13.5"}]""", exchange["by"]!.ToJsonString());
        var recipe = Assert.Single(sources["recipes"]!.AsArray())!;
        Assert.Equal("Carpenter", (string?)recipe["job"]);
        Assert.Equal("""[{"name":"Moon Plank","amount":3}]""", recipe["ingredients"]!.ToJsonString());
        Assert.Null(sources["soldForGil"]);
        Assert.Null(sources["problem"]);
    }

    [Theory]
    [InlineData("[5]", "[\"Nut Exchange\"]")]
    [InlineData("[]", "[\"Nut Exchange\",\"Empty shelf\"]")]
    public void Leaves_out_shops_without_a_seller_for_what_gil_buys(string vendors, string shops)
    {
        var page = JsonNode.Parse($$"""
            { "item": { "price": 20, "vendors": {{vendors}}, "tradeShops": [
                { "shop": "Empty shelf", "npcs": [], "listings": [{ "item": [{ "id": "100", "amount": 1 }], "currency": [{ "id": "101", "amount": 999 }] }] },
                { "shop": "Empty shelf 2", "npcs": [], "listings": [{ "item": [{ "id": "100", "amount": 1 }], "currency": [{ "id": "101", "amount": 999 }] }] },
                { "shop": "Nut Exchange", "npcs": [5], "listings": [{ "item": [{ "id": "100", "amount": 1 }], "currency": [{ "id": "101", "amount": 300 }] }] }] },
              "partials": [{ "type": "npc", "id": "5", "obj": { "i": 5, "n": "Mona", "l": 7, "a": 8, "c": ["13.9", 13.49] } }] }
            """)!.AsObject();

        var found = ItemTools.DescribeSources(page, Chair, MadeUpGame.Files)["exchanges"]!.AsArray();

        Assert.Equal(shops, new JsonArray([.. found.Select(one => one!["shop"]!.DeepClone())]).ToJsonString());
    }

    [Fact]
    public void Names_the_easiest_seller_first()
    {
        // 8 has no aetheryte of its own.
        var page = JsonNode.Parse("""
            { "item": { "price": 20, "vendors": [1, 2, 3] }, "partials": [
                { "type": "npc", "id": "1", "obj": { "n": "Sahagin Vendor", "l": 7, "c": [13, 13] } },
                { "type": "npc", "id": "2", "obj": { "n": "House Seller", "l": 8, "c": [11, 11] } },
                { "type": "npc", "id": "3", "obj": { "n": "Mona", "l": 7, "c": [13, 13] } }] }
            """)!.AsObject();

        var sellers = ItemTools.DescribeSources(page, Chair, MadeUpGame.Files)["soldForGil"]!["by"]!.AsArray();

        Assert.Equal(["Mona", "House Seller", "Sahagin Vendor"], sellers.Select(one => (string)one!["name"]!));
    }

    [Fact]
    public void Says_when_no_way_is_known() =>
        Assert.NotNull(ItemTools.DescribeSources(JsonNode.Parse("""{"item":{"id":100}}""")!.AsObject(), Chair, MadeUpGame.Files)["problem"]);

    [Fact]
    public void Prices_leave_out_other_players()
    {
        var now = DateTimeOffset.FromUnixTimeSeconds(1_000_000);
        var page = JsonNode.Parse("""
            {
              "lastUploadTime": 996400000, "minPriceNQ": 79, "minPriceHQ": 0, "averagePriceNQ": 400.4,
              "listings": [{ "pricePerUnit": 79, "quantity": 2, "hq": false, "retainerName": "Somebody", "worldName": "Moonworld" }],
              "recentHistory": [{ "pricePerUnit": 400, "quantity": 1, "hq": true, "timestamp": 992800, "buyerName": "Some Body" }]
            }
            """)!.AsObject();

        var prices = ItemTools.DescribePrices(page, Chair, "Moonworld", now);

        Assert.DoesNotContain("Some", prices.ToJsonString(), StringComparison.Ordinal);
        Assert.Equal(79, (double)prices["cheapest"]!);
        Assert.False(prices.ContainsKey("cheapestHq"));
        Assert.Equal(1, (double)prices["checkedHoursAgo"]!);
        Assert.Equal(2, (double)prices["latestSales"]![0]!["hoursAgo"]!);
        Assert.Equal("""[{"each":79,"amount":2,"world":"Moonworld"}]""", prices["offers"]!.ToJsonString());
    }
}
