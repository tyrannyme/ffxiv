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
    public static Kept From(BagsNow? now)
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
