using AgentXiv.Game.Actions;
using Dalamud.Game.ClientState.Conditions;
using Xunit;

namespace AgentXiv.Tests;

public sealed class GearChangeTests
{
    [Fact]
    public void Gear_never_changes_in_a_fight_or_a_duty()
    {
        Assert.Equal(GearChange.InCombat, GearChange.FindProblem(flag => flag == ConditionFlag.InCombat));
        foreach (var duty in new[] { ConditionFlag.BoundByDuty, ConditionFlag.BoundByDuty56, ConditionFlag.BoundByDuty95 })
            Assert.Equal("You're in a duty, so gear stays as it is until you're out.", GearChange.FindProblem(flag => flag == duty));
        Assert.Null(GearChange.FindProblem(flag => flag == ConditionFlag.Mounted));
    }

    [Fact]
    public void A_set_knows_which_pieces_are_missing()
    {
        Assert.Empty(GearChange.FindMissing([1, 2, 3, 3], [3, 2, 1, 3, 9]));
        // The same ring twice, but there is one. High quality is another item.
        Assert.Equal([3u, 1_000_002u], GearChange.FindMissing([1, 3, 3, 1_000_002], [1, 2, 3]));
    }
}
