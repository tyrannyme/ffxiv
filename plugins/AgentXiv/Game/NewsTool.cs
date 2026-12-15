using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>What Square Enix writes on the Lodestone, read through lodestonenews.com.</summary>
public sealed class NewsTool(HttpClient http, PlayerClock clock)
{
    private const string Site = "https://lodestonenews.com/news";

    /// <summary>What the site calls each kind of maintenance, and what that means to a player.</summary>
    private static readonly (string Key, string Name)[] Maintenance =
        [("game", "The game"), ("lodestone", "The Lodestone"), ("mog", "Online store and Mog Station"), ("companion", "Companion app"), ("psn", "PlayStation Network")];

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "get_news",
            "The official news from the Lodestone, as it is now, so the web knows nothing newer. maintenance: everything that is down or planned, on the player's own clock. " +
            "topics: events, patches and campaigns. updates: what was updated. notices: known problems and other notices.",
            Schema.Object(Schema.Choice("kind", null, "maintenance", "topics", "updates", "notices").Required()),
            async (arguments, ct) =>
            {
                var kind = arguments.Need("kind");
                var page = kind switch
                {
                    "maintenance" => await Sites.ReadAsync(http, $"{Site}/maintenance/current?locale=na", ct).ConfigureAwait(false),
                    "topics" => await Sites.ReadAsync(http, $"{Site}/topics?locale=na&limit=10", ct).ConfigureAwait(false),
                    "updates" => await Sites.ReadAsync(http, $"{Site}/updates?locale=na&limit=10", ct).ConfigureAwait(false),
                    "notices" => await Sites.ReadAsync(http, $"{Site}/notices?locale=na&limit=10", ct).ConfigureAwait(false),
                    _ => throw new InvalidOperationException("There is no news of that kind."),
                };
                var now = DateTimeOffset.UtcNow;
                return new JsonObject
                {
                    [kind] = page switch
                    {
                        JsonObject current when kind == "maintenance" => DescribeMaintenance(current, clock, now),
                        JsonArray articles => DescribeArticles(articles, clock),
                        _ => throw new InvalidOperationException("The news can't be read right now."),
                    },
                    ["source"] = $"https://na.finalfantasyxiv.com/lodestone/{(kind == "topics" ? "topics" : "news")}/",
                }.ToJsonString();
            }),
    ];

    public static JsonObject DescribeMaintenance(JsonObject page, PlayerClock clock, DateTimeOffset now) =>
        new(Maintenance.Select(kind => new KeyValuePair<string, JsonNode?>(kind.Name, page[kind.Key] is not JsonArray entries
            ? "unknown"
            : entries.OfType<JsonObject>().Select(entry => DescribeOutage(entry, clock, now)).OfType<JsonNode>().ToArray() is { Length: > 0 } planned ? new JsonArray(planned) : "nothing announced")));

    public static JsonArray DescribeArticles(JsonArray articles, PlayerClock clock) => new([.. articles.OfType<JsonObject>().Select(article => ItemTools.Tidy(new JsonObject
    {
        ["title"] = article["title"]?.DeepClone(),
        ["date"] = ReadTime(article["time"]) is { } time ? clock.ToLocal(time).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture) : null,
        ["about"] = article["description"]?.DeepClone(),
        ["source"] = article["url"]?.DeepClone(),
    }))]);

    private static JsonObject? DescribeOutage(JsonObject entry, PlayerClock clock, DateTimeOffset now)
    {
        if (ReadTime(entry["start"]) is not { } start || ReadTime(entry["end"]) is not { } end || end <= now)
            return null;
        return new JsonObject
        {
            ["starts"] = start <= now ? "it has started" : clock.Describe(start, now),
            ["ends"] = clock.Describe(end, now),
            ["title"] = entry["title"]?.DeepClone(),
            ["source"] = entry["url"]?.DeepClone(),
        };
    }

    private static DateTimeOffset? ReadTime(JsonNode? node) =>
        DateTimeOffset.TryParse($"{node}", CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var time) ? time : null;
}
