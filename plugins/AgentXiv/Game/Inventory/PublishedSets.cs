using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <param name="Short">What players call it, such as UWU.</param>
public sealed record Fight(string Short, string Name, int Level);

/// <param name="ChosenStats">For a relic: the stats that the set puts on it, in the words of <see cref="Stack.ChosenStats"/>.</param>
public sealed record PublishedPiece(uint Item, string ChosenStats = "");

/// <summary>The gear sets that a job's mentors publish for an ultimate, and for the highest level.</summary>
public interface IPublishedSets
{
    IReadOnlyList<Fight> Fights { get; }
    int HighestLevel { get; }

    /// <param name="fight">Null for the best in slot of now.</param>
    /// <returns>Every weapon and shield in the sets, or null when there are no sets or they can't be read.</returns>
    Task<IReadOnlyList<PublishedPiece>?> ReadAsync(Job job, Fight? fight, CancellationToken ct);
}

/// <summary>What the player needs now by those sets.</summary>
public sealed class Wanted
{
    public static readonly Wanted Nothing = new([], [], [], false);

    private readonly IReadOnlyList<(Job Job, Fight? Fight, IReadOnlyList<PublishedPiece>? Pieces)> sheets;

    private Wanted(IReadOnlyList<Fight> all, IReadOnlyList<Fight> fights, IReadOnlyList<(Job, Fight?, IReadOnlyList<PublishedPiece>?)> sheets, bool isKnown) => (AllFights, Fights, this.sheets, IsKnown) = (all, fights, sheets, isKnown);

    /// <summary>Every ultimate, to tell what a gear set is for by its name.</summary>
    public IReadOnlyList<Fight> AllFights { get; }

    /// <summary>The ultimates that they do now.</summary>
    public IReadOnlyList<Fight> Fights { get; }

    /// <summary>Whether old weapons can be judged: only when the player said which old duties still matter, or that none does.</summary>
    public bool IsKnown { get; }

    /// <param name="jobs">With their level.</param>
    /// <param name="fights">What they do now, or null when they never said it.</param>
    public static async Task<Wanted> ReadAsync(IPublishedSets sets, IReadOnlyList<(Job Job, int Level)> jobs, IReadOnlyList<Fight>? fights, CancellationToken ct)
    {
        var wanted = jobs.Where(one => one.Job.Fights)
            .SelectMany(one => (fights ?? []).Where(fight => fight.Level <= one.Level).Select(fight => (one.Job, Fight: (Fight?)fight)).Concat(one.Level >= sets.HighestLevel ? [(one.Job, null)] : []));
        return new(sets.Fights, fights ?? [], await Task.WhenAll(wanted.Select(async one => (one.Job, one.Fight, await sets.ReadAsync(one.Job, one.Fight, ct).ConfigureAwait(false)))).ConfigureAwait(false), fights is not null);
    }

    /// <summary>Which sets have this very piece: "UWU (Warrior)".</summary>
    public string? FindUse(Stack item)
    {
        var uses = sheets.Where(sheet => item.Kind.Jobs.Contains(sheet.Job.Id) && sheet.Pieces?.Any(piece => piece.Item == item.Kind.Id && IsSame(piece.ChosenStats, item.ChosenStats)) == true)
            .GroupBy(sheet => sheet.Fight?.Short ?? "current best in slot").Select(use => $"{use.Key} ({string.Join(", ", use.Select(sheet => sheet.Job.Name))})").ToArray();
        return uses.Length == 0 ? null : string.Join(", ", uses);
    }

    /// <summary>Why the sets don't settle whether it's needed, or null.</summary>
    public string? FindDoubt(Stack item)
    {
        foreach (var sheet in sheets.Where(sheet => item.Kind.Jobs.Contains(sheet.Job.Id)))
        {
            if (sheet.Pieces?.FirstOrDefault(piece => piece.Item == item.Kind.Id) is { } other)
                return $"{Describe(sheet)} has it with {other.ChosenStats}, and theirs {(item.ChosenStats.Length == 0 ? "shows no chosen stats" : $"has {item.ChosenStats}")}";
        }

        foreach (var sheet in sheets.Where(sheet => item.Kind.Jobs.Contains(sheet.Job.Id)))
        {
            if (sheet.Pieces is null && item.Kind.Renown is not null && (sheet.Fight is null || item.Kind.EquipLevel <= sheet.Fight.Level || item.Kind.Renown.Contains("relic", StringComparison.Ordinal)))
                return $"no published set could be read for {Describe(sheet, false)}";
        }

        return null;

        static string Describe((Job Job, Fight? Fight, IReadOnlyList<PublishedPiece>?) sheet, bool isSet = true) =>
            $"{(isSet ? "the published set for " : "")}{sheet.Job.Name}{(sheet.Fight is null ? "'s best in slot" : $" in {sheet.Fight.Short}")}";
    }

    private static bool IsSame(string one, string other) => one.Length == 0 || one.Split(", ").Order().SequenceEqual(other.Split(", ").Order());
}
