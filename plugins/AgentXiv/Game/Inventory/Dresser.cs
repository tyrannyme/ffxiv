using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// Puts an outfit on, one confirmed step at a time. It runs on paper first, so whatever can't work is known before anything moves.
/// A piece first goes to the armoury chest when there is room, because what was worn ends up where the new piece was.
/// </summary>
/// <param name="settle">Waits until the bags show something. Returns the problem when they don't.</param>
/// <param name="spares">Gear that nobody needs, the least useful first. It can change places with what comes out of a saddlebag when its part of the chest is full.</param>
/// <param name="onShift">Told about everything that lies somewhere else after a step.</param>
internal sealed class Dresser(
    IBags bags, BagsNow start, Func<Func<BagsNow, bool>, Task<(BagsNow? Now, string? Problem)>> settle, IEnumerable<Spot> spares,
    Action<IReadOnlyList<(Spot From, Spot To, Stack Item)>, BagsNow>? onShift = null, CancellationToken ct = default)
{
    private readonly Dictionary<int, Spot> pieces = [];
    private readonly List<Spot> spares = [.. spares];
    private string? stopped;

    public BagsNow Now { get; private set; } = start;

    /// <summary>What was put on, with what came off for it.</summary>
    public List<(int Slot, Stack Item, Stack? Before)> On { get; } = [];
    public List<(Stack Item, string Reason)> LeftOut { get; } = [];

    /// <returns>Why it ended early, or null.</returns>
    public async Task<string?> WearAsync(Wish wish)
    {
        var before = Now;
        foreach (var (slot, spot) in wish.Pieces)
            pieces[slot] = spot;
        spares.RemoveAll(pieces.ContainsValue);

        foreach (var set in wish.Sets)
        {
            if (await TryAsync(set).ConfigureAwait(false) || stopped is not null)
                break;
        }

        if (stopped is null && wish.Job.Id != Now.Wearer.Job.Id)
            await BecomeAsync(wish.Job).ConfigureAwait(false);
        foreach (var slot in Outfit.Order.Where(pieces.ContainsKey))
        {
            if (stopped is null)
                await PutOnAsync(slot).ConfigureAwait(false);
        }

        foreach (var slot in Outfit.SlotNames.Keys)
        {
            var spot = new Spot(Place.Worn, slot);
            if (Now[spot] is { } item && !item.IsStill(before[spot]))
                On.Add((slot, item, before[spot]));
        }

        return stopped;
    }

    /// <summary>Takes off what was put on in an empty slot.</summary>
    public async Task<string?> TakeOffAsync(int slot, Spot to)
    {
        var item = Now[new(Place.Worn, slot)]!;
        await DoAsync(() => bags.TakeOffAsync(slot, to, CancellationToken.None), after => after[to]?.IsSameItem(item) == true && after[new(Place.Worn, slot)] is null).ConfigureAwait(false);
        return stopped;
    }

    /// <summary>Changes into a gear set when all of it can be in the armoury chest.</summary>
    private async Task<bool> TryAsync(GearSet set)
    {
        var (found, missing) = Outfit.FindSetPieces(Now, set, spot => !Now[spot]!.IsLocked && !(Now.IsInDuty && spot.Place.IsSaddlebag()));
        if (missing.Count == 0 && set.Job == Now.Wearer.Job.Id && found.All(piece => piece.Value == new Spot(Place.Worn, piece.Key)))
            return true;
        var away = found.Values.Where(spot => spot.Place == Place.Bags || spot.Place.IsSaddlebag()).ToList();
        if (missing.Count > 0 || found.Values.Any(spot => Now[spot]!.IsSellable && !pieces.ContainsValue(spot)) || away.GroupBy(spot => Now[spot]!.Kind.Armoury!.Value).Any(part => ArmouryPlan.CountFree(Now, part.Key) + spares.Count(spot => spot.Place == part.Key) < part.Count()))
            return false;
        while (away.Count > 0)
        {
            if (!await BringAsync(away[0], away).ConfigureAwait(false))
                return false;
            away.RemoveAll(spot => spot.Place.IsArmoury());
        }

        // A slot that the set leaves empty becomes empty.
        if (!await MakeRoomAsync(() => Now.Stacks.Where(stack => stack.Key.Place == Place.Worn && !found.ContainsKey(stack.Key.Index)).Select(stack => stack.Value)).ConfigureAwait(false))
            return false;
        if (Outfit.FindSetPieces(Now, set, spot => spot.Place == Place.Worn || spot.Place.IsArmoury()).Missing.Count > 0)
            return false;
        await DoAsync(() => bags.EquipSetAsync(set, CancellationToken.None), after => after.Wearer.Job.Id == set.Job
            && Outfit.FindSetPieces(after, set, spot => spot.Place == Place.Worn).Missing.Count == 0).ConfigureAwait(false);
        return stopped is null;
    }

    /// <summary>Without a gear set: a weapon that the class can hold makes the player that class, and the soul crystal the job.</summary>
    private async Task BecomeAsync(Job job)
    {
        if (job.Class != Now.Wearer.Job.Class && !(pieces.TryGetValue(Outfit.MainHand, out var weapon) && Outfit.CanTurnInto(Now, Now[weapon]!.Kind, job)))
        {
            if (Outfit.FindWeapon(Now, job) is not { } other)
            {
                stopped = $"There is no weapon here that makes them a {job.Name}.";
                return;
            }

            // The one they asked for needs the job first, so it goes on after the soul crystal.
            var wanted = pieces.TryGetValue(Outfit.MainHand, out var later) ? (Spot?)later : null;
            pieces[Outfit.MainHand] = other;
            if (wanted is { } next)
                pieces[Later] = next;
            await PutOnAsync(Outfit.MainHand).ConfigureAwait(false);
            if (stopped is null && pieces.ContainsKey(Outfit.SoulCrystal))
                await PutOnAsync(Outfit.SoulCrystal).ConfigureAwait(false);
            if (pieces.Remove(Later, out var now))
                pieces[Outfit.MainHand] = now;
        }
        else if (job.Class == Now.Wearer.Job.Class && pieces.ContainsKey(Outfit.SoulCrystal) && pieces.TryGetValue(Outfit.MainHand, out var same) && !Outfit.CanTurnInto(Now, Now[same]!.Kind, job))
        {
            await PutOnAsync(Outfit.SoulCrystal).ConfigureAwait(false);
        }
    }

    /// <summary>Where the wanted weapon waits. No worn slot has this number.</summary>
    private const int Later = -1;

    private async Task PutOnAsync(int slot)
    {
        var to = new Spot(Place.Worn, slot);
        if (pieces[slot].Place == Place.Worn)
            return;
        var item = Now[pieces[slot]]!;
        if ((pieces[slot].Place.IsSaddlebag() || Now[to] is not null && !pieces[slot].Place.IsArmoury()) && !await BringAsync(pieces[slot], null).ConfigureAwait(false) && (stopped is not null || pieces[slot].Place.IsSaddlebag()))
        {
            stopped ??= $"There is no free slot to take {item.Kind.Name} out of the saddlebag.";
            return;
        }

        await MakeRoomAsync(() => Outfit.FindWhatComesOff(Now, item.Kind, slot), slot).ConfigureAwait(false);
        if (stopped is not null)
            return;
        if (Rules.FindEquipProblem(Now, pieces[slot], item = Now[pieces[slot]]!, slot) is { } problem)
        {
            // The weapon and the crystal make the job, and everything after them needs it.
            if (slot is Outfit.MainHand or Outfit.SoulCrystal)
                stopped = $"{item.Kind.Name}: {problem}";
            else
                LeftOut.Add((item, problem));
            return;
        }

        var off = Outfit.FindWhatComesOff(Now, item.Kind, slot).ToArray();
        var choice = new Choice(slot, pieces[slot], item);
        await DoAsync(() => bags.EquipAsync(choice, CancellationToken.None), after => after[to]?.IsSameItem(item) == true
            && off.All(old => !after.Stacks.Any(worn => worn.Key.Place == Place.Worn && worn.Value.IsStill(old)))
            && (item.Kind.CrystalOf is { } job ? after.Wearer.Job.Id == job.Id : item.Kind.Jobs.Contains(after.Wearer.Job.Id))).ConfigureAwait(false);
    }

    /// <summary>Brings a piece into the armoury chest, or out of a saddlebag into the bags when there is no room.</summary>
    private async Task<bool> BringAsync(Spot from, List<Spot>? follow)
    {
        var item = Now[from]!;
        if (item.Kind.Armoury is not { } part)
            return false;
        var spare = spares.Where(spot => spot.Place == part && !item.IsStill(Now[spot])).Select(spot => (Spot?)spot).FirstOrDefault();
        var to = FindFree(part) ?? spare ?? (from.Place.IsSaddlebag() && follow is null ? FindFree(Place.Bags) : null);
        if (to is not { } target)
            return false;
        following = follow;
        await MoveAsync(from, target).ConfigureAwait(false);
        following = null;
        return stopped is null;
    }

    private List<Spot>? following;

    /// <summary>When a part is full that something has to come off into, a new piece waits in the bags, or a spare one goes there.</summary>
    /// <returns>Whether there is room for all of it.</returns>
    private async Task<bool> MakeRoomAsync(Func<IEnumerable<Stack>> findWhatComesOff, int? except = null)
    {
        while (stopped is null)
        {
            if (Rules.FindFullPart(Now, findWhatComesOff()) is not { } full)
                return true;
            var waiting = pieces.Where(piece => piece.Key != except).Select(piece => piece.Value).Concat(spares).Where(spot => spot.Place == full).Select(spot => (Spot?)spot).FirstOrDefault();
            if (waiting is not { } from || (FindFree(Place.Bags) ?? (pieces.ContainsValue(from) ? null : FindFree(Place.Saddlebag))) is not { } to)
                return false;
            await MoveAsync(from, to).ConfigureAwait(false);
        }

        return false;
    }

    private Spot? FindFree(Place place) => Now.SpotsOf(place).Where(spot => Now[spot] is null).Select(spot => (Spot?)spot).FirstOrDefault();

    private Task MoveAsync(Spot from, Spot to)
    {
        var move = new Move(from, Now[from]!, to, Now[to]);
        return DoAsync(() => bags.MoveAsync(move, CancellationToken.None), after => move.Item.IsStill(after[to]) && (move.Other?.IsStill(after[from]) ?? after[from] is null));
    }

    /// <summary>One step: asks the game, waits until the bags show it, and then looks where everything is.</summary>
    private async Task DoAsync(Func<Task<string?>> ask, Func<BagsNow, bool> isDone)
    {
        var before = Now;
        BagsNow? after = null;
        try
        {
            stopped = ct.IsCancellationRequested ? "You stopped it." : await ask().ConfigureAwait(false);
            if (stopped is null)
                (after, stopped) = await settle(isDone).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            stopped = "The game went quiet, probably loading. Give it a moment and try again.";
        }

        if (after is null)
            return;
        Now = after;
        if (FindShifts(before, after) is not { } shifts)
        {
            stopped ??= "Something in your bags moved in the meantime, so it ended there.";
            return;
        }

        var ends = shifts.ToDictionary(shift => shift.From, shift => shift.To);
        foreach (var (slot, spot) in pieces.ToArray())
            pieces[slot] = ends.GetValueOrDefault(spot, spot);
        foreach (var list in new[] { spares, following })
        {
            for (var index = 0; index < list?.Count; index++)
                list[index] = ends.GetValueOrDefault(list[index], list[index]);
        }

        onShift?.Invoke(shifts, after);
    }

    /// <summary>What lies somewhere else now. Null when something came or went. Of two that look alike, each is found by its materia and dyes.</summary>
    private static List<(Spot From, Spot To, Stack Item)>? FindShifts(BagsNow before, BagsNow after)
    {
        var lost = before.Stacks.Where(stack => !IsSame(stack.Value, after[stack.Key])).OrderBy(stack => stack.Key, Planner.BySpot).ToList();
        var gained = after.Stacks.Where(stack => !IsSame(stack.Value, before[stack.Key])).ToList();
        var shifts = new List<(Spot From, Spot To, Stack)>();
        foreach (var isIt in new Func<KeyValuePair<Spot, Stack>, KeyValuePair<Spot, Stack>, bool>[]
        {
            (old, next) => IsSame(old.Value, next.Value), (old, next) => old.Key == next.Key && old.Value.IsStill(next.Value), (old, next) => old.Value.IsStill(next.Value),
        })
        {
            foreach (var old in lost.ToArray())
            {
                var index = gained.FindIndex(next => isIt(old, next));
                if (index < 0)
                    continue;
                shifts.Add((old.Key, gained[index].Key, old.Value));
                gained.RemoveAt(index);
                lost.Remove(old);
            }
        }

        return lost.Count + gained.Count == 0 ? [.. shifts.Where(shift => shift.From != shift.To)] : null;

        static bool IsSame(Stack one, Stack? other) => one.IsStill(other) && one.Details == other!.Details;
    }
}
