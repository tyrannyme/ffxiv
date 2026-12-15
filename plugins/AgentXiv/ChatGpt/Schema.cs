using System;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;

namespace AgentXiv.ChatGpt;

/// <summary>Describes what a tool takes, as a JSON schema: Schema.Object(Schema.Text("query", "Words from the name").Required(), …).</summary>
public static class Schema
{
    public sealed record Field(string Name, JsonObject Type, bool IsRequired = false)
    {
        public Field Required() => this with { IsRequired = true };
    }

    public static JsonObject Object(params Field[] fields) => new()
    {
        ["type"] = "object",
        ["properties"] = new JsonObject(fields.Select(field => new System.Collections.Generic.KeyValuePair<string, JsonNode?>(field.Name, field.Type))),
        ["required"] = new JsonArray([.. fields.Where(field => field.IsRequired).Select(field => JsonValue.Create(field.Name))]),
        ["additionalProperties"] = false,
    };

    public static Field Text(string name, string? description = null) => Create(name, "string", description);
    public static Field Number(string name, string? description = null) => Create(name, "number", description);
    public static Field Integer(string name, string? description = null) => Create(name, "integer", description);
    public static Field Flag(string name, string? description = null) => Create(name, "boolean", description);

    public static Field Choice(string name, string? description, params string[] choices)
    {
        var field = Create(name, "string", description);
        field.Type["enum"] = new JsonArray([.. choices.Select(choice => JsonValue.Create(choice))]);
        return field;
    }

    public static Field List(string name, string? description, JsonObject item)
    {
        var field = Create(name, "array", description);
        field.Type["items"] = item;
        return field;
    }

    private static Field Create(string name, string type, string? description)
    {
        var schema = new JsonObject { ["type"] = type };
        if (description is not null)
            schema["description"] = description;
        return new Field(name, schema);
    }
}

/// <summary>
/// Reads what the model sent. A model sometimes sends a number as text or leaves something out, so these
/// take what can be understood and only refuse what can't be guessed.
/// </summary>
public static class Arguments
{
    /// <summary>The trimmed text, or null when there is none.</summary>
    public static string? Text(this JsonObject arguments, string name) =>
        arguments[name] is JsonValue value && value.ToString().Trim() is { Length: > 0 } text ? text : null;

    public static string Need(this JsonObject arguments, string name) =>
        arguments.Text(name) ?? throw new ArgumentException($"\"{name}\" is missing.");

    public static double? Number(this JsonObject arguments, string name) =>
        double.TryParse(arguments.Text(name), NumberStyles.Float, CultureInfo.InvariantCulture, out var number) && double.IsFinite(number) ? number : null;

    public static float NeedNumber(this JsonObject arguments, string name) =>
        (float?)arguments.Number(name) ?? throw new ArgumentException($"\"{name}\" must be a number.");

    public static int Integer(this JsonObject arguments, string name, int otherwise, int least, int most) =>
        (int)Math.Clamp(arguments.Number(name) ?? otherwise, least, most);

    /// <summary>A number that identifies something, or null when there is none.</summary>
    public static uint? Id(this JsonObject arguments, string name) =>
        arguments.Number(name) is > 0 and <= uint.MaxValue and var id ? (uint)id : null;

    public static uint NeedId(this JsonObject arguments, string name) =>
        arguments.Id(name) ?? throw new ArgumentException($"\"{name}\" must be a positive number.");

    public static bool Flag(this JsonObject arguments, string name, bool otherwise = false) =>
        bool.TryParse(arguments.Text(name), out var flag) ? flag : otherwise;
}
