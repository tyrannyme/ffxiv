using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace AgentXiv.Game.Rotations;

/// <summary>One thing to press: a skill, a potion, or something that the player chooses in the moment.</summary>
/// <param name="Any">Stands for a choice, such as "Filler".</param>
/// <param name="Before">Seconds before the pull.</param>
public sealed record RotationStep(uint? Skill = null, uint? Item = null, string? Any = null, double? Before = null, string? Note = null);

/// <param name="Repeats">After the last step it starts again with the first.</param>
public sealed record RotationPart(string Name, string? Note, bool Repeats, IReadOnlyList<RotationStep> Steps);

/// <param name="Patch">The version of the game that the guide is for.</param>
public sealed record Rotation(uint Job, int Level, string? Patch, string? Source, IReadOnlyList<RotationPart> Parts)
{
    public const int MostParts = 6;
    public const int MostSteps = 60;

    private const double Turn = 2.5;

    /// <summary>
    /// What can't work by the game's rules, in words for the model. It reads long pictures, and this is how a skipped or doubled
    /// step shows. There are exceptions, so it only asks for a second look.
    /// </summary>
    public static IEnumerable<string> FindDoubts(RotationPart part, IReadOnlyDictionary<uint, Skill> skills, int level)
    {
        var once = part.Steps.Select(step => step.Skill is { } id ? skills[id] : null).ToArray();
        // What repeats has to work the second time as well.
        Skill?[] steps = part.Repeats ? [.. once, .. once] : once;
        var doubts = new List<string>();
        var between = 0;
        var turns = 0;
        // Meikyo Shisui lets the next ones go without theirs, and from then on nobody can say.
        var needsCombos = true;
        var used = new Dictionary<uint, List<double>>();
        for (var at = 0; at < steps.Length; at++)
        {
            var isBeforePull = part.Steps[at % once.Length].Before is not null;
            if (steps[at] is not { } skill)
            {
                // A potion takes the place of an ability, and a choice can be anything.
                between = part.Steps[at % once.Length].Item is not null ? between + 1 : 0;
                turns += part.Steps[at % once.Length].Any is not null ? 1 : 0;
                continue;
            }

            between = skill.IsAbility && !isBeforePull ? between + 1 : 0;
            if (between == 3)
                doubts.Add($"{skill.Name} is the third ability in a row after the same weaponskill or spell. Two fit.");
            needsCombos = needsCombos && skill.Describe?.Invoke(level).Contains("combo prerequisites", StringComparison.OrdinalIgnoreCase) is not true;
            if (needsCombos && skill.After is { } first && FindBroken(at, first) is { } other)
                doubts.Add($"{skill.Name} continues the combo from {first}, but {other} comes before it.");

            if (skill.Recast > Turn * 2)
            {
                var uses = used.TryGetValue(skill.Id, out var known) ? known : used[skill.Id] = [];
                var charges = skill.Charges == 0 ? 1 : skill.Charges + 1;
                var now = isBeforePull ? -part.Steps[at].Before!.Value : turns * Turn;
                if (uses.Count >= charges && now - uses[^charges] < skill.Recast - Turn)
                    doubts.Add(string.Create(CultureInfo.InvariantCulture, $"{skill.Name} is used again after about {Math.Max(0, now - uses[^charges]):0} seconds, and needs {skill.Recast:0}."));
                uses.Add(now);
            }

            if (!skill.IsAbility && !isBeforePull)
                turns++;
        }

        return doubts.Distinct();

        // Null when the combo holds, or when the part starts or leaves a choice in the middle of it.
        string? FindBroken(int at, string first)
        {
            for (var before = at - 1; before >= 0; before--)
            {
                if (steps[before] is not { } one)
                {
                    if (part.Steps[before % once.Length].Any is not null)
                        return null;
                }
                else if (one.Name == first)
                {
                    return null;
                }
                else if (!one.KeepsCombo)
                {
                    // At a higher level Hakaze is Gyofu, and the combo still names the old one.
                    return skills.Values.FirstOrDefault(skill => skill.Name == first) is { } old && one.After == old.After && one.Level > old.Level ? null : one.Name;
                }
            }

            return null;
        }
    }
}
