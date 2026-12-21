using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game.Unlocks;

/// <summary>
/// What is left until the player can enter a duty, take up a job or use something. The order of the quests comes from the game's files, and what
/// is done from the running game.
/// </summary>
public sealed class UnlockTools(GameFiles files, ILiveGame? game)
{
    private const int MostFound = 8;
    private const int MostSteps = 12;
    private const string NotInGame = "What you’ve done can’t be seen until you’re in the game.";

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "plan_unlock",
            "Everything left until the player can enter a duty, take up a job, do a quest or use an emote or action: the quests in order, what they have finished, who starts the next one and where. " +
            "Use it for \"how do I unlock X?\", \"why can't I enter X?\" and \"what's left until X?\". For anything else, such as flying, retainers or a tribe, pass the name of the quest that opens it. " +
            "End with a link to its `card` on a line of its own: the card has every step, place and level, so say only how far they are and what comes first. For several things, make a list in which every item starts with a link to its `card`: that becomes one card.",
            Schema.Object(Schema.Text("what", "The name of the duty, job, quest, emote or action, as the game writes it.").Required()),
            async (arguments, ct) => (await PlanAsync(arguments.Need("what"), ct).ConfigureAwait(false)).ToJsonString()),
    ];

    /// <summary>For the card.</summary>
    public async Task<JsonObject> DescribeAsync(UnlockKind kind, uint id, CancellationToken ct)
    {
        var duty = kind == UnlockKind.Duty ? files.Unlocks.FindDuty(id) : null;
        IReadOnlyList<uint> quests = kind switch
        {
            UnlockKind.Duty => duty?.Quests ?? [],
            UnlockKind.Job => files.Unlocks.FindJobQuest(id) is { } quest ? [quest] : [],
            _ => files.Unlocks.FindQuest(id) is null ? [] : [id],
        };
        if (duty is null && quests.Count == 0)
            return Problem("The game’s files don’t say what opens this.");
        if (await ReadJourneyAsync(quests, duty?.Id, ct).ConfigureAwait(false) is not { } journey)
            return Problem(NotInGame);

        var planner = new UnlockPlanner(files.Unlocks, job => files.FindJob(job)?.Name, journey);
        var plan = duty is not null ? planner.PlanDuty(duty) : planner.PlanQuest(quests[0]);
        if (duty is { IsKnown: false } && !plan.IsOpen)
            return Problem("The game’s files don’t say what opens this.");
        // After a patch a quest can be done and the duty still closed, and then nothing is left to say.
        var isOpen = plan.IsOpen || plan.Steps.Count == 0;
        var opens = quests.Count > 0 ? files.Unlocks.FindQuest(quests[0]) : null;
        return ItemTools.Tidy(new JsonObject
        {
            ["name"] = duty?.Name ?? (kind == UnlockKind.Job ? files.FindJob(id)?.Name : null) ?? opens?.Name,
            ["kind"] = duty is not null ? duty.Kind : kind == UnlockKind.Job ? "Job" : opens is { Gives.Count: > 0 } ? $"Quest for {string.Join(" and ", opens.Gives.Take(3))}" : "Quest",
            ["picture"] = duty is not null ? $"/game/duty/{duty.Id}.png" : opens is { Picture: > 0 } ? $"/game/icon/{opens.Picture}.png"
                : plan.Steps.Select(step => step.Place).OfType<QuestPlace>().Select(place => files.Zones.Find(place.Zone)).FirstOrDefault(zone => zone is not null) is { } first ? $"/game/zone/{first.Id}.png" : null,
            ["level"] = (duty?.Level ?? opens?.Level) is > 0 and var level ? level : null,
            ["itemLevel"] = duty?.ItemLevel is > 0 and var itemLevel ? itemLevel : null,
            ["isOpen"] = isOpen ? true : null,
            ["needs"] = isOpen || plan.Needs.Count == 0 ? null : new JsonArray([.. plan.Needs.Select(need => (JsonNode?)ItemTools.Tidy(new JsonObject
            {
                ["title"] = need.Title, ["note"] = need.Note, ["isDone"] = need.IsDone,
            }))]),
            ["steps"] = isOpen ? null : new JsonArray([.. plan.Steps.Select(step => (JsonNode?)ItemTools.Tidy(new JsonObject
            {
                ["kind"] = step.Kind.ToString().ToLowerInvariant(),
                ["id"] = step.Id,
                ["name"] = step.Name,
                ["count"] = step.Count > 1 ? step.Count : null,
                ["isStarted"] = step.IsStarted ? true : null,
                ["needs"] = step.Needs,
                ["person"] = step.Place?.Person,
                ["place"] = step.Place is { } place ? ItemCards.DescribePlace(files, place.Zone, place.X, place.Y, journey.At) : null,
            }))]),
        });
    }

    internal async Task<JsonObject> PlanAsync(string asked, CancellationToken ct)
    {
        var found = Find(files.Unlocks.All, asked);
        if (found.Count == 0)
            return Problem("Nothing in the game has that name. Find out which quest opens it, and ask again with the name of that quest.");
        if (found.Count > 1)
        {
            var problem = Problem("Several things match. Ask again with one of these names, or find out which quest opens it and use its name.");
            problem["closest"] = new JsonArray([.. found.Take(MostFound).Select(one => JsonValue.Create($"{one.Name} ({one.Kind.ToString().ToLowerInvariant()})"))]);
            return problem;
        }

        var what = found[0];
        var (kind, id) = (what.Kind == UnlockKind.Reward ? UnlockKind.Quest : what.Kind, what.Id);
        if (kind == UnlockKind.Quest && what.Quests.Count > 1)
        {
            if (await ReadJourneyAsync(what.Quests, null, ct).ConfigureAwait(false) is not { } journey)
                return Problem(NotInGame);
            id = new UnlockPlanner(files.Unlocks, _ => null, journey).Choose(what.Quests) ?? id;
        }

        var card = await DescribeAsync(kind, id, ct).ConfigureAwait(false);
        if (card.ContainsKey("problem"))
        {
            if (kind == UnlockKind.Duty && files.Unlocks.FindDuty(id) is { IsKnown: false })
                card["next"] = $"Find out which quest opens {what.Name}, and ask again with the name of that quest.";
            return card;
        }

        return ForModel(card, $"/unlock/{kind.ToString().ToLowerInvariant()}/{id}");
    }

    /// <summary>What has exactly this name, or else has every word of it. A quest only counts when nothing else does.</summary>
    internal static IReadOnlyList<Unlockable> Find(IReadOnlyList<Unlockable> all, string asked)
    {
        var name = Simplify(asked);
        if (name.Length == 0)
            return [];
        if (all.Where(one => Simplify(one.Name) == name).OrderBy(one => one.Kind).Take(1).ToArray() is { Length: 1 } exact)
            return exact;
        var words = name.Split(' ');
        var matches = all.Where(one => Simplify(one.Name).Split(' ') is var has && words.All(has.Contains)).OrderBy(one => one.Kind).ThenBy(one => one.Name.Length).ToArray();
        var first = matches.Where(one => one.Kind != UnlockKind.Quest).ToArray();
        if (first.Length == 0)
            first = matches;
        // Glamour is two actions of one quest.
        return first.Length > 1 && first.All(one => one.Kind == UnlockKind.Reward && one.Quests.SequenceEqual(first[0].Quests)) ? [first[0]] : first;
    }

    private static string Simplify(string name)
    {
        var words = string.Concat(name.Replace("'", "", StringComparison.Ordinal).Replace("’", "", StringComparison.Ordinal).Select(letter => char.IsLetterOrDigit(letter) ? char.ToLowerInvariant(letter) : ' '))
            .Split(' ', StringSplitOptions.RemoveEmptyEntries);
        return string.Join(' ', words is ["the", _, ..] ? words[1..] : words);
    }

    private async Task<Journey?> ReadJourneyAsync(IReadOnlyList<uint> quests, uint? duty, CancellationToken ct)
    {
        var (allQuests, allDuties) = UnlockPlanner.FindAll(files.Unlocks, quests, duty);
        return game is null ? null : await game.GetJourneyAsync(allQuests, allDuties, ct).ConfigureAwait(false);
    }

    private static JsonObject ForModel(JsonObject card, string address)
    {
        var steps = ItemTools.List(card["steps"]).OfType<JsonObject>().ToArray();
        var isOpen = card.ContainsKey("isOpen");
        return ItemTools.Tidy(new JsonObject
        {
            ["name"] = card["name"]!.DeepClone(),
            ["kind"] = card["kind"]?.DeepClone(),
            ["card"] = address,
            ["alreadyHasIt"] = isOpen,
            ["needs"] = card["needs"]?.DeepClone(),
            ["questsLeft"] = isOpen ? null : steps.Where(step => (string?)step["kind"] is "quest" or "story").Sum(step => (int?)step["count"] ?? 1),
            ["steps"] = isOpen ? null : new JsonArray([.. steps.Take(MostSteps).Select((step, index) => (JsonNode?)ItemTools.Tidy(new JsonObject
            {
                ["do"] = Describe(step),
                ["needs"] = step["needs"]?.DeepClone(),
                ["with"] = (string?)step["kind"] is "person" or "machine" ? null : step["person"]?.DeepClone(),
                ["zone"] = step["place"]?["zone"]?.DeepClone(),
                ["x"] = index == 0 ? step["place"]?["x"]?.DeepClone() : null,
                ["y"] = index == 0 ? step["place"]?["y"]?.DeepClone() : null,
            }))]),
            ["moreSteps"] = steps.Length > MostSteps ? steps.Length - MostSteps : null,
            ["opensIt"] = isOpen || steps.Length <= MostSteps ? null : Describe(steps[^1]),
            ["note"] = steps.Any(step => (string?)step["kind"] is "person") ? "The game's files don't say everything that this person asks for first. Look it up when that matters." : null,
        });

        static string Describe(JsonObject step) => (string?)step["kind"] switch
        {
            "story" when step["count"] is { } count => $"{count} main story quests, next: {step["name"]}",
            "story" => $"main story quest {step["name"]}",
            "duty" => $"clear {step["name"]}",
            "person" => $"talk to {step["name"]}",
            "machine" => $"use the {step["name"]}",
            _ => $"quest {step["name"]}",
        } + (step.ContainsKey("isStarted") ? " (in their journal)" : "");
    }

    private static JsonObject Problem(string text) => new() { ["problem"] = text };
}
