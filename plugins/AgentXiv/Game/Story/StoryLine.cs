using System;
using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game.Story;

/// <summary>The main story up to where the player is. Nothing in it is ahead of them.</summary>
/// <param name="Past">The quests that they have finished, in the order of the story.</param>
/// <param name="Now">The quest that they're on, or that comes next. Null when they have finished them all.</param>
/// <param name="Step">How far they are in it, or 0 before they take it.</param>
public sealed record StoryLine(IReadOnlyList<QuestNode> Past, QuestNode? Now, byte Step)
{
    public static StoryLine Create(IStoryFiles story, IUnlockFiles files, Journey journey)
    {
        var quests = story.Quests.Select(files.FindQuest).OfType<QuestNode>().ToArray();
        var done = quests.Where(quest => journey.Finished.Contains(quest.Id)).ToDictionary(quest => quest.Id);
        var followed = done.Values.SelectMany(quest => quest.Previous).ToHashSet();
        // When one of several is enough, the others were for another city or company.
        var skipped = quests.Where(quest => quest.IsAnyPreviousEnough && quest.Previous.Any(done.ContainsKey)).SelectMany(quest => quest.Previous).ToHashSet();
        // A part of the story can go two ways at once. The one that they have taken comes first.
        var now = quests.Where(quest => !done.ContainsKey(quest.Id) && !skipped.Contains(quest.Id) && !quest.Locks.Any(journey.Finished.Contains))
            .Where(quest => journey.Accepted.ContainsKey(quest.Id) || (quest.Previous.Any(done.ContainsKey) && (quest.IsAnyPreviousEnough || quest.Previous.All(IsDone))))
            .OrderBy(quest => journey.Accepted.ContainsKey(quest.Id) ? 0 : 1).ThenBy(quest => quest.Level).FirstOrDefault();

        var past = new List<QuestNode>();
        var seen = new HashSet<uint>();
        foreach (var last in done.Values.Where(quest => !followed.Contains(quest.Id) && now?.Previous.Contains(quest.Id) is not true))
            Add(last);
        foreach (var last in now?.Previous.Where(done.ContainsKey) ?? [])
            Add(done[last]);
        return new(past, now, now is null ? (byte)0 : journey.Accepted.GetValueOrDefault(now.Id));

        // A few wait for a quest outside of the story.
        bool IsDone(uint id) => done.ContainsKey(id) || journey.Finished.Contains(id) || files.FindQuest(id) is { IsStory: false };

        // The story is too long to go back through it with a method that calls itself.
        void Add(QuestNode last)
        {
            var open = new Stack<QuestNode>([last]);
            while (open.TryPeek(out var quest))
            {
                if (quest.Previous.Where(id => !seen.Contains(id)).Select(done.GetValueOrDefault).OfType<QuestNode>().FirstOrDefault() is { } earlier)
                    open.Push(earlier);
                else if (open.Pop() is var next && seen.Add(next.Id))
                    past.Add(next);
            }
        }
    }

    /// <summary>What the journal has told them so far.</summary>
    public IReadOnlyList<string> ReadNow(IStoryFiles story)
    {
        if (Now is null)
            return [];
        var texts = story.ReadJournal(Now.Id);
        // The last one tells how it ends.
        return [.. texts.Take(Math.Max(1, Math.Min(Step + 1, texts.Count - 1)))];
    }
}
