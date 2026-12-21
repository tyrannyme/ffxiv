using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Inventory;

namespace AgentXiv.Game.Looks;

/// <summary>
/// Outfits. The AI looks at the icons of what the player owns and picks, and our code checks that they can wear it. Trying it on
/// is a button on the card that only the player can press.
/// </summary>
public sealed class StylistTools(GameFiles files, Organizer organizer)
{
    private static readonly Dictionary<string, Place> Parts = new()
    {
        ["head"] = Place.Head, ["body"] = Place.Body, ["hands"] = Place.Hands, ["legs"] = Place.Legs, ["feet"] = Place.Feet, ["ears"] = Place.Ears,
        ["neck"] = Place.Neck, ["wrists"] = Place.Wrists, ["ring"] = Place.Rings, ["main_hand"] = Place.MainHand, ["off_hand"] = Place.OffHand,
    };

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "ingame_look_at_clothes",
            "One picture of everything the player owns for one part of the body, as numbered icons, with the name and the place of each: glamour dresser, armoire, retainers, bags and what they wear. " +
            "It has only what they can wear as their job. For an outfit call it for every part you need at the same time, and choose by what you see, not by the names. " +
            "The color behind an icon is how rare the item is, and isn't part of the look. You see a picture only while you write this answer.",
            Schema.Object(
                Schema.Choice("part", null, [.. Parts.Keys]).Required(),
                Schema.List("words", "Only names that contain one of these, such as robe or witch. Leave it out to see everything they own.", new JsonObject { ["type"] = "string" }),
                Schema.Flag("notOwned", "Shows clothes of the whole game that they don't have. Needs words. For the one piece that would make the look when they own nothing close."),
                Schema.Text("job", "Another job than the one they are now, by its three letters."),
                Schema.Integer("page", "The next ones, when there are more than fit in one picture."))
            , LookAsync),

        new Tool("game", "ingame_make_outfit",
            "Puts an outfit together and checks it: one piece for each part, exact names, and dyes. Returns its `card`, which shows the player every piece, where it is and what they need for the dyes, and has a button that shows it on their character. " +
            "It changes nothing in the game. Parts that you leave out stay as they look now. Call it again to change a piece.",
            Schema.Object(
                Schema.List("pieces", "Up to twelve.", Schema.Object(
                    Schema.Text("item", "The full name.").Required(),
                    Schema.Text("dye", "A dye by its name in the game, such as Soot Black. Leave it out for the colors you saw."),
                    Schema.Text("secondDye", "For the second color of an item that takes two dyes."))).Required()),
            MakeAsync),
    ];

    private async Task<ToolResult> LookAsync(JsonObject arguments, CancellationToken ct)
    {
        var part = arguments.Need("part");
        if (!Parts.TryGetValue(part, out var place))
            throw new InvalidOperationException($"The parts are {string.Join(", ", Parts.Keys)}.");
        if (await organizer.LookAsync(ct).ConfigureAwait(false) is not { Now: var now })
            return LiveGame.NoCharacter;
        var job = arguments.Text("job") is { } asked ? organizer.FindJob(asked) ?? throw new InvalidOperationException($"There is no job called {asked}.") : now.Wearer.Job;
        var words = (arguments["words"] as JsonArray ?? []).Select(word => word?.ToString().Trim() ?? "").Where(word => word.Length > 0).ToArray();
        var kept = Kept.From(now, await organizer.ReadStorageAsync(ct).ConfigureAwait(false));
        var worn = now.Stacks.Where(one => one.Key.Place == Place.Worn).Select(one => one.Value.Kind.Id).ToHashSet();

        IEnumerable<uint> candidates = [.. kept.Items.Keys, .. worn];
        var isElsewhere = arguments.Flag("notOwned");
        if (isElsewhere)
        {
            if (words.Length == 0)
                throw new InvalidOperationException("Give words to look for. The game has thousands of clothes.");
            var owned = candidates.ToHashSet();
            candidates = files.FindClothes(words).Where(id => !owned.Contains(id));
        }

        var found = candidates.Distinct().Select(organizer.FindKind).OfType<ItemKind>()
            .Where(kind => kind.Armoury == place && kind.Jobs.Contains(job.Id) && kind.EquipLevel <= now.LevelOf(job.Id))
            .Where(kind => words.Length == 0 || words.Any(word => kind.Name.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .OrderByDescending(kind => kind.EquipLevel).ThenBy(kind => kind.Id).ToArray();
        var refused = await organizer.FindUnwearableAsync(found, job, ct).ConfigureAwait(false);
        found = [.. found.Where(kind => !refused.Contains(kind.Id))];
        var pages = Math.Max(1, (found.Length + PictureSheet.Most - 1) / PictureSheet.Most);
        var page = Math.Clamp(arguments.Integer("page", 1, 1, 100), 1, pages);
        var shown = found.Skip((page - 1) * PictureSheet.Most).Take(PictureSheet.Most).ToArray();

        var text = new StringBuilder();
        var what = $"{(isElsewhere ? "in the game that they don't have" : "that they own")}, for {part.Replace('_', ' ')} as {job.Short}{(words.Length > 0 ? $", with {string.Join(" or ", words)} in the name" : "")}";
        if (shown.Length == 0)
        {
            text.Append(CultureInfo.InvariantCulture, $"Nothing {what}.");
        }
        else
        {
            text.Append(CultureInfo.InvariantCulture, $"{found.Length} {what}.{(pages > 1 ? $" This is page {page} of {pages}." : "")} The picture has {Math.Min(PictureSheet.Columns, shown.Length)} in a row, numbered as here:\n");
            foreach (var (index, kind) in shown.Index())
                text.Append(CultureInfo.InvariantCulture, $"{index + 1}. {kind.Name}{(isElsewhere ? "" : $", {Where(kind.Id, kept, worn)}")}{DescribeDyes(kind)}{DescribeBlocks(kind)}\n");
        }

        if (!isElsewhere)
            text.Append(CultureInfo.InvariantCulture, $"\n{kept.Unseen}");
        return shown.Length == 0 ? text.ToString() : new ToolResult(text.ToString(), PictureSheet.Draw([.. shown.Select(kind => files.ReadIcon(kind.Icon))]), "image/png", IsPictureForPlayer: false);
    }

    private async Task<ToolResult> MakeAsync(JsonObject arguments, CancellationToken ct)
    {
        if (await organizer.LookAsync(ct).ConfigureAwait(false) is not { Now: var now })
            return LiveGame.NoCharacter;
        List<string> problems = [];
        List<(ItemKind Kind, OutfitPiece Piece)> pieces = [];
        foreach (var wanted in (arguments["pieces"] as JsonArray ?? []).OfType<JsonObject>())
        {
            var name = wanted.Need("item");
            if (files.FindItem(name) is not { } item || organizer.FindKind(item.Id) is not { Armoury: { } place } kind || !Parts.ContainsValue(place))
            {
                problems.Add($"There are no clothes called {name}. Copy the full name from ingame_look_at_clothes.");
                continue;
            }

            var dyes = new[] { wanted.Text("dye"), wanted.Text("secondDye") }.Select(dye => dye is null ? null : FindDye(dye, problems)).ToArray();
            if (dyes.Count(dye => dye is not null) > kind.Dyes || (dyes[1] is not null && kind.Dyes < 2))
                problems.Add($"{kind.Name} takes {(kind.Dyes == 0 ? "no dye" : "only one dye")}.");
            pieces.Add((kind, new(kind.Id, dyes[0]?.Id ?? 0, dyes[1]?.Id ?? 0)));
        }

        if (pieces.Count is 0 or > OutfitPiece.Most && problems.Count == 0)
            problems.Add($"An outfit has one to {OutfitPiece.Most} pieces.");
        foreach (var same in pieces.GroupBy(piece => piece.Kind.Armoury).Where(same => same.Count() > (same.Key == Place.Rings ? 2 : 1)))
            problems.Add($"Choose one of {string.Join(" and ", same.Select(piece => piece.Kind.Name))}. They go on the same part.");
        foreach (var (kind, _) in pieces)
        {
            foreach (var other in pieces.Where(other => other.Kind.Slots.Any(kind.Blocks.Contains)))
                problems.Add($"{kind.Name} covers the {Outfit.SlotNames[other.Kind.Slots[0]]}, so {other.Kind.Name} can't be worn with it.");
        }

        var refused = await organizer.FindUnwearableAsync([.. pieces.Select(piece => piece.Kind)], now.Wearer.Job, ct).ConfigureAwait(false);
        problems.AddRange(pieces.Where(piece => refused.Contains(piece.Kind.Id)).Select(piece => $"They can't wear {piece.Kind.Name} as {now.Wearer.Job.Short}."));
        if (problems.Count > 0)
            throw new InvalidOperationException(string.Join(" ", problems));

        var kept = Kept.From(now, await organizer.ReadStorageAsync(ct).ConfigureAwait(false));
        var worn = now.Stacks.Where(one => one.Key.Place == Place.Worn).Select(one => one.Value.Kind.Id).ToHashSet();
        var missing = pieces.Where(piece => !worn.Contains(piece.Kind.Id) && !kept.Items.ContainsKey(piece.Kind.Id)).Select(piece => piece.Kind.Name).ToArray();
        var covered = pieces.SelectMany(piece => piece.Kind.Slots.Concat(piece.Kind.Blocks)).ToHashSet();
        var open = new[] { 2, 3, 4, 6, 7 }.Where(slot => !covered.Contains(slot)).Select(slot => Outfit.SlotNames[slot]).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["card"] = $"/outfit/{OutfitPiece.Write(pieces.Select(piece => piece.Piece))}",
            ["theyDontHave"] = missing.Length > 0 ? new JsonArray([.. missing.Select(name => JsonValue.Create(name))]) : null,
            ["stayAsTheyLookNow"] = open.Length > 0 ? new JsonArray([.. open.Select(name => JsonValue.Create(name))]) : null,
            ["next"] = "End your answer with the card as a link on a line of its own, named after the look.",
        }).ToJsonString();
    }

    private Dye? FindDye(string name, List<string> problems)
    {
        if (files.Dyes.FirstOrDefault(dye => dye.Name.Equals(name.Replace(" Dye", "", StringComparison.OrdinalIgnoreCase), StringComparison.OrdinalIgnoreCase)) is { } found)
            return found;
        var words = name.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        var close = files.Dyes.Where(dye => words.Any(word => dye.Name.Contains(word, StringComparison.OrdinalIgnoreCase))).Select(dye => dye.Name).ToArray();
        problems.Add($"There is no dye called {name}. {(close.Length > 0 ? "Close ones" : "The dyes")}: {string.Join(", ", close.Length > 0 ? close : files.Dyes.Select(dye => dye.Name))}.");
        return null;
    }

    /// <summary>"in the glamour dresser", or null when they don't have it.</summary>
    internal static string? Where(uint item, Kept kept, IReadOnlySet<uint> worn) => worn.Contains(item) ? "worn now" : kept.Items.GetValueOrDefault(item);

    private static string DescribeDyes(ItemKind kind) => kind.Dyes switch { 0 => "", 1 => ", 1 dye", _ => $", {kind.Dyes} dyes" };

    private static string DescribeBlocks(ItemKind kind) => kind.Blocks.Where(Outfit.SlotNames.ContainsKey).Select(slot => Outfit.SlotNames[slot]).ToArray() is { Length: > 0 } blocked ? $", covers {string.Join(" and ", blocked)}" : "";
}
