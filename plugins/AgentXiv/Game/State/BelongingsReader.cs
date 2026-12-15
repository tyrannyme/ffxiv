using FFXIVClientStructs.FFXIV.Client.Game;

namespace AgentXiv.Game.State;

/// <summary>How many of an item the player can pay with. Use it on the framework thread.</summary>
internal static unsafe class BelongingsReader
{
    public static long Count(uint item)
    {
        var bags = InventoryManager.Instance();
        if (item == 1)
            return bags->GetGil();
        // Scrips, society currencies and others that aren't in the bags.
        var currencies = CurrencyManager.Instance();
        if (currencies->HasItem(item))
            return currencies->GetItemCount(item);
        return bags->GetInventoryItemCount(item, false, false) + (long)bags->GetInventoryItemCount(item, true, false);
    }
}
