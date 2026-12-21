using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>One request's moves, for the player to look at and to put back.</summary>
public sealed class Change(BagsNow before)
{
    /// <summary>What lies in a slot now: where it was, and what it is. Only slots that something happened to are here.</summary>
    private readonly Dictionary<Spot, (Spot Start, Stack Item)> places = [];

    /// <summary>Stacks that are gone, by where they were, with where the stack was that they went onto.</summary>
    private readonly Dictionary<Spot, Spot> joined = [];

    public string Id { get; private init; } = Guid.NewGuid().ToString("N")[..12];
    public DateTimeOffset At { get; private init; } = DateTimeOffset.UtcNow;
    public BagsNow Before => before;

    /// <summary>The plan that the player said yes to for this, or null.</summary>
    public string? Plan { get; set; }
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

    /// <summary>How many lie in a slot where something ended.</summary>
    public int CountAt(Spot end) => places.TryGetValue(end, out var place) ? place.Item.Quantity : before[end]?.Quantity ?? 0;

    /// <summary>What was worn before is no longer, or lies somewhere else.</summary>
    public bool HasWorn => Moved.Any(one => one.Start.Place == Place.Worn || one.End.Place == Place.Worn);

    /// <summary>The same, to follow what putting it back does.</summary>
    public Change Copy()
    {
        var copy = new Change(before) { Moves = Moves, Joined = Joined };
        foreach (var (spot, place) in places)
            copy.places[spot] = place;
        foreach (var (from, onto) in joined)
            copy.joined[from] = onto;
        return copy;
    }

    public SavedChange Save() => new()
    {
        Id = Id, At = At, Plan = Plan, Character = before.Character, Job = before.Wearer.Job.Id, Level = before.Wearer.Level, Layout = before.Layout, Sizes = before.Sizes,
        Before = [.. before.Stacks.Select(stack => new SavedSpot(stack.Key.Place, stack.Key.Index, SavedStack.From(stack.Value)))],
        Places = [.. places.Select(place => new SavedPlace(place.Value.Start, place.Key, SavedStack.From(place.Value.Item)))],
        Onto = [.. joined.Select(one => new SavedJoin(one.Key, one.Value))],
        Moves = Moves, Joined = Joined, IsPutBack = IsPutBack, Asked = Asked?.ToArray(), Stopped = Stopped,
        LeftOut = [.. LeftOut.Select(one => new SavedLeftOut(SavedStack.From(one.Item), one.Reason))],
    };

    /// <exception cref="InvalidDataException">The game doesn't know one of the items or the job anymore.</exception>
    public static Change Load(SavedChange saved, Func<uint, ItemKind?> findKind, Func<uint, Job?> findJob)
    {
        var change = new Change(new BagsNow
        {
            Stacks = saved.Before.ToDictionary(one => new Spot(one.Place, one.Index), one => one.Stack.ToStack(findKind)),
            Sizes = saved.Sizes,
            Wearer = new Wearer(findJob(saved.Job) ?? throw new InvalidDataException($"The game has no job {saved.Job}."), saved.Level),
            Layout = saved.Layout,
            Character = saved.Character,
        })
        {
            Id = saved.Id, At = saved.At, Plan = saved.Plan, Moves = saved.Moves, Joined = saved.Joined, IsPutBack = saved.IsPutBack, Asked = saved.Asked?.ToHashSet(), Stopped = saved.Stopped,
            LeftOut = [.. saved.LeftOut.Select(one => (one.Stack.ToStack(findKind), one.Reason))],
        };
        foreach (var (start, end, stack) in saved.Places)
            change.places[end] = (start, stack.ToStack(findKind));
        foreach (var (from, onto) in saved.Onto)
            change.joined[from] = onto;
        return change;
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
