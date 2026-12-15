using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>What the game's files say about a duty's enemies and their skills, so that a guide can be compared with them.</summary>
public interface IFightNames
{
    /// <summary>The duty as Raid Mode lists it, or null when there is none with this name.</summary>
    JsonObject? FindDuty(string name);

    /// <summary>The BNpcName numbers of the enemies with exactly this name.</summary>
    IReadOnlyList<uint> FindEnemies(string name);

    /// <summary>The name as the game writes it, when a skill with this name shows a cast bar.</summary>
    string? FindCast(string name);
}

/// <summary>
/// Turns what the AI wrote about a duty into a guide for Raid Mode. What it says about its own certainty doesn't count:
/// enemies and casts are compared with the game's files, and a page only counts when the AI's search really had it.
/// </summary>
public static class GuideWriter
{
    private const int MostSections = 24;
    private const int MostAdvice = 12;
    private static readonly string[] Roles = ["tank", "healer", "melee", "ranged", "caster"];

    public static JsonObject Parameters => Schema.Object(
        Schema.Text("duty", "Its exact name in the Duty Finder.").Required(),
        Schema.List("sections", "The fight in order: one for each boss or phase, and one for what to do before it when that matters.", Schema.Object(
            Schema.Text("name", "The boss or the phase.").Required(),
            Schema.Choice("kind", null, "prep", "trash", "boss").Required(),
            Text("enemies", "The exact names of the enemies the player targets here. Raid Mode turns to this section when they do."),
            Schema.List("advice", "What matters most comes first.", Schema.Object(
                Schema.Text("mechanic", "What players call it.").Required(),
                Schema.Text("do", "One short order that starts with a verb, at most 52 characters.").Required(),
                Schema.Text("see", "What the player sees before it happens."),
                Schema.Text("detail", "What the short order leaves out."),
                Schema.Text("cast", "The exact name on the enemy's cast bar, only when there is one."),
                Schema.Text("role", "Leave it out when the advice is for everybody. Otherwise tank, healer, melee, ranged or caster."),
                Text("pages", "The addresses of the pages you read that say this. Two that agree are better than one.").Required())).Required())).Required());

    /// <param name="read">The addresses of the pages that the AI's searches gave it.</param>
    /// <returns>The guide, and what had to be left out of it.</returns>
    public static (JsonObject Guide, IReadOnlyList<string> Problems) Create(JsonObject duty, JsonArray sections, IReadOnlyDictionary<string, string> read, IFightNames names, DateTimeOffset now)
    {
        var problems = new List<string>();
        var sources = new Dictionary<string, JsonObject>();
        var written = new JsonArray();
        var at = now.ToString("yyyy-MM-dd'T'HH:mm:ss'Z'", CultureInfo.InvariantCulture);

        foreach (var section in sections.OfType<JsonObject>().Take(MostSections))
        {
            var name = Cut(section.Need("name"), 80);
            var kind = section.Text("kind") is { } said and ("prep" or "trash") ? said : "boss";
            var number = written.Count + 1;
            var enemies = new JsonArray();
            foreach (var enemy in List(section["enemies"]))
            {
                var ids = names.FindEnemies(enemy);
                if (ids.Count == 0)
                    problems.Add($"The game has no enemy called \"{Cut(enemy, 60)}\".");
                foreach (var id in ids)
                    enemies.Add(id);
            }

            var cards = new JsonArray();
            foreach (var advice in (section["advice"] as JsonArray ?? []).OfType<JsonObject>().Take(MostAdvice))
            {
                var mechanic = Cut(advice.Need("mechanic"), 80);
                var pages = List(advice["pages"]).Select(Tidy).Where(read.ContainsKey).Distinct().ToArray();
                if (pages.Length == 0)
                {
                    problems.Add($"\"{mechanic}\" was left out: your searches didn't give you any of its pages.");
                    continue;
                }

                var cast = advice.Text("cast") is { } bar ? names.FindCast(bar) : null;
                if (cast is null && advice.Text("cast") is { } wrong)
                    problems.Add($"No skill in the game has a cast bar with \"{Cut(wrong, 60)}\".");
                var ids = pages.Select(Source).ToArray();
                var agree = pages.Select(page => new Uri(page).Host).Distinct().Count() > 1;
                var role = advice.Text("role")?.ToLowerInvariant() is { } asked && Roles.Contains(asked) ? asked : null;
                var order = Cut(advice.Need("do"), 120);
                cards.Add(ItemTools.Tidy(new JsonObject
                {
                    ["id"] = $"written-{number}-{cards.Count + 1}",
                    ["type"] = cards.Count == 0 ? "lead" : "mechanic",
                    ["placement"] = cards.Count == 0 ? "lead" : "support",
                    ["mechanicName"] = mechanic,
                    ["command"] = order,
                    ["see"] = Cut(advice.Text("see"), 200),
                    ["detail"] = Cut(advice.Text("detail"), 600),
                    ["roleNotes"] = role is null ? null : new JsonObject { [role] = order },
                    ["castBar"] = cast is null ? null : new JsonObject { ["abilityName"] = cast, ["sourceIds"] = Texts(ids) },
                    ["trust"] = new JsonObject
                    {
                        ["facts"] = agree ? "corroborated" : "unverified",
                        ["editorial"] = "ai-synthesized",
                        ["confidence"] = agree ? "medium" : "low",
                        ["sourceIds"] = Texts(ids),
                    },
                }));
            }

            if (cards.Count == 0)
                continue;
            written.Add(ItemTools.Tidy(new JsonObject
            {
                ["id"] = $"written-{number}",
                ["order"] = number * 10,
                ["kind"] = kind,
                ["name"] = name,
                ["watch"] = enemies.Count == 0 ? null : new JsonObject
                {
                    ["enterWhen"] = new JsonArray(new JsonObject { ["type"] = "target", ["nameIds"] = enemies }),
                },
                ["cards"] = cards,
            }));
        }

        if (written.Count == 0)
            throw new InvalidOperationException($"Nothing was saved. {string.Join(" ", problems)} Search the web for the duty first, and give the addresses of the pages that you found.");
        return (new JsonObject
        {
            ["schemaVersion"] = 3,
            ["id"] = $"written-{duty["cfcId"]}",
            ["dutyId"] = duty["id"]!.DeepClone(),
            ["locale"] = "en",
            ["variant"] = "duty-finder",
            ["origin"] = "generated",
            ["reviewState"] = "unreviewed",
            ["createdAt"] = at,
            ["tracking"] = new JsonObject { ["mode"] = written.Count(section => (string)section!["kind"]! == "boss") > 1 ? "sequence" : "single-boss" },
            ["sections"] = written,
            ["sources"] = new JsonArray([.. sources.Values]),
        }, problems);

        string Source(string page)
        {
            if (!sources.TryGetValue(page, out var source))
            {
                var host = new Uri(page).Host;
                sources[page] = source = new JsonObject
                {
                    ["id"] = $"page-{sources.Count + 1}",
                    ["title"] = read[page] is { Length: > 0 } title ? Cut(title, 120) : host,
                    ["url"] = page,
                    ["kind"] = "community",
                    ["retrievedAt"] = at,
                };
            }

            return (string)source["id"]!;
        }
    }

