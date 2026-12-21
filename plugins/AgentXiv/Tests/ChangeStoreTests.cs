using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using AgentXiv.DevHost;
using AgentXiv.Game.Inventory;
using Xunit;
using static AgentXiv.Tests.InventoryTests;

namespace AgentXiv.Tests;

/// <summary>What moved can still be shown and put back after the game restarted.</summary>
public sealed class ChangeStoreTests : IDisposable
{
    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly MadeUpBags bags = new(Bags([(0, Tea, 60), (5, Tea, 60), (9, Ore, 3)]));

    public void Dispose() => folder.Delete(recursive: true);

    [Fact]
    public async Task The_card_is_the_same_after_a_restart_and_still_puts_it_back()
    {
        var before = Restart();
        var id = await MoveAsync(before);
        var card = (await ChangeCard.DescribeAsync(before, id, default))!.ToJsonString();

        var after = Restart();
        Assert.Equal(card, (await ChangeCard.DescribeAsync(after, id, default))!.ToJsonString());
        Assert.Equal(1, (int)(await ChangeCard.PutBackAsync(after, id, default))!["returned"]!);
        Assert.Equal(3, bags.Now[new(Place.Bags, 9)]!.Quantity);

        Assert.True((bool)(await ChangeCard.DescribeAsync(Restart(), id, default))!["putBack"]!["done"]!);
    }

    [Fact]
    public async Task Stacks_that_were_put_together_look_the_same_after_a_restart()
    {
        var before = Restart();
        var id = (await before.OrganizeAsync([], true, true, new Said("1"), default))!.Change!.Id;
        var card = (await ChangeCard.DescribeAsync(before, id, default))!.ToJsonString();
        Assert.Contains("\"joined\":1", card, StringComparison.Ordinal);
        Assert.Contains("\"amount\":99", card, StringComparison.Ordinal);
        Assert.Equal(card, (await ChangeCard.DescribeAsync(Restart(), id, default))!.ToJsonString());
    }

    [Fact]
    public async Task Another_character_keeps_their_things_where_they_are()
    {
        var id = await MoveAsync(Restart());
        var other = new MadeUpBags(new BagsNow { Stacks = bags.Now.Stacks, Sizes = bags.Now.Sizes, Wearer = bags.Now.Wearer, Character = 2 });
        var answer = (await ChangeCard.PutBackAsync(Restart(other), id, default))!;
        Assert.Contains("another character", (string?)answer["stopped"], StringComparison.Ordinal);
        Assert.Empty(other.Sent);
    }

    [Fact]
    public async Task A_plan_that_was_done_still_leads_to_what_it_did()
    {
        var before = Restart();
        var id = await MoveAsync(before);
        var change = before.FindChange(id)!;
        change.Plan = "0123456789ab";
        Store(folder.FullName).Save(change);
        Assert.Equal(id, (string?)(await StoringPlan.DescribeAsync(Restart(), "0123456789ab", default))!["change"]);
    }

    [Fact]
    public async Task A_damaged_file_does_not_hide_the_others()
    {
        var id = await MoveAsync(Restart());
        File.WriteAllText(Path.Combine(folder.FullName, "bag-changes", "damaged.json"), "{");
        File.WriteAllText(Path.Combine(folder.FullName, "bag-changes", "empty.json"), "null");
        Assert.NotNull(Restart().FindChange(id));
    }

    [Fact]
    public async Task Only_the_last_hundred_are_kept()
    {
        var organizer = Restart();
        var ids = new List<string>();
        for (var count = 0; count < 101; count++)
            ids.Add(await MoveAsync(organizer, count % 2 == 0 ? Corner.BottomRight : Corner.TopLeft));
        Assert.Equal(100, Directory.GetFiles(Path.Combine(folder.FullName, "bag-changes")).Length);
        var again = Restart();
        Assert.Null(again.FindChange(ids[0]));
        Assert.Equal(ids[^1], again.FindChange(null)!.Id);
    }

    private Organizer Restart(MadeUpBags? other = null) => new(other ?? bags, store: Store(folder.FullName)) { Pause = _ => Task.CompletedTask, Patience = TimeSpan.Zero };

    private async Task<string> MoveAsync(Organizer organizer, Corner corner = Corner.BottomRight)
    {
        var look = (await organizer.LookAsync(default))!.Value;
        var ore = look.Now.Stacks.Single(stack => stack.Value.Kind == Ore).Key;
        return (await organizer.OrganizeAsync([([look.NameOf(ore)], new Group([], Place.Bags, corner))], false, false, new Said("1"), default))!.Change!.Id;
    }
}
