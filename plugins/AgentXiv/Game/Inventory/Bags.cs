using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>Where an item can be. There is no retainer, company chest, mail or trade here, so nothing can go there.</summary>
public enum Place
{
    Bags, MainHand, OffHand, Head, Body, Hands, Legs, Feet, Ears, Neck, Wrists, Rings, SoulCrystals, Saddlebag, SecondSaddlebag, Worn,
}

/// <summary>A slot as the player sees it. The game stores items in another order, and only the mover knows that one.</summary>
public readonly record struct Spot(Place Place, int Index);

/// <summary>How much of the bags the player's window shows at once: the game's own setting for its size.</summary>
public enum BagLayout { Unknown, FourTabs, TwoTabs, AllAtOnce }

/// <summary>What the game's files say about an item.</summary>
public sealed class ItemKind
{
    public required uint Id { get; init; }
    public required string Name { get; init; }
    public string Category { get; init; } = "";
    public uint Icon { get; init; }

    /// <summary>The game's own order of categories: weapons, tools, armour, accessories, medicine and meals, materials, the rest.</summary>
    public int Order { get; init; }
    public int StackSize { get; init; } = 1;
    public int ItemLevel { get; init; }
    public int EquipLevel { get; init; }

    /// <summary>How many dyes it takes at once: none, one or two.</summary>
    public int Dyes { get; init; }
    public bool IsUnique { get; init; }
    public bool IsTradable { get; init; }

    /// <summary>Its part of the armoury chest, or null for what isn't gear.</summary>
    public Place? Armoury { get; init; }

    /// <summary>The worn slots it can go to. Rings have two.</summary>
    public IReadOnlyList<int> Slots { get; init; } = [];

    /// <summary>The worn slots that must stay empty with it, as the legs do under some robes.</summary>
    public IReadOnlyList<int> Blocks { get; init; } = [];

    /// <summary>The numbers of the classes and jobs that can wear it, and the game's words for them.</summary>
    public IReadOnlySet<uint> Jobs { get; init; } = new HashSet<uint>();
    public string Wearers { get; init; } = "";

    /// <summary>What it gives, by BaseParam number.</summary>
    public IReadOnlyDictionary<uint, int> Stats { get; init; } = new Dictionary<uint, int>();
    public IReadOnlyDictionary<uint, int> HighQualityStats { get; init; } = new Dictionary<uint, int>();
    public int Defense { get; init; }

    /// <summary>The stats of a weapon in words, to tell apart what is good for an old duty.</summary>
    public string StatText { get; init; } = "";

    /// <summary>The class or job that a weapon makes of the player before a soul crystal counts.</summary>
    public uint WeaponClass { get; init; }

    /// <summary>For a weapon that may still be the best for an old duty: "a relic weapon". It counts as needed until the player says otherwise.</summary>
    public string? Renown { get; init; }

    /// <summary>For a soul crystal: the job that it makes of a class.</summary>
    public Job? CrystalOf { get; init; }
}

/// <summary>One stack. Two of them are equal only when nobody could tell them apart.</summary>
/// <param name="Condition">In percent.</param>
/// <param name="IsBound">It was worn before, so it can't be sold anymore.</param>
/// <param name="Details">Materia, dyes, glamour, maker and anything else that makes it different.</param>
/// <param name="IsLocked">The game uses it somewhere else right now.</param>
public sealed record Stack(ItemKind Kind, bool IsHighQuality, int Quantity, int Condition = 100, bool IsBound = false, string Details = "", bool IsLocked = false)
{
    /// <summary>For a wedding ring: the Content ID of the one it's shared with.</summary>
    public ulong Partner { get; init; }

    /// <summary>The stats that the player put on a relic: "Critical Hit 447, Determination 447, Tenacity 108".</summary>
    public string ChosenStats { get; init; } = "";

    public bool IsSellable => Kind.IsTradable && !IsBound;

    /// <summary>The same one as before, though wearing it may have changed its condition and its spiritbond.</summary>
    public bool IsStill(Stack? other) => other is not null && IsSameItem(other) && Quantity == other.Quantity && ChosenStats == other.ChosenStats;
    public bool IsSameItem(Stack other) => Kind.Id == other.Kind.Id && IsHighQuality == other.IsHighQuality;

    /// <summary>Putting one on the other makes them one stack instead of changing places, and nothing but splitting undoes that.</summary>
    public bool Joins(Stack other) => IsSameItem(other) && Quantity < Kind.StackSize && other.Quantity < Kind.StackSize;

    public override string ToString() => $"{Kind.Name}{(IsHighQuality ? " HQ" : "")}{(Quantity > 1 ? $" ×{Quantity}" : "")}";
}

/// <param name="Items">The game remembers the kind of item, not which copy.</param>
/// <param name="Job">Who wears it.</param>
/// <param name="Index">Its number in the game's list, from 0.</param>
public sealed record GearSet(string Name, IReadOnlyList<(uint Item, bool IsHighQuality)> Items, uint Job = 0, int Index = -1);

