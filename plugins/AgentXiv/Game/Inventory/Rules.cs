using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

/// <summary>One item to one slot. When another item is there, the two change places, or become one stack when Joins is set.</summary>
public sealed record Move(Spot From, Stack Item, Spot To, Stack? Other = null, bool Joins = false);

/// <summary>
/// What may happen to an item, whatever the AI asks. The planner keeps to it, and the mover checks every single move against it
/// again with what is in the bags at that moment.
/// </summary>
public static class Rules
{
    /// <summary>Null when the item may go there, and otherwise the reason for the player.</summary>
    public static string? FindProblem(BagsNow now, Stack item, Place from, Place to)
    {
        if (from == Place.Worn || to == Place.Worn)
            return "what is worn stays on";
        if (item.IsLocked)
            return "the game uses it somewhere else right now";
        if (now.IsInDuty && (from.IsSaddlebag() || to.IsSaddlebag()))
            return "a saddlebag can't be opened inside a duty";
        if (from == to)
            return null;
        if (to.IsArmoury() && item.Kind.Armoury != to)
            return item.Kind.Armoury is null ? "only gear goes into the armoury chest" : "it belongs in another part of the armoury chest";
        return null;
    }

    public static string? FindProblem(BagsNow now, Move move)
    {
        if (now.NotNow is { } reason)
            return reason;
        if (!now.IsSettled)
            return "The game is still busy with your bags. Give it a moment.";
        if (!now.Has(move.From) || !now.Has(move.To) || move.From == move.To)
            return "That slot can't be used right now.";
        if (now[move.From] != move.Item || now[move.To] != move.Other)
            return "Something in your bags moved in the meantime, so it ended there.";
        if (move.Joins != (move.Other?.Joins(move.Item) ?? false))
            return "That would change how the items are stacked.";
        return FindProblem(now, move.Item, move.From.Place, move.To.Place)
            ?? (move.Other is { } other && !move.Joins ? FindProblem(now, other, move.To.Place, move.From.Place) : null);
    }

    /// <summary>
    /// Null when the item can be put on in this slot. What is worn there changes places with it. The game puts anything else that has
    /// to come off into its own part of the armoury chest, so that needs room.
    /// </summary>
    public static string? FindEquipProblem(BagsNow now, Spot from, Stack item, int slot)
    {
        if (FindDressProblem(now) is { } reason)
            return reason;
        if (from.Place != Place.Bags && !from.Place.IsArmoury())
            return "It has to be in the bags or the armoury chest first.";
        if (now[from] != item)
            return "Something in your bags moved in the meantime, so it ended there.";
        if (item.IsLocked)
            return "The game uses it somewhere else right now.";
        if (!item.Kind.Slots.Contains(slot) || !now.Has(new Spot(Place.Worn, slot)))
            return "It doesn't go there.";
        if (item.Kind.IsUnique && now.Stacks.Any(worn => worn.Key.Place == Place.Worn && worn.Key.Index != slot && worn.Value.Kind.Id == item.Kind.Id))
            return "Only one of these can be worn.";
        if (FindWearer(now, item.Kind) is not { } wearer)
            return $"{now.Wearer.Job.Name} can't wear it.";
        if (item.Kind.EquipLevel > wearer.Level)
            return $"It needs level {item.Kind.EquipLevel}.";
        return now.Wearer.Refuses?.Invoke(item) ?? (FindFullPart(now, Outfit.FindWhatComesOff(now, item.Kind, slot)) is { } full ? $"There is no free place in the {full.Describe()}, and something has to go there." : null);
    }

    /// <summary>Who the character is when they take this: a weapon makes them its class, and a soul crystal makes a class its job.</summary>
    private static (Job Job, int Level)? FindWearer(BagsNow now, ItemKind kind)
    {
        var job = now.Wearer.Job;
        if (kind.CrystalOf is { } next)
            return next.Class == job.Class ? (next, now.LevelOf(next.Id)) : null;
        if (kind.Jobs.Contains(job.Id))
            return (job, now.Wearer.Level);
        return kind.Slots.Contains(Outfit.MainHand) && kind.Jobs.Contains(kind.WeaponClass) && now.LevelOf(kind.WeaponClass) > 0 && now.Wearer.FindJob?.Invoke(kind.WeaponClass) is { } own
            ? (own, now.LevelOf(own.Id)) : null;
    }

    internal static Place? FindFullPart(BagsNow now, IEnumerable<Stack> comingOff) => comingOff.GroupBy(item => item.Kind.Armoury).Where(part => part.Key is { } place
        && now.Sizes.GetValueOrDefault(place) - now.Stacks.Keys.Count(spot => spot.Place == place) < part.Count()).Select(part => part.Key).FirstOrDefault();

    /// <summary>
    /// Null when the player can change into a gear set. Every piece has to be worn or in its part of the armoury chest: the game doesn't
    /// look anywhere else, and would ask the player to replace what it doesn't find. That question must never come up.
    /// </summary>
    public static string? FindSetProblem(BagsNow now, GearSet set)
    {
        if (FindDressProblem(now) is { } reason)
            return reason;
        if (set.Index < 0 || !now.Sets.Any(one => one.Index == set.Index && one.Job == set.Job && one.Items.SequenceEqual(set.Items)))
            return "That gear set changed in the meantime.";
        return Outfit.FindSetPieces(now, set, spot => spot.Place == Place.Worn || spot.Place.IsArmoury()).Missing.Count > 0 ? "Not everything of that gear set is in the armoury chest." : null;
    }

    /// <summary>Null when this piece can come off into an empty slot. A weapon never does.</summary>
    public static string? FindTakeOffProblem(BagsNow now, int slot, Spot to)
    {
        if (FindDressProblem(now) is { } reason)
            return reason;
        if (now[new Spot(Place.Worn, slot)] is not { } item || slot == Outfit.MainHand)
            return "Nothing there can come off.";
        return !now.Has(to) || now[to] is not null || to.Place != Place.Bags && to.Place != item.Kind.Armoury ? "It can't go there." : null;
    }

    public static string? FindDressProblem(BagsNow now) => now.NotNow ?? (now.IsInDuty ? "You're in a duty. This has to wait until you're out." : now.IsSettled ? null : "The game is still busy with your bags. Give it a moment.");
}
