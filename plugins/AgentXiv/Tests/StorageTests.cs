using System.Linq;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using AgentXiv.DevHost;
using AgentXiv.Game;
using AgentXiv.Game.Inventory;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>What lies with retainers, in the dresser and in the armoire is shown with its age, and never as something that can be moved.</summary>
public sealed class StorageTests
{
    private static readonly Storage Everything = new(
        [
            new(StoredIn.Retainer, "the retainer Pebble", [new(InventoryTests.Ore, false, 40), new(InventoryTests.Ore, true, 2), new(InventoryTests.Axe, false, 1, "worn by them")]),
            new(StoredIn.Retainer, "the retainer Mossy", [new(InventoryTests.Ore, false, 5)]),
            new(StoredIn.Dresser, "the glamour dresser", [new(InventoryTests.Coat, false, 1, "in the outfit Moon Attire")]),
            new(StoredIn.Saddlebag, "the saddlebag", [new(InventoryTests.Cap, false, 1)]),
        ],
        ["the armoire, until they open it once in an inn room"]);

    [Theory]
    [InlineData("retainers", null, "The retainer Pebble, 3 in all:|Moon Ore HQ ×2|(worn by them)|sell on the market isn't listed", "Moon Coat|Moon Tea")]
    [InlineData("glamour_dresser", null, "Moon Coat (in the outfit Moon Attire)|as they were when the player last opened", "Moon Ore|on the market")]
    [InlineData("armoire", null, "Can't be seen: the armoire", "Moon Coat")]
    [InlineData("bags", null, "Moon Tea", "Pebble|armoire")]
    [InlineData(null, "moon ore", "The retainer Pebble, 2 found:|The retainer Mossy, 1 found:", "Moon Coat|The saddlebag, ")]
    public async Task Shows_what_is_stored_only_where_it_was_asked_for(string? place, string? name, string has, string hasNot)
    {
        var text = await AskAsync(Everything, place, name);
        Assert.All(has.Split('|'), one => Assert.Contains(one, text, System.StringComparison.Ordinal));
        Assert.All(hasNot.Split('|'), one => Assert.DoesNotContain(one, text, System.StringComparison.Ordinal));
    }

    [Theory]
    [InlineData(false, "The saddlebag, 1 in all:|Moon Cap|what it had last is shown", "is unknown")]
    [InlineData(true, "Saddlebag", "Moon Cap|what it had last")]
    public async Task A_closed_saddlebag_shows_what_it_had_last(bool isOpen, string has, string hasNot)
    {
        var text = await AskAsync(Everything, "saddlebags", null, isOpen);
        Assert.All(has.Split('|'), one => Assert.Contains(one, text, System.StringComparison.OrdinalIgnoreCase));
        Assert.All(hasNot.Split('|'), one => Assert.DoesNotContain(one, text, System.StringComparison.Ordinal));
    }

    [Fact]
    public async Task Says_when_storage_can_not_be_read() =>
        Assert.Contains("can't be read right now", await AskAsync(null, "retainers", null), System.StringComparison.Ordinal);

    [Fact]
    public void Gear_is_found_in_every_place_with_what_can_not_be_seen()
    {
        var kept = Kept.From(InventoryTests.Bags([(0, InventoryTests.Coat, 1)]), Everything);

        Assert.Contains("in the glamour dresser, in the outfit Moon Attire", kept.Items[InventoryTests.Coat.Id], System.StringComparison.Ordinal);
        Assert.Contains(" and ", kept.Items[InventoryTests.Coat.Id], System.StringComparison.Ordinal);
        Assert.Equal("with the retainer Pebble, worn by them", kept.Items[InventoryTests.Axe.Id]);
        Assert.Contains("Can't be seen: the armoire", kept.Unseen, System.StringComparison.Ordinal);
    }

    [Fact]
    public void Retainers_are_counted_together_without_what_they_wear()
    {
        var counted = Everything.CountOnRetainers();
        Assert.Equal("42 with the retainer Pebble, 5 with the retainer Mossy", counted[InventoryTests.Ore.Id]);
        Assert.Equal([InventoryTests.Ore.Id], counted.Keys);
    }

    private static async Task<string> AskAsync(Storage? storage, string? place, string? name, bool isOpen = true)
    {
        var open = InventoryTests.Bags([(0, InventoryTests.Tea, 5)]);
        var closed = new BagsNow { Stacks = open.Stacks, Sizes = open.Sizes.Where(size => !size.Key.IsSaddlebag()).ToDictionary(), Wearer = open.Wearer, Layout = open.Layout };
        var organizer = InventoryTests.Create(new MadeUpBags(isOpen ? open : closed) { Storage = storage });
        var tool = new InventoryTools(organizer, new ArmouryPlanTests.MadeUpSets()).Create().Single(tool => tool.Name == "ingame_get_inventory");
        var arguments = new JsonObject();
        if (place is not null)
            arguments["place"] = place;
        if (name is not null)
            arguments["nameContains"] = name;
        return (string)JsonNode.Parse((await tool.Run(arguments, default)).Text)!["text"]!;
    }
}
