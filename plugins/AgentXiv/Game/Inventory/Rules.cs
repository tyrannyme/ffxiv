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
            return "The game is still busy with the bags.";
        if (!now.Has(move.From) || !now.Has(move.To) || move.From == move.To)
            return "That slot can't be used right now.";
        if (now[move.From] != move.Item || now[move.To] != move.Other)
            return "The bags changed in the meantime.";
        if (move.Joins != (move.Other?.Joins(move.Item) ?? false))
            return "That would change how the items are stacked.";
        return FindProblem(now, move.Item, move.From.Place, move.To.Place)
            ?? (move.Other is { } other && !move.Joins ? FindProblem(now, other, move.To.Place, move.From.Place) : null);
    }

    /// <summary>Null when the item can be put on in this slot without anything else coming off.</summary>
    public static string? FindEquipProblem(BagsNow now, Spot from, Stack item, int slot)
    {
        if (FindDressProblem(now) is { } reason)
            return reason;
        if (!now.IsSettled)
            return "The game is still busy with the bags.";
        if (from.Place != Place.Bags && !from.Place.IsArmoury())
            return "It has to be in the bags or the armoury chest first.";
        if (now[from] != item)
            return "The bags changed in the meantime.";
        if (item.IsLocked)
            return "The game uses it somewhere else right now.";
        return FindWearProblem(now, item, slot);
    }

    public static string? FindWearProblem(BagsNow now, Stack item, int slot)
    {
        // Another weapon is another job. The slot is never empty, and that is the player's to change.
        if (slot == Outfit.MainHand || !item.Kind.Slots.Contains(slot) || !now.Has(new Spot(Place.Worn, slot)))
            return "It doesn't go there.";
        var worn = now.Stacks.Where(stack => stack.Key.Place == Place.Worn).ToDictionary(stack => stack.Key.Index, stack => stack.Value);
        if (worn.ContainsKey(slot))
            return "Something is worn there already.";
        if (item.Kind.Blocks.Any(worn.ContainsKey) || worn.Values.Any(other => other.Kind.Blocks.Contains(slot)))
            return "It can't be worn together with what is on.";
        if (item.Kind.IsUnique && worn.Values.Any(other => other.Kind.Id == item.Kind.Id))
            return "Only one of these can be worn.";
        if (!item.Kind.Jobs.Contains(now.Wearer.Job.Id))
            return "This job can't wear it.";
        if (item.Kind.EquipLevel > now.Wearer.Level)
            return $"It needs level {item.Kind.EquipLevel}.";
        // The game would take off what the new job can't wear.
        if (item.Kind.CrystalOf is { } job && worn.Values.FirstOrDefault(other => !other.Kind.Jobs.Contains(job.Id)) is { } unfit)
            return $"{unfit.Kind.Name} would come off, because {job.Name} can't wear it.";
        return now.Wearer.Refuses?.Invoke(item);
    }

    /// <summary>Why no gear can change at all right now, or null.</summary>
    public static string? FindDressProblem(BagsNow now) => now.NotNow ?? (now.IsInDuty ? "You're in a duty." : null);
}
