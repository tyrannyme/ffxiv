using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Runtime.CompilerServices;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.ChatGpt;

/// <summary>Something the model can call. <see cref="Parameters"/> is a JSON schema.</summary>
public sealed record Tool(
    string Group,
    string Name,
    string Description,
    JsonObject Parameters,
    Func<JsonObject, CancellationToken, Task<ToolResult>> Run)
{
    /// <summary>For a tool that also needs to know what the model read. Used instead of Run, with the conversation so far.</summary>
    public Func<JsonObject, JsonArray, CancellationToken, Task<ToolResult>>? RunInConversation { get; init; }
}

/// <summary>What a tool gives back: text, and sometimes a picture for the model to look at.</summary>
/// <param name="IsPictureForPlayer">False for one that only the model needs. The chat doesn't show it, and later answers go without it.</param>
/// <param name="LastWords">Ends the answer, with this as the last thing the player reads.</param>
public sealed record ToolResult(string Text, byte[]? Picture = null, string PictureType = "image/jpeg", string? LastWords = null, bool IsPictureForPlayer = true)
{
    /// <summary>More of them that only the model needs.</summary>
    public IReadOnlyList<ToolPicture> Pictures { get; init; } = [];

    public static implicit operator ToolResult(string text) => new(text);
}

public sealed record ToolPicture(byte[] Data, string Type)
{
    public string ToDataUrl() => $"data:{Type};base64,{Convert.ToBase64String(Data)}";
}

/// <summary>What happens while the model answers, in order.</summary>
public abstract record AgentEvent
{
    public sealed record Text(string Delta) : AgentEvent;

    /// <summary>A short summary of what the model is thinking about.</summary>
    public sealed record Reasoning(string Delta) : AgentEvent;

    /// <summary>The next text or summary is a new one.</summary>
    public sealed record NewPart : AgentEvent;

    /// <summary>A page that the answer is based on.</summary>
    public sealed record Cited(string Url, string Title) : AgentEvent;
    public sealed record ToolStarted(string CallId, string Name, string Arguments) : AgentEvent;
    public sealed record ToolFinished(string CallId, ToolResult Result, bool Failed) : AgentEvent;

    /// <summary>One request is done, and what it used. Its answer is now in the conversation.</summary>
    public sealed record StepFinished(long InputTokens, long CachedTokens, long OutputTokens) : AgentEvent;
}

/// <summary>What a request needs besides the conversation.</summary>
public sealed record AgentOptions(string Model, string Reasoning, string Instructions);

/// <summary>
/// Answers one message: asks the model, runs the tools it calls and asks again until it is done.
/// OpenAI keeps nothing, so every request carries the whole conversation.
/// https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations
/// </summary>
public sealed class Agent(HttpClient http, SignIn signIn, OpenAiEndpoints endpoints, IReadOnlyList<Tool> tools)
{
    private const int MaxSteps = 50;
    private const int MaxRetries = 2;

    private static readonly Dictionary<string, string> GroupDescriptions = new()
    {
        ["game"] = "Final Fantasy XIV as it runs on the player's PC: what is happening now, the game's own data, and actions.",
    };

    /// <summary>Waits before another try. Tests replace it.</summary>
    public Func<int, CancellationToken, Task> Wait { get; init; } =
        (attempt, ct) => Task.Delay(TimeSpan.FromSeconds(2 * (attempt + 1)), ct);

    private static readonly TimeSpan ModelsAge = TimeSpan.FromHours(1);
    private (ModelList List, DateTimeOffset At)? models;

    /// <summary>Another account can have other models.</summary>
    public void ForgetModels() => models = null;

    /// <summary>The models this account can use, straight from OpenAI.</summary>
    public async Task<ModelList> GetModelsAsync(CancellationToken ct)
    {
        using var response = await SendAsync(() => new HttpRequestMessage(HttpMethod.Get, $"{endpoints.Api}/models"), ct).ConfigureAwait(false);
        var list = ModelList.Parse(JsonNode.Parse(await response.Content.ReadAsStringAsync(ct).ConfigureAwait(false)));
        models = (list, DateTimeOffset.UtcNow);
        return list;
    }

