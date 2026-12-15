using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <summary>What the page needs to draw the bags before and after a change, with the button that puts it back.</summary>
public static class ChangeCard
{
    /// <summary>The saddlebag's window, and the biggest size of the bags', show two blocks of five next to each other.</summary>
    private const int Wide = BagsNow.RowSize * 2;
    private const int BlockRows = BagsNow.PageSize / BagsNow.RowSize;

    private static readonly JsonObject Gone = new() { ["problem"] = "This is too long ago to show or to put back." };

    /// <returns>Null when no character is in the world.</returns>
    public static async Task<JsonObject?> DescribeAsync(Organizer organizer, string id, CancellationToken ct)
    {
        if (organizer.FindChange(id) is not { } change)
            return Gone.DeepClone().AsObject();
        if (await organizer.FindWayBackAsync(change, ct).ConfigureAwait(false) is not { } way)
            return null;

        var pages = new List<(string Key, JsonObject Page)>();
        var touched = change.Before.Stacks.Keys.Select(start => (Start: start, change.FindEnd(start).End)).Where(one => one.Start != one.End)
            .SelectMany(one => new[] { one.Start.Place, one.End.Place }).Append(Place.Bags).ToHashSet();
        foreach (var place in change.Before.Sizes.Keys.Where(touched.Contains).Order())
        {
            foreach (var key in change.Before.SpotsOf(place).Select(spot => InventoryTools.DescribePage(spot, change.Before.Layout)).Distinct())
                pages.Add((key, DescribePage(change.Before, place, key)));
        }

        return ItemTools.Tidy(new JsonObject
        {
            ["id"] = change.Id,
            ["pages"] = new JsonArray([.. pages.Select(page => page.Page)]),
            ["items"] = new JsonArray([.. change.Before.Stacks.Where(stack => touched.Contains(stack.Key.Place)).OrderBy(stack => stack.Key, Planner.BySpot).Select(stack =>
            {
                var (end, joined) = change.FindEnd(stack.Key);
                return ItemTools.Tidy(new JsonObject
                {
                    ["name"] = stack.Value.Kind.Name,
                    ["picture"] = $"/game/icon/{stack.Value.Kind.Icon}.png",
                    ["hq"] = stack.Value.IsHighQuality ? true : null,
                    ["before"] = Locate(stack.Key, stack.Value.Quantity),
                    ["after"] = Locate(end, change.After[end]?.Quantity ?? stack.Value.Quantity),
                    ["joined"] = joined ? true : null,
                    ["madeRoom"] = !joined && end != stack.Key && change.Asked?.Contains(stack.Key) == false ? true : null,
                });
            })]),
            ["moves"] = change.Moves,
            ["joined"] = change.Joined,
            ["stopped"] = change.Stopped,
            ["leftOut"] = List(change.LeftOut),
            ["putBack"] = ItemTools.Tidy(new JsonObject
            {
                ["count"] = way.Problem is null ? way.Goals.Count : 0,
                ["stays"] = List(way.Stays),
                ["problem"] = way.Problem,
                ["done"] = change.IsPutBack ? true : null,
            }),
        });

        JsonObject Locate(Spot spot, int amount)
        {
            var (x, y) = Show(spot, change.Before.Layout);
            return new JsonObject
            {
                ["page"] = pages.FindIndex(page => page.Key == InventoryTools.DescribePage(spot, change.Before.Layout)), ["x"] = x, ["y"] = y, ["amount"] = amount,
            };
        }
    }

    /// <summary>Only the player's button gets here.</summary>
    /// <returns>Null when no character is in the world.</returns>
    public static async Task<JsonObject?> PutBackAsync(Organizer organizer, string id, CancellationToken ct)
    {
        if (organizer.FindChange(id) is not { } change)
            return Gone.DeepClone().AsObject();
        return await organizer.PutBackAsync(change, ct).ConfigureAwait(false) is { } done
            ? ItemTools.Tidy(new JsonObject { ["returned"] = done.Returned, ["stays"] = List(done.Stays), ["stopped"] = done.Stopped })
            : null;
    }

    private static JsonObject DescribePage(BagsNow now, Place place, string key)
    {
        var name = place switch
        {
            Place.Bags when now.Layout is BagLayout.AllAtOnce or BagLayout.Unknown => null,
            Place.Bags => char.ToUpperInvariant(key["bags, ".Length]) + key["bags, ".Length..][1..],
            _ => char.ToUpperInvariant(key[0]) + key[1..],
        };
        var size = now.Sizes[place];
        var (columns, rows) = place switch
        {
            Place.Bags when now.Layout == BagLayout.FourTabs => (BagsNow.RowSize, BlockRows),
            Place.Bags when now.Layout == BagLayout.TwoTabs => (Wide, BlockRows),
            Place.Bags => (Wide, BlockRows * 2),
            Place.Saddlebag or Place.SecondSaddlebag => (Wide, BlockRows),
            _ => (BagsNow.RowSize, (size + BagsNow.RowSize - 1) / BagsNow.RowSize),
        };
        return ItemTools.Tidy(new JsonObject { ["name"] = name, ["columns"] = columns, ["rows"] = rows });
    }

    /// <summary>Column and row of a slot on its page, from 0 at the top left.</summary>
    internal static (int X, int Y) Show(Spot spot, BagLayout layout)
    {
        if (spot.Place != Place.Bags && !spot.Place.IsSaddlebag())
            return (spot.Index % BagsNow.RowSize, spot.Index / BagsNow.RowSize);
        var (block, y, x) = (spot.Index / BagsNow.PageSize, spot.Index % BagsNow.PageSize / BagsNow.RowSize, spot.Index % BagsNow.RowSize);
        if (spot.Place == Place.Bags && layout == BagLayout.FourTabs)
            return (x, y);
        return (x + block % 2 * BagsNow.RowSize, y + (layout != BagLayout.TwoTabs ? block / 2 * BlockRows : 0));
    }

    private static JsonArray? List(IReadOnlyList<(Stack Item, string Reason)> items) => items.Count == 0 ? null
        : new([.. items.Select(item => new JsonObject { ["name"] = item.Item.ToString(), ["reason"] = item.Reason })]);
}