/// <param name="MainStats">What gear for this job should have, by BaseParam number.</param>
/// <param name="Class">The class it grew out of, or itself.</param>
public sealed record Job(uint Id, string Short, string Name, bool Fights, IReadOnlyList<uint> MainStats, uint Class);

/// <param name="Refuses">The game's own answer to whether this character can wear an item: null when it can.</param>
/// <param name="LevelOf">The level of the character's other jobs, by number.</param>
/// <param name="FindJob">Any job, by number.</param>
/// <param name="NameOf">The name of any item, by number.</param>
public sealed record Wearer(
    Job Job, int Level, Func<Stack, string?>? Refuses = null, Func<uint, int>? LevelOf = null, Func<uint, Job?>? FindJob = null, Func<uint, string?>? NameOf = null);

/// <summary>Everything the character carries, at one moment.</summary>
public sealed class BagsNow
{
    public const int PageSize = 35;
    public const int RowSize = 5;

    private readonly Lazy<(HashSet<(uint, bool)> Exact, HashSet<uint> Any)> onSets;

    public BagsNow() => onSets = new(FindSets);

    public required IReadOnlyDictionary<Spot, Stack> Stacks { get; init; }

    /// <summary>How many slots a place has. What isn't here is unknown or can't be used now, as the saddlebag is until the player opens it.</summary>
    public required IReadOnlyDictionary<Place, int> Sizes { get; init; }
    public IReadOnlyList<GearSet> Sets { get; init; } = [];
    public required Wearer Wearer { get; init; }
    public BagLayout Layout { get; init; }

    /// <summary>Whose bags these are: the game's number for the character.</summary>
    public ulong Character { get; init; }

    /// <summary>Why nothing can be moved right now, in words for the player.</summary>
    public string? NotNow { get; init; }

    /// <summary>Saddlebags stay closed there, and gear doesn't change.</summary>
    public bool IsInDuty { get; init; }

    /// <summary>False while the game sorts or still waits for an answer to an earlier move.</summary>
    public bool IsSettled { get; init; } = true;

    /// <summary>Key items, which never move.</summary>
    public IReadOnlyList<Stack> KeyItems { get; init; } = [];

    /// <summary>The player doesn't have the paid second saddlebag.</summary>
    public bool HasSecondSaddlebag { get; init; }

    public Stack? this[Spot spot] => Stacks.GetValueOrDefault(spot);

    /// <summary>The level of one of the character's jobs, or 0 for one they don't have.</summary>
    public int LevelOf(uint job) => job == Wearer.Job.Id ? Wearer.Level : Wearer.LevelOf?.Invoke(job) ?? 0;

    public bool Has(Spot spot) => Sizes.TryGetValue(spot.Place, out var size) && spot.Index >= 0 && spot.Index < size;

    public IEnumerable<Spot> SpotsOf(Place place) => Enumerable.Range(0, Sizes.GetValueOrDefault(place)).Select(index => new Spot(place, index));

    public IEnumerable<string> SetsWith(Stack stack) => !IsOnSet(stack) ? [] : Sets
        .Where(set => set.Items.Any(item => item.Item == stack.Kind.Id)).Select(set => set.Name);

    /// <summary>Whether a gear set needs this one. When it's unclear which copy a set means, all of them count.</summary>
    public bool IsOnSet(Stack stack) => onSets.Value.Exact.Contains((stack.Kind.Id, stack.IsHighQuality)) || onSets.Value.Any.Contains(stack.Kind.Id);

    private (HashSet<(uint, bool)>, HashSet<uint>) FindSets()
    {
        var wanted = Sets.SelectMany(set => set.Items).ToHashSet();
        var here = Stacks.Values.Select(stack => (stack.Kind.Id, stack.IsHighQuality)).ToHashSet();
        return (wanted, [.. wanted.Where(item => !here.Contains(item)).Select(item => item.Item)]);
    }

    /// <summary>The same with other contents, to work out what a plan leads to.</summary>
    public BagsNow With(IReadOnlyDictionary<Spot, Stack> stacks, Wearer? wearer = null) => new()
    {
        Stacks = stacks, Sizes = Sizes, Sets = Sets, Wearer = wearer ?? Wearer, IsInDuty = IsInDuty, Layout = Layout, NotNow = NotNow, IsSettled = IsSettled, KeyItems = KeyItems,
        HasSecondSaddlebag = HasSecondSaddlebag, Character = Character,
    };
}

public static class Places
{
    public static bool IsArmoury(this Place place) => place is >= Place.MainHand and <= Place.SoulCrystals;
    public static bool IsSaddlebag(this Place place) => place is Place.Saddlebag or Place.SecondSaddlebag;

    public static string Describe(this Place place) => place switch
    {
        Place.Bags => "bags",
        Place.Saddlebag => "saddlebag",
        Place.SecondSaddlebag => "second saddlebag",
        Place.Worn => "worn",
        Place.MainHand => "armoury chest, main hand",
        Place.OffHand => "armoury chest, off hand",
        Place.SoulCrystals => "armoury chest, soul crystals",
        _ => $"armoury chest, {place.ToString().ToLowerInvariant()}",
    };
}
