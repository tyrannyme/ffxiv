using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>A corner of the bags window, or of the tab that is named with it.</summary>
public enum Corner { None, TopLeft, TopRight, BottomLeft, BottomRight }

/// <summary>Items that belong together, in this order, the first one in the corner.</summary>
public sealed record Group(IReadOnlyList<Spot> Items, Place To, Corner Corner = Corner.None, int? Tab = null);

/// <param name="Joins">Stacks to put together first, when the player wants that.</param>
/// <param name="Goals">Where each stack goes after that. What isn't in here stays.</param>
/// <param name="LeftOut">What doesn't go where it was asked to, and why.</param>
public sealed record Arrangement(IReadOnlyList<Move> Joins, BagsNow AfterJoins, IReadOnlyDictionary<Spot, Spot> Goals, IReadOnlyList<(Stack Item, string Reason)> LeftOut);

/// <summary>Turns groups and corners into one slot for every item.</summary>
public static class Arranger
{
    private const int Bags = 4;

    /// <param name="tidyRest">Sort what is in the bags and in no group, and pack it from the top left. Otherwise it only makes room.</param>
    public static Arrangement Arrange(BagsNow now, IReadOnlyList<Group> groups, bool tidyRest, bool joinStacks)
    {
        var joins = new List<Move>();
        if (joinStacks)
            now = Join(now, groups, tidyRest, joins);

        var leftOut = new List<(Stack, string)>();
        var asked = new HashSet<Spot>();
        // Where each item goes: a place, and for the bags maybe a corner.
        var chosen = new List<(Spot From, Group Group)>();
        foreach (var group in groups)
        {
            // A joined stack is gone, so its slot is empty now.
            foreach (var from in group.Items.Where(from => now[from] is not null && asked.Add(from)))
            {
                var item = now[from]!;
                var problem = !now.Sizes.ContainsKey(group.To) ? "that place can't be used right now" : Rules.FindProblem(now, item, from.Place, group.To);
                if (problem is not null)
                    leftOut.Add((item, problem));
                else
                    chosen.Add((from, group));
            }
        }

        FitIn(now, chosen, leftOut);

        var goals = new Dictionary<Spot, Spot>();
        var taken = now.Stacks.Where(stack => stack.Value.IsLocked).Select(stack => stack.Key).ToHashSet();
        foreach (var (from, group) in chosen.Where(one => one.Group is { To: Place.Bags, Corner: not Corner.None }))
            Take(from, OrderFrom(group.Corner, group.Tab, now.Layout).First(spot => now.Has(spot) && !taken.Contains(spot)));

        // What enters somewhere takes the slots that are free, and after those the ones that others leave.
        var leaving = chosen.Where(one => one.Group.To != one.From.Place).Select(one => one.From).ToHashSet();
        foreach (var (from, group) in chosen.Where(one => one.Group.To != Place.Bags && one.Group.To != one.From.Place))
            Take(from, now.SpotsOf(group.To).Where(spot => !taken.Contains(spot)).OrderBy(spot => now[spot] is null ? 0 : leaving.Contains(spot) ? 1 : 2).First());

        var entering = chosen.Where(one => one.Group is { To: Place.Bags, Corner: Corner.None } && one.From.Place != Place.Bags).Select(one => one.From);
        var rest = now.Stacks.Where(stack => stack.Key.Place == Place.Bags && !stack.Value.IsLocked && !goals.ContainsKey(stack.Key)).Select(stack => stack.Key).Order(Planner.BySpot);
        if (tidyRest)
        {
            foreach (var from in rest.Concat(entering).OrderBy(from => now[from]!, Tidily).ToArray())
                Take(from, now.SpotsOf(Place.Bags).First(spot => !taken.Contains(spot)));
            return new(joins, now, goals, leftOut);
        }

        var moving = rest.ToLookup(taken.Contains);
        foreach (var from in moving[false])
            taken.Add(from);
        foreach (var from in moving[true])
        {
            // It changes places with what comes here, when it can.
            var partner = goals.Where(goal => goal.Value == from).Select(goal => goal.Key).FirstOrDefault(from);
            Take(from, partner.Place == Place.Bags && !taken.Contains(partner) ? partner : now.SpotsOf(Place.Bags).First(spot => !taken.Contains(spot)));
        }

        foreach (var from in entering.ToArray())
            Take(from, now.SpotsOf(Place.Bags).Where(spot => !taken.Contains(spot)).OrderBy(spot => now[spot] is null ? 0 : 1).First());
        return new(joins, now, goals, leftOut);

        void Take(Spot from, Spot to)
        {
            goals[from] = to;
            taken.Add(to);
        }
    }

