using System;
using System.Linq;
using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

/// <summary>Where a quest goes on from here.</summary>
/// <param name="Person">Who is there, if it's a person.</param>
/// <param name="IsLast">The quest only has to be handed in.</param>
public sealed record QuestPlace(string? Person, string Zone, double X, double Y, string Flag, ZoneAetheryte? Aetheryte, bool IsLast)
{
    public override string ToString() => FormattableString.Invariant(
        $"{(IsLast ? "ready to hand in" : "goes on")}{(Person is null ? " at" : $" with {Person} in")} {Zone} (X: {X:0.0}, Y: {Y:0.0}), flag {Flag}{(Aetheryte is null ? "" : $", nearest aetheryte {Aetheryte.Name} {Aetheryte.Button}")}");
}

public static class QuestPlaces
{
    /// <summary>The step that every quest ends with: it's done, and only has to be handed in.</summary>
    public const byte LastStep = 255;

    private const byte Person = 8;

    /// <summary>The place of a step of a quest, as the game marks it on the map, or null when the files don't say.</summary>
    public static QuestPlace? Find(GameData data, Zones zones, uint quest, byte step)
    {
        if (step == 0 || data.GetExcelSheet<Quest>()!.GetRowOrDefault(quest) is not { } row)
            return null;
        foreach (var level in row.TodoParams.Where(todo => todo.ToDoCompleteSeq == step).SelectMany(todo => todo.ToDoLocation).Select(place => place.ValueNullable))
        {
            if (level is not { } place || place.RowId == 0 || zones.Find(place.Territory.RowId, place.Map.RowId) is not { } zone)
                continue;
            var (x, y) = zone.ToMap(place.X, place.Z);
            var name = place.Type == Person ? data.GetExcelSheet<ENpcResident>()!.GetRowOrDefault(place.Object.RowId)?.Singular.ExtractText() : null;
            return new QuestPlace(string.IsNullOrEmpty(name) ? null : name, zone.Name, Math.Round(x, 1), Math.Round(y, 1), zone.Flag(x, y), zone.FindAetheryte(x, y), step == LastStep);
        }

        return null;
    }
}