    /// <summary>The list from a moment ago, or a new one.</summary>
    public async Task<ModelList> GetRecentModelsAsync(CancellationToken ct) =>
        models is { } known && DateTimeOffset.UtcNow - known.At < ModelsAge ? known.List : await GetModelsAsync(ct).ConfigureAwait(false);

    /// <summary>Asks for text only, without tools.</summary>
    public async Task<string> WriteAsync(AgentOptions options, JsonArray conversation, CancellationToken ct)
    {
        var text = new StringBuilder();
        await foreach (var message in StreamAsync(CreateBody(options, conversation, []), ct).ConfigureAwait(false))
        {
            if ((string?)message["type"] == "response.output_text.delta")
                text.Append((string?)message["delta"]);
        }

        return text.ToString();
    }

    /// <param name="conversation">
    /// The conversation so far, ending with the player's message. The model's answers and the results of
    /// its tools are added to it.
    /// </param>
    public async IAsyncEnumerable<AgentEvent> RunAsync(
        AgentOptions options, JsonArray conversation, [EnumeratorCancellation] CancellationToken ct)
    {
        for (var step = 0; step < MaxSteps; step++)
        {
            var calls = new List<JsonObject>();
            var output = new List<JsonObject>();
            var citations = new CitationFilter();
            JsonNode? usage = null;
            await foreach (var message in StreamAsync(CreateBody(options, conversation, tools), ct).ConfigureAwait(false))
            {
                switch ((string?)message["type"])
                {
                    case "response.output_text.delta":
                        if (citations.Read((string?)message["delta"] ?? "") is { Length: > 0 } text)
                            yield return new AgentEvent.Text(text);
                        break;
                    case "response.reasoning_summary_text.delta":
                        yield return new AgentEvent.Reasoning((string?)message["delta"] ?? "");
                        break;
                    case "response.reasoning_summary_part.added" or "response.content_part.added":
                        yield return new AgentEvent.NewPart();
                        break;
                    case "response.completed":
                        usage = message["response"]?["usage"];
                        break;
                    // OpenAI searches the web itself, so there is nothing to run here.
                    case "response.output_item.added" when message["item"] is JsonObject search && (string?)search["type"] == "web_search_call":
                        yield return new AgentEvent.ToolStarted((string?)search["id"] ?? "", "web_search", "{}");
                        break;
                    case "response.output_item.done" when message["item"] is JsonObject search && (string?)search["type"] == "web_search_call":
                        output.Add((JsonObject)search.DeepClone());
                        yield return new AgentEvent.ToolFinished(
                            (string?)search["id"] ?? "", search["action"]?.ToJsonString() ?? "", (string?)search["status"] == "failed");
                        break;
                    case "response.output_item.done" when message["item"] is JsonObject item:
                        output.Add((JsonObject)item.DeepClone());
                        if ((string?)item["type"] == "function_call")
                            calls.Add(item);
                        if (citations.Finish() is { Length: > 0 } rest)
                            yield return new AgentEvent.Text(rest);
                        foreach (var citation in FindCitations(item))
                            yield return citation;
                        break;
                }
            }

            // Kept only once the answer is complete: a call without its result would be refused next time.
            foreach (var item in output)
                conversation.Add(item);
            yield return new AgentEvent.StepFinished(
                (long?)usage?["input_tokens"] ?? 0,
                (long?)usage?["input_tokens_details"]?["cached_tokens"] ?? 0,
                (long?)usage?["output_tokens"] ?? 0);
            if (calls.Count == 0)
                yield break;

            string? lastWords = null;
            foreach (var call in calls)
            {
                var id = (string)call["call_id"]!;
                var arguments = (string?)call["arguments"] ?? "{}";
                yield return new AgentEvent.ToolStarted(id, (string)call["name"]!, arguments);
                var (result, failed) = await CallAsync(call, arguments, conversation, ct).ConfigureAwait(false);
                conversation.Add(new JsonObject { ["type"] = "function_call_output", ["call_id"] = id, ["output"] = CreateOutput(result) });
                yield return new AgentEvent.ToolFinished(id, result, failed);
                lastWords = result.LastWords ?? lastWords;
            }

            if (lastWords is not null)
            {
                yield return new AgentEvent.NewPart();
                yield return new AgentEvent.Text(lastWords);
                yield break;
            }
        }

        throw new PlanException(PlanProblem.Failed, "too_many_steps");
    }