    /// <summary>Leaves the last items out until everything has a slot.</summary>
    private static void FitIn(BagsNow now, List<(Spot From, Group Group)> chosen, List<(Stack, string)> leftOut)
    {
        while (true)
        {
            var sizes = now.Sizes.ToDictionary(place => place.Key, place => now.Stacks.Keys.Count(spot => spot.Place == place.Key)
                + chosen.Count(one => one.Group.To == place.Key && one.From.Place != place.Key) - chosen.Count(one => one.From.Place == place.Key && one.Group.To != place.Key));
            var last = chosen.FindLastIndex(one => one.From.Place != one.Group.To && sizes[one.Group.To] > now.Sizes[one.Group.To]);
            if (last < 0)
                return;
            leftOut.Add((now[chosen[last].From]!, $"there is no room left in the {chosen[last].Group.To.Describe()}"));
            chosen.RemoveAt(last);
        }
    }

    /// <summary>Puts started stacks together: those of a group with what is where it goes, and with "tidy the rest" all in the bags.</summary>
    private static BagsNow Join(BagsNow now, IReadOnlyList<Group> groups, bool tidyRest, List<Move> joins)
    {
        var stacks = now.Stacks.ToDictionary();
        foreach (var group in groups)
        {
            foreach (var from in group.Items)
                JoinInto(from, group.To, group.Items);
        }

        if (tidyRest)
        {
            foreach (var from in now.SpotsOf(Place.Bags).Reverse())
                JoinInto(from, Place.Bags, []);
        }

        return joins.Count == 0 ? now : now.With(stacks);

        void JoinInto(Spot from, Place place, IReadOnlyList<Spot> group)
        {
            while (stacks.TryGetValue(from, out var item) && from.Place != Place.Worn && !item.IsLocked)
            {
                var to = stacks.Where(other => other.Key != from && other.Key.Place != Place.Worn && (other.Key.Place == place || group.Contains(other.Key))
                        && !other.Value.IsLocked && item.Joins(other.Value)
                        // Collectables and whatever else has something of its own never become one stack.
                        && item.Details.Length == 0 && other.Value.Details.Length == 0 && Rules.FindProblem(now, item, from.Place, other.Key.Place) is null)
                    // Onto the fullest, so that the fewest are left.
                    .OrderByDescending(other => other.Key.Place == place).ThenByDescending(other => other.Value.Quantity).ThenBy(other => other.Key, Planner.BySpot)
                    .Select(other => (Spot?)other.Key).FirstOrDefault();
                if (to is not { } target)
                    return;
                var move = new Move(from, item, target, stacks[target], Joins: true);
                joins.Add(move);
                Apply(stacks, move);
            }
        }
    }

    /// <summary>What a move leads to. The made-up game and the check after every real move use the same.</summary>
    public static void Apply(IDictionary<Spot, Stack> stacks, Move move)
    {
        if (!move.Joins)
        {
            stacks[move.To] = move.Item;
            if (move.Other is null)
                stacks.Remove(move.From);
            else
                stacks[move.From] = move.Other;
            return;
        }

        var sum = move.Item.Quantity + move.Other!.Quantity;
        var size = move.Item.Kind.StackSize;
        stacks[move.To] = move.Other with { Quantity = Math.Min(sum, size) };
        if (sum > size)
            stacks[move.From] = move.Item with { Quantity = sum - size };
        else
            stacks.Remove(move.From);
    }

    /// <summary>
    /// All slots of the bags, starting in a corner of what the window shows and going on along the row. A bag is five slots wide
    /// in every layout, so the first 35 stay together in that corner.
    /// </summary>
    public static IEnumerable<Spot> OrderFrom(Corner corner, int? tab, BagLayout layout)
    {
        var (right, bottom) = (corner is Corner.TopRight or Corner.BottomRight, corner is Corner.BottomLeft or Corner.BottomRight);
        // The bags as the window shows them: 1 2 over 3 4, 1 2 and then 3 4, or one after the other.
        var first = layout switch
        {
            BagLayout.FourTabs or BagLayout.Unknown => (tab ?? (bottom ? Bags : 1)) - 1,
            BagLayout.TwoTabs => ((tab ?? (bottom ? 2 : 1)) - 1) * 2 + (right ? 1 : 0),
            _ => (bottom ? 2 : 0) + (right ? 1 : 0),
        };
        first = Math.Clamp(first, 0, Bags - 1);
        var beside = layout is BagLayout.FourTabs or BagLayout.Unknown ? first : first ^ 1;
        var bags = new[] { first, beside }.Concat(bottom ? Enumerable.Range(0, Bags).Reverse() : Enumerable.Range(0, Bags)).Distinct();
        const int rows = BagsNow.PageSize / BagsNow.RowSize;
        return from bag in bags
            from row in Enumerable.Range(0, rows)
            from column in Enumerable.Range(0, BagsNow.RowSize)
            select new Spot(Place.Bags, bag * BagsNow.PageSize
                + (bottom ? rows - 1 - row : row) * BagsNow.RowSize + (right ? BagsNow.RowSize - 1 - column : column));
    }

    private static readonly IComparer<Stack> Tidily = Comparer<Stack>.Create((one, other) =>
        (one.Kind.Order, -one.Kind.ItemLevel, one.Kind.Id, !one.IsHighQuality, -one.Quantity).CompareTo(
            (other.Kind.Order, -other.Kind.ItemLevel, other.Kind.Id, !other.IsHighQuality, -other.Quantity)));
}
