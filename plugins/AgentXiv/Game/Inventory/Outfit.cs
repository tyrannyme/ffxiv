using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <param name="Slot">A worn slot, as the game numbers them.</param>
public sealed record Choice(int Slot, Spot From, Stack Item);

/// <summary>What the player should wear: where the piece for each slot is now. A slot that isn't here stays as it is.</summary>
/// <param name="Missing">What should be in it and isn't here, with what it has instead, for the player.</param>
/// <param name="Remarks">What else differs from what it should be. Nothing here changes that.</param>
public sealed record Wish(Job Job, IReadOnlyDictionary<int, Spot> Pieces)
{
    /// <summary>The player's own gear sets that lead there or close to it, the best one first.</summary>
    public IReadOnlyList<GearSet> Sets { get; init; } = [];

    /// <summary>It is one of their gear sets and all of it is here, so what it leaves empty is meant to be.</summary>
    public bool IsTheirs { get; init; }
    public IReadOnlyList<string> Missing { get; init; } = [];
    public IReadOnlyList<string> Remarks { get; init; } = [];

    /// <summary>What it's called: "their gear set TEA GNB" or a published set's name.</summary>
    public string? Name { get; init; }
}

/// <summary>Picks gear for the character: what gives the job the most of its main stat, as the game's own recommendation does, then the item level.</summary>
public static class Outfit
{
    public const int MainHand = 0;
    public const int OffHand = 1;
    public const int RightRing = 11;
    public const int LeftRing = 12;
    public const int SoulCrystal = 13;

    /// <summary>Slot 5 was for belts, which are gone.</summary>
    public static readonly IReadOnlyDictionary<int, string> SlotNames = new Dictionary<int, string>
    {
        [0] = "main hand", [1] = "off hand", [2] = "head", [3] = "body", [4] = "hands", [6] = "legs", [7] = "feet", [8] = "ears", [9] = "neck",
        [10] = "wrists", [11] = "right ring", [12] = "left ring", [SoulCrystal] = "soul crystal",
    };

    /// <summary>A weapon makes the job, so it comes first, and its soul crystal next.</summary>
    public static readonly IReadOnlyList<int> Order = [MainHand, SoulCrystal, .. SlotNames.Keys.Where(slot => slot is not (MainHand or SoulCrystal))];

    /// <summary>The best that the character has for a job at its level.</summary>
    /// <param name="except">Pieces that they don't want to wear yet. Their slots stay as they are.</param>
    public static Wish FindBest(BagsNow now, Job job, IReadOnlySet<Spot> except) => Finish(now, job, new Dictionary<int, Spot>(), except);

    /// <summary>A gear set of the player. What isn't here gets the best they have instead.</summary>
    public static Wish FindFor(BagsNow now, GearSet set, Job job, IReadOnlySet<Spot> except)
    {
        var (pieces, missing) = FindSetPieces(now, set, spot => IsReachable(now, spot) && !except.Contains(spot));
        var wish = Finish(now, job, pieces, except, missing.Count == 0);
        return wish with
        {
            Sets = missing.Count == 0 && except.Count == 0 ? [set] : wish.Sets, Name = $"their gear set {set.Name}",
            Missing = missing, IsTheirs = missing.Count == 0 && except.Count == 0,
        };
    }

