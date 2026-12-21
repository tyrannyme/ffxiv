using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Server;

namespace AgentXiv.DevHost;

/// <summary>
/// Stands in for OpenAI's sign-in and Responses API. It is strict: whatever OpenAI's documentation
/// says is refused, this refuses too.
/// </summary>
public sealed class FakeOpenAi : IDisposable
{
    private const string Resource = "https://api.openai.com/v1";

    private static readonly string[] UnsupportedFields =
    [
        "background", "conversation", "max_output_tokens", "max_tool_calls", "metadata", "moderation", "multi_agent",
        "prompt", "prompt_cache_retention", "safety_identifier", "temperature", "top_logprobs", "top_p", "truncation",
        "user", "previous_response_id",
    ];

    /// <summary>A guessed number with the right name, a name that isn't an item, another site, and an icon that isn't there.</summary>
    private const string Icons = """
        ![Potion icon](https://xivapi.com/i/000000/000001.png) The right icon, by name.

        ![Not an item](https://xivapi.com/i/020000/020609.png)

        ![Potion](https://example.com/potion.png)

        ![Potion](/game/icon/999999999.png)

        - ![Potion](/game/item-icon?name=Potion) In a list.

        The end.
        """;

    private const string Guide = """
        ## A quick opener

        Start **before** the pull, then keep *rolling*. 

        | Step | Action | When |
        | --- | --- | --- |
        | 1 | Sprint | 5 seconds before |
        | 2 | Potion | 2 seconds before |
        | 3 | Your longest cast | At the pull |

        1. Stand behind the boss.
        2. Use `/countdown 15` so that everyone starts together.
           - Say it in chat too.
           - Wait for the healers.

        ```
        /macroicon "Sprint"
        /ac "Sprint" <me>
        ```

        > A wipe costs a minute. A late start costs the fight.

        Read more on [the official site](https://na.finalfantasyxiv.com/).
        """;

    private readonly RSA key = RSA.Create(2048);
    private readonly LocalServer server;
    private readonly Lock gate = new();
    private readonly Dictionary<string, Dictionary<string, string>> codes = [];
    private readonly HashSet<string> accessTokens = [];
    private readonly Dictionary<string, string> refreshTokens = [];
    private int count;

    public FakeOpenAi()
    {
        server = new LocalServer(0, HandleAsync, (message, error) => Problems.Add($"{message}: {error}"));
        var address = $"http://127.0.0.1:{server.Port}";
        Endpoints = new OpenAiEndpoints
        {
            Issuer = address,
            Authorize = $"{address}/authorize",
            Token = $"{address}/token",
            Revoke = $"{address}/revoke",
            Keys = $"{address}/keys",
            Api = $"{address}/v1",
        };
    }

    public OpenAiEndpoints Endpoints { get; }

    /// <summary>Every rule that a request broke.</summary>
    public List<string> Problems { get; } = [];
    public List<JsonObject> Requests { get; } = [];
    public List<string> Revoked { get; } = [];
    public int Refreshes { get; private set; }

    // What a test can change.
    public string Subject { get; set; } = "player-one";
    public string GrantedScopes { get; set; } = "openid profile email offline_access resource.invoke chatgpt.tokens.use.direct";
    public int ExpiresIn { get; set; } = 3600;
    public bool Decline { get; set; }
    public bool OmitClientId { get; set; }
    public string? RefreshError { get; set; }
    public string? WrongNonce { get; set; }
    public string? WrongAudience { get; set; }
    public bool WrongSignature { get; set; }

    /// <summary>Requests without tools: names for chats, and summaries.</summary>
    public List<JsonObject> SmallRequests { get; } = [];

    /// <summary>The icon and the title of a chat after its first answer.</summary>
    public string SecondName { get; set; } = "Potion\nShopping For Potions";

    /// <summary>Answers the next requests to the Responses API instead of the usual script.</summary>
    public Queue<Func<Response, Task>> NextAnswers { get; } = new();

    public void Dispose()
    {
        server.Dispose();
        key.Dispose();
    }

    public void ForgetAccessTokens()
    {
        lock (gate)
            accessTokens.Clear();
    }

    private Task HandleAsync(Request request, Response response, CancellationToken ct) => (request.Method, request.Path) switch
    {
        ("GET", "/authorize") => AuthorizeAsync(request, response),
        ("POST", "/token") => TokenAsync(LocalServer.ParseForm(Encoding.UTF8.GetString(request.Body)), response),
        ("POST", "/revoke") => RevokeAsync(LocalServer.ParseForm(Encoding.UTF8.GetString(request.Body)), response),
        ("GET", "/keys") => response.JsonAsync(200, Keys()),
        ("GET", "/v1/models") => ModelsAsync(request, response),
        ("POST", "/v1/responses") => RespondAsync(request, response),
        _ => Task.CompletedTask,
    };

