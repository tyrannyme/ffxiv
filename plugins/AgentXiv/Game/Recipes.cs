using System.Collections.Generic;
using System.Linq;
using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

public readonly record struct Part(uint Item, int Amount);

/// <param name="Makes">How many one craft gives.</param>
/// <param name="Job">The number of the crafter.</param>
/// <param name="Book">The master recipe book it is in.</param>
public sealed record Recipe(uint Id, uint Item, int Makes, uint Job, int Level, int Stars, IReadOnlyList<Part> Parts, string? Book = null, bool IsForSpecialists = false);

/// <summary>Every recipe in the game's files, and what merchants sell for gil.</summary>
/// <param name="all">In the order of the files.</param>
/// <param name="merchants">Items in some shop for gil. Not every one of those shops is open to the player.</param>
public sealed class Recipes(IReadOnlyList<Recipe> all, IReadOnlySet<uint> merchants)
{
    /// <summary>The crafters are the classes 8 to 15 in the game, in the order of CraftType.</summary>
    public const uint FirstCrafter = 8;

    private readonly ILookup<uint, Recipe> byItem = all.ToLookup(recipe => recipe.Item);

    public IReadOnlyList<Recipe> All => all;

    public IEnumerable<Recipe> Find(uint item) => byItem[item];

    public bool IsSold(uint item) => merchants.Contains(item);

    public static Recipes Read(GameData data) => new(
        [.. data.GetExcelSheet<Lumina.Excel.Sheets.Recipe>()!
            .Where(recipe => recipe.ItemResult.RowId > 0 && recipe.AmountResult > 0)
            .Select(recipe => new Recipe(
                recipe.RowId,
                recipe.ItemResult.RowId,
                recipe.AmountResult,
                FirstCrafter + recipe.CraftType.RowId,
                recipe.RecipeLevelTable.ValueNullable?.ClassJobLevel ?? 1,
                recipe.RecipeLevelTable.ValueNullable?.Stars ?? 0,
                [.. recipe.Ingredient.Zip(recipe.AmountIngredient, (item, amount) => (Item: (int)item.RowId, Amount: (int)amount))
                    .Where(part => part is { Item: > 0, Amount: > 0 }).GroupBy(part => (uint)part.Item).Select(same => new Part(same.Key, same.Sum(part => part.Amount)))],
                recipe.SecretRecipeBook.ValueNullable?.Item.ValueNullable?.Name.ExtractText() is { Length: > 0 } book ? book : null,
                recipe.IsSpecializationRequired))
            .Where(recipe => recipe.Parts.Count > 0)],
        data.GetSubrowExcelSheet<GilShopItem>()!.SelectMany(shop => shop).Select(sold => sold.Item.RowId).ToHashSet());
}
