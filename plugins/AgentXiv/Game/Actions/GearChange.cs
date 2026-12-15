using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Game.ClientState.Conditions;

namespace AgentXiv.Game.Actions;

/// <summary>When the character's gear may change, and what has to be there for it. Everything that changes gear asks here first.</summary>
public static class GearChange
{
    /// <summary>These are said to the player, so they sound like the rest of Agent XIV.</summary>
    public const string InCombat = "You're in the middle of a fight. Gear can change once it's over.";

    private static readonly (ConditionFlag Flag, string Reason)[] Busy =
    [
        (ConditionFlag.InCombat, InCombat),
        (ConditionFlag.BoundByDuty, "You're in a duty, so gear stays as it is until you're out."),
        (ConditionFlag.BoundByDuty56, "You're in a duty, so gear stays as it is until you're out."),
        (ConditionFlag.BoundByDuty95, "You're in a duty, so gear stays as it is until you're out."),
        (ConditionFlag.Unconscious, "You're on the floor right now. Once you're up again, this works."),
        (ConditionFlag.BetweenAreas, "The game is still loading. Give it a second."),
        (ConditionFlag.BetweenAreas51, "The game is still loading. Give it a second."),
        (ConditionFlag.TradeOpen, "You're in the middle of a trade. Finish that first."),
        (ConditionFlag.OccupiedSummoningBell, "You're with a retainer. Send them off first."),
        (ConditionFlag.Crafting, "You're in the middle of a craft. Finish that first."),
        (ConditionFlag.PreparingToCraft, "You're in the middle of a craft. Finish that first."),
        (ConditionFlag.ExecutingCraftingAction, "You're in the middle of a craft. Finish that first."),
        (ConditionFlag.Gathering, "You're in the middle of gathering. Finish that first."),
        (ConditionFlag.ExecutingGatheringAction, "You're in the middle of gathering. Finish that first."),
        (ConditionFlag.MeldingMateria, "You're in the middle of melding. Finish that first."),
        (ConditionFlag.WatchingCutscene, "You're in a cutscene. It works once that's over."),
        (ConditionFlag.WatchingCutscene78, "You're in a cutscene. It works once that's over."),
        (ConditionFlag.OccupiedInCutSceneEvent, "You're in a cutscene. It works once that's over."),
        (ConditionFlag.OccupiedInEvent, "You're in a conversation. Finish that first."),
        (ConditionFlag.OccupiedInQuestEvent, "You're in a conversation. Finish that first."),
        (ConditionFlag.Occupied, "Your character is busy. Finish that first."),
        (ConditionFlag.Occupied30, "Your character is busy. Finish that first."),
        (ConditionFlag.Occupied33, "Your character is busy. Finish that first."),
        (ConditionFlag.Occupied38, "Your character is busy. Finish that first."),
        (ConditionFlag.Occupied39, "Your character is busy. Finish that first."),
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