    private Task AuthorizeAsync(Request request, Response response)
    {
        var query = request.Query;
        var clientId = query.GetValueOrDefault("client_id", "");
        var isNew = clientId == "dynamic_agent_client";
        Check(query.GetValueOrDefault("response_type") == "code", "response_type must be code");
        Check(query.GetValueOrDefault("code_challenge_method") == "S256", "PKCE must use S256");
        Check(query.GetValueOrDefault("code_challenge")?.Length == 43, "code_challenge must be a SHA-256 digest");
        Check(query.GetValueOrDefault("resource") == Resource, "resource is missing");
        Check(query.GetValueOrDefault("ext_agent_host_id")?.StartsWith("urn:uuid:", StringComparison.Ordinal) == true, "ext_agent_host_id is missing");
        Check(query.ContainsKey("agent_name_hint") == isNew, "agent_name_hint is for new registrations only");
        Check(query.GetValueOrDefault("state")?.Length >= 20 && query.GetValueOrDefault("nonce")?.Length >= 20, "state and nonce are missing");
        Check(isNew || clientId.StartsWith("oaiapp_", StringComparison.Ordinal), "client_id is wrong");
        var redirect = new Uri(query["redirect_uri"]);
        Check(redirect is { Scheme: "http", Host: "127.0.0.1", AbsolutePath: "/auth/callback" }, "redirect_uri is wrong");

        var answer = $"{redirect}?state={Uri.EscapeDataString(query["state"])}";
        if (Decline)
            return response.RedirectAsync($"{answer}&error=access_denied");

        lock (gate)
        {
            var code = $"code-{++count}";
            var issued = isNew ? $"oaiapp_{count}" : clientId;
            codes[code] = new Dictionary<string, string>(query) { ["issued"] = issued };
            return response.RedirectAsync($"{answer}&code={code}" + (OmitClientId ? "" : $"&client_id={issued}"));
        }
    }

    private Task TokenAsync(Dictionary<string, string> form, Response response)
    {
        Check(form.GetValueOrDefault("resource") == Resource, "resource is missing from the token request");
        Check(form.GetValueOrDefault("client_id") != "dynamic_agent_client", "the token request must use the issued client ID");
        lock (gate)
        {
            var clientId = form.GetValueOrDefault("client_id", "");
            if (form.GetValueOrDefault("grant_type") == "authorization_code")
            {
                if (!codes.Remove(form.GetValueOrDefault("code", ""), out var asked)
                    || asked["issued"] != clientId
                    || asked["redirect_uri"] != form.GetValueOrDefault("redirect_uri")
                    || asked["code_challenge"] != SignIn.Base64Url(SHA256.HashData(Encoding.ASCII.GetBytes(form.GetValueOrDefault("code_verifier", "")))))
                    return Refuse("invalid_grant");
                var tokens = IssueTokens(clientId);
                tokens["id_token"] = CreateIdToken(clientId, asked["nonce"]);
                return response.JsonAsync(200, tokens);
            }

            Check(!form.ContainsKey("scope"), "a refresh must not send scope");
            Refreshes++;
            if (RefreshError is { } error)
                return Refuse(error);
            // A refresh token works once.
            if (!refreshTokens.Remove(form.GetValueOrDefault("refresh_token", ""), out var owner) || owner != clientId)
                return Refuse("refresh_token_reused");
            return response.JsonAsync(200, IssueTokens(clientId));
        }

        Task Refuse(string code) => response.JsonAsync(code.StartsWith("temporarily", StringComparison.Ordinal) ? 503 : 400, new JsonObject { ["error"] = code });
    }

    private JsonObject IssueTokens(string clientId)
    {
        var access = $"access-{++count}";
        var refresh = $"refresh-{count}";
        accessTokens.Add(access);
        refreshTokens[refresh] = clientId;
        return new JsonObject
        {
            ["access_token"] = access,
            ["refresh_token"] = refresh,
            ["token_type"] = "Bearer",
            ["expires_in"] = ExpiresIn,
            ["scope"] = GrantedScopes,
        };
    }

    private Task RevokeAsync(Dictionary<string, string> form, Response response)
    {
        Check(form.GetValueOrDefault("token_type_hint") == "refresh_token", "token_type_hint is missing");
        lock (gate)
        {
            Revoked.Add(form.GetValueOrDefault("token", ""));
            refreshTokens.Remove(form.GetValueOrDefault("token", ""));
        }

        return response.BytesAsync(200, "application/json", default);
    }

