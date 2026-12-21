using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Reflection;
using Lumina;
using Lumina.Data;
using Lumina.Excel;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Inventory;

/// <summary>What the player's own copy of the game says about items and jobs.</summary>
public sealed class ItemKinds(Func<GameData> data)
{
    /// <summary>BaseParam numbers: what crafters and gatherers need. ClassJob only names a main stat for those who fight.</summary>
    private static readonly uint[] Crafting = [70, 71, 11];
    private static readonly uint[] Gathering = [72, 73, 10];
    private const uint Crafters = 33;

    /// <summary>EquipSlotCategory's columns, in the order of the worn slots. The fifth was the belt.</summary>
    private static readonly PropertyInfo?[] SlotColumns = [.. new[]
    {
        "MainHand", "OffHand", "Head", "Body", "Gloves", "Waist", "Legs", "Feet", "Ears", "Neck", "Wrists", "FingerR", "FingerL", "SoulCrystal",
    }.Select(typeof(EquipSlotCategory).GetProperty)];

    private static readonly Dictionary<int, Place> ArmouryParts = new()
    {
        [0] = Place.MainHand, [1] = Place.OffHand, [2] = Place.Head, [3] = Place.Body, [4] = Place.Hands, [6] = Place.Legs, [7] = Place.Feet,
        [8] = Place.Ears, [9] = Place.Neck, [10] = Place.Wrists, [11] = Place.Rings, [12] = Place.Rings, [13] = Place.SoulCrystals,
    };

    /// <summary>Weapons of these levels are for the end of an expansion, and its hardest duties still ask for them.</summary>
    private const int LevelsPerExpansion = 10;
    private const int FirstEndLevel = 50;

    private const uint Shield = 11;

    /// <summary>This far below the best item level, a weapon can still be the better one, because of its stats.</summary>
    private const int NearTheBest = 10;
    private const byte Purple = 4;

    private readonly ConcurrentDictionary<uint, ItemKind?> known = new();

    /// <summary>The highest item level of all weapons for a job category and level.</summary>
    private readonly Lazy<Dictionary<(uint Category, int Level), int>> best = new(() => data().GetExcelSheet<Item>()!
        .Where(item => IsWeapon(item) && item.LevelEquip >= FirstEndLevel && item.LevelEquip % LevelsPerExpansion == 0)
        .GroupBy(item => (item.ClassJobCategory.RowId, (int)item.LevelEquip)).ToDictionary(group => group.Key, group => group.Max(item => (int)item.LevelItem.RowId)));
    private readonly ConcurrentDictionary<uint, IReadOnlySet<uint>> wearers = new();

    private readonly Lazy<(Job Job, uint Crystal)[]> jobs = new(() => [.. data().GetExcelSheet<ClassJob>(Language.English)!
        .Where(job => job.Abbreviation.ExtractText().Length > 0)
        .Select(job => (new Job(
            job.RowId,
            job.Abbreviation.ExtractText(),
            CultureInfo.InvariantCulture.TextInfo.ToTitleCase(job.Name.ExtractText()),
            job.Role > 0,
            job.PrimaryStat > 0 ? [(uint)job.PrimaryStat] : job.ClassJobCategory.RowId == Crafters ? Crafting : Gathering,
            job.ClassJobParent.RowId), job.ItemSoulCrystal.RowId))]);

    public Job? FindJob(uint id) => jobs.Value.Select(job => job.Job).FirstOrDefault(job => job.Id == id);

    /// <summary>The class or job with this English name or these three letters.</summary>
    public Job? FindJob(string name)
    {
        var asked = name.Replace(" ", "", StringComparison.Ordinal);
        return jobs.Value.Select(job => job.Job).FirstOrDefault(job => asked.Equals(job.Short, StringComparison.OrdinalIgnoreCase)
            || asked.Equals(job.Name.Replace(" ", "", StringComparison.Ordinal), StringComparison.OrdinalIgnoreCase));
    }

    public ItemKind? Find(uint id) => known.GetOrAdd(id, Read);

