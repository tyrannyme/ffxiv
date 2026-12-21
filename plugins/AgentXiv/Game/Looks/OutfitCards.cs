using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game.Inventory;

namespace AgentXiv.Game.Looks;

/// <summary>The card of an outfit in an answer. The AI chose the pieces, and everything the card says about them is from the game.</summary>
public sealed class OutfitCards(GameFiles files, ILiveGame? game)
{
    private const string NoOutfit = "The game has no such outfit.";
    private const string NoGame = "Your game is still busy loading. Try again in a moment.";

    /// <summary>Worn slots, from top to bottom as somebody looks at a person.</summary>
    private static readonly int[] Order = [2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 0, 1];

    public async Task<JsonObject> DescribeAsync(string code, CancellationToken ct)
    {
        if (OutfitPiece.Read(code) is not { } pieces || pieces.Any(piece => files.FindItem(piece.Item) is null))
            return new JsonObject { ["problem"] = NoOutfit };

        var now = game?.Organizer is { } organizer && await organizer.LookAsync(ct).ConfigureAwait(false) is { } look ? look.Now : null;
        var storage = now is null ? null : await game!.Organizer!.ReadStorageAsync(ct).ConfigureAwait(false);
        var kept = Kept.From(now, storage);
        var worn = now?.Stacks.Where(one => one.Key.Place == Place.Worn).Select(one => one.Value.Kind.Id).ToHashSet() ?? [];
        var dyes = pieces.SelectMany(piece => new[] { piece.First, piece.Second }).Select(Find).OfType<Dye>().ToArray();

        return ItemTools.Tidy(new JsonObject
        {
            ["pieces"] = new JsonArray([.. pieces.Select(piece => (Piece: piece, Item: files.FindItem(piece.Item)!, Slot: files.FindGear(piece.Item)?.Slots.FirstOrDefault() ?? 0))
                .OrderBy(piece => Array.IndexOf(Order, piece.Slot)).Select(piece => ItemTools.Tidy(new JsonObject
                {
                    ["id"] = piece.Item.Id,
                    ["name"] = piece.Item.Name,
                    ["picture"] = $"/game/icon/{piece.Item.Icon}.png",
                    // Without the game nobody knows whether they have it.
                    ["where"] = now is null ? null : StylistTools.Where(piece.Item.Id, kept, worn),
                    ["isMissing"] = now is not null && StylistTools.Where(piece.Item.Id, kept, worn) is null ? true : null,
                    ["dyes"] = new[] { piece.Piece.First, piece.Piece.Second }.Select(Find).OfType<Dye>().ToArray() is { Length: > 0 } own
                        ? new JsonArray([.. own.Select(dye => new JsonObject { ["name"] = dye.Name, ["color"] = $"#{dye.Color:x6}" })]) : null,
                }))]),
            ["dyes"] = dyes.Length > 0 ? new JsonArray([.. dyes.Where(dye => dye.Items.Count > 0).GroupBy(dye => dye.Items[0]).Select(same => ItemTools.Tidy(new JsonObject
            {
                ["name"] = files.FindItem(same.Key)?.Name,
                ["picture"] = files.FindItem(same.Key) is { } bottle ? $"/game/icon/{bottle.Icon}.png" : null,
                ["amount"] = same.Count(),
                ["have"] = now is null ? null : Count(same.First().Items),
            }))]) : null,
        });

        long Count(IReadOnlyList<uint> items) => now!.Stacks.Values.Where(stack => items.Contains(stack.Kind.Id)).Sum(stack => (long)stack.Quantity)
            + (storage?.Without(now).SelectMany(place => place.Items).Where(item => items.Contains(item.Kind.Id)).Sum(item => item.Amount) ?? 0);
    }

    /// <summary>The player pressed the button. Answers with a problem, or null when the outfit is in the game's fitting window.</summary>
    public async Task<string?> TryOnAsync(string code, CancellationToken ct)
    {
        if (Check(code) is not { } pieces)
            return NoOutfit;
        return game is null ? NoGame : await game.TryOnAsync(pieces, ct).ConfigureAwait(false);
    }

    /// <summary>The player pressed the button. Puts the outfit on the glamour plate they have open, and leaves saving it to them.</summary>
    public async Task<JsonObject> FillPlateAsync(string code, CancellationToken ct)
    {
        if (Check(code) is not { } pieces)
            return new JsonObject { ["problem"] = NoOutfit };
        if (game is null)
            return new JsonObject { ["problem"] = NoGame };

        List<PlatePiece> places = [];
        foreach (var piece in pieces)
        {
            // The second ring goes on the other hand.
            if (files.FindGear(piece.Item)!.Slots.Select(PlatePiece.FindSlot).Where(slot => places.All(other => other.Slot != slot)).Cast<int?>().FirstOrDefault() is not { } free || free >= PlatePiece.Slots)
                return new JsonObject { ["problem"] = NoOutfit };
            places.Add(new(free, piece.Item, files.FindItem(piece.Item)!.Name, [Find(piece.First), Find(piece.Second)]));
        }

        var result = await game.FillPlateAsync(places, ct).ConfigureAwait(false);
        return result.Problem is { } problem ? new JsonObject { ["problem"] = problem }
            : new JsonObject { ["filled"] = true, ["notes"] = new JsonArray([.. result.Notes.Select(note => JsonValue.Create(note))]) };
    }

    /// <summary>What goes to the game are numbers of clothes and dyes from its own files. Null for anything else.</summary>
    private IReadOnlyList<OutfitPiece>? Check(string code) =>
        OutfitPiece.Read(code) is { } pieces && pieces.All(piece => files.FindGear(piece.Item) is not null && files.FindItem(piece.Item) is not null
            && new[] { piece.First, piece.Second }.All(dye => dye == 0 || Find(dye) is not null)) ? pieces : null;

    private Dye? Find(uint id) => files.Dyes.FirstOrDefault(dye => dye.Id == id);
}
