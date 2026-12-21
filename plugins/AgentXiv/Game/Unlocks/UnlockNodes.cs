using System;
using System.Collections.Generic;

namespace AgentXiv.Game.Unlocks;

/// <summary>Who can do something.</summary>
/// <param name="Name">What players call them, or null when nearly everybody is in it.</param>
/// <param name="Jobs">The number of every class and job in it.</param>
public sealed record JobGroup(string? Name, IReadOnlySet<uint> Jobs);

/// <summary>A quest, and what has to be done before it.</summary>
public sealed record QuestNode(uint Id, string Name)
{
    public bool IsStory { get; init; }
    public IReadOnlyList<uint> Previous { get; init; } = [];

    /// <summary>One of the earlier quests is enough, such as the first ones of the three cities.</summary>
    public bool IsAnyPreviousEnough { get; init; }

    /// <summary>Who has finished one of these can't do this one anymore.</summary>
    public IReadOnlyList<uint> Locks { get; init; } = [];

    /// <summary>Duties that have to be cleared before it.</summary>
    public IReadOnlyList<uint> Duties { get; init; } = [];
    public bool IsAnyDutyEnough { get; init; }
    public int Level { get; init; }
    public JobGroup? Jobs { get; init; }

    /// <summary>The number of the Grand Company that it's for, or 0.</summary>
    public uint Company { get; init; }

    /// <summary>The standing it needs with a tribe, in words.</summary>
    public string? Standing { get; init; }
    public uint Picture { get; init; }

    /// <summary>The emotes and actions that the player gets for it.</summary>
    public IReadOnlyList<string> Gives { get; init; } = [];
}

/// <summary>A duty, and what opens it: a quest, a person, or clearing the one before it.</summary>
public sealed record DutyNode(uint Id, string Name)
{
    public string? Kind { get; init; }
    public int Level { get; init; }
    public int ItemLevel { get; init; }
    public JobGroup? Jobs { get; init; }

    /// <summary>The Duty Finder has it, and not only the Raid Finder or a person.</summary>
    public bool IsInFinder { get; init; }

    /// <summary>The leveling roulette has it, so it gives a job of its level much experience.</summary>
    public bool IsForLeveling { get; init; }

    /// <summary>The picture of its kind.</summary>
    public uint Icon { get; init; }

    /// <summary>The quests that open it, the likeliest first. One is enough.</summary>
    public IReadOnlyList<uint> Quests { get; init; } = [];

    /// <summary>Who opens it when no quest does.</summary>
    public QuestPlace? Person { get; init; }

    /// <summary>That is a machine, and nobody to talk to.</summary>
    public bool IsMachine { get; init; }

    /// <summary>The duty that has to be cleared before it.</summary>
    public uint? After { get; init; }

    /// <summary>The quest that has to be done then, before the person opens it.</summary>
    public uint? AfterQuest { get; init; }

    public bool IsKnown => Quests.Count > 0 || Person is not null || After is not null;
}

public enum UnlockKind
{
    Duty,
    Job,
    Reward,
    Quest,
}

/// <summary>Something that a player can ask for by name.</summary>
/// <param name="Id">The number of the duty or the job. For the rest, the first of the quests.</param>
/// <param name="Quests">Every quest that gives it. A few are there once for each city or company.</param>
public sealed record Unlockable(UnlockKind Kind, uint Id, string Name, IReadOnlyList<uint> Quests);

/// <summary>What the game's files say about what opens what.</summary>
public interface IUnlockFiles
{
    IReadOnlyList<Unlockable> All { get; }

    QuestNode? FindQuest(uint id);

    DutyNode? FindDuty(uint id);

    /// <summary>The quest that gives a job.</summary>
    uint? FindJobQuest(uint job);

    /// <summary>Who starts a quest, and where.</summary>
    QuestPlace? FindStart(uint quest);

    /// <summary>Where a quest goes on from this step.</summary>
    QuestPlace? FindStep(uint quest, byte step);

    string? FindCompany(uint id);
}

/// <summary>How far the player is, at one moment.</summary>
/// <param name="Finished">Which of the quests that were asked about are done.</param>
/// <param name="Accepted">The quests in the journal, with the step of each.</param>
/// <param name="Levels">Of every class and job, by its number.</param>
/// <param name="Open">Which of the duties that were asked about they can enter.</param>
/// <param name="Cleared">Which of those they have cleared.</param>
public sealed record Journey(
    IReadOnlySet<uint> Finished, IReadOnlyDictionary<uint, byte> Accepted, IReadOnlyDictionary<uint, int> Levels, uint Job, int ItemLevel, uint Company,
    IReadOnlySet<uint> Open, IReadOnlySet<uint> Cleared, Standing? At);
