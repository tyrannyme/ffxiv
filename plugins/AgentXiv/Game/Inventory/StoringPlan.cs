using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <param name="Id">Its short name, as the AI knows it.</param>
/// <param name="Reason">A few words for the player.</param>
public sealed record Planned(string Id, Spot From, Stack Item, string Reason, string? Detail = null);

/// <summary>What could leave the armoury chest. Nothing of it happens until the player says yes, on the card or in the chat.</summary>
public sealed class StoringPlan
{
    /// <summary>The bags keep this many free slots when something from a saddlebag moves there.</summary>
    private const int KeepFree = 20;

    private StoringPlan()
    {
    }

    public string Id { get; } = Guid.NewGuid().ToString("N")[..12];
    public required Place To { get; init; }
    public IReadOnlyList<Planned> Goes { get; private init; } = [];

    /// <summary>Not needed either, but there is no place for it.</summary>
    public IReadOnlyList<Planned> NoRoom { get; private init; } = [];
    public IReadOnlyList<Planned> Unsure { get; private init; } = [];

    /// <summary>Things from the saddlebag that would go to the bags. Each one makes room for one piece.</summary>
    public IReadOnlyList<Planned> MakesRoom { get; private init; } = [];
    public int Stays { get; private init; }

    /// <summary>What the player's yes did.</summary>
    public Change? Change { get; set; }

    public IEnumerable<Planned> FromChest => [.. Goes, .. NoRoom, .. Unsure];

    /// <param name="judged">The least useful first.</param>
    /// <param name="free">How many free places each part should have in the end, or null to take all that can go.</param>
    public static StoringPlan Create(BagsNow now, Func<Spot, string> nameOf, IReadOnlyList<Judged> judged, Place to, int? free)
    {
        var spare = judged.Where(one => one.Verdict == Verdict.Spare).GroupBy(one => one.From.Place)
            .SelectMany(part => free is { } enough ? part.Take(Math.Max(0, enough - ArmouryPlan.CountFree(now, part.Key))) : part).Select(Describe).ToArray();
        var room = ArmouryPlan.CountFree(now, to);
        var makesRoom = !to.IsSaddlebag() || spare.Length <= room ? [] : now.Stacks
            .Where(stack => stack.Key.Place == to && stack.Value.Kind.Slots.Count == 0 && !stack.Value.IsLocked).OrderBy(stack => stack.Value.Kind.Order).ThenBy(stack => stack.Value.Kind.Id)
            .Take(Math.Min(spare.Length - room, Math.Max(0, ArmouryPlan.CountFree(now, Place.Bags) - KeepFree)))
            .Select(stack => new Planned(nameOf(stack.Key), stack.Key, stack.Value, "makes room in your saddlebag")).ToArray();
        var fits = room + makesRoom.Length;
        return new()
        {
            To = to, Goes = [.. spare.Take(fits)], NoRoom = [.. spare.Skip(fits)], MakesRoom = makesRoom,
            Unsure = [.. judged.Where(one => one.Verdict == Verdict.Unsure).Select(Describe)], Stays = judged.Count(one => one.Verdict == Verdict.Needed),
        };

        Planned Describe(Judged one) => new(nameOf(one.From), one.From, one.Item, one.Reason, one.Detail);
    }

    /// <summary>Why this can't be moved, or null. The player can leave out what they want, and add what is unsure.</summary>
    public string? FindProblem(BagsNow now, IReadOnlyCollection<string> ids)
    {
        if (Change is not null)
            return "You did this one already.";
        if (now.NotNow is { } reason)
            return reason;
        if (now.IsInDuty && To.IsSaddlebag())
            return "Your saddlebag stays shut inside a duty. Try again when you're out.";
        var chosen = FromChest.Where(one => ids.Contains(one.Id)).ToArray();
        var makesRoom = MakesRoom.Where(one => ids.Contains(one.Id)).ToArray();
        if (chosen.Length + makesRoom.Length != ids.Count)
            return "That isn't on this plan.";
        if (chosen.Concat(makesRoom).Any(one => now[one.From]?.IsStill(one.Item) != true))
            return "Your bags changed since this plan. Ask for a new one.";
        var free = ArmouryPlan.CountFree(now, To);
        return chosen.Length > free + makesRoom.Length ? $"Only {free + makesRoom.Length} fit in there. Leave something else out first." : null;
    }

