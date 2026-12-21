using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Inventory;

public enum StoredIn { Retainer, Dresser, Armoire, Saddlebag, SecondSaddlebag }

/// <param name="Role">What else there is to say about it: "worn by them", "in the outfit Moon Attire".</param>
public sealed record StoredItem(ItemKind Kind, bool IsHighQuality, long Amount, string? Role = null)
{
    public override string ToString() => $"{Kind.Name}{(IsHighQuality ? " HQ" : "")}{(Amount > 1 ? $" ×{Amount}" : "")}{(Role is null ? "" : $" ({Role})")}";
}

/// <param name="Name">"the retainer Pebble", "the glamour dresser".</param>
public sealed record StoredPlace(StoredIn In, string Name, IReadOnlyList<StoredItem> Items);

/// <summary>
/// What the player keeps where they can't reach it from everywhere. The game remembers it for its own Item Search, as it was when they
/// last opened each place on this computer. It's only for looking: nothing here moves any of it.
/// </summary>
/// <param name="Unknown">Places that they have to open once, with how.</param>
public sealed record Storage(IReadOnlyList<StoredPlace> Places, IReadOnlyList<string> Unknown)
{
    public const string Age = "as they were when the player last opened each on this computer";

    /// <summary>The places that these bags don't show. An open saddlebag is in both, and the bags know it better.</summary>
    public IEnumerable<StoredPlace> Without(BagsNow? now) => Places.Where(place => place.In switch
    {
        StoredIn.Saddlebag => now?.Sizes.ContainsKey(Place.Saddlebag) != true,
        StoredIn.SecondSaddlebag => now?.Sizes.ContainsKey(Place.SecondSaddlebag) != true,
        _ => true,
    });

    /// <summary>How many of each item the retainers have, and which: "12 with the retainer Pebble". What they wear doesn't count.</summary>
    public IReadOnlyDictionary<uint, string> CountOnRetainers() => Places.Where(place => place.In == StoredIn.Retainer)
        .SelectMany(place => place.Items.Where(item => item.Role is null).GroupBy(item => item.Kind.Id).Select(same => (Item: same.Key, Text: $"{same.Sum(one => one.Amount)} with {place.Name}")))
        .GroupBy(one => one.Item).ToDictionary(same => same.Key, same => string.Join(", ", same.Select(one => one.Text)));
}
