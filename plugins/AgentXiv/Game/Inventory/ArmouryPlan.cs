using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>Needed stays. Unsure stays too, until the player says otherwise. Spare can go.</summary>
public enum Verdict { Needed, Unsure, Spare }

/// <param name="Reason">A few words to the player: "UWU (Warrior)" or "best for your level 63 Ninja".</param>
/// <param name="Detail">What else there is to say about it.</param>
public sealed record Judged(Spot From, Stack Item, Verdict Verdict, string Reason, string? Detail = null);

/// <summary>
/// Says which pieces of the armoury chest the player still needs, and why. It only looks: the player sees the plan and decides.
/// A gear set only finds what is worn or lies in the armoury chest, so the plan names the sets of what would leave.
/// </summary>
public static class ArmouryPlan
{
    /// <summary>Enough to breathe: a new piece or two shouldn't fill it again.</summary>
    public const int RoomToBreathe = 3;

    /// <summary>Another job can need a place in every part at once, so a part with a single one left is nearly full. A weapon only ever changes places.</summary>
    public static bool IsTight(BagsNow now, Place part) => CountFree(now, part) < (part == Place.MainHand ? 1 : 2);

    public static IEnumerable<Place> Parts(BagsNow now) => now.Sizes.Keys.Where(place => place.IsArmoury()).Order();

    public static int CountFree(BagsNow now, Place place) => now.Sizes.GetValueOrDefault(place) - now.Stacks.Keys.Count(spot => spot.Place == place);

    /// <summary>The player's jobs that could use something in these parts, with their level.</summary>
    public static IReadOnlyList<(Job Job, int Level)> FindJobs(BagsNow now, IReadOnlyList<Place> parts) =>
        [.. now.Stacks.Where(stack => parts.Contains(stack.Key.Place)).SelectMany(stack => JobsOf(now, stack.Value.Kind)).DistinctBy(one => one.Job.Id).OrderBy(one => one.Job.Id)];

    /// <returns>Everything in these parts, the least useful first.</returns>
    public static IReadOnlyList<Judged> Judge(BagsNow now, IReadOnlyList<Place> parts, ItemNotes notes, Wanted wanted)
    {
        var judged = parts.SelectMany(part =>
        {
            // What is worn comes back here as soon as the player changes it.
            var all = now.Stacks.Where(stack => stack.Key.Place == part || stack.Key.Place == Place.Worn && stack.Value.Kind.Armoury == part)
                .OrderBy(stack => stack.Key.Place != Place.Worn).ThenBy(stack => !now.IsOnSet(stack.Value)).ThenBy(stack => stack.Key, Planner.BySpot).ToArray();
            return all.Where(stack => stack.Key.Place == part && !stack.Value.IsLocked).Select(stack =>
            {
                var (verdict, reason, detail) = JudgeOne(now, stack, all, notes, wanted);
                return new Judged(stack.Key, stack.Value, verdict, reason, detail);
            });
        }).ToArray();

        // A shield is of no use without its sword, and the other way around.
        var swords = judged.Concat(now.Stacks.Where(stack => stack.Key == new Spot(Place.Worn, Outfit.MainHand)).Select(stack => new Judged(stack.Key, stack.Value, Verdict.Needed, "")))
            .Where(one => one.From.Place != Place.OffHand && one.Verdict != Verdict.Spare).ToArray();
        return
        [
            .. judged.Select(one => one is { From.Place: Place.OffHand, Verdict: Verdict.Spare } && notes.Find(one.Item.Kind) is null && swords.FirstOrDefault(sword => IsPair(sword.Item.Kind, one.Item.Kind)) is { } sword
                ? one with { Verdict = sword.Verdict == Verdict.Unsure ? Verdict.Unsure : Verdict.Needed, Reason = $"belongs with {sword.Item.Kind.Name}" } : one)
                .OrderByDescending(one => one.Verdict).ThenBy(one => JobsOf(now, one.Item.Kind).Any()).ThenBy(one => one.Item.Kind.ItemLevel).ThenBy(one => one.From, Planner.BySpot),
        ];
    }

    private static bool IsPair(ItemKind sword, ItemKind shield) =>
        sword.Armoury == Place.MainHand && sword.ItemLevel == shield.ItemLevel && sword.EquipLevel == shield.EquipLevel && sword.Jobs.Overlaps(shield.Jobs) && sword.Renown == shield.Renown;

