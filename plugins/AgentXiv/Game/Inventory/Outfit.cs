using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <param name="Slot">A worn slot, as the game numbers them.</param>
public sealed record Choice(int Slot, Spot From, Stack Item);

/// <summary>Picks gear for the character: what gives the job the most of its main stat, as the game's own recommendation does, then the item level.</summary>
public static class Outfit
{
    public const int MainHand = 0;
    public const int SoulCrystal = 13;

    /// <summary>Slot 5 was for belts, which are gone.</summary>
    public static readonly IReadOnlyDictionary<int, string> SlotNames = new Dictionary<int, string>
    {
        [0] = "main hand", [1] = "off hand", [2] = "head", [3] = "body", [4] = "hands", [6] = "legs", [7] = "feet", [8] = "ears", [9] = "neck",
        [10] = "wrists", [11] = "right ring", [12] = "left ring", [SoulCrystal] = "soul crystal",
    };

    /// <summary>The best piece for an empty slot, or null.</summary>
    /// <param name="mayBlock">Also pieces that keep other slots empty.</param>
    public static Choice? FindBest(BagsNow now, int slot, bool mayBlock, IReadOnlySet<Spot> except) => Within(now)
        .Where(stack => !except.Contains(stack.Key) && GivesSomething(stack.Value) && (mayBlock || stack.Value.Kind.Blocks.Count == 0)
            && Rules.FindWearProblem(now, stack.Value, slot) is null)
        .OrderByDescending(stack => Rate(stack.Value, now.Wearer.Job))
        .ThenBy(stack => stack.Key, Planner.BySpot)
        .Select(stack => new Choice(slot, stack.Key, stack.Value)).FirstOrDefault();

    /// <summary>What is better than something worn. It stays where it is, and the player decides.</summary>
    public static IEnumerable<(Choice Better, Stack Worn)> FindUpgrades(BagsNow now)
    {
        var used = new HashSet<Spot>();
        foreach (var slot in SlotNames.Keys.Where(slot => slot != SoulCrystal))
        {
            if (now[new Spot(Place.Worn, slot)] is not { } worn)
                continue;
            // As if the slot was empty, because that is what the player would do.
            var without = now.With(now.Stacks.Where(stack => stack.Key != new Spot(Place.Worn, slot)).ToDictionary());
            var better = Within(now)
                .Where(stack => !used.Contains(stack.Key) && Fits(without, stack.Value, slot) && Rate(stack.Value, now.Wearer.Job).CompareTo(Rate(worn, now.Wearer.Job)) > 0)
                .OrderByDescending(stack => Rate(stack.Value, now.Wearer.Job)).ThenBy(stack => stack.Key, Planner.BySpot).Select(stack => (KeyValuePair<Spot, Stack>?)stack).FirstOrDefault();
            if (better is { } found && used.Add(found.Key))
                yield return (new(slot, found.Key, found.Value), worn);
        }
    }

    /// <summary>The best weapon for a job that isn't the one in hand. Only the player changes it.</summary>
    public static Choice? FindWeapon(BagsNow now, Job job) => Within(now)
        .Where(stack => stack.Value.Kind.Slots.Contains(MainHand) && stack.Value.Kind.Jobs.Contains(job.Id) && stack.Value.Kind.EquipLevel <= (now.Wearer.LevelOf?.Invoke(job.Id) ?? now.Wearer.Level))
        .OrderByDescending(stack => Rate(stack.Value, job)).ThenBy(stack => stack.Key, Planner.BySpot)
        .Select(stack => new Choice(MainHand, stack.Key, stack.Value)).FirstOrDefault();

    public static IEnumerable<KeyValuePair<Spot, Stack>> Within(BagsNow now) =>
        now.Stacks.Where(stack => (stack.Key.Place == Place.Bags || stack.Key.Place.IsArmoury()) && !stack.Value.IsLocked);

    private static bool Fits(BagsNow without, Stack item, int slot) => slot == MainHand
        ? item.Kind.Slots.Contains(MainHand) && item.Kind.Jobs.Contains(without.Wearer.Job.Id) && item.Kind.EquipLevel <= without.Wearer.Level
            && without.Wearer.Refuses?.Invoke(item) is null
        : Rules.FindWearProblem(without, item, slot) is null;

    private static bool GivesSomething(Stack item) => item.Kind.Stats.Count > 0 || item.Kind.Defense > 0;

    internal static (int Main, int ItemLevel, int Defense) Rate(Stack item, Job job)
    {
        var stats = item.IsHighQuality ? item.Kind.HighQualityStats : item.Kind.Stats;
        return (job.MainStats.Sum(stat => stats.GetValueOrDefault(stat)), item.Kind.ItemLevel, item.Kind.Defense);
    }
}
