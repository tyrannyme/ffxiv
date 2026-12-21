using System.Linq;
using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Duties;

/// <summary>A roulette in the Duty Finder.</summary>
/// <param name="Picture">The number of its artwork.</param>
/// <param name="HasBonus">The first one of the day pays more.</param>
public sealed record DutyRoulette(byte Id, string Name, uint Picture, int Level, int ItemLevel, bool HasBonus)
{
    public const byte Leveling = 1;

    /// <summary>Only somebody who is a mentor sees it.</summary>
    public const byte Mentor = 9;

    /// <summary>In the order of the Duty Finder. The Gold Saucer has its races in the same list.</summary>
    public static DutyRoulette[] ReadAll(GameData data) => [.. data.GetExcelSheet<ContentRoulette>()!
        .Where(row => row is { IsInDutyFinder: true, IsGoldSaucer: false })
        .OrderBy(row => row.SortKey)
        // Crystalline Conflict has no daily bonus, and only its whole name says what it is.
        .Select(row => (Row: row, HasBonus: row.CompletionArrayIndex >= 0))
        .Select(one => new DutyRoulette(
            (byte)one.Row.RowId, (one.HasBonus ? one.Row.Category : one.Row.Name).ExtractText(), one.Row.Image, one.Row.RequiredLevel, one.Row.ItemLevelRequired, one.HasBonus))];
}
