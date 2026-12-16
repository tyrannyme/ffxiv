using System.Collections.Generic;
using System.Linq;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.UI;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.State;

/// <summary>Reads what the player can craft with. Use it on the framework thread.</summary>
internal sealed unsafe class WorkshopReader(IPlayerState player, IUnlockState unlocks, IDataManager data)
{
    private static readonly InventoryType[] Bags =
        [InventoryType.Inventory1, InventoryType.Inventory2, InventoryType.Inventory3, InventoryType.Inventory4, InventoryType.Crystals];

    private static readonly InventoryType[] Saddlebags = [InventoryType.SaddleBag1, InventoryType.SaddleBag2];
    private static readonly InventoryType[] SecondSaddlebags = [InventoryType.PremiumSaddleBag1, InventoryType.PremiumSaddleBag2];

    public Workshop Read(string? world)
    {
        // The game only knows what is in the saddlebag after the player has opened it.
        var hasSecond = PlayerState.Instance()->HasPremiumSaddlebag;
        InventoryType[] saddlebags = hasSecond ? [.. Saddlebags, .. SecondSaddlebags] : Saddlebags;
        var books = data.GetExcelSheet<SecretRecipeBook>().Where(book => book.RowId > 0 && !unlocks.IsSecretRecipeBookUnlocked(book)).Select(book => book.RowId).ToHashSet();
        return new(
            world,
            Count(Bags),
            saddlebags.All(IsLoaded) ? Count(saddlebags) : null,
            // Eight crafters, then the three gatherers.
            data.GetExcelSheet<ClassJob>().Where(job => job.RowId is >= Recipes.FirstCrafter and < Recipes.FirstCrafter + 11).ToDictionary(job => job.RowId, job => (int)player.GetClassJobLevel(job)),
            data.GetExcelSheet<Lumina.Excel.Sheets.Recipe>()
                .Where(recipe => books.Contains(recipe.SecretRecipeBook.RowId) || (recipe.Quest.RowId > 0 && !QuestManager.IsQuestComplete(recipe.Quest.RowId)))
                .Select(recipe => recipe.RowId).ToHashSet())
        {
            Gil = InventoryManager.Instance()->GetGil(),
            Specialties = Enumerable.Range((int)Recipes.FirstCrafter, 8).Select(job => (uint)job).Where(job => PlayerState.Instance()->IsMeisterFlag(job)).ToHashSet(),
        };
    }

    private static bool IsLoaded(InventoryType type)
    {
        var container = InventoryManager.Instance()->GetInventoryContainer(type);
        return container is not null && container->IsLoaded;
    }

    private static Dictionary<uint, long> Count(InventoryType[] types)
    {
        var counted = new Dictionary<uint, long>();
        foreach (var type in types.Where(IsLoaded))
        {
            var container = InventoryManager.Instance()->GetInventoryContainer(type);
            for (var index = 0; index < container->Size; index++)
            {
                var slot = container->GetInventorySlot(index);
                // A collectable can't go into a recipe.
                if (slot is null || slot->ItemId == 0 || slot->IsCollectable())
                    continue;
                counted[slot->ItemId] = counted.GetValueOrDefault(slot->ItemId) + slot->Quantity;
            }
        }

        return counted;
    }
}
