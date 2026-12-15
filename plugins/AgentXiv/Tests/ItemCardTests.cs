using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class ItemCardTests
{
    private static readonly ItemMatch Chair = MadeUpGame.Files.FindItem(100)!;

    private static readonly JsonObject Sources = JsonNode.Parse("""
        {
          "soldForGil": { "price": 900, "by": [{ "name": "House Seller", "zone": "Nowhere" }, { "name": "Mona", "zone": "Moon Harbor", "x": 13.94, "y": 13.49, "aetheryte": "Harbor Gate" }] },
          "exchanges": [{ "gives": [{ "name": "Moon Chair", "amount": 2 }], "costs": [{ "name": "Moon Nut", "amount": 300 }], "by": [{ "name": "Nutter" }] }],
          "recipes": [{ "job": "Carpenter", "level": 50, "makes": 1, "ingredients": [{ "name": "Moon Plank", "amount": 3 }] }],
          "duties": [{ "name": "The Moon" }]
        }
        """)!.AsObject();

    private static Belongings Mine(long gil, long nuts, uint job = 200) =>
        new(job, [new(0, "Sword", 1), new(11, "Good Ring", 50), new(12, "Old Ring", 30)], new Dictionary<uint, long> { [1] = gil, [101] = nuts, [102] = 999 });

    private static string[] Ways(JsonObject card) => [.. card["ways"]!.AsArray().Select(way => (string)way!["how"]!)];

    [Fact]
    public void Shows_first_what_the_player_can_pay_for()
    {
        Assert.Equal(["exchange", "gil", "craft", "duty", "market"], Ways(ItemCards.Create(Chair, Sources, Mine(10, 300), MadeUpGame.Files)));
        Assert.Equal(["gil", "exchange", "craft", "duty", "market"], Ways(ItemCards.Create(Chair, Sources, Mine(10, 299), MadeUpGame.Files)));
        Assert.Equal(["gil", "exchange", "craft", "duty", "market"], Ways(ItemCards.Create(Chair, Sources, null, MadeUpGame.Files)));
    }

    [Fact]
    public void Says_who_and_where_and_what_they_have()
    {
        var card = ItemCards.Create(Chair, Sources, Mine(10, 7), MadeUpGame.Files);
        var gil = card["ways"]![0]!;
        Assert.Equal("Mona", (string?)gil["by"]);
        Assert.Equal("""{"zone":"Moon Harbor","x":13.9,"y":13.5,"aetheryte":4}""", gil["place"]!.ToJsonString());
        Assert.Equal(900, (double)gil["costs"]![0]!["amount"]!);
        Assert.Equal(10, (long)gil["costs"]![0]!["have"]!);
        var exchange = card["ways"]![1]!;
        Assert.Equal(2, (double)exchange["gives"]!);
        Assert.Equal("""[{"name":"Moon Nut","picture":"/game/icon/2.png","amount":300,"have":7}]""", exchange["costs"]!.ToJsonString());
        Assert.Null(exchange["place"]);
    }

    [Fact]
    public void Compares_with_what_this_job_wears()
    {
        Assert.Equal("""{"name":"Old Ring","itemLevel":30}""", ItemCards.Create(Chair, Sources, Mine(0, 0), MadeUpGame.Files)["yours"]!.ToJsonString());
        Assert.Null(ItemCards.Create(Chair, Sources, Mine(0, 0, 201), MadeUpGame.Files)["yours"]);
        Assert.Null(ItemCards.Create(Chair, Sources, null, MadeUpGame.Files)["yours"]);
    }

    [Fact]
    public void Says_nothing_about_what_is_unknown()
    {
        var card = ItemCards.Create(Chair, [], null, MadeUpGame.Files);
        Assert.Equal(["market"], Ways(card));
        Assert.DoesNotContain("have", card.ToJsonString(), StringComparison.Ordinal);
    }

    [Theory]
    [InlineData(1, 2, 13.9, 13.4, "here")]
    [InlineData(1, 2, 13.9, 15, "zone")]
    [InlineData(1, 3, 13.9, 13.4, "zone")]
    [InlineData(9, 2, 13.9, 13.4, null)]
    public void Says_when_the_player_is_already_there(uint zone, uint map, double x, double y, string? near)
    {
        var (worldX, worldZ) = MadeUpGame.Files.Zones.Find("Moon Harbor")!.ToWorld(x, y);
        var card = ItemCards.Create(Chair, Sources, Mine(0, 0) with { At = new Standing(zone, map, worldX, worldZ) }, MadeUpGame.Files);
        Assert.Equal(near, (string?)card["ways"]![0]!["place"]!["near"]);
    }
}