    /// <summary>The published set that the player has the most of, the weapon first. What isn't here gets the best they have instead.</summary>
    public static Wish? FindFor(BagsNow now, IReadOnlyList<PublishedSet> sets, Job job, IReadOnlySet<Spot> except)
    {
        return sets.Select((set, index) => (Set: set, Index: index, Found: Find(set))).Where(one => one.Set.Pieces.Count > 0)
            .OrderBy(one => one.Found.Weapon).ThenBy(one => one.Found.Missing.Count).ThenBy(one => one.Index).Select(one => one.Found.Wish()).FirstOrDefault();

        (int Weapon, List<string> Missing, Func<Wish> Wish) Find(PublishedSet set)
        {
            var pieces = new Dictionary<int, Spot>();
            List<string> missing = [], remarks = [];
            var weapon = 2;
            foreach (var (slot, piece) in set.Pieces.OrderBy(piece => piece.Key))
            {
                var owned = now.Stacks.Where(stack => IsReachable(now, stack.Key) && !except.Contains(stack.Key) && !pieces.ContainsValue(stack.Key)
                    && stack.Value.Kind.Slots.Contains(slot) && CanWear(now, stack.Value.Kind, job) && !IsTwice(now, pieces, stack.Value.Kind));
                // Where the author named no item, anything of that item level does, because the duty lowers it.
                var fits = (piece.Item is { } id
                    ? owned.Where(stack => stack.Value.Kind.Id == id).OrderByDescending(stack => piece.HasStatsOf(stack.Value))
                    : owned.Where(stack => stack.Value.Kind.ItemLevel >= piece.ItemLevel).OrderByDescending(stack => Rate(stack.Value, job)))
                    .ThenByDescending(stack => stack.Key == new Spot(Place.Worn, slot)).ThenBy(stack => stack.Key, Planner.BySpot).Select(stack => (KeyValuePair<Spot, Stack>?)stack).FirstOrDefault();
                if (fits is not { } found)
                {
                    missing.Add(piece.Item is null ? $"anything of item level {piece.ItemLevel} or more ({SlotNames[slot]})" : $"{piece.Name} ({SlotNames[slot]})");
                    continue;
                }

                pieces[slot] = found.Key;
                if (slot == MainHand)
                    weapon = piece.Item is null ? 2 : piece.HasStatsOf(found.Value) ? 0 : 1;
                if (!piece.HasStatsOf(found.Value))
                    remarks.Add($"{found.Value.Kind.Name} should have {piece.ChosenStats}, and theirs {(found.Value.ChosenStats.Length == 0 ? "shows no chosen stats" : $"has {found.Value.ChosenStats}")}");
            }

            return (weapon, missing, () => Finish(now, job, pieces, except) with { Name = $"the published set \"{set.Name}\"", Missing = missing, Remarks = remarks });
        }
    }

    /// <summary>Where the pieces of a gear set are, and the names of those that aren't in these slots.</summary>
    public static (Dictionary<int, Spot> Pieces, List<string> Missing) FindSetPieces(BagsNow now, GearSet set, Func<Spot, bool> isIn)
    {
        var pieces = new Dictionary<int, Spot>();
        var missing = new List<string>();
        foreach (var (item, isHighQuality) in set.Items)
        {
            var found = now.Stacks.Where(stack => stack.Value.Kind.Id == item && stack.Value.IsHighQuality == isHighQuality && isIn(stack.Key) && !pieces.ContainsValue(stack.Key))
                .OrderByDescending(stack => stack.Key.Place).Select(stack => (KeyValuePair<Spot, Stack>?)stack).FirstOrDefault();
            if (found is { } piece && piece.Value.Kind.Slots.Where(slot => !pieces.ContainsKey(slot)).Select(slot => (int?)slot).FirstOrDefault() is { } slot)
                pieces[slot] = piece.Key;
            else
                missing.Add(now.Wearer.NameOf?.Invoke(item) ?? $"item {item}");
        }

        return (pieces, missing);
    }