    private static (Verdict Verdict, string Reason, string? Detail) JudgeOne(BagsNow now, KeyValuePair<Spot, Stack> one, KeyValuePair<Spot, Stack>[] all, ItemNotes notes, Wanted wanted)
    {
        var item = one.Value;
        if (notes.Find(item.Kind) is { } note)
            return note.IsNeeded ? (Verdict.Needed, note.Text.Length > 0 ? $"you said: {note.Text}" : "you said to keep it", null) : (Verdict.Spare, "you said it can go", null);
        if (wanted.FindUse(item) is { } use)
            return (Verdict.Needed, use, null);

        // A set that is named after an ultimate is for that one. Any other set may be for anything.
        var sets = now.SetsWith(item).Select(set => (Name: set, Fight: wanted.AllFights.FirstOrDefault(fight => IsFor(set, fight)))).ToArray();
        if (sets.FirstOrDefault(set => set.Fight is { } fight && wanted.Fights.Contains(fight)) is { Name: { } current })
            return (Verdict.Needed, $"on your gear set {current}", null);

        var jobs = JobsOf(now, item.Kind).ToArray();
        if (jobs.Length == 0)
            return item.Kind.Jobs.Count == 0 ? (Verdict.Unsure, "I can't tell who uses it", null) : (Verdict.Spare, "for a job you don't have", null);
        if (item.Kind.CrystalOf is { } crystal)
            return (Verdict.Needed, $"makes you a {crystal.Name}", null);
        if (item.Kind.Armoury == Place.SoulCrystals)
            return (Verdict.Unsure, "I can't tell which job it's for", null);

        var best = jobs.Where(job => item.Kind.EquipLevel <= job.Level && IsBest(one, all, job.Job, job.Level)).ToArray();
        if (best.Length > 0)
            return (Verdict.Needed, $"best for your {DescribeJobs(best)}", null);
        var later = jobs.Where(job => item.Kind.EquipLevel > job.Level && IsBest(one, all, job.Job, item.Kind.EquipLevel)).ToArray();
        if (later.Length > 0)
            return (Verdict.Needed, $"for your {DescribeJobs(later)}, from level {item.Kind.EquipLevel}", null);

        var user = jobs.OrderByDescending(job => job.Job.Fights).ThenByDescending(job => job.Level).First();
        var better = all.Where(other => other.Key != one.Key && other.Value.Kind.Jobs.Contains(user.Job.Id) && other.Value.Kind.EquipLevel <= user.Level).MaxBy(other => Outfit.Rate(other.Value, user.Job)).Value;
        var instead = better is null ? null : $"Your {user.Job.Name} has {better.Kind.Name} i{better.Kind.ItemLevel}";
        if (sets.FirstOrDefault(set => set.Fight is null || !wanted.IsKnown) is { Name: { } any })
            return IsForTheEnd(item, jobs) ? (Verdict.Needed, $"on your gear set {any}", null) : (Verdict.Unsure, $"on your gear set {any}, but old", instead);
        if (wanted.FindDoubt(item) is var (doubt, detail))
            return (Verdict.Unsure, doubt, detail);
        if (sets.Length > 0)
            return (Verdict.Spare, $"only for {string.Join(", ", sets.Select(set => set.Fight!.Short).Distinct())}", instead);
        if (item.Kind.Renown is not null && !wanted.IsKnown)
            return (Verdict.Unsure, "maybe for an old duty", instead);
        return (Verdict.Spare, $"{user.Job.Name} has i{better?.Kind.ItemLevel}", instead);
    }

    private static bool IsForTheEnd(Stack item, (Job Job, int Level)[] jobs) => jobs.Any(job => item.Kind.EquipLevel == job.Level);

    /// <summary>"TEA GNB" and "gnb-tea" are for TEA, and "Team" isn't.</summary>
    internal static bool IsFor(string set, Fight fight) =>
        set.Split([.. set.Where(letter => !char.IsLetterOrDigit(letter)).Distinct()], StringSplitOptions.RemoveEmptyEntries).Contains(fight.Short, StringComparer.OrdinalIgnoreCase)
        || set.Contains(fight.Name, StringComparison.OrdinalIgnoreCase);

    /// <summary>Whether no other piece is better for a job at this level. Of two equal ones, the first counts: the worn one, then one on a gear set.</summary>
    private static bool IsBest(KeyValuePair<Spot, Stack> one, KeyValuePair<Spot, Stack>[] all, Job job, int level)
    {
        var rate = Outfit.Rate(one.Value, job);
        var isBehind = false;
        foreach (var other in all)
        {
            if (other.Key == one.Key)
            {
                isBehind = true;
                continue;
            }

            if (other.Value.Kind.Jobs.Contains(job.Id) && other.Value.Kind.EquipLevel <= level && Outfit.Rate(other.Value, job).CompareTo(rate) is var order && (order > 0 || order == 0 && !isBehind))
                return false;
        }

        return true;
    }

    private static string DescribeJobs((Job Job, int Level)[] jobs) => string.Join(", ", jobs.GroupBy(job => job.Level).Select(level => $"level {level.Key} {string.Join(" and ", level.Select(job => job.Job.Name))}"));

    /// <summary>Who of the player's can ever wear it. A class that has become a job isn't named twice.</summary>
    private static IEnumerable<(Job Job, int Level)> JobsOf(BagsNow now, ItemKind kind)
    {
        var jobs = kind.Jobs.Where(job => now.LevelOf(job) > 0).Order().Select(job => job == now.Wearer.Job.Id ? now.Wearer.Job : now.Wearer.FindJob?.Invoke(job)).OfType<Job>().ToArray();
        return jobs.Where(job => !jobs.Any(next => next.Id != job.Id && next.Class == job.Id)).Select(job => (job, now.LevelOf(job.Id)));
    }
}
