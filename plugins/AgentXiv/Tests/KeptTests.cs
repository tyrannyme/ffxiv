using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game;
using AgentXiv.Game.Inventory;
using Xunit;

namespace AgentXiv.Tests;

public sealed class KeptTests
{
    private const string Closed = "can't be seen until the player opens it";

    private static Stack Axe(string stats = "") => new(new ItemKind { Id = 100, Name = "Moon Axe" }, false, 1) { ChosenStats = stats };

    private static BagsNow Bags(IReadOnlyDictionary<Spot, Stack> stacks, bool hasSecond = false, params Place[] open) => new()
    {
        Stacks = stacks,
        Sizes = open.Append(Place.Bags).ToDictionary(place => place, _ => 35),
        Wearer = new Wearer(new Job(200, "MKN", "Moon Knight", true, [1], 200), 100),
        HasSecondSaddlebag = hasSecond,
    };

    [Fact]
    public void Says_where_each_copy_is_and_what_is_on_it()
    {
        var kept = Kept.From(Bags(
            new Dictionary<Spot, Stack>
            {
                [new(Place.Saddlebag, 3)] = Axe("Critical Hit 400"), [new(Place.MainHand, 0)] = Axe(), [new(Place.MainHand, 1)] = Axe(), [new(Place.Worn, 0)] = Axe("Tenacity 1"),
            }, open: Place.Saddlebag));

        Assert.Equal("in the armoury chest and in the saddlebag, with Critical Hit 400", kept.Items[100]);
        Assert.DoesNotContain(Closed, kept.Unseen, System.StringComparison.Ordinal);
    }

    [Fact]
    public void Worn_gear_is_not_kept() => Assert.Empty(Kept.From(Bags(new Dictionary<Spot, Stack> { [new(Place.Worn, 0)] = Axe() })).Items);

    [Fact]
    public void Says_when_a_saddlebag_was_not_opened_yet()
    {
        var none = new Dictionary<Spot, Stack>();
        Assert.Contains(Closed, Kept.From(Bags(none)).Unseen, System.StringComparison.Ordinal);
        Assert.Contains(Closed, Kept.From(Bags(none, true, Place.Saddlebag)).Unseen, System.StringComparison.Ordinal);
        Assert.DoesNotContain(Closed, Kept.From(Bags(none, true, Place.Saddlebag, Place.SecondSaddlebag)).Unseen, System.StringComparison.Ordinal);
        Assert.Contains("Nobody looked in the saddlebag", Kept.From(null).Unseen, System.StringComparison.Ordinal);
    }

    [Fact]
    public void An_upgrade_in_the_saddlebag_is_something_they_have()
    {
        var mine = new Belongings(200, [], new Dictionary<uint, long>())
        {
            Kept = Kept.From(Bags(new Dictionary<Spot, Stack> { [new(Place.Saddlebag, 0)] = Axe() }, open: Place.Saddlebag)),
        };
        var answer = UpgradeTool.Describe(new(200, "MKN", "Moon Knight", "tank"), 90, "weapon", [],
            [new() { ["id"] = 100u, ["name"] = "Moon Axe", ["itemLevel"] = 900, ["ways"] = new System.Text.Json.Nodes.JsonArray() }], mine,
            new Dictionary<uint, (double?, double?)>(), null, null, MadeUpGame.Files.Zones);

        Assert.Equal("in the saddlebag", (string?)answer["hasButDoesNotWear"]![0]!["hasOne"]);
        Assert.Null(answer["later"]);
    }
}