    private static IEnumerable<AgentEvent.Cited> FindCitations(JsonObject item) =>
        (item["content"] as JsonArray ?? []).OfType<JsonObject>()
        .SelectMany(part => part["annotations"] as JsonArray ?? []).OfType<JsonObject>()
        .Where(note => (string?)note["type"] == "url_citation" && (string?)note["url"] is not null)
        .Select(note => new AgentEvent.Cited(
            ((string)note["url"]!).Replace("?utm_source=openai", "", StringComparison.Ordinal).Replace("&utm_source=openai", "", StringComparison.Ordinal),
            (string?)note["title"] ?? ""));

    private static JsonNode CreateOutput(ToolResult result)
    {
        ToolPicture[] pictures = [.. result.Picture is { } picture ? [new ToolPicture(picture, result.PictureType)] : Array.Empty<ToolPicture>(), .. result.Pictures];
        return pictures.Length == 0 ? result.Text : new JsonArray([
            new JsonObject { ["type"] = "input_text", ["text"] = result.Text },
            .. pictures.Select(one => new JsonObject { ["type"] = "input_image", ["image_url"] = one.ToDataUrl() })]);
    }

    private async Task<(ToolResult Result, bool Failed)> CallAsync(JsonObject call, string arguments, JsonArray conversation, CancellationToken ct)
    {
        var tool = tools.FirstOrDefault(tool => tool.Name == (string?)call["name"] && tool.Group == ((string?)call["namespace"] ?? tool.Group));
        if (tool is null)
            return ("There is no such tool.", true);
        try
        {
            var parsed = JsonNode.Parse(arguments) as JsonObject ?? [];
            return (await (tool.RunInConversation is { } run ? run(parsed, conversation, ct) : tool.Run(parsed, ct)).ConfigureAwait(false), false);
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception error)
        {
            // The model reads this and can try something else.
            return ($"The tool failed: {error.Message}", true);
        }
    }

    private static JsonObject CreateBody(AgentOptions options, JsonArray conversation, IReadOnlyList<Tool> tools)
    {
        var body = new JsonObject
        {
            ["model"] = options.Model,
            ["instructions"] = options.Instructions,
            ["input"] = conversation.DeepClone(),
            ["reasoning"] = new JsonObject { ["effort"] = options.Reasoning, ["summary"] = "auto" },
            // Nothing is stored, so the model's reasoning comes back to us, encrypted, for the next request.
            ["include"] = new JsonArray("reasoning.encrypted_content", "web_search_call.action.sources"),
            ["store"] = false,
            ["stream"] = true,
        };
        if (tools.Count == 0)
            return body;

        // This route only takes functions inside a namespace.
        body["tools"] = new JsonArray([.. tools.GroupBy(tool => tool.Group).Select(group => new JsonObject
        {
            ["type"] = "namespace",
            ["name"] = group.Key,
            ["description"] = GroupDescriptions.GetValueOrDefault(group.Key, group.Key),
            ["tools"] = new JsonArray([.. group.Select(tool => new JsonObject
            {
                ["type"] = "function",
                ["name"] = tool.Name,
                ["description"] = tool.Description,
                ["parameters"] = tool.Parameters.DeepClone(),
            })]),
        }),
            new JsonObject { ["type"] = "web_search" }]);
        return body;
    }

