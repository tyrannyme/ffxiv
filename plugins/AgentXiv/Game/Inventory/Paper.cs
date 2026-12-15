using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// The bags on paper. Changing clothes is tried here first, with the same steps, so that nothing starts which can't end. The made-up
/// game of the tests uses it too.
/// </summary>
public sealed class Paper(BagsNow start) : IBags
{
    private BagsNow now = start;

    public Job? FindJob(string name) => null;

    public Task<BagsNow?> ReadAsync(CancellationToken ct) => Task.FromResult<BagsNow?>(now);

    public Task<string?> MoveAsync(Move move, CancellationToken ct)
    {
        var problem = Rules.FindProblem(now, move);
        if (problem is null)
        {
            var stacks = now.Stacks.ToDictionary();
            Arranger.Apply(stacks, move);
            now = now.With(stacks);
        }

        return Task.FromResult(problem);
    }

    public Task<string?> EquipAsync(Choice choice, CancellationToken ct) => DoAsync(Rules.FindEquipProblem(now, choice.From, choice.Item, choice.Slot), () => Wear(now, choice));

    public Task<string?> EquipSetAsync(GearSet set, CancellationToken ct) => DoAsync(Rules.FindSetProblem(now, set), () => Wear(now, set));

    public Task<string?> TakeOffAsync(int slot, Spot to, CancellationToken ct) => DoAsync(Rules.FindTakeOffProblem(now, slot, to), () => TakeOff(now, slot, to));

    private Task<string?> DoAsync(string? problem, System.Func<BagsNow?> act)
    {
        if (problem is null && act() is { } next)
            now = next;
        else
            problem ??= "The armoury chest has no room for what comes off.";
        return Task.FromResult(problem);
    }

    /// <summary>What the game does when the player puts something on.</summary>
    public static BagsNow Wear(BagsNow now, Choice choice)
    {
        var stacks = now.Stacks.ToDictionary();
        var off = Outfit.FindWhatComesOff(now, choice.Item.Kind, choice.Slot).ToHashSet();
        foreach (var (spot, item) in now.Stacks.Where(stack => stack.Key.Place == Place.Worn && stack.Key.Index != choice.Slot && off.Contains(stack.Value)))
            Store(now, stacks, spot, item);
        Change(stacks, choice);
        return now.With(stacks, FindWearer(now, stacks, choice.Item.Kind));
    }

    /// <summary>What the game does with a gear set: a slot that the set leaves empty becomes empty. Null when it has no room for what comes off.</summary>
    public static BagsNow? Wear(BagsNow now, GearSet set)
    {
        var stacks = now.Stacks.ToDictionary();
        var pieces = Outfit.FindSetPieces(now, set, spot => spot.Place == Place.Worn || spot.Place.IsArmoury()).Pieces;
        foreach (var (slot, from) in pieces.Where(piece => piece.Value != new Spot(Place.Worn, piece.Key)))
            Change(stacks, new(slot, from, now[from]!));
        foreach (var (spot, item) in stacks.Where(stack => stack.Key.Place == Place.Worn && !pieces.ContainsKey(stack.Key.Index)).ToArray())
        {
            if (!Store(now, stacks, spot, item))
                return null;
        }

        return now.With(stacks, now.Wearer with { Job = now.Wearer.FindJob?.Invoke(set.Job) ?? now.Wearer.Job, Level = now.LevelOf(set.Job), Refuses = null });
    }

    public static BagsNow TakeOff(BagsNow now, int slot, Spot to)
    {
        var stacks = now.Stacks.ToDictionary();
        var item = stacks[new(Place.Worn, slot)];
        stacks.Remove(new(Place.Worn, slot));
        stacks[to] = item;
        // Without its soul crystal, a job is its class again.
        var own = slot == Outfit.SoulCrystal && now.Wearer.Job.Class != now.Wearer.Job.Id ? now.Wearer.FindJob?.Invoke(now.Wearer.Job.Class) : null;
        return now.With(stacks, own is null ? null : now.Wearer with { Job = own, Level = now.LevelOf(own.Id), Refuses = null });
    }

    private static void Change(Dictionary<Spot, Stack> stacks, Choice choice)
    {
        var to = new Spot(Place.Worn, choice.Slot);
        stacks.Remove(choice.From);
        if (stacks.TryGetValue(to, out var worn))
            stacks[choice.From] = worn;
        stacks[to] = choice.Item with { IsBound = true };
    }

    private static bool Store(BagsNow now, Dictionary<Spot, Stack> stacks, Spot from, Stack item)
    {
        if (item.Kind.Armoury is not { } part || now.SpotsOf(part).Where(spot => !stacks.ContainsKey(spot)).Select(spot => (Spot?)spot).FirstOrDefault() is not { } free)
            return false;
        stacks.Remove(from);
        stacks[free] = item;
        return true;
    }

    private static Wearer? FindWearer(BagsNow now, Dictionary<Spot, Stack> stacks, ItemKind kind)
    {
        var job = kind.CrystalOf;
        if (job is null && kind.Slots.Contains(Outfit.MainHand) && !kind.Jobs.Contains(now.Wearer.Job.Id))
            job = now.Wearer.FindJob?.Invoke(kind.WeaponClass);
        return job is null ? null : now.Wearer with { Job = job, Level = now.LevelOf(job.Id), Refuses = null };
    }
}
