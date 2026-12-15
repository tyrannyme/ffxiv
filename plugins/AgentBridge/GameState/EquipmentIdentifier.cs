using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Plugin.Services;
using Lumina.Excel.Sheets;

namespace AgentBridge.GameState;

/// <summary>
/// Finds the items that use a given equipment model. Slots are numbered in the order of the game's
/// draw data: head, body, hands, legs, feet, ears, neck, wrists, right and left ring.
/// </summary>
public sealed class EquipmentIdentifier
{
    private readonly object gate = new();
    private Dictionary<(int Slot, ushort ModelId, byte Variant), List<NamedId>>? gear;
    private Dictionary<(int Slot, ushort ModelId, ushort Type, ushort Variant), List<NamedId>>? weapons;
    private bool built;

    public void EnsureBuilt(IDataManager data)
    {
        if (built)
            return;

        lock (gate)
        {
            if (built)
                return;

            var gearIndex = new Dictionary<(int, ushort, byte), List<NamedId>>();
            var weaponIndex = new Dictionary<(int, ushort, ushort, ushort), List<NamedId>>();

            var sheet = data.GetExcelSheet<Item>();
            foreach (var item in sheet)
            {
                if (item.RowId == 0 || item.ModelMain == 0)
                    continue;
                if (!item.EquipSlotCategory.IsValid)
                    continue;

                var name = item.Name.ToString();
                if (string.IsNullOrWhiteSpace(name))
                    continue;

                var ilvl = 0;
                try
                {
                    if (item.LevelItem.IsValid)
                        ilvl = (int)item.LevelItem.RowId;
                }
                catch { /* ignore */ }

                RememberItemLevel(item.RowId, ilvl);

                var cat = item.EquipSlotCategory.Value;
                var named = new NamedId(item.RowId, name);

                // Weapons and tools pack their model differently.
                if (cat.MainHand != 0 || cat.OffHand != 0)
                {
                    UnpackWeaponModel(item.ModelMain, out var mid, out var type, out var variant);
                    if (cat.MainHand != 0)
                        AddWeapon(weaponIndex, 0, mid, type, variant, named);
                    if (cat.OffHand != 0)
                        AddWeapon(weaponIndex, 1, mid, type, variant, named);
                    continue;
                }

                UnpackGearModel(item.ModelMain, out var modelId, out var gearVariant);
                if (modelId == 0)
                    continue;

                if (cat.Head != 0)
                    AddGear(gearIndex, 0, modelId, gearVariant, named);
                if (cat.Body != 0)
                    AddGear(gearIndex, 1, modelId, gearVariant, named);
                if (cat.Gloves != 0)
                    AddGear(gearIndex, 2, modelId, gearVariant, named);
                if (cat.Legs != 0)
                    AddGear(gearIndex, 3, modelId, gearVariant, named);
                if (cat.Feet != 0)
                    AddGear(gearIndex, 4, modelId, gearVariant, named);
                if (cat.Ears != 0)
                    AddGear(gearIndex, 5, modelId, gearVariant, named);
                if (cat.Neck != 0)
                    AddGear(gearIndex, 6, modelId, gearVariant, named);
                if (cat.Wrists != 0)
                    AddGear(gearIndex, 7, modelId, gearVariant, named);
                if (cat.FingerR != 0)
                    AddGear(gearIndex, 8, modelId, gearVariant, named);
                if (cat.FingerL != 0)
                    AddGear(gearIndex, 9, modelId, gearVariant, named);
            }

            gear = gearIndex;
            weapons = weaponIndex;
            built = true;
        }
    }

    public IdentifiedEquipment IdentifyGear(int slotIndex, ushort modelId, byte variant)
    {
        if (gear is null || modelId == 0)
            return IdentifiedEquipment.Empty;

        if (!gear.TryGetValue((slotIndex, modelId, variant), out var list) || list.Count == 0)
        {
            // Fall back to other variants of the same model.
            list = gear
                .Where(kv => kv.Key.Slot == slotIndex && kv.Key.ModelId == modelId)
                .SelectMany(kv => kv.Value)
                .GroupBy(n => n.Id)
                .Select(g => g.First())
                .ToList();
        }

        return FromList(list);
    }

