using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>The raid guides that come with the plugin, one for each duty. They are the files in guides/, built into it.</summary>
public sealed class RaidGuides
{
    private const string Prefix = "guides/";
    private static readonly string[] Advice = ["mechanicName", "when", "see", "command", "detail", "roleNotes"];

    private readonly Lazy<Dictionary<uint, (string Resource, JsonObject Duty)>> guides = new(() => typeof(RaidGuides).Assembly
        .GetManifestResourceNames()
        .Where(name => name.StartsWith(Prefix, StringComparison.Ordinal))
        .Select(name => (Resource: name, Duty: Read(name)["duty"]!.AsObject()))
        .ToDictionary(guide => (uint)guide.Duty["cfcId"]!));

    /// <summary>The ContentFinderCondition number of every duty with a guide.</summary>
    public IReadOnlyList<uint> Ids => [.. guides.Value.Keys];

    /// <summary>Name, expansion, kind and level of every duty with a guide.</summary>
    public JsonArray DescribeDuties() => new([.. guides.Value.Values.Select(guide => guide.Duty.DeepClone())]);

    public JsonObject? Find(uint duty) => guides.Value.TryGetValue(duty, out var guide) ? Read(guide.Resource)["guide"]!.AsObject() : null;

    public IReadOnlyList<Tool> CreateTools() =>
    [
        new Tool("game", "get_raid_guide",
            "The guide for a dungeon, trial or raid that the player can open in Raid Mode: what to watch for and what to do, boss by boss. " +
            "Use it before you explain a fight. An AI wrote most of them from the sources they list, so say so when the player relies on a detail.",
            Schema.Object(Schema.Text("duty", "Its name as in the Duty Finder, such as The Navel (Hard).").Required()),
            (arguments, _) =>
            {
                var asked = Simplify(arguments.Need("duty"));
                var named = guides.Value.Select(guide => (Id: guide.Key, Name: (string)guide.Value.Duty["name"]!)).ToArray();
                var close = named.Where(duty => Simplify(duty.Name).Contains(asked, StringComparison.Ordinal)).OrderBy(duty => duty.Name.Length).ToArray();
                var exact = Array.FindAll(named, duty => Simplify(duty.Name) == asked);
                return Task.FromResult<ToolResult>(exact.Length == 1 ? Explain(exact[0].Id, exact[0].Name)
                    : close.Length == 1 ? Explain(close[0].Id, close[0].Name)
                    : new JsonObject
                    {
                        ["problem"] = "There is no guide for a duty with exactly that name.",
                        ["closest"] = new JsonArray([.. close.Take(8).Select(duty => JsonValue.Create(duty.Name))]),
                    }.ToJsonString());
            }),
    ];

    /// <summary>The words of a guide, without what only Raid Mode needs to follow the fight.</summary>
    private string Explain(uint id, string name)
    {
        var guide = Find(id)!;
        return new JsonObject
        {
            ["duty"] = name,
            ["raidMode"] = $"/?mode=raid&duty={id}",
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
    private static string Simplify(string name) => new([.. name.Where(char.IsLetterOrDigit).Select(char.ToLowerInvariant)]);
}
