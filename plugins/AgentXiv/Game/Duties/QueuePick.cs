using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.RegularExpressions;

namespace AgentXiv.Game.Duties;

/// <summary>What a player can join the queue for: one roulette, or up to five duties. An answer has it as an address, such as /duty/825-PCT or /duty/r1.</summary>
/// <param name="Roulette">The number of the roulette, or 0 for duties.</param>
/// <param name="Duties">Their ContentFinderCondition numbers.</param>
/// <param name="Job">The three letters of the job it's for, when it was picked for one.</param>
public sealed partial record QueuePick(byte Roulette, IReadOnlyList<uint> Duties, string? Job = null)
{
    /// <summary>As many as the Duty Finder takes.</summary>
    public const int MostDuties = 5;

    public string Address => $"/duty/{this}";

    /// <summary>Null when it isn't one.</summary>
    public static QueuePick? Read(string code)
    {
        if (Code().Match(code) is not { Success: true } match)
            return null;
        var job = match.Groups["job"] is { Success: true } letters ? letters.Value : null;
        if (match.Groups["roulette"] is { Success: true } roulette)
            return byte.TryParse(roulette.Value, NumberStyles.None, CultureInfo.InvariantCulture, out var id) && id > 0 ? new(id, [], job) : null;
        var duties = match.Groups["duties"].Value.Split('.').Select(one => uint.Parse(one, NumberStyles.None, CultureInfo.InvariantCulture)).Distinct().ToArray();
        return duties.Contains(0u) ? null : new(0, duties, job);
    }

    /// <summary>Whether it is for the same duties, by whatever job.</summary>
    public bool IsSame(QueuePick other) => Roulette == other.Roulette && Duties.ToHashSet().SetEquals(other.Duties);

    public override string ToString() => $"{(Roulette > 0 ? $"r{Roulette}" : string.Join('.', Duties))}{(Job is null ? "" : $"-{Job}")}";

    [GeneratedRegex(@"^(?:r(?<roulette>\d{1,3})|(?<duties>\d{1,6}(?:\.\d{1,6}){0,4}))(?:-(?<job>[A-Z]{3}))?\z", RegexOptions.CultureInvariant)]
    private static partial Regex Code();
}
