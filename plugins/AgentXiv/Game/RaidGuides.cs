using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>
/// The raid guides, one for each duty. Most come with the plugin: they are the files in guides/, built into it.
/// For a duty without one the AI can write one, which is saved on the player's computer.
/// </summary>
/// <param name="folder">Where written guides are saved, or null to have only the built-in ones.</param>
public sealed class RaidGuides(IFightNames? names = null, string? folder = null)
{
    private const string Prefix = "guides/";
    private static readonly string[] Advice = ["mechanicName", "when", "see", "command", "detail", "roleNotes"];

    private readonly Lazy<Dictionary<uint, (string Resource, JsonObject Duty)>> guides = new(() => typeof(RaidGuides).Assembly
        .GetManifestResourceNames()
        .Where(name => name.StartsWith(Prefix, StringComparison.Ordinal))
        .Select(name => (Resource: name, Duty: Read(name)["duty"]!.AsObject()))
        .ToDictionary(guide => (uint)guide.Duty["cfcId"]!));

    private readonly Lock gate = new();
    private Dictionary<uint, JsonObject>? written;

    /// <summary>The ContentFinderCondition number of every duty with a guide.</summary>
    public IReadOnlyList<uint> Ids => [.. guides.Value.Keys, .. Written.Keys];

    /// <summary>Name, expansion, kind and level of every duty with a guide.</summary>
    public JsonArray DescribeDuties() => new([.. guides.Value.Values.Select(guide => guide.Duty).Concat(Written.Values.Select(page => page["duty"]!.AsObject())).Select(duty => duty.DeepClone())]);

    public JsonObject? Find(uint duty) => guides.Value.TryGetValue(duty, out var guide) ? Read(guide.Resource)["guide"]!.AsObject()
        : Written.TryGetValue(duty, out var page) ? page["guide"]!.DeepClone().AsObject() : null;

    /// <summary>The guides that the AI wrote here, by duty.</summary>
    private Dictionary<uint, JsonObject> Written
    {
        get
        {
            lock (gate)
                return written ??= ReadWritten();
        }
    }

    private Dictionary<uint, JsonObject> ReadWritten()
    {
        var found = new Dictionary<uint, JsonObject>();
        if (folder is null || !Directory.Exists(folder))
            return found;
        foreach (var file in Directory.EnumerateFiles(folder, "*.json"))
        {
            try
            {
                // A later version of the plugin can come with a guide for the same duty.
                if (uint.TryParse(Path.GetFileNameWithoutExtension(file), NumberStyles.None, CultureInfo.InvariantCulture, out var duty) && !guides.Value.ContainsKey(duty)
                    && JsonNode.Parse(File.ReadAllText(file)) is JsonObject page && page["duty"] is JsonObject && page["guide"] is JsonObject)
                    found[duty] = page;
            }
            catch (JsonException)
            {
                // Not a whole file. The AI can write the guide again.
            }
        }

        return found;
    }

    /// <summary>Forgets a guide that the AI wrote. The ones that come with the plugin stay.</summary>
    public void Delete(uint duty)
    {
        if (folder is null || !Written.ContainsKey(duty))
            return;
        File.Delete(FindFile(duty));
        lock (gate)
            written = null;
    }

    private string FindFile(uint duty) => Path.Combine(folder!, $"{duty.ToString(CultureInfo.InvariantCulture)}.json");

    private ToolResult Save(JsonObject arguments, JsonArray conversation)
    {
        if (names is null || folder is null)
            throw new InvalidOperationException("Guides can't be saved here.");
        if (names.FindDuty(arguments.Need("duty")) is not { } duty)
            throw new InvalidOperationException("The game has no dungeon, trial or raid with exactly that name.");
        var id = (uint)duty["cfcId"]!;
        if (guides.Value.ContainsKey(id))
            throw new InvalidOperationException("This duty has a guide already. Read it with get_raid_guide.");
        var (guide, problems) = GuideWriter.Create(duty, arguments["sections"] as JsonArray ?? [], GuideWriter.FindPages(conversation), names, DateTimeOffset.UtcNow);
        Directory.CreateDirectory(folder);
        var file = FindFile(id);
        File.WriteAllText($"{file}.new", new JsonObject { ["schemaVersion"] = 1, ["duty"] = duty, ["guide"] = guide }.ToJsonString());
        File.Move($"{file}.new", file, overwrite: true);
        lock (gate)
            written = null;
        var cards = guide["sections"]!.AsArray().SelectMany(section => section!["cards"]!.AsArray()).ToArray();
        return new JsonObject
        {
            ["saved"] = (string)duty["name"]!,
            ["raidMode"] = $"/?mode=raid&duty={id}",
            ["advice"] = cards.Length,
            ["onTwoSitesOrMore"] = cards.Count(card => (string?)card!["trust"]!["facts"] == "corroborated"),
            ["problems"] = problems.Count == 0 ? null : new JsonArray([.. problems.Select(problem => JsonValue.Create(problem))]),
        }.ToJsonString();
    }

