using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>Turns "this belongs there" into single moves: as few as possible, and none that the rules don't allow.</summary>
public static class Planner
{
    /// <param name="goals">Where each stack goes, by where it is. What isn't in here stays.</param>
    /// <returns>Null when it can't be done, which needs one empty slot at most.</returns>
    public static IReadOnlyList<Move>? Plan(BagsNow now, IReadOnlyDictionary<Spot, Spot> goals)
    {
        var current = now.Stacks.Where(stack => stack.Key.Place != Place.Worn).ToDictionary();
        var wanted = new Dictionary<Spot, Stack>();
        foreach (var (spot, stack) in current)
        {
            if (!wanted.TryAdd(goals.GetValueOrDefault(spot, spot), stack))
                return null;
        }

        var empty = now.Sizes.Keys.Where(place => place != Place.Worn).Order().SelectMany(now.SpotsOf).Where(spot => !current.ContainsKey(spot)).ToHashSet();
        var moves = new List<Move>();

        // Equal stacks can stand in for each other, so this looks at what a slot should hold and not at which copy.
        var wrong = wanted.Where(goal => current.GetValueOrDefault(goal.Key) != goal.Value).Select(goal => goal.Key).ToHashSet();
        var misplaced = current.Where(one => wanted.GetValueOrDefault(one.Key) != one.Value).Select(one => one.Key).ToHashSet();
        var limit = wrong.Count * 3 + 1;
        while (wrong.Count > 0)
        {
            if (moves.Count > limit || (FillEmpty() ?? ChangePlaces() ?? MakeRoom()) is not { } move)
                return null;
            Apply(move);
        }

        return moves;

        // A slot that waits for its item and is empty: one move, and it never needs another.
        Move? FillEmpty() => wrong.Where(empty.Contains).Order(BySpot)
            .SelectMany(to => Sources(wanted[to]).Where(from => IsAllowed(from, to)).OrderBy(from => wanted.ContainsKey(from) ? 0 : 1)
                .Select(from => new Move(from, current[from], to))).FirstOrDefault();

        // Two items in each other's way. When both end up right, that saves a move.
        Move? ChangePlaces() => wrong.Order(BySpot)
            .SelectMany(to => Sources(wanted[to])
                .Where(from => current.TryGetValue(to, out var other) && !other.Joins(current[from]) && IsAllowed(from, to) && IsAllowed(to, from) && MayWait(to, from.Place))
                .Select(from => new Move(from, current[from], to, current[to])))
            .OrderBy(move => wanted.GetValueOrDefault(move.From) == move.Other ? 0 : 1).FirstOrDefault();

        // Changing places would join them or break a rule, so one of them waits in an empty slot, there or in the bags.
        Move? MakeRoom() => wrong.Where(current.ContainsKey).Order(BySpot)
            .SelectMany(from => empty.Where(to => (to.Place == from.Place || to.Place == Place.Bags) && IsAllowed(from, to)).OrderBy(to => to.Place == from.Place ? 0 : 1).ThenBy(to => to, BySpot).Take(1)
                .Select(to => new Move(from, current[from], to))).FirstOrDefault();

        // When something stops the plan halfway, nothing may be left in a saddlebag that only passed through.
        bool MayWait(Spot from, Place place) => place == from.Place || place == Place.Bags || wrong.Any(spot => spot.Place == place && wanted[spot] == current[from]);

        IEnumerable<Spot> Sources(Stack stack) => misplaced.Where(spot => current[spot] == stack).Order(BySpot);

        bool IsAllowed(Spot from, Spot to) => Rules.FindProblem(now, current[from], from.Place, to.Place) is null;

        void Apply(Move move)
        {
            moves.Add(move);
            current[move.To] = move.Item;
            empty.Remove(move.To);
            if (move.Other is null)
            {
                current.Remove(move.From);
                empty.Add(move.From);
            }
            else
            {
                current[move.From] = move.Other;
            }

            foreach (var spot in new[] { move.From, move.To })
            {
                var (here, goal) = (current.GetValueOrDefault(spot), wanted.GetValueOrDefault(spot));
                Set(wrong, spot, goal is not null && here != goal);
                Set(misplaced, spot, here is not null && here != goal);
            }
        }
    }

    private static void Set(HashSet<Spot> spots, Spot spot, bool isIn)
    {
        if (isIn)
            spots.Add(spot);
        else
            spots.Remove(spot);
    }

    internal static readonly IComparer<Spot> BySpot = Comparer<Spot>.Create((one, other) => (one.Place, one.Index).CompareTo((other.Place, other.Index)));
}