    private static readonly JsonObject Gone = new() { ["problem"] = "This is too long ago. Ask for a new plan." };

    /// <summary>Plans end with the game, but what the player said yes to is still there.</summary>
    private static JsonObject DescribeGone(Organizer organizer, string id) =>
        organizer.FindChangeOf(id) is { } change ? new JsonObject { ["change"] = change.Id } : Gone.DeepClone().AsObject();

    /// <returns>What the card shows. Null when no character is in the world.</returns>
    public static async Task<JsonObject?> DescribeAsync(Organizer organizer, string id, CancellationToken ct)
    {
        if (organizer.FindPlan(id) is not { } plan)
            return DescribeGone(organizer, id);
        if (await organizer.LookAsync(ct).ConfigureAwait(false) is not { } look)
            return null;
        var now = look.Now;
        JsonObject?[] groups =
        [
            Group("goes", plan.Goes), Group("noRoom", plan.NoRoom), Group("unsure", plan.Unsure), Group("makesRoom", plan.MakesRoom),
            plan.Stays > 0 ? new JsonObject { ["kind"] = "stays", ["count"] = plan.Stays } : null,
        ];
        return ItemTools.Tidy(new JsonObject
        {
            ["id"] = plan.Id,
            ["to"] = Name(plan.To),
            ["free"] = ArmouryPlan.CountFree(now, plan.To),
            ["groups"] = new JsonArray([.. groups.OfType<JsonObject>()]),
            ["problem"] = plan.Change is null ? plan.FindProblem(now, []) : null,
            ["change"] = plan.Change?.Id,
        });

        JsonObject? Group(string kind, IReadOnlyList<Planned> items) => items.Count == 0 ? null : new JsonObject
        {
            ["kind"] = kind,
            ["items"] = new JsonArray([.. items.Select(one => ItemTools.Tidy(new JsonObject
            {
                ["id"] = one.Id,
                ["name"] = one.Item.Kind.Name,
                ["hq"] = one.Item.IsHighQuality ? true : null,
                ["amount"] = one.Item.Quantity > 1 ? one.Item.Quantity : null,
                ["picture"] = $"/game/icon/{one.Item.Kind.Icon}.png",
                ["itemLevel"] = one.Item.Kind.Slots.Count > 0 ? one.Item.Kind.ItemLevel : null,
                ["from"] = Name(one.From.Place),
                ["reason"] = one.Reason,
                ["detail"] = one.Detail,
                ["sets"] = now.SetsWith(one.Item).ToArray() is { Length: > 0 } sets ? new JsonArray([.. sets.Select(set => JsonValue.Create(set))]) : null,
            }))]),
        };
    }

    /// <summary>Only the player's button gets here, with what is lit on the card.</summary>
    /// <returns>Null when no character is in the world.</returns>
    public static async Task<JsonObject?> MoveAsync(Organizer organizer, string id, IReadOnlyList<string>? ids, CancellationToken ct)
    {
        if (organizer.FindPlan(id) is not { } plan)
            return DescribeGone(organizer, id);
        if (ids is null || ids.Count == 0)
            return new JsonObject { ["problem"] = "Nothing is picked, so nothing moved." };
        if (await organizer.StoreAsync(plan, [.. ids.Distinct()], ct).ConfigureAwait(false) is not { } done)
            return null;
        return ItemTools.Tidy(plan.Change is null ? new JsonObject { ["problem"] = done.Stopped ?? "Nothing had to move." } : new JsonObject { ["change"] = plan.Change.Id, ["stopped"] = done.Stopped });
    }

    private static string Name(Place place) => place.Describe().Replace("armoury chest, ", "", StringComparison.Ordinal) is var name ? char.ToUpperInvariant(name[0]) + name[1..] : "";
}
