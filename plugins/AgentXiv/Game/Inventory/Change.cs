using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>One request's moves, for the player to look at and to put back.</summary>
public sealed class Change(BagsNow before)
{
    /// <summary>What lies in a slot now: where it was, and what it is. Only slots that something happened to are here.</summary>
    private readonly Dictionary<Spot, (Spot Start, Stack Item)> places = [];

    /// <summary>Stacks that are gone, by where they were, with where the stack was that they went onto.</summary>
    private readonly Dictionary<Spot, Spot> joined = [];

    public string Id { get; } = Guid.NewGuid().ToString("N")[..12];
    public BagsNow Before => before;

    /// <summary>The bags right after the last move.</summary>
    public BagsNow After { get; set; } = before;
    public int Moves { get; private set; }
    public int Joined { get; private set; }
    public bool IsPutBack { get; set; }

    /// <summary>Where the things were that the player wanted moved. Null when that was everything.</summary>
    public IReadOnlySet<Spot>? Asked { get; set; }

    /// <summary>Why it ended early, or null.</summary>
    public string? Stopped { get; set; }
    public IReadOnlyList<(Stack Item, string Reason)> LeftOut { get; set; } = [];

    /// <summary>What lies somewhere else now, with where it was.</summary>
    public IEnumerable<(Spot Start, Spot End, Stack Item)> Moved => places.Where(place => place.Key != place.Value.Start).Select(place => (place.Value.Start, place.Key, place.Value.Item));

    /// <summary>Where a stack from before ended, and whether it went onto another one.</summary>
    public (Spot End, bool Joined) FindEnd(Spot start)
    {
        if (joined.TryGetValue(start, out var onto))
            return (FindEnd(onto).End, true);
        foreach (var (end, place) in places)
        {
            if (place.Start == start)
                return (end, false);
        }

        return (start, false);
    }

    /// <summary>What was worn before is no longer, or lies somewhere else.</summary>
    public bool HasWorn => Moved.Any(one => one.Start.Place == Place.Worn || one.End.Place == Place.Worn);

    /// <summary>The same, to follow what putting it back does.</summary>
    public Change Copy()
    {
        var copy = new Change(before) { After = After, Moves = Moves, Joined = Joined };
        foreach (var (spot, place) in places)
            copy.places[spot] = place;
        foreach (var (from, onto) in joined)
            copy.joined[from] = onto;
        return copy;
    }

    /// <summary>Several items that went somewhere at once, as they do when the player puts something on.</summary>
    public void Add(IReadOnlyList<(Spot From, Spot To, Stack Item)> shifts)
    {
        if (shifts.Count == 0)
            return;
        Moves++;
        var found = shifts.Select(shift => (shift.To, Item: Find(shift.From, shift.Item))).ToArray();
        foreach (var (from, _, _) in shifts)
            places.Remove(from);
        foreach (var (to, item) in found)
            places[to] = item;

        // Nobody can tell two equal ones apart, so one that lies where the other was counts as that one.
        foreach (var (spot, here) in places.ToArray())
        {
            foreach (var (end, other) in places.Where(place => place.Value.Start == spot && place.Key != spot && here.Start != spot && place.Value.Item.IsStill(here.Item) && place.Value.Item.Details == here.Item.Details).ToArray())
                (places[spot], places[end]) = ((spot, here.Item), (places[spot].Start, other.Item));
        }
    }

    public void Add(Move move)
    {
        Moves++;
        var item = Find(move.From, move.Item);
        var other = move.Other is null ? default : Find(move.To, move.Other);
        places.Remove(move.From);
        if (!move.Joins)
        {
            places[move.To] = item;
            if (move.Other is not null)
                places[move.From] = other;
            return;
        }

        Joined++;
        var stacks = new Dictionary<Spot, Stack> { [move.From] = move.Item, [move.To] = move.Other! };
        Arranger.Apply(stacks, move);
        places[move.To] = (other.Start, stacks[move.To]);
        if (stacks.TryGetValue(move.From, out var left))
            places[move.From] = (item.Start, left);
        else
            joined[item.Start] = other.Start;
    }

    private (Spot Start, Stack Item) Find(Spot spot, Stack item) => places.GetValueOrDefault(spot, (spot, item));
}