    private async IAsyncEnumerable<JsonObject> StreamAsync(JsonObject body, [EnumeratorCancellation] CancellationToken ct)
    {
        var json = body.ToJsonString();
        using var response = await SendAsync(
            () => new HttpRequestMessage(HttpMethod.Post, $"{endpoints.Api}/responses")
            {
                Content = new StringContent(json, Encoding.UTF8, "application/json"),
            },
            ct).ConfigureAwait(false);
        var requestId = RequestId(response);

        await using var events = ReadEventsAsync(response, ct).GetAsyncEnumerator(ct);
        while (true)
        {
            try
            {
                if (!await events.MoveNextAsync().ConfigureAwait(false))
                    break;
            }
            catch (Exception error) when (PlanException.IsConnectionProblem(error, ct))
            {
                throw new PlanException(PlanProblem.NoConnection, "stream_interrupted", error) { RequestId = requestId };
            }

            var message = events.Current;
            switch ((string?)message["type"])
            {
                case "response.completed":
                    yield return message;
                    yield break;
                case "response.failed":
                    throw Problem(message["response"]?["error"]);
                case "error":
                    throw Problem(message["error"] ?? message);
                case "response.incomplete":
                    throw new PlanException(PlanProblem.Failed, (string?)message["response"]?["incomplete_details"]?["reason"] ?? "incomplete") { RequestId = requestId };
                default:
                    yield return message;
                    break;
            }
        }

        // Only response.completed means that the answer is whole.
        throw new PlanException(PlanProblem.NoConnection, "stream_interrupted") { RequestId = requestId };

        PlanException Problem(JsonNode? error)
        {
            var code = (error as JsonObject)?["code"]?.ToString();
            return new PlanException(PlanException.FromCode(code, 200), code) { RequestId = requestId };
        }
    }

    /// <summary>Sends with the player's token. Renews it once if it is refused, and waits out short outages.</summary>
    private async Task<HttpResponseMessage> SendAsync(Func<HttpRequestMessage> create, CancellationToken ct)
    {
        string? rejected = null;
        for (var attempt = 0; ; attempt++)
        {
            var token = await signIn.GetAccessTokenAsync(ct, rejected).ConfigureAwait(false);
            PlanException problem;
            try
            {
                using var request = create();
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
                var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct).ConfigureAwait(false);
                if (response.IsSuccessStatusCode)
                    return response;

                using (response)
                {
                    var code = await ReadErrorCodeAsync(response, ct).ConfigureAwait(false);
                    if (response.StatusCode == HttpStatusCode.Unauthorized && rejected is null)
                    {
                        rejected = token;
                        attempt--;
                        continue;
                    }

                    var kind = response.StatusCode == HttpStatusCode.Unauthorized
                        ? PlanProblem.SignedOut
                        : PlanException.FromCode(code, (int)response.StatusCode);
                    problem = new PlanException(kind, code ?? $"http_{(int)response.StatusCode}") { RequestId = RequestId(response) };
                }
            }
            catch (Exception error) when (PlanException.IsConnectionProblem(error, ct))
            {
                problem = new PlanException(PlanProblem.NoConnection, null, error);
            }

            if (problem.Problem is not (PlanProblem.Unavailable or PlanProblem.NoConnection) || attempt >= MaxRetries)
                throw problem;
            await Wait(attempt, ct).ConfigureAwait(false);
        }
    }

    private static string? RequestId(HttpResponseMessage response) =>
        response.Headers.TryGetValues("x-request-id", out var values) ? values.FirstOrDefault() : null;

    private static async Task<string?> ReadErrorCodeAsync(HttpResponseMessage response, CancellationToken ct)
    {
        try
        {
            // Some refusals are {"detail": "…"} and have no code.
            var body = JsonNode.Parse(await response.Content.ReadAsStringAsync(ct).ConfigureAwait(false)) as JsonObject;
            return (body?["error"] as JsonObject)?["code"]?.ToString();
        }
        catch (JsonException)
        {
            return null;
        }
    }

    private static async IAsyncEnumerable<JsonObject> ReadEventsAsync(HttpResponseMessage response, [EnumeratorCancellation] CancellationToken ct)
    {
        using var reader = new System.IO.StreamReader(await response.Content.ReadAsStreamAsync(ct).ConfigureAwait(false), Encoding.UTF8);
        var data = new StringBuilder();
        while (await reader.ReadLineAsync(ct).ConfigureAwait(false) is { } line)
        {
            if (line.StartsWith("data:", StringComparison.Ordinal))
            {
                if (data.Length > 0)
                    data.Append('\n');
                data.Append(line.AsSpan(5).TrimStart(' '));
            }
            else if (line.Length == 0 && data.Length > 0)
            {
                var text = data.ToString();
                data.Clear();
                if (text != "[DONE]" && JsonNode.Parse(text) is JsonObject message)
                    yield return message;
            }
        }
    }
}