    public IReadOnlyList<Tool> CreateTools() =>
    [
        new Tool("game", "get_raid_guide",
            "The guide for a dungeon, trial or raid that the player can open in Raid Mode: what to watch for and what to do, boss by boss. " +
            "Use it before you explain a fight. `checked` says whether somebody compared it with the fight's data. When not, say so in a few words in your answer.",
            Schema.Object(Schema.Text("duty", "Its name as in the Duty Finder, such as The Navel (Hard).").Required()),
            (arguments, _) =>
            {
                var asked = Simplify(arguments.Need("duty"));
                var named = guides.Value.Select(guide => (Id: guide.Key, Name: (string)guide.Value.Duty["name"]!))
                    .Concat(Written.Select(page => (Id: page.Key, Name: (string)page.Value["duty"]!["name"]!))).ToArray();
                var close = named.Where(duty => Simplify(duty.Name).Contains(asked, StringComparison.Ordinal)).OrderBy(duty => duty.Name.Length).ToArray();
                var exact = Array.FindAll(named, duty => Simplify(duty.Name) == asked);
                return Task.FromResult<ToolResult>(exact.Length == 1 ? Explain(exact[0].Id, exact[0].Name)
                    : close.Length == 1 ? Explain(close[0].Id, close[0].Name)
                    : new JsonObject
                    {
                        ["problem"] = names?.FindDuty(arguments.Need("duty")) is null
                            ? "There is no guide for a duty with exactly that name."
                            : "Nobody wrote a guide for this duty yet. Look the fight up on the web to answer. When the player wants a guide, write it with save_raid_guide.",
                        ["closest"] = new JsonArray([.. close.Take(8).Select(duty => JsonValue.Create(duty.Name))]),
                    }.ToJsonString());
            }),
        new Tool("game", "save_raid_guide",
            "Write a guide that the player opens in Raid Mode, for a duty that has none. First read about the whole fight on at least two sites. Leave out what no page says, " +
            "and never fill a gap from memory. It compares the names of enemies and casts with the game's files, and takes only pages that your searches gave you. " +
            "It returns what it had to leave out: correct that and save once more.",
            GuideWriter.Parameters,
            (arguments, _) => Task.FromResult(Save(arguments, [])))
        {
            RunInConversation = (arguments, conversation, _) => Task.FromResult(Save(arguments, conversation)),
        },
    ];

    /// <summary>The words of a guide, without what only Raid Mode needs to follow the fight.</summary>
    private string Explain(uint id, string name)
    {
        var guide = Find(id)!;
        return new JsonObject
        {
            ["duty"] = name,
            ["raidMode"] = $"/?mode=raid&duty={id}",
            // The date when somebody compared every card with the fight's data. Many guides were wrong before that.
            ["checked"] = (string?)guide["checkedOn"] is { Length: > 0 } date ? $"Yes, on {date}." : "No. An AI wrote it from its sources and some of its advice can be wrong, so tell the player that it isn't checked yet.",
            ["sections"] = new JsonArray([.. guide["sections"]!.AsArray().Select(section => (JsonNode?)new JsonObject
            {
                ["name"] = section!["name"]!.DeepClone(),
                ["kind"] = section["kind"]!.DeepClone(),
                ["advice"] = new JsonArray([.. section["cards"]!.AsArray().Select(card => (JsonNode?)new JsonObject(
                    Advice.Where(field => card![field] is not null).Select(field => KeyValuePair.Create(field, card![field]?.DeepClone()))))]),
            })]),
            ["sources"] = new JsonArray([.. guide["sources"]!.AsArray().Select(source => source!["url"]!.DeepClone())]),
        }.ToJsonString();
    }

    private static JsonObject Read(string resource)
    {
        using Stream file = typeof(RaidGuides).Assembly.GetManifestResourceStream(resource)!;
        return JsonNode.Parse(file)!.AsObject();
    }

    /// <summary>Only letters and digits, because the game writes "Tam–Tara" and "Brayflox's" with signs of its own.</summary>
    internal static string Simplify(string name) => new([.. name.Where(char.IsLetterOrDigit).Select(char.ToLowerInvariant)]);
}
