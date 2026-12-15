using System.Collections.Generic;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.UI.Misc;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// The only place in the plugin that changes where an item is, and these four are all it can do. Each checks the rules against the
/// bags of this very moment, and none can throw away, use, sell or change an item. A test looks at the whole plugin for that.
/// Use it on the framework thread.
/// </summary>
internal static unsafe class ItemMover
{
    private const string Refused = "The game refused it.";

    /// <summary>Moves one item to another slot, as dragging it there does.</summary>
    /// <param name="slots">Where the game stores what the player sees in each slot.</param>
    public static string? Move(BagsNow now, IReadOnlyDictionary<Spot, (InventoryType Type, ushort Slot)> slots, Move move) =>
        Rules.FindProblem(now, move) ?? Send(slots[move.From], slots[move.To]);

    /// <summary>Puts one item on. What is worn there goes where the new one was.</summary>
    public static string? Equip(BagsNow now, IReadOnlyDictionary<Spot, (InventoryType Type, ushort Slot)> slots, Choice choice) =>
        Rules.FindEquipProblem(now, choice.From, choice.Item, choice.Slot) ?? Send(slots[choice.From], (InventoryType.EquippedItems, (ushort)choice.Slot));

    /// <summary>Changes into one of the player's own gear sets, which stays as it is. No glamour plate is named.</summary>
    public static string? Equip(BagsNow now, GearSet set) =>
        Rules.FindSetProblem(now, set) ?? (RaptureGearsetModule.Instance()->EquipGearset(set.Index) == 0 ? null : Refused);

    /// <summary>Takes one item off again, to put back what was before.</summary>
    public static string? TakeOff(BagsNow now, IReadOnlyDictionary<Spot, (InventoryType Type, ushort Slot)> slots, int slot, Spot to) =>
        Rules.FindTakeOffProblem(now, slot, to) ?? Send((InventoryType.EquippedItems, (ushort)slot), slots[to]);

    private static string? Send((InventoryType Type, ushort Slot) from, (InventoryType Type, ushort Slot) to) =>
        InventoryManager.Instance()->MoveItemSlot(from.Type, from.Slot, to.Type, to.Slot, true) == 0 ? null : Refused;
}
