using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>The best-in-slot sets that the Balance keeps on xivgear.app. The names of everything in a set come from the game's files.</summary>
public sealed class GearTool(GameFiles files, HttpClient http)
{
    private const int MostSets = 5;

    private static readonly (string Key, string Name)[] Slots =
    [
        ("Weapon", "weapon"), ("OffHand", "shield"), ("Head", "head"), ("Body", "body"), ("Hand", "hands"), ("Legs", "legs"), ("Feet", "feet"),
        ("Ears", "earrings"), ("Neck", "necklace"), ("Wrist", "bracelets"), ("RingRight", "right ring"), ("RingLeft", "left ring"),
    ];

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "get_best_in_slot",
            "The best-in-slot gear of a job at the highest level, with materia and food, as its mentors publish it. Use it instead of the web for \"what's BiS?\". " +
            "It is the goal for savage raiders, not the next upgrade for everybody.",
            Schema.Object(Schema.Text("job", "Its name or its three letters, such as Warrior or WAR.").Required()),
            async (arguments, ct) =>
            {
                if (files.FindJob(arguments.Need("job")) is not { } job)
                    throw new InvalidOperationException("There is no job with that name.");
                return (await ReadAsync(job, ct).ConfigureAwait(false)
                    ?? new JsonObject { ["problem"] = $"xivgear.app has no current best-in-slot set for {job.Name}. Look on the web, and tell the player where the set is from and which patch it is for." }).ToJsonString();
            }),
    ];

    /// <summary>The sets of a job, or null when there are none.</summary>
    public async Task<JsonObject?> ReadAsync(JobMatch job, CancellationToken ct) =>
        await Sites.ReadAsync(http, $"https://staticbis.xivgear.app/{job.Short.ToLowerInvariant()}/current.json", ct).ConfigureAwait(false) is JsonObject sheet
            ? Describe(sheet, job, files) : null;

    public static JsonObject Describe(JsonObject sheet, JobMatch job, GameFiles files)
    {
        // Some entries are only headings between the sets.
        var sets = ItemTools.List(sheet["sets"]).OfType<JsonObject>().Where(set => set["items"] is JsonObject { Count: > 0 }).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["job"] = job.Name,
            ["list"] = sheet["name"]?.DeepClone(),
            ["updated"] = ItemTools.Number(sheet["timestamp"]) is { } time
                ? DateTimeOffset.FromUnixTimeMilliseconds((long)time).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture) : null,
            ["sets"] = new JsonArray([.. sets.Take(MostSets).Select(DescribeSet)]),
            ["moreSets"] = sets.Length > MostSets ? sets.Length - MostSets : null,
            ["source"] = $"https://xivgear.app/?page=bis|{job.Short.ToLowerInvariant()}|current",
        });

        JsonNode DescribeSet(JsonObject set) => ItemTools.Tidy(new JsonObject
        {
            ["name"] = set["name"]?.DeepClone(),
            ["gear"] = new JsonObject(Slots
                .Select(slot => (slot.Name, Entry: set["items"]![slot.Key] as JsonObject))
                .Select(slot => (slot.Name, slot.Entry, Item: Find(slot.Entry?["id"])))
                .Where(slot => slot.Item is not null)
                .Select(slot => new KeyValuePair<string, JsonNode?>(slot.Name, ItemTools.Tidy(new JsonObject
                {
                    ["item"] = slot.Item!.Name,
                    ["itemLevel"] = slot.Item.ItemLevel,
                    ["picture"] = $"/game/icon/{slot.Item.Icon}.png",
                    ["materia"] = ItemTools.List(slot.Entry!["materia"]).OfType<JsonObject>().Select(socket => Find(socket["id"])?.Name).OfType<string>().ToArray()
                        is { Length: > 0 } materia ? string.Join(", ", materia) : null,
                    ["relicStats"] = slot.Entry["relicStats"] is JsonObject stats
                        ? string.Join(", ", stats.Where(stat => ItemTools.Number(stat.Value) > 0).Select(stat => $"{ChosenStats.FindName(stat.Key)} {stat.Value}")) : null,
                })))),
            ["food"] = Find(set["food"])?.Name,
        });

        ItemMatch? Find(JsonNode? id) => uint.TryParse($"{id}", NumberStyles.None, CultureInfo.InvariantCulture, out var number) ? files.FindItem(number) : null;
    }
}