    public IdentifiedEquipment IdentifyWeapon(int slotIndex, ushort modelId, ushort type, ushort variant)
    {
        if (weapons is null || (modelId == 0 && type == 0))
            return IdentifiedEquipment.Empty;

        if (!weapons.TryGetValue((slotIndex, modelId, type, variant), out var list) || list.Count == 0)
        {
            list = weapons
                .Where(kv => kv.Key.Slot == slotIndex && kv.Key.ModelId == modelId && kv.Key.Type == type)
                .SelectMany(kv => kv.Value)
                .GroupBy(n => n.Id)
                .Select(g => g.First())
                .ToList();
        }

        return FromList(list);
    }

    private static IdentifiedEquipment FromList(List<NamedId>? list)
    {
        if (list is null || list.Count == 0)
            return IdentifiedEquipment.Empty;

        var ordered = list
            .OrderByDescending(n => ItemLevelScore(n.Id))
            .ThenBy(n => n.Id)
            .ToList();
        return new IdentifiedEquipment(
            ordered[0],
            ordered.Count > 1,
            ordered.Count,
            ordered.Count <= 5 ? ordered : ordered.Take(5).ToList());
    }

    private static readonly Dictionary<uint, int> ItemLevelCache = new();

    private static int ItemLevelScore(uint itemId)
    {
        lock (ItemLevelCache)
        {
            if (ItemLevelCache.TryGetValue(itemId, out var cached))
                return cached;
        }

        return 0;
    }

    private static void RememberItemLevel(uint itemId, int level)
    {
        lock (ItemLevelCache)
            ItemLevelCache[itemId] = level;
    }

    private static void AddGear(
        Dictionary<(int, ushort, byte), List<NamedId>> index,
        int slot,
        ushort modelId,
        byte variant,
        NamedId item)
    {
        var key = (slot, modelId, variant);
        if (!index.TryGetValue(key, out var list))
        {
            list = [];
            index[key] = list;
        }

        if (list.All(x => x.Id != item.Id))
            list.Add(item);
    }

    private static void AddWeapon(
        Dictionary<(int, ushort, ushort, ushort), List<NamedId>> index,
        int slot,
        ushort modelId,
        ushort type,
        ushort variant,
        NamedId item)
    {
        var key = (slot, modelId, type, variant);
        if (!index.TryGetValue(key, out var list))
        {
            list = [];
            index[key] = list;
        }

        if (list.All(x => x.Id != item.Id))
            list.Add(item);
    }

    /// <summary>
    /// Splits the model of armor or an accessory: 16 bits id, 8 bits variant.
    /// </summary>
    public static void UnpackGearModel(ulong modelMain, out ushort modelId, out byte variant)
    {
        modelId = (ushort)(modelMain & 0xFFFF);
        variant = (byte)((modelMain >> 16) & 0xFF);
    }

    /// <summary>
    /// Splits the model of a weapon or tool: 16 bits each for id, type and variant.
    /// </summary>
    public static void UnpackWeaponModel(ulong modelMain, out ushort modelId, out ushort type, out ushort variant)
    {
        modelId = (ushort)(modelMain & 0xFFFF);
        type = (ushort)((modelMain >> 16) & 0xFFFF);
        variant = (ushort)((modelMain >> 32) & 0xFFFF);
    }
}

public readonly record struct IdentifiedEquipment(
    NamedId Primary,
    bool Ambiguous,
    int MatchCount,
    IReadOnlyList<NamedId> Candidates)
{
    public static IdentifiedEquipment Empty { get; } =
        new(NamedId.Empty, false, 0, Array.Empty<NamedId>());

    public bool Found => !Primary.IsEmpty;
}
