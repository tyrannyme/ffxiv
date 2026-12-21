using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Inventory;

namespace AgentXiv.Game.Rotations;

/// <summary>
/// Openers and rotations. The AI reads the guide of the job's mentors and says which skills come in which order. The names, the
/// pictures and what each skill does are the game's, and so is what stands between two others.
/// </summary>
public sealed partial class RotationTools(GameFiles files, RotationGuides guides, RotationStore store, ILiveGame? game)
{
    private const int HighestLevel = 100;
    private const int MostPictures = 3;
    private const int LongestName = 60;
    private const int LongestNote = 240;
    private const int LongestStepNote = 24;

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "get_rotation_guide",
            "How to play a combat job, from the mentors who write The Balance: its opener, burst and filler, with the patch it is for, and every skill the job has at that level with what it does. Use it instead of the web. " +
            "The exact order is in the pictures, which you get to see while you write this answer. Go through them from left to right, and a wide one is cut into two rows that overlap: read the upper one first, then the lower one from where that ended. The small numbers below count weaponskills and spells. " +
            "Then make_rotation draws it for the player.",
            Schema.Object(
                Schema.Text("job", "Its name or its three letters. The job they are now when left out."),
                Schema.Integer("level", "Theirs when left out. The level of the duty when they ask about an older one, such as 80 for TEA."),
                Schema.Choice("page", "openers when left out at 100, and leveling-guide below that. basic-guide has more about the rotation when that page doesn't say enough.", [.. RotationGuides.Pages]),
                Schema.List("pictures", $"The numbers of up to {MostPictures} pictures of that page that you still need to see. The likeliest ones come when left out.", new JsonObject { ["type"] = "integer" })),
            ReadAsync),

        new Tool("game", "make_rotation",
            "Draws an opener or a rotation for the player as rows of skill icons, and returns its `card`. Use it whenever they ask what to press in which order. Read get_rotation_guide first. " +
            "It checks every skill with the game, puts abilities between the weaponskills and spells by itself, and says in lookAgain what can't be right. " +
            "One part for each thing they asked about, such as Opener, Burst and Filler. A part that starts again from its first step repeats, and what leads into it is a part of its own. " +
            "To change something, call it again with all of it.",
            Schema.Object(
                Schema.Text("job", "Its name or its three letters.").Required(),
                Schema.Integer("level", "The level it is for.").Required(),
                Schema.List("parts", $"Up to {Rotation.MostParts}, in the order they are played.", Schema.Object(
                    Schema.Text("name", "Such as Opener or Filler.").Required(),
                    Schema.Text("note", "One sentence that helps with this part and that the row doesn't show, such as when to start it."),
                    Schema.Flag("repeats", "It starts again from its first step."),
                    Schema.List("steps", "Every press in order, the same skill as often as it is pressed.", Schema.Object(
                        Schema.Text("skill", "The full name in the game. For a potion the name with its stat, such as Gemdraught of Strength: the best one there is comes by itself."),
                        Schema.Text("any", "In place of skill, when they choose in the moment: one or two words, such as Filler."),
                        Schema.Number("beforePull", "Seconds before the pull, such as 1.5. Leave it out from the pull on."),
                        Schema.Text("note", "Two or three words below this step. Hardly ever needed."))).Required())).Required()),
            (arguments, ct) => Task.FromResult<ToolResult>(Make(arguments).ToJsonString())),
    ];

    private async Task<ToolResult> ReadAsync(JsonObject arguments, CancellationToken ct)
    {
        var asked = arguments.Text("job") is { } name ? FindJob(name) : null;
        var now = asked is null || arguments.Number("level") is null ? await LookAsync(ct).ConfigureAwait(false) : null;
        var job = asked ?? (now is null ? null : files.FindJob(now.Wearer.Job.Id)) ?? throw new InvalidOperationException("Say which job it is for.");
        var level = arguments.Integer("level", now?.LevelOf(job.Id) is > 0 and var theirs ? theirs : HighestLevel, 1, HighestLevel);
        var page = arguments.Text("page") ?? (level < HighestLevel ? "leveling-guide" : "openers");
        if (!RotationGuides.Pages.Contains(page))
            throw new InvalidOperationException($"The pages are {string.Join(", ", RotationGuides.Pages)}.");

        RotationGuide? guide = null;
        string? problem = null;
        try
        {
            guide = await guides.ReadAsync(job, page, ct).ConfigureAwait(false);
            problem = guide is null ? $"The Balance has no such page for {job.Name}." : null;
        }
        catch (InvalidOperationException error)
        {
            problem = error.Message;
        }

        var wanted = Choose(guide, page, arguments["pictures"] as JsonArray);
        var pictures = await Task.WhenAll(wanted.Select(number => guides.ReadPictureAsync(guide!.Pictures[number - 1], ct))).ConfigureAwait(false);
        var seen = wanted.Zip(pictures).Where(one => one.Second is not null).ToArray();
        var text = ItemTools.Tidy(new JsonObject
        {
            ["job"] = job.Name,
            ["level"] = level,
            ["problem"] = problem is null ? null : $"{problem} Look on the web, and say which patch that is for.",
            ["page"] = guide is null ? null : page,
            ["forPatch"] = guide?.Patch,
            ["guide"] = guide?.Text,
            ["picturesYouSee"] = guide is null ? null : seen.Length > 0 ? string.Join(", then ", seen.Select(one => $"picture {one.First}")) : "none",
            ["skills"] = new JsonArray([.. files.FindSkills(job).Where(skill => skill.Level <= level).Select(skill => JsonValue.Create(DescribeForModel(skill, level)))]),
            ["source"] = guide?.Source,
        }).ToJsonString();
        return new ToolResult(text, IsPictureForPlayer: false) { Pictures = [.. seen.Select(one => one.Second!)] };
    }

    private async Task<BagsNow?> LookAsync(CancellationToken ct)
    {
        try
        {
            return game?.Organizer is { } organizer && await organizer.LookAsync(ct).ConfigureAwait(false) is { } look ? look.Now : null;
        }
        catch (TimeoutException)
        {
            // The game is loading, and a guide doesn't need it.
            return null;
        }
    }

    /// <summary>The numbers of the pictures to show. Outside of openers, guides also have pictures of gauges and of their authors' characters.</summary>
    private static int[] Choose(RotationGuide? guide, string page, JsonArray? asked)
    {
        var all = Enumerable.Range(1, guide?.Pictures.Count ?? 0).ToArray();
        var numbers = (asked ?? []).Select(number => int.TryParse($"{number}", CultureInfo.InvariantCulture, out var one) ? one : 0).Where(all.Contains).Distinct().ToArray();
        return [.. (numbers.Length > 0 ? numbers : all.Where(number => page == "openers" || OrderPattern().IsMatch(guide!.Pictures[number - 1].Name)).DefaultIfEmpty(all.FirstOrDefault()).Where(number => number > 0)).Take(MostPictures)];
    }

    private static string DescribeForModel(Skill skill, int level)
    {
        var facts = string.Join(", ", new[]
        {
            $"from {skill.Level}", skill.IsAbility ? "ability" : null, skill.After is null ? null : $"after {skill.After}",
            skill.Cast > 0 ? string.Create(CultureInfo.InvariantCulture, $"cast {skill.Cast:0.##}s") : null,
            skill.Recast is > 0 and not 2.5 ? string.Create(CultureInfo.InvariantCulture, $"every {skill.Recast:0.##}s") : null,
        }.OfType<string>());
        var does = skill.Describe?.Invoke(level).ReplaceLineEndings("; ") ?? "";
        return $"{skill.Name} ({facts}){(does.Length > 0 ? $": {(does.Length > LongestNote ? $"{does[..LongestNote]}…" : does)}" : "")}";
    }

    internal JsonObject Make(JsonObject arguments)
    {
        var job = FindJob(arguments.Need("job"));
        var level = arguments.Integer("level", HighestLevel, 1, HighestLevel);
        var skills = files.FindSkills(job);
        var problems = new List<string>();
        var parts = (arguments["parts"] as JsonArray ?? []).OfType<JsonObject>().Select(part => new RotationPart(
            Shorten(part.Need("name"), LongestName)!, Shorten(part.Text("note"), LongestNote), part.Flag("repeats"),
            [.. (part["steps"] as JsonArray ?? []).OfType<JsonObject>().Select(step => ReadStep(step, skills, level, problems)).OfType<RotationStep>()])).ToArray();
        if (parts.Length is 0 or > Rotation.MostParts)
            problems.Add($"A rotation has one to {Rotation.MostParts} parts.");
        problems.AddRange(parts.Where(part => part.Steps.Count is 0 or > Rotation.MostSteps && problems.Count == 0).Select(part => $"{part.Name} needs one to {Rotation.MostSteps} steps."));
        if (problems.Count > 0)
            throw new InvalidOperationException(string.Join(" ", problems.Distinct()));

        var byId = skills.ToDictionary(skill => skill.Id);
        var guide = guides.FindLatest(job.Id);
        var doubts = parts.SelectMany(part => Rotation.FindDoubts(part, byId, level).Select(doubt => $"{part.Name}: {doubt}")).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["card"] = $"/rotation/{store.Save(new Rotation(job.Id, level, guide?.Patch, guide?.Source, parts))}",
            ["lookAgain"] = doubts.Length > 0 ? new JsonArray([.. doubts.Select(doubt => JsonValue.Create(doubt))]) : null,
            ["next"] = $"{(doubts.Length > 0 ? "Compare lookAgain with the guide. When you misread it, make it again, and when the guide has it that way, leave it. " : "")}" +
                "End your answer with the card as a link on a line of its own, named after what it shows, such as Opener and burst. The card has the job, the level and every step, so don't list them: say in a sentence or two what matters most when they play it.",
        });
    }

    private RotationStep? ReadStep(JsonObject step, IReadOnlyList<Skill> skills, int level, List<string> problems)
    {
        var before = step.Number("beforePull") is > 0 and <= 60 and var seconds ? Math.Round(seconds, 1) : (double?)null;
        var note = Shorten(step.Text("note"), LongestStepNote);
        if (step.Text("skill") is not { } name)
        {
            if (Shorten(step.Text("any"), LongestStepNote) is { } any)
                return new(Any: any, Before: before, Note: note);
            problems.Add("Every step needs a skill, or any.");
            return null;
        }

        if (skills.FirstOrDefault(skill => Simplify(skill.Name) == Simplify(name)) is { } found)
        {
            if (found.Level <= level)
                return new(Skill: found.Id, Before: before, Note: note);
            problems.Add($"{found.Name} comes at level {found.Level}, and this is for level {level}.");
            return null;
        }

        if (files.FindPotion(name, level) is { } potion)
            return new(Item: potion.Id, Before: before, Note: note);
        var words = Simplify(name).Split(' ');
        var close = skills.Where(skill => skill.Level <= level && words.Any(word => word.Length > 2 && Simplify(skill.Name).Contains(word, StringComparison.Ordinal))).Select(skill => skill.Name).Take(8).ToArray();
        problems.Add($"The job has no skill called {name}.{(close.Length > 0 ? $" Close ones: {string.Join(", ", close)}." : "")}");
        return null;
    }

    /// <summary>What the card in an answer shows. The order is what was saved, and the rest is the game's as it is now.</summary>
    public JsonObject Describe(string number)
    {
        if (store.Find(number) is not { } rotation || files.FindJob(rotation.Job) is not { } job)
            return new JsonObject { ["problem"] = "This rotation is gone. Ask for it again." };
        var skills = files.FindSkills(job).ToDictionary(skill => skill.Id);
        var used = rotation.Parts.SelectMany(part => part.Steps).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["job"] = new JsonObject { ["name"] = job.Name, ["picture"] = $"/game/icon/{62_100 + job.Id}.png" },
            ["level"] = rotation.Level,
            ["patch"] = rotation.Patch,
            ["source"] = rotation.Source,
            ["parts"] = new JsonArray([.. rotation.Parts.Select(part => ItemTools.Tidy(new JsonObject
            {
                ["name"] = part.Name,
                ["note"] = part.Note,
                ["repeats"] = part.Repeats ? true : null,
                ["steps"] = new JsonArray([.. part.Steps.Select(step => ItemTools.Tidy(new JsonObject
                {
                    ["thing"] = step.Skill is { } skill ? $"{skill}" : step.Item is { } item ? $"i{item}" : null,
                    ["any"] = step.Any,
                    ["before"] = step.Before,
                    ["note"] = step.Note,
                }))]),
            }))]),
            ["things"] = new JsonObject(
                used.Select(step => step.Skill).OfType<uint>().Distinct().Select(id => KeyValuePair.Create($"{id}", (JsonNode?)DescribeSkill(id)))
                    .Concat(used.Select(step => step.Item).OfType<uint>().Distinct().Select(id => KeyValuePair.Create($"i{id}", (JsonNode?)DescribeItem(id))))),
        });

        // After a patch a skill can be gone.
        JsonObject DescribeSkill(uint id) => skills.GetValueOrDefault(id) is not { } skill ? new JsonObject { ["name"] = "A skill that is gone" } : ItemTools.Tidy(new JsonObject
        {
            ["name"] = skill.Name,
            ["picture"] = $"/game/icon/{skill.Icon}.png",
            ["isAbility"] = skill.IsAbility ? true : null,
            ["cast"] = skill.Cast > 0 ? skill.Cast : null,
            ["recast"] = skill.Recast > 0 ? skill.Recast : null,
            ["does"] = skill.Describe?.Invoke(rotation.Level) is { Length: > 0 } does ? does : null,
        });

        JsonObject DescribeItem(uint id) => files.FindItem(id) is not { } item ? new JsonObject { ["name"] = "A potion that is gone", ["isAbility"] = true }
            : new JsonObject { ["name"] = item.Name, ["picture"] = $"/game/icon/{item.Icon}.png", ["isAbility"] = true };
    }

    private JobMatch FindJob(string name)
    {
        var job = files.FindJob(name) ?? throw new InvalidOperationException("There is no job with that name.");
        return job.Role is "crafter" or "gatherer" ? throw new InvalidOperationException("This is only for jobs that fight.") : job;
    }

    /// <summary>Guides write "Forbidden Chakra" and the game "the Forbidden Chakra".</summary>
    private static string Simplify(string name) =>
        name.Trim().Replace('’', '\'').ToLowerInvariant() is var plain && plain.StartsWith("the ", StringComparison.Ordinal) ? plain[4..] : plain;

    private static string? Shorten(string? text, int longest) => text is null || text.Length <= longest ? text : $"{text[..(longest - 1)].TrimEnd()}…";

    [GeneratedRegex(@"open|rotation|burst|filler|combo|loop", RegexOptions.IgnoreCase)]
    private static partial Regex OrderPattern();
}
