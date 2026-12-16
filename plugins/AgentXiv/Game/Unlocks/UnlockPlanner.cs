using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Unlocks;

public enum StepKind
{
    Quest,

    /// <summary>Some main story quests in a row. Only the next one is named, because the rest would give the story away.</summary>
    Story,
    Duty,
    Person,
    Machine,
}

/// <summary>One thing left to do.</summary>
/// <param name="Id">The number of the quest or the duty.</param>
/// <param name="Count">How many quests it stands for.</param>
/// <param name="Needs">What only this step asks for.</param>
public sealed record UnlockStep(StepKind Kind, uint Id, string Name, int Count = 1, bool IsStarted = false, string? Needs = null, QuestPlace? Place = null);

public sealed record UnlockNeed(string Title, string? Note, bool IsDone);

/// <param name="Steps">In the order the player does them. The last one opens it.</param>
public sealed record UnlockPlan(bool IsOpen, IReadOnlyList<UnlockNeed> Needs, IReadOnlyList<UnlockStep> Steps);

/// <summary>Finds what is left between the player and a duty or a quest.</summary>
public sealed class UnlockPlanner(IUnlockFiles files, Func<uint, string?> nameJob, Journey journey)
{
    private readonly List<UnlockStep> steps = [];
    private readonly List<QuestNode> quests = [];
    private readonly HashSet<(StepKind, uint)> seen = [];
    private readonly Dictionary<uint, int> lengths = [];

    /// <summary>Every quest and duty that <see cref="PlanQuests"/> and <see cref="PlanDuty"/> can want to know about.</summary>
    public static (IReadOnlyList<uint> Quests, IReadOnlyList<uint> Duties) FindAll(IUnlockFiles files, IEnumerable<uint> quests, uint? duty)
    {
        var foundQuests = new HashSet<uint>();
        var foundDuties = new HashSet<uint>();
        var open = new Stack<(bool IsDuty, uint Id)>(quests.Select(quest => (false, quest)));
        if (duty is { } asked)
            open.Push((true, asked));
        while (open.TryPop(out var one))
        {
            if (one.IsDuty ? !foundDuties.Add(one.Id) : !foundQuests.Add(one.Id))
                continue;
            if (one.IsDuty && files.FindDuty(one.Id) is { } node)
            {
                foreach (var quest in node.Quests)
                    open.Push((false, quest));
                if (node.After is { } after)
                    open.Push((true, after));
                if (node.AfterQuest is { } closing)
                    open.Push((false, closing));
            }
            else if (!one.IsDuty && files.FindQuest(one.Id) is { } found)
            {
                foreach (var quest in found.Previous)
                    open.Push((false, quest));
                foreach (var needed in found.Duties)
                    open.Push((true, needed));
                // What comes before these doesn't matter.
                foundQuests.UnionWith(found.Locks);
            }
        }

        return ([.. foundQuests], [.. foundDuties]);
    }

    public UnlockPlan PlanDuty(DutyNode duty)
    {
        if (journey.Open.Contains(duty.Id))
            return new(true, [], []);
        AddOpening(duty);
        return Finish(duty);
    }

    /// <param name="quest">What <see cref="Choose"/> gave.</param>
    public UnlockPlan PlanQuest(uint quest)
    {
        if (journey.Finished.Contains(quest))
            return new(true, [], []);
        AddQuest(quest);
        return Finish(null);
    }

    /// <summary>Some things have a quest for each city, company or job. This is the one that the player has done or can do.</summary>
    public uint? Choose(IReadOnlyList<uint> choices)
    {
        if (choices.Count < 2)
            return choices.Count == 0 ? null : choices[0];
        if (choices.FirstOrDefault(journey.Finished.Contains) is > 0 and var done)
            return done;
        var nodes = choices.Select(files.FindQuest).OfType<QuestNode>().ToArray();
        return nodes.OrderBy(node => journey.Accepted.ContainsKey(node.Id) ? 0 : 1)
            .ThenBy(node => node.Locks.Any(journey.Finished.Contains) ? 1 : 0)
            .ThenBy(node => node.Company == 0 || node.Company == journey.Company ? 0 : 1)
            .ThenBy(node => node.Jobs is null || node.Jobs.Jobs.Contains(journey.Job) ? 0 : 1)
            .FirstOrDefault()?.Id;
    }

    private void AddOpening(DutyNode duty)
    {
        if (journey.Open.Contains(duty.Id) || !seen.Add((StepKind.Person, duty.Id)))
            return;
        if (Choose(duty.Quests) is { } quest)
        {
            AddQuest(quest);
            return;
        }

        if (duty.After is { } after)
            AddClearing(after);
        if (duty.AfterQuest is { } closing)
            AddQuest(closing);
        if (duty.Person is { } person)
            steps.Add(new(duty.IsMachine ? StepKind.Machine : StepKind.Person, duty.Id, person.Person ?? person.Zone, Place: person));
    }