    private JsonObject Keys()
    {
        var parameters = key.ExportParameters(false);
        return new JsonObject
        {
            ["keys"] = new JsonArray(new JsonObject
            {
                ["kid"] = "test",
                ["kty"] = "RSA",
                ["alg"] = "RS256",
                ["n"] = SignIn.Base64Url(parameters.Modulus),
                ["e"] = SignIn.Base64Url(parameters.Exponent),
            }),
        };
    }

    private string CreateIdToken(string clientId, string nonce)
    {
        var now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
        var header = SignIn.Base64Url("""{"alg":"RS256","kid":"test","typ":"JWT"}"""u8);
        var claims = SignIn.Base64Url(Encoding.UTF8.GetBytes(new JsonObject
        {
            ["iss"] = Endpoints.Issuer,
            ["aud"] = new JsonArray(WrongAudience ?? clientId),
            ["sub"] = Subject,
            ["email"] = $"{Subject}@example.com",
            ["nonce"] = WrongNonce ?? nonce,
            ["iat"] = now,
            ["exp"] = now + 3600,
        }.ToJsonString()));
        var signature = key.SignData(Encoding.ASCII.GetBytes($"{header}.{claims}"), HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);
        if (WrongSignature)
            signature[10] ^= 1;
        return $"{header}.{claims}.{SignIn.Base64Url(signature)}";
    }

    private bool IsSignedIn(Request request)
    {
        var header = request.Header("Authorization") ?? "";
        lock (gate)
            return header.StartsWith("Bearer ", StringComparison.Ordinal) && accessTokens.Contains(header[7..]);
    }

    private Task ModelsAsync(Request request, Response response) => !IsSignedIn(request)
        ? ErrorAsync(response, 401, "subscription_sharing_invalid_user")
        : response.JsonAsync(200, JsonNode.Parse("""
            {"models":[
              {"slug":"fake-large","display_name":"Fake Large","visibility":"list","description":"Our most capable model.",
               "default_reasoning_level":"medium","context_window":272000,
               "supported_reasoning_levels":[{"effort":"low"},{"effort":"medium"},{"effort":"high"},{"effort":"xhigh"},{"effort":"persistent"}]},
              {"slug":"fake-hidden","display_name":"Hidden","visibility":"hide","description":"Made for everyday secrets."},
              {"slug":"fake-old","display_name":"Fake Old","visibility":"list","description":"Legacy model for everyday work."},
              {"slug":"fake-daily","display_name":"Fake Daily","visibility":"list","description":"Fast, go-to model for everyday work.",
               "default_reasoning_level":"low","context_window":1000,
               "supported_reasoning_levels":[{"effort":"low"},{"effort":"medium"},{"effort":"high"}]},
              {"slug":"fake-small","display_name":"Fake Small","visibility":"list","description":"Fast and affordable model for easier tasks.",
               "supported_reasoning_levels":[{"effort":"low"},{"effort":"medium"}]}
            ]}
            """)!);