    private ItemKind? Read(uint id)
    {
        if (data().GetExcelSheet<Item>()!.GetRowOrDefault(id) is not { } item || item.Name.IsEmpty)
            return null;
        var slots = item.EquipSlotCategory is { RowId: > 0, ValueNullable: { } category }
            ? SlotColumns.Select(column => Convert.ToInt32(column!.GetValue(category), CultureInfo.InvariantCulture)).ToArray()
            : [];
        var worn = Enumerable.Range(0, slots.Length).Where(slot => slots[slot] == 1).ToArray();
        var stats = item.BaseParam.Zip(item.BaseParamValue).Where(stat => stat.First.RowId > 0).GroupBy(stat => stat.First.RowId)
            .ToDictionary(stat => stat.Key, stat => stat.Sum(one => one.Second));
        var better = stats.ToDictionary();
        if (item.CanBeHq)
        {
            foreach (var (stat, value) in item.BaseParamSpecial.Zip(item.BaseParamValueSpecial).Where(stat => stat.First.RowId > 0))
                better[stat.RowId] = better.GetValueOrDefault(stat.RowId) + value;
        }

        var kind = item.ItemUICategory.ValueNullable;
        return new ItemKind
        {
            Id = id,
            Name = item.Name.ExtractText(),
            Category = kind?.Name.ExtractText() ?? "",
            Icon = item.Icon,
            Order = (kind?.OrderMajor ?? 0) * 1000 + (kind?.OrderMinor ?? 0),
            StackSize = (int)Math.Max(1, item.StackSize),
            ItemLevel = (int)item.LevelItem.RowId,
            EquipLevel = item.LevelEquip,
            Dyes = item.DyeCount,
            IsUnique = item.IsUnique,
            IsTradable = !item.IsUntradable,
            Armoury = worn.Length > 0 && ArmouryParts.TryGetValue(worn[0], out var part) ? part : null,
            Slots = worn,
            Blocks = [.. Enumerable.Range(0, slots.Length).Where(slot => slots[slot] == -1)],
            Jobs = worn.Length == 0 ? new HashSet<uint>() : wearers.GetOrAdd(item.ClassJobCategory.RowId, FindWearers),
            Wearers = worn.Length == 0 ? "" : item.ClassJobCategory.ValueNullable?.Name.ExtractText() ?? "",
            Stats = stats,
            HighQualityStats = better,
            Defense = item.DefensePhys + item.DefenseMag + item.Block,
            StatText = IsWeapon(item) ? DescribeStats(item, better) : "",
            WeaponClass = item.ClassJobUse.RowId,
            Renown = IsWeapon(item) ? FindRenown(item) : null,
            CrystalOf = worn.Contains(Outfit.SoulCrystal) ? jobs.Value.Where(job => job.Crystal == id).Select(job => job.Job).FirstOrDefault() : null,
        };
    }

    private static bool IsWeapon(Item item) => item.EquipSlotCategory is { RowId: > 0, ValueNullable: { } slots } && (slots.MainHand == 1 || slots.OffHand == 1)
        && item.BaseParamValue.Any(value => value > 0) && (item.ClassJobUse.ValueNullable is { Role: > 0 } || item.ItemUICategory.RowId == Shield);

    private string? FindRenown(Item item)
    {
        var name = data().GetExcelSheet<Item>(Language.English)!.GetRow(item.RowId).Name.ExtractText();
        if (name.StartsWith("Ultimate ", StringComparison.Ordinal) || name.EndsWith(" Ultima", StringComparison.Ordinal))
            return "an ultimate weapon";
        if (item.Rarity == Purple)
            return "a relic weapon";
        return best.Value.TryGetValue((item.ClassJobCategory.RowId, item.LevelEquip), out var top) && item.LevelItem.RowId + NearTheBest >= top
            ? $"one of the strongest weapons for level {item.LevelEquip}" : null;
    }

    private static string DescribeStats(Item item, Dictionary<uint, int> stats) => string.Join(", ", item.BaseParam.Where(stat => stats.ContainsKey(stat.RowId)).DistinctBy(stat => stat.RowId)
        .Select(stat => $"{stat.ValueNullable?.Name.ExtractText()} {stats[stat.RowId]}").Append(item.MateriaSlotCount > 0 ? $"{item.MateriaSlotCount} materia slots" : "").Where(text => text.Length > 0));

    /// <summary>The sheet starts with the category's name, and then has a column for each job. Its newest ones have no name in our library yet.</summary>
    private IReadOnlySet<uint> FindWearers(uint category) => data().Excel.GetSheet<RawRow>(name: "ClassJobCategory") is var sheet && sheet.GetRowOrDefault(category) is { } row
        ? jobs.Value.Where(job => job.Job.Id + 1 < sheet.Columns.Count && row.ReadBoolColumn((int)job.Job.Id + 1)).Select(job => job.Job.Id).ToHashSet()
        : new HashSet<uint>();
}
