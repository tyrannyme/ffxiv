using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Looks;

/// <summary>One piece for a glamour plate, with everything the game asks for.</summary>
/// <param name="Slot">Its place on the plate, from 0 for the main hand to 11 for the left ring.</param>
/// <param name="Dyes">The first and the second dye. Null is as it comes.</param>
public sealed record PlatePiece(int Slot, uint Item, string Name, IReadOnlyList<Dye?> Dyes)
{
    public const int Slots = 12;
    private const int Belt = 5;

    /// <summary>What a character wears still has a place for the belt. A plate never had one.</summary>
    public static int FindSlot(int worn) => worn > Belt ? worn - 1 : worn;

    /// <summary>The one that looks most like it already, so that the fewest dyes are used up.</summary>
    public PlateSource? Choose(IEnumerable<PlateSource> sources) =>
        sources.OrderByDescending(source => Dyes.Zip(source.Dyes, (wanted, has) => wanted is null ? has == 0 ? 1 : 0 : has == wanted.Id ? 4 : 0).Sum()).ThenBy(source => source.In).FirstOrDefault();
}

/// <summary>One that they have, where a plate can take it from.</summary>
/// <param name="Id">The game's number for its place there.</param>
/// <param name="Dyes">The dyes it has now. 0 is none.</param>
public sealed record PlateSource(PlateSourceIn In, uint Id, uint Item, IReadOnlyList<uint> Dyes);

public enum PlateSourceIn
{
    /// <summary>It was saved on this plate before.</summary>
    Plate,
    Dresser,
    Armoire,
}

/// <param name="Problem">Why nothing changed. Null when the outfit is on the plate.</param>
/// <param name="Notes">What is different from the outfit, in whole sentences.</param>
public sealed record PlateResult(string? Problem, IReadOnlyList<string> Notes);
