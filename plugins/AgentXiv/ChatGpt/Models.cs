using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;

namespace AgentXiv.ChatGpt;

/// <summary>A model this account can use, as OpenAI describes it.</summary>
public sealed record Model(
    string Id,
    string Name,
    string? Description,
    bool IsOlder,
    IReadOnlyList<string> Reasoning,
    string DefaultReasoning,
    long ContextTokens);

/// <summary>
/// The account's models in OpenAI's order. Everything here comes from OpenAI's own words, so a new model
/// needs no change: no name of a model may appear in this repository's code.
/// </summary>
public sealed class ModelList(IReadOnlyList<Model> all)
{
    /// <summary>The levels the interface has names for. A model can have others, meant for coding agents.</summary>
    private static readonly string[] KnownReasoning = ["low", "medium", "high", "xhigh", "max"];

    public IReadOnlyList<Model> All => all;

    private IEnumerable<Model> Current => all.Where(model => !model.IsOlder);

    /// <summary>For everyday questions, quick and light on the player's plan.</summary>
    public Model? Default => Find("everyday") ?? Quick;

    /// <summary>For small work behind the scenes, such as naming a chat.</summary>
    public Model? Quick => Find("affordable") ?? Find("fast") ?? Current.FirstOrDefault() ?? all.FirstOrDefault();

    /// <summary>What to ask: the player's choice, or the default when they made none or it is gone from the account.</summary>
    public AgentOptions Check(AgentOptions wanted)
    {
        var model = all.FirstOrDefault(model => model.Id == wanted.Model);
        if (model is not null && model.Reasoning.Contains(wanted.Reasoning))
            return wanted;
        model ??= Default;
        return model is null ? wanted : wanted with { Model = model.Id, Reasoning = model.DefaultReasoning };
    }

    private Model? Find(string word) =>
        Current.FirstOrDefault(model => model.Description?.Contains(word, StringComparison.OrdinalIgnoreCase) == true);

    public static ModelList Parse(JsonNode? body) => new([.. (body?["models"] as JsonArray ?? [])
        .OfType<JsonObject>()
        .Where(model => (string?)model["visibility"] == "list" && model["slug"] is not null && (bool?)model["supported_in_api"] != false)
        .Select(Read)]);

    public JsonArray Describe() => new([.. all.Select(model => new JsonObject
    {
        ["id"] = model.Id,
        ["name"] = model.Name,
        ["description"] = model.Description,
        ["isDefault"] = model == Default,
        ["isOlder"] = model.IsOlder,
        ["reasoning"] = new JsonArray([.. model.Reasoning.Select(level => JsonValue.Create(level))]),
        ["defaultReasoning"] = model.DefaultReasoning,
        ["contextTokens"] = model.ContextTokens,
    })]);

    private static Model Read(JsonObject model)
    {
        var id = (string)model["slug"]!;
        var description = (string?)model["description"];
        var offered = (model["supported_reasoning_levels"] as JsonArray ?? []).Select(level => (string?)level?["effort"]).ToHashSet();
        var reasoning = KnownReasoning.Where(offered.Contains).ToArray();
        if (reasoning.Length == 0)
            reasoning = ["low", "medium", "high"];
        var preferred = (string?)model["default_reasoning_level"];
        return new Model(
            id,
            (string?)model["display_name"] ?? id,
            description,
            model["upgrade"] is not null || StartsWith("Previous generation") || StartsWith("Legacy"),
            reasoning,
            reasoning.Contains(preferred) ? preferred! : reasoning[Math.Min(1, reasoning.Length - 1)],
            (long?)model["context_window"] ?? 200_000);

        bool StartsWith(string words) => description?.StartsWith(words, StringComparison.OrdinalIgnoreCase) == true;
    }
}
