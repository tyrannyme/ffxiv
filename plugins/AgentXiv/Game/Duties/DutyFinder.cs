using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.State;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game.UI;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using Finder = FFXIVClientStructs.FFXIV.Client.Game.UI.ContentsFinder;

namespace AgentXiv.Game.Duties;

/// <summary>
/// The game's Duty Finder. Only buttons that the player presses on our page join or leave a queue or open the window: no tool does.
/// When a duty is ready, nothing here accepts it. That is another function, which only the game's own Commence calls. Use it on the framework thread.
/// </summary>
internal sealed unsafe class DutyFinder(ICondition condition, IPartyList party, IPlayerState player)
{
    private const string NotNow = "The game isn’t having it right now. Try again in a moment.";

    public FinderState Look(QueueSnapshot? queue, IEnumerable<uint> roulettes)
    {
        var finder = Finder.Instance();
        // As the game names them.
        List<string> settings = [];
        if (finder is not null)
        {
            Add(finder->IsUnrestrictedParty, FinderState.UnrestrictedParty);
            Add(finder->IsLevelSync, "Level Sync");
            Add(finder->IsMinimalIL, "Minimum IL");
            Add(finder->IsSilenceEcho, "Silence Echo");
            Add(finder->IsExplorerMode, "Explorer Mode");
            Add(finder->IsLimitedLevelingRoulette, FinderState.LimitedLeveling);
        }

        return new(queue, settings, FindTrouble(), roulettes.Where(id => InstanceContent.Instance()->IsRouletteComplete((byte)id)).ToHashSet());

        void Add(bool isOn, string name)
        {
            if (isOn)
                settings.Add(name);
        }
    }

    /// <summary>Joins the queue. Answers with a problem, or null when the game has asked the server. The server can still say no.</summary>
    public string? Join(QueuePick pick)
    {
        var finder = Finder.Instance();
        if (finder is null)
            return NotNow;
        if (FindTrouble() is { } trouble)
            return trouble;
        if (finder->QueueInfo.QueueState != default)
            return "You’re already in a queue.";

        if (pick.Roulette > 0)
        {
            finder->QueueInfo.QueueRoulette(pick.Roulette);
            return null;
        }

        var duties = stackalloc uint[QueuePick.MostDuties];
        var count = 0;
        foreach (var duty in pick.Duties.Take(QueuePick.MostDuties))
            duties[count++] = duty;
        finder->QueueInfo.QueueDuties(duties, count);
        return null;
    }

    /// <summary>Leaves the queue. The game does nothing with it once a duty is ready.</summary>
    public string? Leave()
    {
        var finder = Finder.Instance();
        if (finder is null)
            return NotNow;
        finder->QueueInfo.CancelQueue();
        return null;
    }

    /// <summary>Opens the game's window at this roulette or duty. For several, at the first.</summary>
    public string? Open(QueuePick pick)
    {
        if (IsInDuty)
            return InDuty;
        var window = AgentContentsFinder.Instance();
        if (window is null)
            return NotNow;
        if (pick.Roulette > 0)
            window->OpenRouletteDuty(pick.Roulette);
        else
            window->OpenRegularDuty(pick.Duties[0]);
        return null;
    }

    private const string InDuty = "You’re still in a duty. Once you’re out, this works.";

    private bool IsInDuty => condition[ConditionFlag.BoundByDuty] || condition[ConditionFlag.BoundByDuty56] || condition[ConditionFlag.BoundByDuty95];

    /// <summary>What the game's own Join looks at before it asks the server.</summary>
    private string? FindTrouble()
    {
        if (IsInDuty)
            return InDuty;
        if (condition[ConditionFlag.Unconscious])
            return "You’re out cold. Get back on your feet first.";
        if (condition[ConditionFlag.UsingPartyFinder])
            return "You have a party up in Party Finder. Take it down first.";
        if (party.Length > 1 && party.ElementAtOrDefault((int)party.PartyLeaderIndex) is { } leader && leader.ContentId != player.ContentId)
            return "Only the leader of your party can join a queue.";
        return InstanceContent.Instance()->GetPenaltyRemainingInMinutes(0) is > 0 and var minutes
            ? $"You left a duty early, so the Duty Finder is closed to you for {minutes} more {(minutes == 1 ? "minute" : "minutes")}." : null;
    }
}