    private async Task RespondAsync(Request request, Response response)
    {
        if (!IsSignedIn(request))
        {
            await ErrorAsync(response, 401, "subscription_sharing_invalid_user").ConfigureAwait(false);
            return;
        }

        var body = request.Json();
        if (!body.ContainsKey("tools"))
        {
            await RespondToSmallWorkAsync(body, response).ConfigureAwait(false);
            return;
        }

        Requests.Add(body);
        if (NextAnswers.TryDequeue(out var answer))
        {
            await answer(response).ConfigureAwait(false);
            return;
        }

        if (FindUnsupported(body) is { } problem)
        {
            Problems.Add(problem);
            await ErrorAsync(response, 400, "subscription_sharing_unsupported_capability").ConfigureAwait(false);
            return;
        }

        // The script: "limit" hits the usage limit, "guide" gets a long answer, "picture" takes one, "icons" shows some, and anything else is looked up as an item.
        var input = body["input"]!.AsArray();
        var content = input.OfType<JsonObject>().Last(item => (string?)item["role"] == "user")["content"];
        var question = content is JsonArray parts ? (string?)parts.LastOrDefault()?["text"] ?? "" : (string?)content ?? "";
        if (question == "limit")
        {
            await ErrorAsync(response, 429, "subscription_sharing_usage_limit_exceeded").ConfigureAwait(false);
            return;
        }

        await response.StartEventsAsync().ConfigureAwait(false);
        await response.EventAsync(new JsonObject { ["type"] = "response.created" }).ConfigureAwait(false);
        if (question == "guide")
        {
            foreach (var summary in new[] { "**Reading the question**", "**Planning the opener**" })
            {
                await response.EventAsync(new JsonObject { ["type"] = "response.reasoning_summary_text.delta", ["delta"] = summary }).ConfigureAwait(false);
                await Task.Delay(500).ConfigureAwait(false);
            }

            await WriteAsync(Guide).ConfigureAwait(false);
        }
        else if (question == "icons")
        {
            await WriteAsync(Icons).ConfigureAwait(false);
        }
        else if (input[^1] is not JsonObject result || (string?)result["type"] != "function_call_output")
        {
            await ItemAsync(new JsonObject { ["type"] = "reasoning", ["id"] = "rs_1", ["summary"] = new JsonArray(), ["encrypted_content"] = "sealed" }).ConfigureAwait(false);
            await ItemAsync(new JsonObject
            {
                ["type"] = "function_call",
                ["id"] = "fc_1",
                ["call_id"] = "call_1",
                ["namespace"] = "game",
                ["name"] = question == "picture" ? "ingame_screenshot" : "search_items",
                ["arguments"] = new JsonObject { ["query"] = question }.ToJsonString(),
            }).ConfigureAwait(false);
        }
        else if (result["output"] is JsonArray)
        {
            await WriteAsync("That looks like the inside of a ship.").ConfigureAwait(false);
        }
        else
        {
            var first = (JsonNode.Parse((string)result["output"]!) as JsonArray)?.FirstOrDefault();
            var text = first is null ? "I found nothing." : $"{(first["picture"] is { } picture ? $"![{first["name"]}]({picture}) " : "")}The closest match is {first["name"]}, item level {first["itemLevel"]}.";
            await WriteAsync(text).ConfigureAwait(false);
        }

        await response.EventAsync(new JsonObject { ["type"] = "response.completed", ["response"] = new JsonObject() }).ConfigureAwait(false);

        async Task WriteAsync(string text)
        {
            foreach (var word in text.Split(' '))
            {
                await response.EventAsync(new JsonObject { ["type"] = "response.output_text.delta", ["delta"] = word + " " }).ConfigureAwait(false);
                await Task.Delay(20).ConfigureAwait(false);
            }

            await ItemAsync(new JsonObject
            {
                ["type"] = "message",
                ["id"] = "msg_1",
                ["role"] = "assistant",
                ["content"] = new JsonArray(new JsonObject { ["type"] = "output_text", ["text"] = text }),
            }).ConfigureAwait(false);
        }

        Task ItemAsync(JsonObject item) =>
            response.EventAsync(new JsonObject { ["type"] = "response.output_item.done", ["item"] = item });
    }

    private async Task RespondToSmallWorkAsync(JsonObject body, Response response)
    {
        if (FindUnsupported(body) is { } problem)
            Problems.Add(problem);
        lock (gate)
            SmallRequests.Add(body);
        var isName = ((string?)body["instructions"])?.StartsWith("Name ", StringComparison.Ordinal) == true;
        await response.StartEventsAsync().ConfigureAwait(false);
        await response.EventAsync(new JsonObject
        {
            ["type"] = "response.output_text.delta",
            ["delta"] = !isName ? "The player wants potions." : body["instructions"]!.ToString().StartsWith("Name the conversation again", StringComparison.Ordinal) ? SecondName : "potion\nShopping For Potions",
        }).ConfigureAwait(false);
        await response.EventAsync(new JsonObject { ["type"] = "response.completed", ["response"] = new JsonObject() }).ConfigureAwait(false);
    }

    private static string? FindUnsupported(JsonObject body)
    {
        if (UnsupportedFields.FirstOrDefault(body.ContainsKey) is { } field)
            return $"{field} is not supported";
        if ((bool?)body["store"] != false || (bool?)body["stream"] != true)
            return "store must be false and stream true";
        if (body["input"] is not JsonArray input)
            return "input must be an array";
        if (input.OfType<JsonObject>().Any(item => (string?)item["role"] == "system"))
            return "system messages are not supported";
        if ((body["tools"] as JsonArray)?.Any(tool => (string?)tool!["type"] is not ("namespace" or "web_search")) == true)
            return "functions must be in a namespace";
        var called = input.OfType<JsonObject>().Where(item => (string?)item["type"] == "function_call").Select(item => (string?)item["call_id"]);
        var answered = input.OfType<JsonObject>().Where(item => (string?)item["type"] == "function_call_output").Select(item => (string?)item["call_id"]);
        return called.Except(answered).Any() ? "a function call has no output" : null;
    }

    public static Task ErrorAsync(Response response, int status, string code) =>
        response.JsonAsync(status, new JsonObject { ["error"] = new JsonObject { ["code"] = code, ["message"] = code } });

    private void Check(bool rule, string problem)
    {
        if (!rule)
            Problems.Add(problem);
    }
}
