using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Inventory;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.UI.Misc;
using Lumina.Excel;
using Lumina.Excel.Sheets;
using Storage = AgentXiv.Game.Inventory.Storage;

namespace AgentXiv.Game.State;

/// <summary>
/// Reads what the game keeps for its Item Search: retainers, glamour dresser and saddlebags. The game saves it for each
/// character, so it's there after a restart too. Its own marks only say what was opened since then, so a place without a mark
/// is unknown when there is nothing in it. Use it on the framework thread.
/// </summary>
internal sealed unsafe class StorageReader(ItemKinds kinds, IDataManager data)
{
    /// <summary>Added to the number of an item: once for a collectable, twice for high quality.</summary>
    private const uint Quality = 500_000;
    private const uint HighQuality = Quality * 2;

    private const uint FirstCrystal = 2;

    /// <param name="savedArmoire">What was in the armoire when it was last open, for when the game doesn't know.</param>
    public Storage? Read(IReadOnlyList<uint>? savedArmoire)
    {
        var finder = ItemFinderModule.Instance();
        if (finder is null)
            return null;
        List<StoredPlace> places = [];
        List<string> unknown = [];

        ReadRetainers(finder, places, unknown);
        if (ReadDresser(finder) is var dresser && (dresser.Count > 0 || finder->IsGlamourDresserCached))
            places.Add(new(StoredIn.Dresser, "the glamour dresser", dresser));
        else
            unknown.Add("the glamour dresser, until they open it once in an inn room");
        if ((ArmoireKeeper.Read(data) ?? savedArmoire) is { } armoire)
        {
            List<StoredItem> items = [];
            foreach (var item in armoire)
                Add(items, item, 1);
            places.Add(new(StoredIn.Armoire, "the armoire", items));
        }
        else
        {
            unknown.Add("the armoire, until they open it once in an inn room");
        }

        if (Count(finder->SaddleBagItemIds, finder->SaddleBagItemCount) is var saddlebag && (saddlebag.Count > 0 || finder->IsSaddleBagCached))
            places.Add(new(StoredIn.Saddlebag, "the saddlebag", saddlebag));
        if (Count(finder->PremiumSaddleBagItemIds, finder->PremiumSaddleBagItemCount) is { Count: > 0 } second)
            places.Add(new(StoredIn.SecondSaddlebag, "the second saddlebag", second));

        return new(places, unknown);
    }

    private void ReadRetainers(ItemFinderModule* finder, List<StoredPlace> places, List<string> unknown)
    {
        // Their names only come with a summoning bell.
        var names = new Dictionary<ulong, string>();
        var manager = RetainerManager.Instance();
        if (manager->IsReady)
        {
            foreach (ref readonly var retainer in manager->Retainers)
            {
                if (retainer.RetainerId != 0)
                    names[retainer.RetainerId] = retainer.NameString;
            }
        }

        var isNamed = names.Count > 0;
        var number = 0;
        var empty = 0;
        foreach (var pair in finder->RetainerInventories)
        {
            var inventory = pair.Item2.Value;
            // One that was dismissed.
            if (inventory is null || (isNamed && !names.ContainsKey(pair.Item1)))
                continue;
            var items = Count(inventory->ItemIds, inventory->ItemCount);
            for (var crystal = 0; crystal < inventory->CrystalQuantities.Length; crystal++)
                Add(items, FirstCrystal + (uint)crystal, inventory->CrystalQuantities[crystal]);
            foreach (var worn in inventory->EquippedItemIds)
                Add(items, worn, 1, "worn by them");
            if (items.Count == 0 && !finder->IsRetainerCurrent(pair.Item1))
            {
                empty++;
                continue;
            }

            number++;
            places.Add(new(StoredIn.Retainer, names.Remove(pair.Item1, out var name) ? $"the retainer {name}" : $"retainer {number}", items));
        }

        if (number > 0 && !isNamed)
            unknown.Add("the names of the retainers, until they use a summoning bell");
        if (number == 0)
            unknown.Add("the retainers, until they open the inventory of each once");
        else if (names.Count > 0)
            unknown.Add($"what the retainers {string.Join(", ", names.Values)} have, until they open the inventory of each once");
        else if (empty > 0)
            unknown.Add($"{empty} more {(empty == 1 ? "retainer" : "retainers")}, empty or never opened on this computer");
    }

    private List<StoredItem> ReadDresser(ItemFinderModule* finder)
    {
        var outfits = data.GetExcelSheet<MirageStoreSetItem>();
        List<StoredItem> items = [];
        for (var index = 0; index < finder->GlamourDresserItemIds.Length; index++)
        {
            var id = finder->GlamourDresserItemIds[index];
            if (id == 0)
                continue;
            if (outfits.GetRowOrDefault(id % Quality) is not { } outfit)
            {
                Add(items, id, 1);
                continue;
            }

            RowRef<Item>[] pieces = [outfit.MainHand, outfit.OffHand, outfit.Head, outfit.Body, outfit.Hands, outfit.Legs, outfit.Feet, outfit.Earrings, outfit.Necklace, outfit.Bracelets, outfit.Ring];
            // A bit is set for each piece that is missing.
            var missing = finder->GlamourDresserItemSetUnlockBits[index];
            var role = $"in the outfit {kinds.Find(id % Quality)?.Name}";
            foreach (var (slot, piece) in pieces.Index())
            {
                if (piece.RowId != 0 && (missing >> slot & 1) == 0)
                    Add(items, piece.RowId + (id >= HighQuality ? HighQuality : 0), 1, role);
            }
        }

        return items;
    }

    private List<StoredItem> Count(System.ReadOnlySpan<uint> ids, System.ReadOnlySpan<ushort> amounts)
    {
        List<StoredItem> items = [];
        for (var slot = 0; slot < ids.Length; slot++)
            Add(items, ids[slot], amounts[slot]);
        return items;
    }

    private void Add(List<StoredItem> items, uint id, long amount, string? role = null)
    {
        if (id != 0 && amount > 0 && kinds.Find(id % Quality) is { } kind)
            items.Add(new(kind, id >= HighQuality, amount, role));
    }
}
