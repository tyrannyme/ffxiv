using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Inventory;

namespace AgentXiv.Game;

/// <summary>What the player has and doesn't wear: where it is, and the stats they put on it.</summary>
/// <param name="Unseen">What to say about the places that nobody looked in.</param>
public sealed record Kept(IReadOnlyDictionary<uint, string> Items, string Unseen)
{
    private const string Elsewhere = "Their retainers and glamour dresser weren't looked at.";

    /// <param name="now">Null when the bags can't be read.</param>
    /// <param name="storage">What lies elsewhere, or null when nobody looked there.</param>
    public static Kept From(BagsNow? now, Storage? storage = null)
    {
        var kept = From(now);
        if (storage is null)
            return kept;
        var places = storage.Without(now).ToArray();
        var elsewhere = places.SelectMany(place => place.Items.Select(item => (item.Kind.Id, Where: $"{(place.In == StoredIn.Retainer ? "with" : "in")} {place.Name}{(item.Role is null ? "" : $", {item.Role}")}")));
        var isKnown = places.Any(place => place.In == StoredIn.Saddlebag);
        var unknown = isKnown || now?.Sizes.ContainsKey(Place.Saddlebag) == true ? storage.Unknown : [.. storage.Unknown, "the saddlebag, until they open it once"];
        return new(
            kept.Items.Select(one => (Id: one.Key, Where: one.Value)).Concat(elsewhere).GroupBy(one => one.Id).ToDictionary(same => same.Key, same => string.Join(" and ", same.Select(one => one.Where).Distinct())),
            $"{(now is null ? "Nobody looked in their bags and armoury chest." : "Their bags and armoury chest were looked at.")}"
            + (places.Length > 0 ? $" Known {Storage.Age}: {string.Join("; ", places.Select(place => place.Name))}." : "")
            + (unknown.Count > 0 ? $" Can't be seen: {string.Join("; ", unknown)}. Don't say that they don't have an item: say where it wasn't, and what they can open once to know." : ""));
    }

    private static Kept From(BagsNow? now)
    {
        if (now is null)
            return new(new Dictionary<uint, string>(), $"Nobody looked in the saddlebag. {Elsewhere} Don't say that they don't have an item: say where you looked, and that the saddlebag is missing.");

        var items = now.Stacks.Where(one => one.Key.Place != Place.Worn).OrderBy(one => one.Key.Place).ThenBy(one => one.Key.Index).GroupBy(one => one.Value.Kind.Id)
            .ToDictionary(same => same.Key, same => string.Join(" and ", same.Select(one => Describe(one.Key.Place, one.Value)).Distinct()));
        var isClosed = !now.Sizes.ContainsKey(Place.Saddlebag) || (now.HasSecondSaddlebag && !now.Sizes.ContainsKey(Place.SecondSaddlebag));
        return new(items, isClosed
            ? $"The saddlebag can't be seen until the player opens it once after logging in. {Elsewhere} Don't say that they don't have an item: say that it may be in the saddlebag, and that they can open it once and ask again."
            : $"Their bags, armoury chest and saddlebag were all looked at. {Elsewhere}");
    }

    private static string Describe(Place place, Stack stack) =>
        $"in the {(place.IsArmoury() ? "armoury chest" : place.Describe())}{(stack.ChosenStats.Length > 0 ? $", with {stack.ChosenStats}" : "")}";
}
