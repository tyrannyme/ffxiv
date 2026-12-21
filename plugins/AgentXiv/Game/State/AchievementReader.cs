using System;
using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Closest;
using FFXIVClientStructs.FFXIV.Client.Game.UI;

namespace AgentXiv.Game.State;

/// <summary>Reads achievements. The server tells how far one is only when it is asked, one at a time. Use it on the framework thread.</summary>
internal sealed unsafe class AchievementReader
{
    /// <summary>How long an answer of the server is good for.</summary>
    private static readonly TimeSpan Fresh = TimeSpan.FromMinutes(5);

    private readonly Dictionary<uint, (long Have, long Need, DateTime At)> known = [];

    public AchievementsNow Read(IReadOnlyList<uint> asked)
    {
        var all = Achievement.Instance();
        // The game gets this list when the player logs in, and again for its own page of nearly complete ones.
        uint[]? near = null;
        foreach (var slot in Enum.GetValues<Achievement.NearCompletionAchievementSlot>())
        {
            if (all->GetNearCompletionAchievementState(slot) == Achievement.AchievementState.Loaded)
                near = [.. (near ?? []).Union(Enumerable.Range(1, (sizeof(Achievement.AchievementBitmap) * 8) - 1).Select(id => (uint)id).Where(id => Achievement.Instance()->IsNearCompletionAchievement(slot, id)))];
        }

        return all->IsLoaded()
            ? new(near?.Where(id => !Achievement.Instance()->IsComplete((int)id)).ToArray(), asked.Where(id => Achievement.Instance()->IsComplete((int)id)).ToHashSet())
            : new(near, null);
    }

    /// <summary>How far one is, when the server said so lately.</summary>
    public (long Have, long Need)? Find(uint id)
    {
        var all = Achievement.Instance();
        if (all->ProgressRequestState == Achievement.AchievementState.Loaded && all->ProgressAchievementId is > 0 and var answered && all->ProgressMax > 0)
            known.TryAdd(answered, (all->ProgressCurrent, all->ProgressMax, DateTime.UtcNow));
        return known.TryGetValue(id, out var found) && DateTime.UtcNow - found.At < Fresh ? (found.Have, found.Need) : null;
    }

    /// <summary>Asks the server for one that isn't known, as the game does when the player selects it.</summary>
    public void Ask(uint id)
    {
        known.Remove(id);
        Achievement.Instance()->RequestAchievementProgress(id);
    }

    /// <summary>The next character has others.</summary>
    public void Forget() => known.Clear();
}
