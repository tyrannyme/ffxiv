using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// What the AI can do with the bags: look, say what belongs where, and put it back. It only names items that it was shown.
/// Our code chooses every move, and the rules decide which ones are allowed.
/// </summary>
public sealed class InventoryTools(Organizer organizer, IPublishedSets sets)
{
    private const int MostLines = 400;

    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping };

    private static readonly JsonObject Name = new() { ["type"] = "string" };

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "ingame_get_inventory",
            "What the player carries: bags, armoury chest, saddlebags and what they wear, one line for each stack. " +
            "Shows where each is, whether it's on a gear set, who can wear it and whether it can still be sold. " +
            "Each line starts with a short name, such as kt12, that the other inventory tools take. " +
            "For gil, seals, tomestones, MGP or crystals use ingame_get_currency.",
            Schema.Object(
                Schema.Text("nameContains", "Part of an item's name or kind, such as tincture, meal or ring. Looks everywhere, unless a place is given. For a wider group, such as junk, raid things or crafting materials, leave it empty and choose from the whole place."),
                Schema.Choice("place", "bags when neither is given.", "bags", "armoury", "saddlebags", "worn", "everywhere")),
            async (arguments, ct) => await organizer.LookAsync(ct).ConfigureAwait(false) is { } look
                ? Answer(Describe(look.Now, look.NameOf, arguments.Text("nameContains"), arguments.Text("place")), new JsonObject())
                : LiveGame.NoCharacter),

        new Tool("game", "ingame_organize_items",
            "Moves items between and inside the bags, the armoury chest and the saddlebags. It can do nothing else with them. Say which items belong together and where, and it works out the moves. " +
            "Look with ingame_get_inventory first. Put a whole request into one call, because the player gets one button that puts that call back. " +
            "What is worn stays on. Gear only leaves the armoury chest for good reasons, so for that use ingame_plan_armoury first.",
            Schema.Object(
                Schema.List("groups", "Items that belong together, the first one closest to the corner.", Schema.Object(
                    Schema.List("items", "The short names of the items, such as kt12.", Name.DeepClone().AsObject()).Required(),
                    Schema.Choice("to", null, "bags", "armoury", "saddlebag", "second_saddlebag").Required(),
                    Schema.Choice("corner", "For the bags: where the group starts. From there it fills rows of five. any takes free slots anywhere.",
                        "any", "top_left", "top_right", "bottom_left", "bottom_right"),
                    Schema.Integer("tab", "For a corner, when the player's window has tabs: which one."))),
                Schema.Choice("rest", "What happens to everything else in the bags. leave only makes room. tidy sorts it by kind, without gaps, from the top left. Use tidy when the player wants the inventory organized, and leave when they name only some items.", "leave", "tidy").Required(),
                Schema.Flag("joinStacks", "Put started stacks of the same item together. They can't be split again, so only when the player wants that."),
                Schema.Flag("playerAgreed", "true only when the player's last message says yes to a plan or a question about exactly these items.")),
            (arguments, ct) => OrganizeAsync(arguments, new Said(""), ct))
        {
            RunInConversation = (arguments, conversation, ct) => OrganizeAsync(arguments, Hear(conversation, arguments), ct),
        },

        new Tool("game", "ingame_plan_armoury",
            "Says which gear in the armoury chest the player still needs, what is unsure and what can go, each with the reason. It moves nothing. " +
            "Use it to make room, to store weapons they don't need, and when the game says \"Insufficient Armoury Chest space\". " +
            "It knows the published sets for their jobs and ultimates, their gear sets, what is best for each of their jobs at its level, and what they said about an item. " +
            "Show them the plan before anything moves.",
            Schema.Object(
                Schema.Choice("part", "weapons are main hand and off hand. full means the parts that have no free place, for when they only want room.", ["full", .. Parts.Keys]),
                Schema.List("playing", "The ultimates they do now, when they say so, such as UWU, or none when they say they do none. It's remembered until they say something else, so otherwise leave it empty.", Name.DeepClone().AsObject()),
                Schema.Text("newItem", "The short name of what they want to equip, when the game has no room for that.")),
            (arguments, ct) => PlanAsync(arguments, new Said(""), ct))
        {
            RunInConversation = (arguments, conversation, ct) => PlanAsync(arguments, Hear(conversation, arguments), ct),
        },

        new Tool("game", "ingame_note_items",
            "Remembers what the player says about their items, such as \"keep these, they're for TEA\", so they are never asked again. Without items it lists every note.",
            Schema.Object(
                Schema.List("items", "The short names of the items.", Name.DeepClone().AsObject()),
                Schema.Choice("needed", "yes keeps them in the armoury chest, no means they can go, forget removes the note.", "yes", "no", "forget"),
                Schema.Text("note", "What they're for, in a few of the player's words.")),
            NoteAsync),

        new Tool("game", "ingame_put_items_back",
            "Puts back what the last ingame_organize_items moved, as far as it still lies where it was left. The player has a button for it too.",
            Schema.Object(),
            async (_, ct) => organizer.FindChange(null) is not { } change
                ? Answer("There is nothing to put back.", new JsonObject())
                : await organizer.PutBackAsync(change, ct).ConfigureAwait(false) is { } done
                    ? Answer(Describe(done), new JsonObject { ["returned"] = done.Returned })
                    : LiveGame.NoCharacter),

        new Tool("game", "ingame_equip_items",
            "Puts gear on from the bags and the armoury chest, only where the player wears nothing. Without items it takes the best piece for every empty slot, and the soul crystal for a class that has one. " +
            "It never takes anything off and never changes the weapon: it names what is better, and the player changes that. " +
            "Pieces that could still be sold are not put on at first, because wearing one ends that: ask the player about them with ask_question.",
            Schema.Object(
                Schema.List("items", "The short names of the pieces to put on. Leave it out for the best ones.", Name.DeepClone().AsObject()),
                Schema.Text("job", "The job the player wants to be, such as Ninja or NIN, when they name one."),
                Schema.Flag("playerAgreed", "true only when you asked about the pieces that could still be sold, and the player answered that they want to wear them.")),
            (arguments, ct) => EquipAsync(arguments, "", ct))
        {
            RunInConversation = (arguments, conversation, ct) => EquipAsync(arguments, Hear(conversation, arguments).Id, ct),
        },
    ];

    /// <summary>What the model may ask for, and the parts of the armoury chest that it means.</summary>
    private static readonly Dictionary<string, Place[]> Parts = new(StringComparer.OrdinalIgnoreCase)
    {
        ["weapons"] = [Place.MainHand, Place.OffHand], ["head"] = [Place.Head], ["body"] = [Place.Body], ["hands"] = [Place.Hands], ["legs"] = [Place.Legs], ["feet"] = [Place.Feet],
        ["ears"] = [Place.Ears], ["neck"] = [Place.Neck], ["wrists"] = [Place.Wrists], ["rings"] = [Place.Rings], ["soul_crystals"] = [Place.SoulCrystals],
    };

    /// <summary>What the player said last. How many times they said something is part of its number, so that every message has another one.</summary>
    private static Said Hear(JsonArray conversation, JsonObject arguments)
    {
        var messages = conversation.OfType<JsonObject>().Where(item => (string?)item["role"] == "user").ToArray();
        if (messages.Length == 0)
            return new("");
        var text = messages[^1]["content"] is JsonArray parts
            ? string.Join('\n', parts.OfType<JsonObject>().Select(part => part["text"]?.ToString()).OfType<string>()) : messages[^1]["content"]?.ToString() ?? "";
        return new($"{messages.Length} {text}", text, arguments.Flag("playerAgreed"));
    }

    private async Task<ToolResult> OrganizeAsync(JsonObject arguments, Said said, CancellationToken ct)
    {
        var groups = (arguments["groups"] as JsonArray ?? []).OfType<JsonObject>().SelectMany(ReadGroup).ToArray();
        var tidy = arguments.Text("rest") == "tidy";
        if (groups.Length == 0 && !tidy && !arguments.Flag("joinStacks"))
            throw new ArgumentException("Nothing was moved. Say in \"groups\" which items go where, or set \"rest\" to \"tidy\".");
        if (await organizer.LookAsync(ct).ConfigureAwait(false) is not { } before)
            return LiveGame.NoCharacter;
        // Armoury and bags change too often to keep old names, so these are checked again when the moves are planned.
        var done = await organizer.OrganizeAsync([.. groups.SelectMany(group => Split(group, before))], tidy, arguments.Flag("joinStacks"), said, ct).ConfigureAwait(false);
        return done is null ? LiveGame.NoCharacter : Answer(Describe(done, groups, tidy, before.Now), new JsonObject
        {
            ["change"] = done.Change?.Id,
            ["moved"] = done.Change?.Moved.Count() ?? 0,
        });
    }

    private sealed record Asked(IReadOnlyList<string> Items, string To, Corner Corner, int? Tab);

    private static IEnumerable<Asked> ReadGroup(JsonObject group)
    {
        var items = ReadNames(group["items"]);
        var corner = group.Text("corner") switch
        {
            "top_left" => Corner.TopLeft,
            "top_right" => Corner.TopRight,
            "bottom_left" => Corner.BottomLeft,
            "bottom_right" => Corner.BottomRight,
            _ => Corner.None,
        };
        if (items.Length > 0)
            yield return new Asked(items, group.Text("to") ?? "bags", corner, (int?)group.Number("tab"));
    }

    private static string[] ReadNames(JsonNode? names) => [.. (names as JsonArray ?? []).Select(name => name?.ToString().Trim() ?? "").Where(name => name.Length > 0).Distinct()];

    /// <summary>The armoury chest has a part for each kind of gear, so a group for it becomes one for each part.</summary>
    private IEnumerable<(IReadOnlyList<string> Items, Group Where)> Split(Asked group, (BagsNow Now, Func<Spot, string> NameOf) look)
    {
        if (group.To != "armoury")
        {
            var place = group.To switch
            {
                "bags" => Place.Bags,
                "saddlebag" => Place.Saddlebag,
                "second_saddlebag" => Place.SecondSaddlebag,
                var other => throw new ArgumentException($"\"{other}\" is not one of the places."),
            };
            return [(group.Items, new Group([], place, place == Place.Bags ? group.Corner : Corner.None, group.Tab))];
        }

        var kinds = look.Now.Stacks.ToDictionary(stack => look.NameOf(stack.Key), stack => stack.Value.Kind, StringComparer.OrdinalIgnoreCase);
        // What isn't gear still goes along, and the rules say why it can't.
        return group.Items.GroupBy(name => kinds.GetValueOrDefault(name)?.Armoury ?? Place.MainHand)
            .Select(part => ((IReadOnlyList<string>)[.. part], new Group([], part.Key)));
    }

    private static string Describe(Organized done, IReadOnlyList<Asked> groups, bool tidy, BagsNow before)
    {
        var text = new StringBuilder();
        var moved = done.Change?.Moved.Count() ?? 0;
        if (done.Change is null)
            text.AppendLine(done.Stopped is null ? "Nothing had to move: everything is where it should be." : $"Nothing was moved. {done.Stopped}");
        else if (done.Stopped is not null)
            text.AppendLine($"It stopped after {done.Change.Moves} of {done.Planned} moves. {done.Stopped} What was moved until then stays there. Say how far it got and that they can put it back.");
        else
            text.AppendLine($"Done: {Count(moved, "stack")} lie somewhere else now{(done.Change.Joined > 0 ? $", and {Count(done.Change.Joined, "stack")} went onto another one" : "")}.");

        if (done.Stopped is null)
        {
            foreach (var group in groups)
                text.AppendLine($"{string.Join(", ", group.Items)}: {DescribeGoal(group, before.Layout)}.");
            if (tidy)
                text.AppendLine($"Everything else in the bags is sorted by kind, from {DescribeGoal(new Asked([], "bags", Corner.TopLeft, null), before.Layout)}.");
        }

        foreach (var reason in done.LeftOut.GroupBy(item => item.Reason))
            text.AppendLine($"Not moved: {string.Join(", ", reason.Select(item => item.Item))}. Reason: {reason.Key}.");
        if (done.Change is not null)
            text.AppendLine("The player has a button that puts it back.");
        return text.ToString().TrimEnd();
    }

    private static string DescribeGoal(Asked group, BagLayout layout)
    {
        if (group.To != "bags")
            return group.To switch { "saddlebag" => "in the saddlebag", "second_saddlebag" => "in the second saddlebag", _ => "in the armoury chest" };
        if (group.Corner == Corner.None)
            return "in the bags";
        var bottom = group.Corner is Corner.BottomLeft or Corner.BottomRight;
        var corner = group.Corner switch
        {
            Corner.TopLeft => "top left", Corner.TopRight => "top right", Corner.BottomLeft => "bottom left", _ => "bottom right",
        };
        return layout switch
        {
            BagLayout.AllAtOnce => $"the {corner} corner of the inventory window",
            BagLayout.TwoTabs => $"the {corner} corner of tab {Math.Clamp(group.Tab ?? (bottom ? 2 : 1), 1, 2)} of the inventory window",
            BagLayout.FourTabs => $"the {corner} corner of tab {Math.Clamp(group.Tab ?? (bottom ? 4 : 1), 1, 4)} of the inventory window",
            _ => bottom ? "the end of the bags" : "the start of the bags",
        };
    }

    private static string Describe((int Returned, IReadOnlyList<(Stack Item, string Reason)> Stays, string? Stopped) done)
    {
        var text = new StringBuilder($"{Count(done.Returned, "stack")} went back to where they were.");
        if (done.Stopped is not null)
            text.Append($" It ended early: {done.Stopped}");
        foreach (var reason in done.Stays.GroupBy(item => item.Reason))
            text.Append($"\nNot put back: {string.Join(", ", reason.Select(item => item.Item))}. Reason: {reason.Key}.");
        return text.ToString();
    }

    private async Task<ToolResult> PlanAsync(JsonObject arguments, Said said, CancellationToken ct)
    {
        if (ReadNames(arguments["playing"]) is { Length: > 0 } names)
            organizer.Notes.SavePlaying([.. names.Where(name => !name.Equals("none", StringComparison.OrdinalIgnoreCase)).Select(name => FindFight(name).Short).Distinct()]);
        if (await organizer.LookAsync(ct).ConfigureAwait(false) is not { } look)
            return LiveGame.NoCharacter;
        var (now, nameOf) = look;

        var next = arguments.Text("newItem") is not { } newItem ? null
            : now.Stacks.Where(stack => nameOf(stack.Key).Equals(newItem, StringComparison.OrdinalIgnoreCase)).Select(stack => stack.Value).FirstOrDefault()
                ?? throw new ArgumentException($"{newItem} isn't in the bags, or changed since you looked. Look at the inventory again.");
        var off = next is null ? [] : ArmouryPlan.FindWhatComesOff(now, next.Kind).ToArray();
        var part = arguments.Text("part") is { } named and not "full" ? named : null;
        var parts = part is not null ? Parts.TryGetValue(part, out var asked) ? asked : throw new ArgumentException($"\"{part}\" is not a part of the armoury chest.")
            : next is not null ? [.. off.Select(item => item.Kind.Armoury).OfType<Place>().Distinct().Where(place => ArmouryPlan.CountFree(now, place) < off.Count(item => item.Kind.Armoury == place))]
            : ArmouryPlan.Parts(now).Where(place => ArmouryPlan.CountFree(now, place) == 0).ToArray();

        var text = new StringBuilder();
        text.AppendLine($"Armoury chest: {string.Join(", ", ArmouryPlan.Parts(now).Select(place => $"{DescribePart(place)} {now.Sizes[place] - ArmouryPlan.CountFree(now, place)}/{now.Sizes[place]}"))}.");
        if (next is not null)
        {
            text.AppendLine(off.Length == 0 ? $"As {now.Wearer.Job.Name}, nothing else comes off for {next.Kind.Name}: it changes places with what is in its slot now, so a full armoury chest isn't in the way. It can have been when they were another job."
                : $"For {next.Kind.Name} the game takes off {string.Join(", ", off.Select(item => $"{item.Kind.Name} ({DescribePart(item.Kind.Armoury!.Value)})"))}, and each needs a free place in its own part. The old piece in the same slot doesn't: the two change places.");
            if (parts.Length == 0)
                text.AppendLine("There is room for all of that now, so the player can try again.");
        }
        else if (parts.Contains(Place.SoulCrystals) || part is null && parts.Length > 0)
        {
            text.AppendLine("When a weapon makes the player another job, the game also takes off what that job can't wear, the soul crystal first, and each piece needs a free place in its own part. So a full main hand is never why it refuses a weapon.");
        }

        if (parts.Length == 0)
            return Answer(text.Append(next is null ? "No part is full. Name a part to see what could leave it." : "").ToString().TrimEnd(), new JsonObject());

        var (playing, since) = organizer.Notes.Playing;
        var fights = sets.Fights.Where(fight => playing.Contains(fight.Short)).ToArray();
        var wanted = await Wanted.ReadAsync(sets, ArmouryPlan.FindJobs(now, parts), since is null ? null : fights, ct).ConfigureAwait(false);
        var judged = ArmouryPlan.Judge(now, parts, organizer.Notes, wanted);
        organizer.Show(judged.Select(one => nameOf(one.From)), said);

        text.AppendLine(fights.Length > 0 ? $"What they do now: {string.Join(", ", fights.Select(fight => fight.Short))}, as they said on {since:d MMMM}. They can change that any time."
            : since is not null ? $"They said on {since:d MMMM} that they do no ultimate now."
            : "They haven't said which ultimates they do now, so old weapons count as unsure. If any are listed below, ask them that first, and then call this again with playing.");
        foreach (var verdict in judged.GroupBy(one => one.Verdict).OrderByDescending(group => group.Key))
        {
            text.AppendLine($"\n{verdict.Key switch { Verdict.Spare => "Can go, the least useful first", Verdict.Unsure => "Unsure, so it stays unless they say otherwise", _ => "Stays" }} ({verdict.Count()}):");
            foreach (var one in verdict.Take(MostLines))
                text.AppendLine($"{nameOf(one.From)} {DescribeBriefly(one.Item)}: {one.Reason}");
        }

        text.AppendLine($"\n{DescribeSaddlebags(now)} Free in the bags: {ArmouryPlan.CountFree(now, Place.Bags)}.");
        if (judged.All(one => one.Verdict == Verdict.Needed))
            text.Append("Everything here is needed, so nothing should move. Say so, and why. They can still name something themselves.");
        else
            text.Append($"""
                Nothing has moved. When they only want room, {ArmouryPlan.RoomToBreathe} free places in a part are enough. When they want to store everything they don't need, take all that can go.
                First show the plan: what goes and what stays, grouped by short reasons, so a wrong guess is easy to spot, and the names of what is unsure. Use only the place they named: when not all of it fits, take the first ones and say how many are left. Then ask once with ask_question, for all of it together.
                After a yes, call ingame_organize_items with playerAgreed. If they correct something, save it with ingame_note_items.
                What goes into a saddlebag can't be reached inside a duty, and a gear set doesn't find it there: say that they have to take it out before they go in.
                """);
        return Answer(text.ToString(), new JsonObject());
    }

    private Fight FindFight(string name) => sets.Fights.FirstOrDefault(fight => fight.Short.Equals(name, StringComparison.OrdinalIgnoreCase) || fight.Name.Contains(name, StringComparison.OrdinalIgnoreCase) || name.Contains(fight.Name, StringComparison.OrdinalIgnoreCase))
        ?? throw new ArgumentException($"There is no ultimate \"{name}\". These are known: {string.Join(", ", sets.Fights.Select(fight => $"{fight.Short} ({fight.Name})"))}.");

    private static string DescribePart(Place place) => place.Describe().Replace("armoury chest, ", "", StringComparison.Ordinal);

    private static string DescribeBriefly(Stack item) => $"{item} i{item.Kind.ItemLevel} lv{item.Kind.EquipLevel} {item.Kind.Wearers}{(item.Kind.Renown is { } renown ? $", {renown}" : "")}{(item.ChosenStats.Length > 0 ? $", {item.ChosenStats}" : "")}";

    private static string DescribeSaddlebags(BagsNow now)
    {
        var known = new[] { Place.Saddlebag, Place.SecondSaddlebag }.Where(now.Sizes.ContainsKey).Select(place => $"{ArmouryPlan.CountFree(now, place)} in the {place.Describe()}").ToArray();
        return known.Length > 0 ? $"Free: {string.Join(", ", known)}." : "The saddlebag is unknown until the player opens it once: ask them to, before anything goes there.";
    }

    private async Task<ToolResult> NoteAsync(JsonObject arguments, CancellationToken ct)
    {
        var names = ReadNames(arguments["items"]);
        if (names.Length > 0)
        {
            if (await organizer.FindKindsAsync(names, ct).ConfigureAwait(false) is not { } kinds)
                return LiveGame.NoCharacter;
            if (arguments.Text("needed") == "forget")
                organizer.Notes.Forget(kinds);
            else
                organizer.Notes.Save(kinds, arguments.Text("needed") != "no", arguments.Text("note") ?? "");
        }

        var notes = organizer.Notes.All;
        var (playing, since) = organizer.Notes.Playing;
        return Answer(string.Join('\n', notes.Select(note => $"{note.Name}: {(note.IsNeeded ? "stays in the armoury chest" : "can go")}{(note.Text.Length > 0 ? $", \"{note.Text}\"" : "")}")
            .Prepend(notes.Count == 0 ? "There are no notes on items." : $"{(names.Length > 0 ? "Saved. " : "")}All notes, for every copy of an item:")
            .Append(since is null ? "" : $"Ultimates they do now, as they said on {since:d MMMM}: {(playing.Count == 0 ? "none" : string.Join(", ", playing))}.")).TrimEnd(), new JsonObject());
    }

    private async Task<ToolResult> EquipAsync(JsonObject arguments, string conversation, CancellationToken ct)
    {
        Job? job = null;
        if (arguments.Text("job") is { } name && (job = organizer.FindJob(name)) is null)
            throw new ArgumentException("Nothing was put on. There is no such job.");
        var names = ReadNames(arguments["items"]);
        if (await organizer.EquipAsync(names.Length == 0 ? null : names, job, arguments.Flag("playerAgreed"), conversation, ct).ConfigureAwait(false) is not { } done)
            return LiveGame.NoCharacter;
        return Answer(Describe(done, job), new JsonObject
        {
            ["job"] = done.Job.Short,
            ["on"] = new JsonArray([.. done.On.Select(choice => new JsonObject
            {
                ["name"] = choice.Item.Kind.Name,
                ["picture"] = $"/game/icon/{choice.Item.Kind.Icon}.png",
                ["slot"] = Outfit.SlotNames[choice.Slot],
                ["itemLevel"] = choice.Item.Kind.ItemLevel,
            })]),
            ["empty"] = new JsonArray([.. done.Empty.Select(slot => JsonValue.Create(slot))]),
        });
    }

    private static string Describe(Dressed done, Job? wanted)
    {
        var text = new StringBuilder();
        text.AppendLine(done.On.Count == 0 ? "Nothing was put on." : $"Put on: {string.Join(", ", done.On.Select(Describe))}.");
        if (done.Stopped is not null)
            text.AppendLine($"It ended early: {done.Stopped}");
        if (done.NeedsWeapon && wanted is not null)
        {
            text.AppendLine($"The player is {done.Job.Name} now. The weapon in their hand makes the job, and only they can change that.");
            text.AppendLine(done.Weapon is { } weapon
                ? $"Their best weapon for {wanted.Name} is {Describe(weapon)}, in the {weapon.From.Place.Describe()}. Tell them to equip it, and ask with ask_question whether it's done. Then call this again with the same job for everything else."
                : $"There is no weapon for {wanted.Name} in the bags or the armoury chest that they can use at their level. Tell them how to get one.");
            return text.ToString().TrimEnd();
        }

        if (done.Ask.Count > 0)
            text.AppendLine($"Not put on yet, because these can still be sold and wearing them ends that: {string.Join(", ", done.Ask.Select(Describe))}. Ask the player whether they want to wear them.");
        foreach (var (item, reason) in done.LeftOut)
            text.AppendLine($"Not put on: {item}. {reason}");
        if (done.Better.Count > 0)
            text.AppendLine($"Better than what is worn, and the player has to change these: {string.Join(", ", done.Better.Select(one => $"{Describe(one.Better)} instead of {one.Worn.Kind.Name} i{one.Worn.Kind.ItemLevel}"))}.");
        if (done.Empty.Count > 0)
            text.AppendLine($"Still empty, with nothing that fits: {string.Join(", ", done.Empty)}.");
        text.Append("What was worn before stayed on.");
        return text.ToString();
    }

    private static string Describe(Choice choice) => $"{choice.Item} i{choice.Item.Kind.ItemLevel} ({Outfit.SlotNames[choice.Slot]})";

    private string Describe(BagsNow now, Func<Spot, string> nameOf, string? words, string? where)
    {
        where ??= words is null ? "bags" : "everywhere";
        var text = new StringBuilder();
        text.AppendLine(now.Layout switch
        {
            BagLayout.AllAtOnce => "The player's window shows all bags at once, as one grid 10 wide and 14 high. It has no pages, so say \"the bottom right corner\", and never name a page, tab or bag.",
            BagLayout.TwoTabs => "The player's window shows the bags in 2 tabs, each 10 wide and 7 high. Say which tab.",
            BagLayout.FourTabs => "The player's window shows the bags in 4 tabs, each 5 wide and 7 high. Say which tab.",
            _ => "How the player's window shows the bags is unknown. Say \"the start\" or \"the end of your bags\", and never name a page, tab or bag.",
        });
        text.AppendLine(string.Join(", ", now.Sizes.OrderBy(size => size.Key).Where(size => size.Key != Place.Worn)
            .Select(size => $"{size.Key.Describe().Replace("armoury chest, ", "", StringComparison.Ordinal)} {now.Stacks.Keys.Count(spot => spot.Place == size.Key)}/{size.Value}")) + " used.");
        if (!now.Sizes.ContainsKey(Place.Saddlebag) && where is "saddlebags" or "everywhere")
            text.AppendLine("The saddlebag is unknown until the player opens it once after logging in: ask them to, when it matters.");
        if (now.NotNow is { } reason)
            text.AppendLine($"Nothing can be moved right now: {reason}");

        var found = now.Stacks.Where(stack => IsIn(stack.Key.Place, where) && (words is null || Matches(stack.Key.Place, stack.Value, words)))
            .OrderBy(stack => stack.Key, Planner.BySpot).ToArray();
        foreach (var place in found.Take(MostLines).GroupBy(stack => DescribePage(stack.Key, now.Layout)))
        {
            text.AppendLine($"\n{char.ToUpperInvariant(place.Key[0])}{place.Key[1..]}:");
            foreach (var (spot, stack) in place)
                text.AppendLine($"{nameOf(spot)} {DescribeSlot(spot, now.Layout)}{Describe(now, stack)}");
        }

        if (found.Length > MostLines)
            text.AppendLine($"…and {found.Length - MostLines} more. Ask for a place or a name.");
        if (words is not null && where == "everywhere" && now.KeyItems.Where(item => Matches(Place.Bags, item, words)).ToArray() is { Length: > 0 } keys)
            text.AppendLine($"\nKey items, which can't be moved: {string.Join(", ", keys.Select(item => item.ToString()))}.");
        if (found.Length == 0)
            text.AppendLine(words is null ? "Nothing is there." : $"Nothing there has \"{words}\" in its name or kind.");
        return text.ToString().TrimEnd();
    }

    private static bool IsIn(Place place, string where) => where switch
    {
        "armoury" => place.IsArmoury(),
        "saddlebags" => place.IsSaddlebag(),
        "worn" => place == Place.Worn,
        "everywhere" => true,
        _ => place == Place.Bags,
    };

    private static bool Matches(Place place, Stack stack, string words) => words.Split(' ', StringSplitOptions.RemoveEmptyEntries).All(word =>
        stack.Kind.Name.Contains(word, StringComparison.OrdinalIgnoreCase) || stack.Kind.Category.Contains(word, StringComparison.OrdinalIgnoreCase)
        || place.Describe().Contains(word, StringComparison.OrdinalIgnoreCase)) || stack.Kind.Id.ToString(CultureInfo.InvariantCulture) == words;

    internal static string DescribePage(Spot spot, BagLayout layout) => (spot.Place, layout) switch
    {
        (Place.Bags, BagLayout.TwoTabs) => $"bags, tab {spot.Index / BagsNow.PageSize / 2 + 1}",
        (Place.Bags, BagLayout.FourTabs) => $"bags, tab {spot.Index / BagsNow.PageSize + 1}",
        _ => spot.Place.Describe(),
    };

    /// <summary>Row and column of what the window shows. The order in other places doesn't matter.</summary>
    private static string DescribeSlot(Spot spot, BagLayout layout)
    {
        if (spot.Place == Place.Worn)
            return $"{Outfit.SlotNames.GetValueOrDefault(spot.Index)}: ";
        if (spot.Place != Place.Bags || layout == BagLayout.Unknown)
            return "";
        var (x, y) = ChangeCard.Show(spot, layout);
        return $"r{y + 1}c{x + 1} ";
    }

    private string Describe(BagsNow now, Stack stack)
    {
        var (kind, notes) = (stack.Kind, organizer.Notes);
        var text = new StringBuilder($"{stack} · {kind.Category}");
        if (kind.Slots.Count > 0)
            text.Append($" i{kind.ItemLevel} lv{kind.EquipLevel} {kind.Wearers}");
        if (now.SetsWith(stack).ToArray() is { Length: > 0 } sets)
            text.Append($" · on {(sets.Length == 1 ? "set" : "sets")} {string.Join(", ", sets.Take(4))}{(sets.Length > 4 ? $" and {sets.Length - 4} more" : "")}");
        if (kind.Renown is { } renown)
            text.Append($" · {renown}");
        if (notes.Find(kind) is { } note)
            text.Append($" · the player said {(note.IsNeeded ? "to keep it" : "it can go")}{(note.Text.Length > 0 ? $": {note.Text}" : "")}");
        if (stack.Condition < 100)
            text.Append($" · {stack.Condition}% condition");
        if (kind.Slots.Count > 0 && stack.IsSellable)
            text.Append(" · can still be sold");
        if (kind.Slots.Count == 0 && !kind.IsTradable)
            text.Append(" · can't be sold");
        if (stack.IsLocked)
            text.Append(" · in use");
        if (stack.Partner > 0)
            text.Append($" · bond partner's Content ID {stack.Partner}");
        return text.ToString();
    }

    private static string Count(int number, string what) => $"{number} {what}{(number == 1 ? "" : "s")}";

    private static ToolResult Answer(string text, JsonObject facts) => new JsonObject { ["text"] = text, ["source"] = "inventory", ["facts"] = facts }.ToJsonString(Json);
}