    /// <summary>The pages that the web searches in a conversation gave the AI, with their titles where it has them.</summary>
    public static IReadOnlyDictionary<string, string> FindPages(JsonArray conversation)
    {
        var pages = new Dictionary<string, string>();
        foreach (var item in conversation.OfType<JsonObject>())
        {
            if ((string?)item["type"] == "web_search_call" && item["action"] is JsonObject action)
            {
                Add(action["url"], null);
                foreach (var source in (action["sources"] as JsonArray ?? []).OfType<JsonObject>())
                    Add(source["url"], source["title"]);
            }

            foreach (var part in (item["content"] as JsonArray ?? []).OfType<JsonObject>())
            {
                foreach (var note in (part["annotations"] as JsonArray ?? []).OfType<JsonObject>().Where(note => (string?)note["type"] == "url_citation"))
                    Add(note["url"], note["title"]);
            }
        }

        return pages;

        void Add(JsonNode? url, JsonNode? title)
        {
            var page = Tidy(url?.ToString() ?? "");
            if (!Uri.TryCreate(page, UriKind.Absolute, out var address) || address.Scheme != Uri.UriSchemeHttps)
                return;
            if (!pages.TryGetValue(page, out var known) || known.Length == 0)
                pages[page] = title?.ToString() ?? "";
        }
    }

    /// <summary>The same page always has the same address: without OpenAI's mark, the part after # or a slash at the end.</summary>
    private static string Tidy(string url) => url.Trim()
        .Replace("?utm_source=openai", "", StringComparison.Ordinal).Replace("&utm_source=openai", "", StringComparison.Ordinal).Split('#')[0].TrimEnd('/');

    private static Schema.Field Text(string name, string description) => Schema.List(name, description, new JsonObject { ["type"] = "string" });

    private static JsonArray Texts(IEnumerable<string> texts) => new([.. texts.Select(text => JsonValue.Create(text))]);

    private static IEnumerable<string> List(JsonNode? list) => (list as JsonArray ?? []).OfType<JsonValue>().Select(item => item.ToString().Trim()).Where(text => text.Length > 0).Take(20);

    [return: System.Diagnostics.CodeAnalysis.NotNullIfNotNull(nameof(text))]
    private static string? Cut(string? text, int most) => text is null || text.Length <= most ? text : $"{text[..(most - 1)].TrimEnd()}…";
}
