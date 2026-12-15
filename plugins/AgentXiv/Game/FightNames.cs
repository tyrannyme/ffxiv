using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using Lumina;
using Lumina.Excel.Sheets;
using Action = Lumina.Excel.Sheets.Action;

namespace AgentXiv.Game;

/// <summary>Reads the names of duties, enemies and casts in the player's copy of the game, in English like the guides.</summary>
public sealed class FightNames(GameData data) : IFightNames
{
    private readonly Lazy<ILookup<string, uint>> enemies = new(() => data.GetExcelSheet<BNpcName>(Lumina.Data.Language.English)!
        .Where(enemy => !enemy.Singular.IsEmpty).ToLookup(enemy => RaidGuides.Simplify(enemy.Singular.ExtractText()), enemy => enemy.RowId));

    private readonly Lazy<Dictionary<string, string>> casts = new(() => data.GetExcelSheet<Action>(Lumina.Data.Language.English)!
        .Where(action => action.Cast100ms > 0 && !action.Name.IsEmpty).Select(action => action.Name.ExtractText())
        .DistinctBy(RaidGuides.Simplify).ToDictionary(RaidGuides.Simplify));

    public IReadOnlyList<uint> FindEnemies(string name) => [.. enemies.Value[RaidGuides.Simplify(name)]];

    public string? FindCast(string name) => casts.Value.GetValueOrDefault(RaidGuides.Simplify(name));

    public JsonObject? FindDuty(string name)
    {
        var asked = RaidGuides.Simplify(name);
        if (asked.Length == 0)
            return null;
        // 2 is a dungeon, 4 a trial, 5 a raid, 28 an ultimate, 30 a variant or criterion dungeon and 37 a chaotic raid.
        var duty = data.GetExcelSheet<ContentFinderCondition>(Lumina.Data.Language.English)!
            .FirstOrDefault(duty => duty.ContentType.RowId is 2 or 4 or 5 or 28 or 30 or 37 && RaidGuides.Simplify(duty.Name.ExtractText()) == asked);
        if (duty.RowId == 0)
            return null;
        var title = duty.Name.ExtractText();
        title = char.ToUpperInvariant(title[0]) + title[1..];
        return ItemTools.Tidy(new JsonObject
        {
            ["schemaVersion"] = 1,
            ["id"] = $"cfc:{duty.RowId}",
            ["cfcId"] = duty.RowId,
            ["bannerImageId"] = duty.Image > 0 ? duty.Image : null,
            ["territoryIds"] = new JsonArray(duty.TerritoryType.RowId),
            ["name"] = title,
            ["expansion"] = duty.TerritoryType.ValueNullable?.ExVersion.ValueNullable?.Name.ExtractText() ?? "",
            ["contentType"] = duty.ContentType.RowId switch { 2 => "dungeon", 4 => "trial", 28 => "ultimate", 30 => "criterion", _ => "raid" },
            ["difficulty"] = duty.ContentType.RowId switch
            {
                28 => "ultimate",
                37 => "chaotic",
                _ when title.Contains("(Savage)", StringComparison.Ordinal) => "savage",
                _ when title.Contains("(Extreme)", StringComparison.Ordinal) || title.Contains("(Unreal)", StringComparison.Ordinal) => "extreme",
                _ when title.Contains("(Hard)", StringComparison.Ordinal) => "hard",
                _ => "normal",
            },
            ["level"] = duty.ClassJobLevelRequired,
            ["itemLevel"] = duty.ItemLevelRequired > 0 ? duty.ItemLevelRequired : null,
        });
    }
}
