using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// Short names for stacks, such as kt12, so that the AI says which one it means. A name stays with its stack while that lies
/// untouched or we move it ourselves. After anything else it's gone, and the AI has to look again.
/// </summary>
public sealed class Handles
{
    private readonly string prefix = new([(char)Random.Shared.Next('a', 'z' + 1), (char)Random.Shared.Next('a', 'z' + 1)]);
    private Dictionary<Spot, (string Name, Stack Stack)> names = [];
    private int last;

    public string this[Spot spot] => names[spot].Name;

    public void Refresh(BagsNow now) => names = now.Stacks.OrderBy(stack => stack.Key, Planner.BySpot).ToDictionary(
        stack => stack.Key, stack => names.TryGetValue(stack.Key, out var known) && known.Stack == stack.Value ? known : ($"{prefix}{++last}", stack.Value));

    public Spot? Find(string name) => names.Where(known => known.Value.Name.Equals(name, StringComparison.OrdinalIgnoreCase)).Select(known => (Spot?)known.Key).FirstOrDefault();

    /// <param name="now">Wearing something changes it a little, so the names go to what is there now.</param>
    public void Follow(IReadOnlyList<(Spot From, Spot To, Stack Item)> shifts, BagsNow now)
    {
        var moved = shifts.Where(shift => names.ContainsKey(shift.From) && now[shift.To] is not null).Select(shift => (shift.To, names[shift.From].Name)).ToArray();
        foreach (var (from, _, _) in shifts)
            names.Remove(from);
        foreach (var (to, name) in moved)
            names[to] = (name, now[to]!);
    }

    public void Follow(Move move)
    {
        var stacks = names.ToDictionary(known => known.Key, known => known.Value.Stack);
        Arranger.Apply(stacks, move);
        var (from, to) = (names[move.From].Name, names.TryGetValue(move.To, out var other) ? other.Name : null);
        names.Remove(move.From);
        // A joined stack keeps the name of the one that lay there.
        names[move.To] = (move.Joins ? to! : from, stacks[move.To]);
        if (stacks.TryGetValue(move.From, out var left))
            names[move.From] = (move.Joins ? from : to!, left);
    }
}