    /// <summary>These pieces, with the soul crystal and the weapon that their job needs.</summary>
    public static Wish FindWith(BagsNow now, IEnumerable<Spot> spots, Job job, IReadOnlySet<Spot> except)
    {
        var pieces = new Dictionary<int, Spot>();
        foreach (var spot in spots.Where(spot => !except.Contains(spot)))
        {
            // Of two rings, the weaker one makes room.
            var slot = now[spot]!.Kind.Slots.Where(slot => !pieces.ContainsKey(slot))
                .OrderBy(slot => now[new Spot(Place.Worn, slot)] is { } worn ? worn.Kind.Id == now[spot]!.Kind.Id && worn.Kind.IsUnique ? (-1, 0, 0) : Rate(worn, job) : (-1, 0, 0)).Select(slot => (int?)slot).FirstOrDefault();
            if (slot is { } free)
                pieces[free] = spot;
        }

        var full = Finish(now, job, pieces, except);
        return full with { Pieces = full.Pieces.Where(piece => pieces.ContainsKey(piece.Key) || job.Id != now.Wearer.Job.Id && piece.Key is MainHand or SoulCrystal).ToDictionary() };
    }

    /// <summary>The job that the player becomes with a weapon in hand: the one they are, or another that they have the soul crystal for.</summary>
    public static Job? FindJobFor(BagsNow now, ItemKind weapon) => weapon.Jobs.Contains(now.Wearer.Job.Id) ? now.Wearer.Job
        : weapon.Jobs.Where(job => now.LevelOf(job) >= weapon.EquipLevel).Select(job => now.Wearer.FindJob?.Invoke(job)).OfType<Job>()
            .OrderByDescending(job => FindCrystal(now, job) is not null).ThenBy(job => job.Id).FirstOrDefault();

    /// <summary>What comes off besides the piece in the same slot: whatever the new job can't wear, and what doesn't go together.</summary>
    public static IEnumerable<Stack> FindWhatComesOff(BagsNow now, ItemKind next, int? into = null)
    {
        var newJob = next.CrystalOf?.Id ?? (next.Slots.Contains(MainHand) && next.WeaponClass != now.Wearer.Job.Class && !next.Jobs.Contains(now.Wearer.Job.Id) ? next.WeaponClass : 0);
        return now.Stacks.Where(stack => stack.Key.Place == Place.Worn && stack.Key.Index != MainHand && (into is { } slot ? stack.Key.Index != slot : !next.Slots.Contains(stack.Key.Index)))
            .OrderBy(stack => stack.Key.Index).Where(stack => next.Blocks.Contains(stack.Key.Index) || stack.Value.Kind.Blocks.Any(next.Slots.Contains)
                || newJob != 0 && (!stack.Value.Kind.Jobs.Contains(newJob) || stack.Value.Kind.EquipLevel > now.LevelOf(newJob)))
            .Select(stack => stack.Value);
    }

    /// <summary>Everything that isn't worn and can be put on right away.</summary>
    public static IEnumerable<KeyValuePair<Spot, Stack>> Within(BagsNow now) =>
        now.Stacks.Where(stack => (stack.Key.Place == Place.Bags || stack.Key.Place.IsArmoury()) && !stack.Value.IsLocked);

    public static Spot? FindCrystal(BagsNow now, Job job) => now.Stacks.Where(stack => stack.Value.Kind.CrystalOf?.Id == job.Id && IsReachable(now, stack.Key))
        .OrderByDescending(stack => stack.Key.Place).Select(stack => (Spot?)stack.Key).FirstOrDefault();

    /// <summary>A weapon that can turn the player into this job: one that its class can hold too.</summary>
    public static Spot? FindWeapon(BagsNow now, Job job) => now.Stacks.Where(stack => IsReachable(now, stack.Key) && CanTurnInto(now, stack.Value.Kind, job) && CanWear(now, stack.Value.Kind, job))
        .OrderByDescending(stack => Rate(stack.Value, job)).ThenBy(stack => stack.Key, Planner.BySpot).Select(stack => (Spot?)stack.Key).FirstOrDefault();

    public static bool CanTurnInto(BagsNow now, ItemKind weapon, Job job) => weapon.Slots.Contains(MainHand) && weapon.WeaponClass == job.Class
        && weapon.Jobs.Contains(weapon.WeaponClass) && weapon.EquipLevel <= now.LevelOf(weapon.WeaponClass);

