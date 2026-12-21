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
            "What the player has: bags, armoury chest, saddlebags and what they wear, one line for each stack, and also what is with their retainers, in the glamour dresser and in the armoire. " +
            "Shows where each is, whether it's on a gear set, who can wear it and whether it can still be sold. " +
            "Each line starts with a short name, such as kt12, that the other inventory tools take. What is with retainers, in the dresser or in the armoire has none, because only the player can move that. " +
            "Use it for \"do I already have this?\". " +
            "For gil, seals, tomestones, MGP or crystals use ingame_get_currency.",
            Schema.Object(
                Schema.Text("nameContains", "Part of an item's name or kind, such as tincture, meal or ring. Looks everywhere, unless a place is given. For a wider group, such as junk, raid things or crafting materials, leave it empty and choose from the whole place."),
                Schema.Choice("place", "bags when neither is given.", "bags", "armoury", "saddlebags", "worn", "retainers", "glamour_dresser", "armoire", "everywhere")),
            async (arguments, ct) => await organizer.LookAsync(ct).ConfigureAwait(false) is { } look
                ? Answer(Describe(look.Now, look.NameOf, await organizer.ReadStorageAsync(ct).ConfigureAwait(false), arguments.Text("nameContains"), arguments.Text("place")), new JsonObject())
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
            "Works out which gear in the armoury chest can go and where, what is unsure and what they still need, each with the reason. It moves nothing: the player gets the plan as a card, with a button that does it. " +
            "Use it to make room, also for changing jobs, to store gear they don't need, and when the game says \"Insufficient Armoury Chest space\" or won't let them change gear. " +
            "It knows the published sets for their jobs and ultimates, their gear sets, what is best for each of their jobs at its level, and what they said about an item.",
            Schema.Object(
                Schema.Choice("part", "full makes a little room in every part that is full or nearly full, so that they can change jobs again. A part, such as weapons (main hand and off hand), is for storing everything in it that they don't need.", ["full", .. Parts.Keys]),
                Schema.Choice("to", "Where it goes. saddlebag unless they say something else.", "saddlebag", "second_saddlebag", "bags"),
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
            "Puts back what the last ingame_organize_items or ingame_equip_items did, as far as it still lies where it was left. The player has a button for it too.",
            Schema.Object(),
            async (_, ct) => organizer.FindChange(null) is not { } change
                ? Answer("There is nothing to put back.", new JsonObject())
                : await organizer.PutBackAsync(change, ct).ConfigureAwait(false) is { } done
                    ? Answer(Describe(done), new JsonObject { ["returned"] = done.Returned })
                    : LiveGame.NoCharacter),

        new Tool("game", "ingame_equip_items",
            "Puts gear on when the player asks for it, from the bags, the armoury chest and the saddlebag, also instead of what they wear and for another job. " +
            "It works out the whole outfit itself, brings what it needs, and says what is missing, so call it right away. What comes off goes back into the armoury chest. " +
            "Not in combat or in a duty. It changes no gear set, materia or glamour. " +
            "Pieces that could still be sold are not put on at first, because wearing one ends that: ask the player about them with ask_question.",
            Schema.Object(
                Schema.Choice("aim", "best: the best they have for the job at its level. best_in_slot: the published best in slot of now. " +
                    "An ultimate: their own gear set that is named after it, or else the published set for it. items: only the ones in items.",
                    ["best", "best_in_slot", .. sets.Fights.Select(fight => fight.Short.ToLowerInvariant()), "items"]).Required(),
                Schema.List("items", "Only with items: the short names of the pieces to put on.", Name.DeepClone().AsObject()),
                Schema.Text("job", "The job the player wants to be, such as Ninja or NIN, when they name one. Otherwise it's the job they are."),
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
        var off = next is null ? [] : Outfit.FindWhatComesOff(now, next.Kind).ToArray();
        var part = arguments.Text("part") is { } named and not "full" ? named : null;
        var isTight = ArmouryPlan.Parts(now).ToLookup(place => ArmouryPlan.IsTight(now, place))[true].ToArray();
        var parts = part is not null ? Parts.TryGetValue(part, out var asked) ? asked : throw new ArgumentException($"\"{part}\" is not a part of the armoury chest.")
            : next is not null ? [.. off.Select(item => item.Kind.Armoury).OfType<Place>().Distinct().Where(place => ArmouryPlan.CountFree(now, place) < off.Count(item => item.Kind.Armoury == place))]
            : isTight;

        var text = new StringBuilder();
        text.AppendLine($"Armoury chest: {string.Join(", ", ArmouryPlan.Parts(now).Select(place => $"{DescribePart(place)} {now.Sizes[place] - ArmouryPlan.CountFree(now, place)}/{now.Sizes[place]}"))}.");
        var full = isTight.Where(place => ArmouryPlan.CountFree(now, place) == 0).Select(DescribePart).ToArray();
        text.AppendLine(full.Length == 0 ? "No part is full right now." : $"Full, so this is what stops them from changing gear: {string.Join(", ", full)}.");
        if (next is not null)
        {
            text.AppendLine(off.Length == 0 ? $"As {now.Wearer.Job.Name}, nothing else comes off for {next.Kind.Name}: it changes places with what is in its slot now, so a full armoury chest isn't in the way. It can have been when they were another job. ingame_equip_items can put it on and makes the room itself, when they want that."
                : $"For {next.Kind.Name} the game takes off {string.Join(", ", off.Select(item => $"{item.Kind.Name} ({DescribePart(item.Kind.Armoury!.Value)})"))}, and each needs a free place in its own part. The old piece in the same slot doesn't: the two change places.");
            if (parts.Length == 0)
                text.AppendLine("There is room for all of that now, so the player can try again.");
        }
        else if (part is null && parts.Length > 0)
        {
            text.AppendLine("Why: for another job the game takes off what that job can't wear, and each piece needs a free place in its own part. A piece that changes places with a new one needs none, so a full main hand is never the reason.");
        }

        if (parts.Length == 0)
            return Answer(text.Append(next is null ? "There is room in every part. Name a part to see what could leave it." : "").ToString().TrimEnd(), new JsonObject());

        var to = arguments.Text("to") switch { null or "saddlebag" => Place.Saddlebag, "second_saddlebag" => Place.SecondSaddlebag, "bags" => Place.Bags, var other => throw new ArgumentException($"\"{other}\" is not one of the places.") };
        if (!now.Sizes.ContainsKey(to))
            return Answer(text.Append(to == Place.Saddlebag || now.HasSecondSaddlebag ? "The saddlebag is unknown until the player opens it once. Ask them to do that and to tell you, and then call this again." : "They don't have a second saddlebag.").ToString(), new JsonObject());

        var (playing, since) = organizer.Notes.Playing;
        var fights = sets.Fights.Where(fight => playing.Contains(fight.Short)).ToArray();
        var wanted = await Wanted.ReadAsync(sets, ArmouryPlan.FindJobs(now, parts), since is null ? null : fights, ct).ConfigureAwait(false);
        var judged = ArmouryPlan.Judge(now, parts, organizer.Notes, wanted);
        var plan = StoringPlan.Create(now, nameOf, judged, to, part is null ? ArmouryPlan.RoomToBreathe : null);
        var hasCard = plan.FromChest.Any();
        if (hasCard)
        {
            organizer.Remember(plan);
            organizer.Show(plan.FromChest.Select(one => one.Id), said);
        }

        text.AppendLine(fights.Length > 0 ? $"What they do now: {string.Join(", ", fights.Select(fight => fight.Short))}, as they said on {since:d MMMM}. They can change that any time."
            : since is not null ? $"They said on {since:d MMMM} that they do no ultimate now."
            : "They haven't said which ultimates they do now, so old weapons count as unsure. If any are listed below, ask them that first, and then call this again with playing.");
        text.AppendLine("The reasons speak to the player, so \"your\" is theirs.");
        List("Can go and fits", plan.Goes);
        List("Can go too, but there is no room for it", plan.NoRoom);
        List($"Would go from the {to.Describe()} to the bags to make that room", plan.MakesRoom);
        List("Unsure, so it stays unless they say otherwise", plan.Unsure);
        var stays = judged.Where(one => one.Verdict == Verdict.Needed).ToArray();
        if (stays.Length > 0)
            text.AppendLine($"\nStays ({stays.Length}):\n{string.Join('\n', stays.Take(MostLines).Select(one => $"{nameOf(one.From)} {DescribeBriefly(one.Item)}: {one.Reason}"))}");

        text.AppendLine($"\nFree: {string.Join(", ", new[] { Place.Bags, Place.Saddlebag, Place.SecondSaddlebag }.Where(now.Sizes.ContainsKey).Select(place => $"{ArmouryPlan.CountFree(now, place)} in the {place.Describe()}"))}.");
        text.Append(!hasCard ? "Everything here is needed, so nothing should move. Say so, and why. They can still name something themselves."
            : $"""
                Nothing has moved. The card below your answer shows every piece with its reason, what goes, what doesn't fit and what is unsure. They can leave pieces out or add unsure ones on it, and its button does it. So write only one or two sentences: the gist and what is full. Don't list the pieces, don't ask with ask_question, and don't say how to use the card.
                If they say yes in the chat instead, call ingame_organize_items with playerAgreed for what goes{(plan.MakesRoom.Count > 0 ? ", with the things that make room as a group to the bags" : "")}. If they correct something, save it with ingame_note_items and call this again.{(to.IsSaddlebag() && plan.Goes.Any(one => now.IsOnSet(one.Item)) ? " Some of it is on gear sets, which can't find it in a saddlebag: say that in half a sentence." : "")}
                """);
        return Answer(text.ToString(), hasCard ? new JsonObject { ["plan"] = plan.Id } : new JsonObject());

        void List(string title, IReadOnlyList<Planned> items)
        {
            if (items.Count > 0)
                text.AppendLine($"\n{title} ({items.Count}):\n{string.Join('\n', items.Select(one => $"{one.Id} {DescribeBriefly(one.Item)}: {one.Reason}{(one.Detail is null ? "" : $". {one.Detail}")}"))}");
        }
    }

    private Fight FindFight(string name) => sets.Fights.FirstOrDefault(fight => fight.Short.Equals(name, StringComparison.OrdinalIgnoreCase) || fight.Name.Contains(name, StringComparison.OrdinalIgnoreCase) || name.Contains(fight.Name, StringComparison.OrdinalIgnoreCase))
        ?? throw new ArgumentException($"There is no ultimate \"{name}\". These are known: {string.Join(", ", sets.Fights.Select(fight => $"{fight.Short} ({fight.Name})"))}.");

    private static string DescribePart(Place place) => place.Describe().Replace("armoury chest, ", "", StringComparison.Ordinal);

    private static string DescribeBriefly(Stack item) => item.Kind.Slots.Count == 0 ? item.ToString() : $"{item} i{item.Kind.ItemLevel} lv{item.Kind.EquipLevel} {item.Kind.Wearers}{(item.Kind.Renown is { } renown ? $", {renown}" : "")}{(item.ChosenStats.Length > 0 ? $", {item.ChosenStats}" : "")}";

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
        if (await organizer.LookAsync(ct).ConfigureAwait(false) is not { } look)
            return LiveGame.NoCharacter;
        var now = look.Now;
        var names = ReadNames(arguments["items"]);
        var aim = arguments.Text("aim") ?? (names.Length > 0 ? "items" : "best");
        if (aim != "items")
            names = [];
        else if (names.Length == 0)
            throw new ArgumentException("Nothing was put on. Say in \"items\" which pieces.");

        var job = FindJob(now, arguments.Text("job"), names, look.NameOf);
        if (now.LevelOf(job.Id) == 0)
            return Answer($"Nothing was put on. They don't have {job.Name} yet.", new JsonObject());

        var fight = aim is "items" or "best" or "best_in_slot" ? null : FindFight(aim);
        var own = fight is null ? null : now.Sets.FirstOrDefault(set => set.Job == job.Id && ArmouryPlan.IsFor(set.Name, fight));
        var published = own is null && aim is not ("items" or "best") ? await sets.ReadAsync(job, fight, ct).ConfigureAwait(false) : null;
        if (own is null && published is null && aim is not ("items" or "best"))
            return Answer($"Nothing was put on. They have no gear set named after it, and no published set could be read for {job.Name}{(fight is null ? "" : $" in {fight.Short}")}. Look with get_best_in_slot or on the web, or offer the best they have.", new JsonObject());

        // What nobody needs can change places with what comes out of the saddlebag, when there is no room for both.
        var full = ArmouryPlan.Parts(now).Where(place => ArmouryPlan.CountFree(now, place) == 0).ToArray();
        var (playing, since) = organizer.Notes.Playing;
        var wanted = full.Length == 0 ? Wanted.Nothing
            : await Wanted.ReadAsync(sets, ArmouryPlan.FindJobs(now, full), since is null ? null : [.. sets.Fights.Where(one => playing.Contains(one.Short) || one == fight)], ct).ConfigureAwait(false);

        return await organizer.DressAsync(
            (bags, find, except) => names.Length > 0 ? Outfit.FindWith(bags, names.Select(find), job, except)
                : own is not null ? Outfit.FindFor(bags, own, job, except)
                : published is not null ? Outfit.FindFor(bags, published, job, except) ?? Outfit.FindBest(bags, job, except)
                : Outfit.FindBest(bags, job, except),
            (bags, _) => ArmouryPlan.Judge(bags, full, organizer.Notes, wanted).Where(one => one.Verdict == Verdict.Spare && !bags.IsOnSet(one.Item) && (one.Item.Kind.Renown is null || organizer.Notes.Find(one.Item.Kind) is not null)).Select(one => one.From),
            arguments.Flag("playerAgreed"), conversation, ct).ConfigureAwait(false) is { } done
            ? Answer(Describe(done, now), new JsonObject
            {
                ["change"] = done.Change?.Id,
                ["job"] = done.Job.Short,
                ["on"] = new JsonArray([.. done.On.Select(piece => ItemTools.Tidy(new JsonObject
                {
                    ["name"] = piece.Item.Kind.Name,
                    ["picture"] = $"/game/icon/{piece.Item.Kind.Icon}.png",
                    ["slot"] = Outfit.SlotNames[piece.Slot],
                    ["itemLevel"] = piece.Item.Kind.ItemLevel,
                    ["before"] = piece.Before?.Kind.Name,
                }))]),
                ["empty"] = new JsonArray([.. done.Empty.Select(slot => JsonValue.Create(slot))]),
            })
            : LiveGame.NoCharacter;
    }

    /// <summary>The job that they name, the one that a weapon among the items makes them, or the one they are.</summary>
    private Job FindJob(BagsNow now, string? name, string[] items, Func<Spot, string> nameOf)
    {
        if (name is not null)
            return organizer.FindJob(name) ?? throw new ArgumentException("Nothing was put on. There is no such job.");
        if (now.Stacks.Where(stack => stack.Value.Kind.Slots.Contains(Outfit.MainHand) && items.Contains(nameOf(stack.Key), StringComparer.OrdinalIgnoreCase)).Select(stack => stack.Value.Kind).FirstOrDefault() is { } weapon
            && Outfit.FindJobFor(now, weapon) is { } itsJob)
            return itsJob;

        // A class becomes its job with the soul crystal. With two jobs to choose from, the player says which.
        var jobs = now.Stacks.Values.Select(stack => stack.Kind.CrystalOf).OfType<Job>().Where(next => next.Id != now.Wearer.Job.Id && next.Class == now.Wearer.Job.Id && now.LevelOf(next.Id) > 0).DistinctBy(next => next.Id).Take(2).ToArray();
        return jobs.Length == 1 && items.Length == 0 ? jobs[0] : now.Wearer.Job;
    }

    private static string Describe(Dressed done, BagsNow before)
    {
        var text = new StringBuilder();
        if (done.Stopped is not null)
            text.AppendLine(done.Change is null ? $"Nothing was put on. {done.Stopped}" : $"It ended early: {done.Stopped} What was put on until then stays on.");
        if (done.Wish is { Name: { } name })
            text.AppendLine($"The outfit is {name}, for {done.Wish.Job.Name}.");
        if (done.On.Count > 0)
            text.AppendLine($"Put on: {string.Join(", ", done.On.Select(piece => $"{DescribeWorn(piece.Item, piece.Slot)}{(piece.Before is { } old ? $" instead of {old.Kind.Name} i{old.Kind.ItemLevel}" : "")}"))}.");
        else if (done.Stopped is null && done.Ask.Count == 0)
            text.AppendLine("Nothing had to change: they wear it already.");
        if (done.Wish?.Missing.Count > 0)
            text.AppendLine($"Not here: {string.Join(", ", done.Wish.Missing)}. {(done.Change is null ? "" : "In those slots they wear the best they have. ")}{(before.Sizes.ContainsKey(Place.Saddlebag) ? "" : "The saddlebag is unknown until the player opens it once, so it can still be there. ")}Say what is missing.");
        foreach (var remark in done.Wish?.Remarks ?? [])
            text.AppendLine($"{remark}. Nothing here changes that.");
        if (done.Ask.Count > 0)
            text.AppendLine($"Not put on yet, because these can still be sold and wearing them ends that: {string.Join(", ", done.Ask.Select(choice => DescribeWorn(choice.Item, choice.Slot)))}. Ask the player whether they want to wear them.");
        foreach (var (item, reason) in done.LeftOut)
            text.AppendLine($"Not put on: {item}. {reason}");

        var moved = done.Change?.Moved.ToArray() ?? [];
        if (moved.Where(one => one.Start.Place.IsArmoury() && one.End.Place.IsSaddlebag()).Select(one => one.Item.Kind.Name).ToArray() is { Length: > 0 } stored)
            text.AppendLine($"The armoury chest was full, so what nobody needs went to the saddlebag: {string.Join(", ", stored)}.");
        if (moved.Where(one => one.Start.Place != Place.Bags && one.End.Place == Place.Bags).Select(one => one.Item.Kind.Name).ToArray() is { Length: > 0 } inBags)
            text.AppendLine($"In the bags now, because their part of the armoury chest is full: {string.Join(", ", inBags)}.");
        if (done.Empty.Count > 0)
            text.AppendLine($"{(done.Wish?.IsTheirs == true ? "Empty, as in that gear set" : "Still empty, with nothing that fits")}: {string.Join(", ", done.Empty)}.");
        if (done.Change is not null)
            text.AppendLine("The player has a button that puts back what they wore.");
        return text.ToString().TrimEnd();
    }

    private static string DescribeWorn(Stack item, int slot) => $"{item} i{item.Kind.ItemLevel} ({Outfit.SlotNames[slot]})";

    private string Describe(BagsNow now, Func<Spot, string> nameOf, Storage? storage, string? words, string? where)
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
            text.AppendLine(storage?.Places.Any(place => place.In == StoredIn.Saddlebag) == true
                ? "The saddlebag wasn't opened since they logged in, so what it had last is shown. To move something in or out, ask them to open it once."
                : "The saddlebag is unknown until the player opens it once after logging in: ask them to, when it matters.");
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
        var stored = DescribeStorage(text, now, storage, words, where, Math.Max(0, MostLines - found.Length));
        if (found.Length == 0 && stored == 0)
            text.AppendLine(words is null ? "Nothing is there." : $"Nothing there has \"{words}\" in its name or kind.");
        return text.ToString().TrimEnd();
    }

    /// <summary>Returns how many stacks there are.</summary>
    private static int DescribeStorage(StringBuilder text, BagsNow now, Storage? storage, string? words, string where, int room)
    {
        if (where is "bags" or "armoury" or "worn")
            return 0;
        if (storage is null)
        {
            if (where != "saddlebags")
                text.AppendLine("\nWhat is with retainers, in the glamour dresser or in the armoire can't be read right now.");
            return 0;
        }

        var found = storage.Without(now).Where(place => where == "everywhere" || where == place.In switch
        {
            StoredIn.Retainer => "retainers",
            StoredIn.Dresser => "glamour_dresser",
            StoredIn.Armoire => "armoire",
            _ => "saddlebags",
        }).Select(place => (Place: place, Items: place.Items.Where(item => words is null || MatchesWords(item.Kind, place.Name, words)).ToArray())).Where(one => words is null || one.Items.Length > 0).ToArray();
        if (found.Length > 0)
            text.AppendLine($"\nThese places are {Storage.Age}. Only the player can move what is there.");
        foreach (var (place, items) in found)
        {
            text.AppendLine($"\n{char.ToUpperInvariant(place.Name[0])}{place.Name[1..]}, {items.Length} {(words is null ? "in all" : "found")}:");
            foreach (var item in items.Take(room))
                text.AppendLine($"{item} · {item.Kind.Category}{(item.Kind.Slots.Count > 0 ? $" i{item.Kind.ItemLevel} lv{item.Kind.EquipLevel} {item.Kind.Wearers}" : "")}");
            if (items.Length > room)
                text.AppendLine($"…and {items.Length - room} more. Ask for a place or a name.");
            room = Math.Max(0, room - items.Length);
        }

        if (where != "saddlebags" && storage.Unknown.Count > 0)
            text.AppendLine($"\nCan't be seen: {string.Join("; ", storage.Unknown)}. So don't say that nothing is there.");
        if (where is not ("saddlebags" or "armoire" or "glamour_dresser"))
            text.AppendLine("What retainers sell on the market isn't listed.");
        return found.Sum(one => one.Items.Length);
    }

    private static bool IsIn(Place place, string where) => where switch
    {
        "armoury" => place.IsArmoury(),
        "saddlebags" => place.IsSaddlebag(),
        "worn" => place == Place.Worn,
        "everywhere" => true,
        "retainers" or "glamour_dresser" or "armoire" => false,
        _ => place == Place.Bags,
    };

    private static bool Matches(Place place, Stack stack, string words) => MatchesWords(stack.Kind, place.Describe(), words);

    private static bool MatchesWords(ItemKind kind, string place, string words) => words.Split(' ', StringSplitOptions.RemoveEmptyEntries).All(word =>
        kind.Name.Contains(word, StringComparison.OrdinalIgnoreCase) || kind.Category.Contains(word, StringComparison.OrdinalIgnoreCase)
        || place.Contains(word, StringComparison.OrdinalIgnoreCase)) || kind.Id.ToString(CultureInfo.InvariantCulture) == words;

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