    private void AddClearing(uint id)
    {
        if (journey.Cleared.Contains(id) || files.FindDuty(id) is not { } duty || !seen.Add((StepKind.Duty, id)))
            return;
        AddOpening(duty);
        steps.Add(new(StepKind.Duty, id, duty.Name));
    }

    private void AddQuest(uint id)
    {
        if (journey.Finished.Contains(id) || files.FindQuest(id) is not { } quest || !seen.Add((StepKind.Quest, id)))
            return;
        // What is in the journal asks for nothing from before anymore.
        var isStarted = journey.Accepted.TryGetValue(id, out var step);
        if (!isStarted)
        {
            foreach (var earlier in FindLeft(quest))
                AddQuest(earlier);
            // The story leads into its own duties.
            if (!quest.IsStory && !(quest.IsAnyDutyEnough && quest.Duties.Any(journey.Cleared.Contains)))
            {
                foreach (var duty in quest.IsAnyDutyEnough ? quest.Duties.Take(1) : quest.Duties)
                    AddClearing(duty);
            }
        }

        quests.Add(quest);
        steps.Add(new(quest.IsStory ? StepKind.Story : StepKind.Quest, id, quest.Name, 1, isStarted, DescribeNeeds(quest), (isStarted ? files.FindStep(id, step) : null) ?? files.FindStart(id)));
    }

    private IEnumerable<uint> FindLeft(QuestNode quest)
    {
        if (!quest.IsAnyPreviousEnough)
            return quest.Previous;
        return quest.Previous.Count == 0 || quest.Previous.Any(journey.Finished.Contains) ? [] : [quest.Previous.MinBy(Measure)];
    }

    /// <summary>How many quests are left up to this one, along the longest way.</summary>
    private int Measure(uint id)
    {
        if (journey.Finished.Contains(id) || files.FindQuest(id) is not { } quest)
            return 0;
        if (lengths.TryGetValue(id, out var known))
            return known;
        // A city that isn't theirs is further than any other.
        lengths[id] = quest.Locks.Any(journey.Finished.Contains) ? 10_000 : 1;
        var before = quest.Previous.Select(Measure).ToArray();
        return lengths[id] += before.Length == 0 ? 0 : quest.IsAnyPreviousEnough ? before.Min() : before.Max();
    }

    private string? DescribeNeeds(QuestNode quest)
    {
        string?[] needs =
        [
            quest.Jobs?.Name is { } job && !IsMet(quest.Level, quest.Jobs) ? $"Level {Math.Max(1, quest.Level)} {job}" : null,
            quest.Company > 0 && quest.Company != journey.Company ? $"Be in the {files.FindCompany(quest.Company)}" : null,
            quest.Standing,
        ];
        return needs.OfType<string>().ToArray() is { Length: > 0 } left ? string.Join(". ", left) : null;
    }

    private UnlockPlan Finish(DutyNode? duty)
    {
        var needs = new List<UnlockNeed>();
        var open = quests.Where(quest => quest.Jobs?.Name is null && quest.Level > 1).ToArray();
        var level = Math.Max(duty?.Level ?? 0, open.Select(quest => quest.Level).DefaultIfEmpty().Max());
        var jobs = (duty is not null && duty.Level == level ? duty.Jobs : null) ?? open.MaxBy(quest => quest.Level)?.Jobs;
        if (level > 1)
            needs.Add(new($"Level {level}", DescribeLevel(level, jobs), IsMet(level, jobs)));
        // The item level counts for the job they're on, and gear changes with it.
        if (duty is { ItemLevel: > 0 } && journey.ItemLevel > 0)
            needs.Add(new($"Item level {duty.ItemLevel}", $"Yours is {journey.ItemLevel}", journey.ItemLevel >= duty.ItemLevel));
        return new(steps.Count == 0, steps.Count == 0 ? [] : needs, Fold());
    }

    private bool IsMet(int level, JobGroup? jobs) => journey.Levels.Any(one => one.Value >= level && one.Value > 0 && (jobs is null || jobs.Jobs.Contains(one.Key)));

    private string? DescribeLevel(int level, JobGroup? jobs)
    {
        var mine = journey.Levels.Where(one => one.Value > 0 && (jobs is null || jobs.Jobs.Contains(one.Key)))
            .OrderBy(one => one.Key == journey.Job && one.Value >= level ? 0 : 1).ThenByDescending(one => one.Value)
            // A class and its job have one level, and the job has the higher number.
            .ThenBy(one => one.Key == journey.Job ? 0 : 1).ThenByDescending(one => one.Key).FirstOrDefault();
        return nameJob(mine.Key) is not { } name ? null : mine.Value >= level ? $"You’re a level {mine.Value} {name}" : $"Your highest is {name}, level {mine.Value}";
    }

    private List<UnlockStep> Fold()
    {
        var folded = new List<UnlockStep>();
        foreach (var step in steps)
        {
            if (step.Kind == StepKind.Story && folded is [.., { Kind: StepKind.Story } last])
                folded[^1] = last with { Count = last.Count + 1 };
            else
                folded.Add(step);
        }

        return folded;
    }
}