    /// <summary>Fills the slots that nothing was chosen for: with what is worn when nothing is better, and the best otherwise.</summary>
    private static Wish Finish(BagsNow now, Job job, IReadOnlyDictionary<int, Spot> chosen, IReadOnlySet<Spot> except, bool isComplete = false)
    {
        var pieces = chosen.ToDictionary();
        if (FindCrystal(now, job) is { } crystal)
            pieces.TryAdd(SoulCrystal, crystal);
        var skipped = except.Where(spot => now[spot] is not null).SelectMany(spot => now[spot]!.Kind.Slots).ToHashSet();
        foreach (var mayBlock in isComplete ? [] : new[] { false, true })
        {
            foreach (var slot in Order.Where(slot => slot != SoulCrystal && !pieces.ContainsKey(slot) && !skipped.Contains(slot)))
            {
                if (pieces.Values.Any(spot => now[spot]!.Kind.Blocks.Contains(slot)))
                    continue;
                var best = now.Stacks.Where(stack => IsReachable(now, stack.Key) && !except.Contains(stack.Key) && !pieces.ContainsValue(stack.Key) && stack.Value.Kind.Slots.Contains(slot)
                        && (stack.Value.Kind.Stats.Count > 0 || stack.Value.Kind.Defense > 0) && CanWear(now, stack.Value.Kind, job) && !IsTwice(now, pieces, stack.Value.Kind)
                        && (stack.Value.Kind.Blocks.Count == 0 || (mayBlock || slot == MainHand) && !stack.Value.Kind.Blocks.Any(pieces.ContainsKey)))
                    .OrderByDescending(stack => Rate(stack.Value, job)).ThenByDescending(stack => stack.Key == new Spot(Place.Worn, slot))
                    // The ring on the other finger is free to take once that one has another, and not before.
                    .ThenBy(stack => stack.Key.Place != Place.Worn ? 1 : pieces.ContainsKey(stack.Key.Index) ? 0 : 2).ThenBy(stack => stack.Key, Planner.BySpot).Select(stack => (Spot?)stack.Key).FirstOrDefault();
                if (best is { } found)
                    pieces[slot] = found;
            }
        }

        // A ring that is worn already stays on its finger.
        if (pieces.TryGetValue(RightRing, out var right) && pieces.TryGetValue(LeftRing, out var left) && (right == new Spot(Place.Worn, LeftRing) || left == new Spot(Place.Worn, RightRing)))
            (pieces[RightRing], pieces[LeftRing]) = (left, right);
        return new Wish(job, pieces)
        {
            // A gear set knows the job, so another one starts there.
            Sets = job.Id == now.Wearer.Job.Id ? [] : [.. now.Sets.Where(set => set.Job == job.Id && set.Index >= 0).OrderByDescending(set => set.Items.Count(item => pieces.Values.Any(spot => now[spot]!.Kind.Id == item.Item)))],
        };
    }

    private static bool IsTwice(BagsNow now, Dictionary<int, Spot> pieces, ItemKind kind) => kind.IsUnique && pieces.Values.Any(spot => now[spot]!.Kind.Id == kind.Id);

    private static bool IsReachable(BagsNow now, Spot spot) => !now[spot]!.IsLocked && !(now.IsInDuty && spot.Place.IsSaddlebag());

    private static bool CanWear(BagsNow now, ItemKind kind, Job job) => kind.Jobs.Contains(job.Id) && kind.EquipLevel <= now.LevelOf(job.Id);

    internal static (int Main, int ItemLevel, int Defense) Rate(Stack item, Job job)
    {
        var stats = item.IsHighQuality ? item.Kind.HighQualityStats : item.Kind.Stats;
        return (job.MainStats.Sum(stat => stats.GetValueOrDefault(stat)), item.Kind.ItemLevel, item.Kind.Defense);
    }
}
