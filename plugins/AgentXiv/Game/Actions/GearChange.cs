using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Game.ClientState.Conditions;

namespace AgentXiv.Game.Actions;

/// <summary>When the character's gear may change, and what has to be there for it. Everything that changes gear asks here first.</summary>
public static class GearChange
{
    private static readonly (ConditionFlag Flag, string Reason)[] Busy =
    [
        (ConditionFlag.InCombat, "You're in combat."),
        (ConditionFlag.BoundByDuty, "You're in a duty."),
        (ConditionFlag.BoundByDuty56, "You're in a duty."),
        (ConditionFlag.BoundByDuty95, "You're in a duty."),
        (ConditionFlag.Unconscious, "You're knocked out."),
        (ConditionFlag.BetweenAreas, "The game is loading."),
        (ConditionFlag.BetweenAreas51, "The game is loading."),
        (ConditionFlag.TradeOpen, "You're trading."),
        (ConditionFlag.OccupiedSummoningBell, "You're at a retainer."),
        (ConditionFlag.Crafting, "You're crafting."),
        (ConditionFlag.PreparingToCraft, "You're crafting."),
        (ConditionFlag.ExecutingCraftingAction, "You're crafting."),
        (ConditionFlag.Gathering, "You're gathering."),
        (ConditionFlag.ExecutingGatheringAction, "You're gathering."),
        (ConditionFlag.MeldingMateria, "You're melding materia."),
        (ConditionFlag.WatchingCutscene, "You're in a cutscene."),
        (ConditionFlag.WatchingCutscene78, "You're in a cutscene."),
        (ConditionFlag.OccupiedInCutSceneEvent, "You're in a cutscene."),
        (ConditionFlag.OccupiedInEvent, "You're talking to someone."),
        (ConditionFlag.OccupiedInQuestEvent, "You're talking to someone."),
        (ConditionFlag.Occupied, "You're busy with something in the game."),
        (ConditionFlag.Occupied30, "You're busy with something in the game."),
        (ConditionFlag.Occupied33, "You're busy with something in the game."),
        (ConditionFlag.Occupied38, "You're busy with something in the game."),
        (ConditionFlag.Occupied39, "You're busy with something in the game."),
    ];

    /// <summary>Why the gear can't change now, or null when it can.</summary>
    public static string? FindProblem(Func<ConditionFlag, bool> isOn) => Busy.Where(busy => isOn(busy.Flag)).Select(busy => busy.Reason).FirstOrDefault();

    /// <summary>
    /// The pieces of a gear set that aren't there. A set that names the same ring twice needs two of them.
    /// High quality counts as another item, as it does for the game.
    /// </summary>
    /// <param name="wanted">The items of the set, without its empty slots.</param>
    /// <param name="here">What is worn or in the armoury chest. A set finds nothing anywhere else.</param>
    public static IReadOnlyList<uint> FindMissing(IEnumerable<uint> wanted, IEnumerable<uint> here)
    {
        var left = here.CountBy(item => item).ToDictionary();
        var missing = new List<uint>();
        foreach (var item in wanted)
        {
            if (left.GetValueOrDefault(item) > 0)
                left[item]--;
            else
                missing.Add(item);
        }

        return missing;
    }
}
