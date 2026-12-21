using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.State;

namespace AgentXiv.Game.Duties;

/// <summary>The Duty Finder at one moment.</summary>
/// <param name="Queue">What the player waits for, or null when they aren't in a queue.</param>
/// <param name="Settings">What is on in its settings and makes a run different, as the game names it.</param>
/// <param name="Trouble">Why the player can't join any queue now, or null.</param>
/// <param name="Taken">The roulettes whose bonus they have had today.</param>
public sealed record FinderState(QueueSnapshot? Queue, IReadOnlyList<string> Settings, string? Trouble, IReadOnlySet<uint> Taken)
{
    public const string UnrestrictedParty = "Unrestricted Party";
    public const string LimitedLeveling = "Limited Leveling Roulette";

    /// <summary>Those that change something for this. The one for the leveling roulette does nothing for the rest.</summary>
    public IReadOnlyList<string> FindSettings(QueuePick pick) => [.. Settings.Where(setting => setting != LimitedLeveling || pick.Roulette == DutyRoulette.Leveling)];
}
