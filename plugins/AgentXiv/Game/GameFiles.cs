using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;
using Lumina;
using Lumina.Data.Files;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

public sealed record ItemMatch(uint Id, string Name, uint Icon, string Category, uint ItemLevel, byte EquipLevel, bool CanTrade);

/// <summary>Reads the player's own copy of the game: its tables and its pictures.</summary>
public sealed class GameFiles(GameData data)
{
    private readonly Lazy<ItemMatch[]> items = new(() => [.. data.GetExcelSheet<Item>()!
        .Select(item => new ItemMatch(
            item.RowId,
            item.Name.ExtractText(),
            item.Icon,
            item.ItemUICategory.ValueNullable?.Name.ExtractText() ?? "",
            item.LevelItem.RowId,
            item.LevelEquip,
            !item.IsUntradable))
        .Where(item => item.Name.Length > 0)]);

    /// <summary>Items whose name has every word of the query. The closest names come first.</summary>
    public IReadOnlyList<ItemMatch> FindItems(string query, int limit)
    {
        var words = query.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        if (words.Length == 0)
            return [];
        return [.. items.Value
            .Where(item => words.All(word => item.Name.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .OrderBy(item => item.Name.Equals(query.Trim(), StringComparison.OrdinalIgnoreCase) ? 0 : 1)
            .ThenBy(item => item.Name.Length)
            .ThenByDescending(item => item.ItemLevel)
            .Take(limit)];
    }

    /// <summary>The icon of the item with exactly this name, or null when there is none.</summary>
    public uint? FindItemIcon(string name) =>
        items.Value.FirstOrDefault(item => item.Name.Equals(name.Trim(), StringComparison.OrdinalIgnoreCase))?.Icon;

    /// <summary>A game icon as PNG, or null when the game has no icon with that number.</summary>
    public byte[]? GetIcon(uint id) =>
        FindIcon(id) is { } path && data.GetFile<TexFile>(path) is { } texture
            ? Png.Encode(texture.ImageData, texture.Header.Width, texture.Header.Height)
            : null;

    public bool HasIcon(uint id) => FindIcon(id) is not null;

    private string? FindIcon(uint id)
    {
        var folder = $"ui/icon/{id / 1000 * 1000:D6}";
        string[] paths =
        [
            $"{folder}/{id:D6}_hr1.tex",
            $"{folder}/{id:D6}.tex",
            // Pictures with words on them have one version per language.
            $"{folder}/en/{id:D6}_hr1.tex",
            $"{folder}/en/{id:D6}.tex",
        ];
        return Array.Find(paths, data.FileExists);
    }

    /// <summary>The picture Duty Finder shows, by the duty's ContentFinderCondition number.</summary>
    public byte[]? GetDutyPicture(uint dutyId) =>
        data.GetExcelSheet<ContentFinderCondition>()!.GetRowOrDefault(dutyId) is { Image: > 0 } duty ? GetIcon(duty.Image) : null;

    public IReadOnlyList<Tool> CreateTools() =>
    [
        new Tool(
            "game",
            "search_items",
            "Find items by name in the player's copy of the game. Returns item IDs, levels, categories, whether they can be traded, and the address of each item's icon.",
            Schema.Object(Schema.Text("query", "Words from the item's name.").Required()),
            (arguments, _) => System.Threading.Tasks.Task.FromResult<ToolResult>(new JsonArray([.. FindItems((string?)arguments["query"] ?? "", 10)
                .Select(item => new JsonObject
                {
                    ["id"] = item.Id,
                    ["name"] = item.Name,
                    ["picture"] = $"/game/icon/{item.Icon}.png",
                    ["category"] = item.Category,
                    ["itemLevel"] = item.ItemLevel,
                    ["equipLevel"] = item.EquipLevel,
                    ["canTrade"] = item.CanTrade,
                })]).ToJsonString())),
    ];
}
