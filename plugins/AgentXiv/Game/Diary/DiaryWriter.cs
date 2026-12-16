using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Diary;

/// <summary>What the diary needs to know of one moment in the game.</summary>
/// <param name="Levels">The level of every job. The number in front is the same for a class and its job, because they share a level.</param>
/// <param name="Duty">The ContentFinderCondition number, or 0 outside of duties.</param>
/// <param name="Enemy">Who the player has targeted, and how much health that one has in all.</param>
public sealed record Glance(
    string Character, string Name, IReadOnlyDictionary<int, (uint Job, int Level)> Levels, uint Job, long Gil, uint Zone, uint Duty = 0, bool IsFighting = false, string? Enemy = null, uint EnemyHealth = 0);

/// <summary>Writes the diary from what it is shown once a second, and from what the game announces.</summary>
public sealed class DiaryWriter(DiaryStore store)
{
    /// <summary>Somebody who is back this soon was still playing.</summary>
    private static readonly TimeSpan LongestBreak = TimeSpan.FromMinutes(30);

    /// <summary>Somebody who is back in the same duty this soon had lost the connection.</summary>
    private static readonly TimeSpan LongestDisconnect = TimeSpan.FromMinutes(5);

    /// <summary>The game says for a moment that there is no duty while it loads.</summary>
    private static readonly TimeSpan Loading = TimeSpan.FromSeconds(5);

    /// <summary>Looking into a duty isn't worth a line.</summary>
    private static readonly TimeSpan ShortestDuty = TimeSpan.FromMinutes(1);
    private static readonly TimeSpan ShortestSession = TimeSpan.FromMinutes(5);
    private static readonly TimeSpan SaveEvery = TimeSpan.FromMinutes(1);

    private Session? session;
    private Entry? duty;
    private Glance? before;
    private DateTimeOffset saved;
    private DateTimeOffset seenInDuty;
    private bool wasFighting;
    private (string Name, uint Health) boss = ("", 0);

    /// <param name="glance">Null when no character is in the world.</param>
    public void Look(Glance? glance, DateTimeOffset now)
    {
        if (glance is null || (session is not null && session.Character != glance.Character))
            Close();
        if (glance is null)
            return;
        if (session is null)
            Open(glance, now);

        session = session! with { End = now, Gil = glance.Gil, Zone = glance.Duty == 0 ? glance.Zone : session.Zone };
        WatchDuty(glance, now);
        WatchLevels(glance, now);
        before = glance;
        if (now - saved >= SaveEvery)
            Save(now);
    }

    public void Wipe()
    {
        if (duty is null)
            return;
        duty = duty with { Wipes = [.. duty.Wipes, boss.Name] };
        store.Save(duty);
    }

    public void Clear(uint id)
    {
        if (duty?.What != id)
            return;
        duty = duty with { IsCleared = true };
        store.Save(duty);
    }

    public void Note(EntryKind kind, uint what, DateTimeOffset now)
    {
        if (session is not null)
            store.Add(session, new Entry(kind, what, now));
    }

    /// <summary>The player left the game, or the plugin stops.</summary>
    public void Close()
    {
        if (session is not null)
        {
            LeaveDuty();
            if (session.End - session.Start < ShortestSession && store.ListEntries(session).Count == 0)
                store.Delete(session);
            else
                store.Save(session);
        }

        (session, duty, before) = (null, null, null);
    }

    private void Open(Glance glance, DateTimeOffset now)
    {
        saved = now;
        session = store.FindLast(glance.Character) is { } last && now - last.End <= LongestBreak ? last
            : store.Add(new Session(0, glance.Character, glance.Name, now, now, glance.Gil, glance.Gil, glance.Zone));
    }

    private void WatchDuty(Glance glance, DateTimeOffset now)
    {
        // The strongest one of this pull is the boss. The fight is over by the time the game announces the wipe.
        if (glance.IsFighting && !wasFighting)
            boss = ("", 0);
        wasFighting = glance.IsFighting;
        if (glance.IsFighting && glance.Enemy is { } enemy && glance.EnemyHealth > boss.Health)
            boss = (enemy, glance.EnemyHealth);

        if (duty is not null && duty.What != glance.Duty && (glance.Duty != 0 || now - seenInDuty > Loading))
            LeaveDuty();
        if (glance.Duty == 0)
            return;
        seenInDuty = now;
        duty ??= FindInterrupted(glance.Duty, now) ?? store.Add(session!, new Entry(EntryKind.Duty, glance.Duty, now) { Job = glance.Job });
        // Until the pull the player can still change the job.
        duty = duty with { End = now, Job = duty.IsCleared || duty.Wipes.Count > 0 ? duty.Job : glance.Job };
    }

    private Entry? FindInterrupted(uint id, DateTimeOffset now) =>
        store.ListEntries(session!).LastOrDefault(entry => entry.Kind == EntryKind.Duty) is { IsCleared: false } last && last.What == id && now - last.End <= LongestDisconnect ? last : null;

    private void LeaveDuty()
    {
        if (duty is null)
            return;
        if (!duty.IsCleared && duty.Wipes.Count == 0 && duty.End - duty.At < ShortestDuty)
            store.Delete(duty);
        else
            store.Save(duty);
        duty = null;
    }

    private void WatchLevels(Glance glance, DateTimeOffset now)
    {
        var risen = glance.Levels.Where(one => before?.Levels.TryGetValue(one.Key, out var old) is true && one.Value.Level > old.Level).ToArray();
        // Several at once is the game still loading.
        if (risen is not [var (index, (job, level))])
            return;
        var from = before!.Levels[index].Level;
        if (store.ListEntries(session!).FirstOrDefault(entry => entry.Kind == EntryKind.Level && entry.What == job) is { } known)
            store.Save(known with { At = now, To = level });
        else
            store.Add(session!, new Entry(EntryKind.Level, job, now) { From = from, To = level });
    }

    private void Save(DateTimeOffset now)
    {
        saved = now;
        store.Save(session!);
        if (duty is not null)
            store.Save(duty);
    }
}
