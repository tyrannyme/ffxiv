using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

public sealed class AgentTests : IAsyncLifetime
{
    private readonly string folder = Directory.CreateTempSubdirectory("agentxiv-").FullName;
    private readonly FakeOpenAi openAi = new();
    private readonly HttpClient http = new(new HttpClientHandler { AllowAutoRedirect = false });
    private readonly CredentialStore store;
    private readonly Agent agent;
    private readonly JsonArray conversation = [new JsonObject { ["role"] = "user", ["content"] = "potion" }];
    private Func<string> tool = () => """[{"name":"Potion","itemLevel":5}]""";

    private readonly SignIn signIn;

    public AgentTests()
    {
        store = new CredentialStore(folder, new TestProtector());
        signIn = new SignIn(http, store, openAi.Endpoints);
        agent = new Agent(http, signIn, openAi.Endpoints,
            [
                new Tool("game", "search_items", "Find items.", new JsonObject { ["type"] = "object" }, (_, _) => Task.FromResult<ToolResult>(tool())),
                .. Game.QuestionTool.Create(),
            ])
        {
            Wait = (_, _) => Task.CompletedTask,
        };
    }

    public async Task InitializeAsync()
    {
        using var response = await http.GetAsync(await signIn.StartAsync("http://127.0.0.1:7414/auth/callback", null, CancellationToken.None));
        await signIn.FinishAsync(LocalServer.ParseForm(response.Headers.Location!.Query.TrimStart('?')), CancellationToken.None);
    }

    public Task DisposeAsync()
    {
        store.Dispose();
        http.Dispose();
        openAi.Dispose();
        Directory.Delete(folder, recursive: true);
        return Task.CompletedTask;
    }

    private async Task<List<AgentEvent>> AskAsync()
    {
        var events = new List<AgentEvent>();
        await foreach (var happened in agent.RunAsync(new AgentOptions("fake-large", "low", "Be brief."), conversation, CancellationToken.None))
            events.Add(happened);
        return events;
    }

    private static string TextOf(IEnumerable<AgentEvent> events) => string.Concat(events.OfType<AgentEvent.Text>().Select(text => text.Delta)).Trim();

    [Fact]
    public async Task Answers_with_the_help_of_a_tool()
    {
        var events = await AskAsync();

        Assert.Single(events.OfType<AgentEvent.ToolStarted>());
        Assert.False(Assert.Single(events.OfType<AgentEvent.ToolFinished>()).Failed);
        Assert.Equal("The closest match is Potion, item level 5.", TextOf(events));
        Assert.Empty(openAi.Problems);
        Assert.Equal(["user", "reasoning", "function_call", "function_call_output", "message"],
            conversation.Select(item => (string?)item!["type"] ?? (string?)item["role"]));
    }

    [Fact]
    public async Task A_conversation_goes_on()
    {
        await AskAsync();
        conversation.Add(new JsonObject { ["role"] = "user", ["content"] = "thanks" });
        await AskAsync();
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task The_model_hears_about_a_tool_that_failed()
    {
        tool = () => throw new InvalidOperationException("No such sheet.");
        openAi.NextAnswers.Enqueue(response => ScriptAsync(response,
            new JsonObject { ["type"] = "response.output_item.done", ["item"] = new JsonObject { ["type"] = "function_call", ["call_id"] = "1", ["namespace"] = "game", ["name"] = "search_items", ["arguments"] = "{}" } },
            new JsonObject { ["type"] = "response.completed" }));
        openAi.NextAnswers.Enqueue(response => ScriptAsync(response,
            new JsonObject { ["type"] = "response.output_text.delta", ["delta"] = "Sorry." },
            new JsonObject { ["type"] = "response.completed" }));

        var events = await AskAsync();
        Assert.True(events.OfType<AgentEvent.ToolFinished>().Single().Failed);
        Assert.Contains("No such sheet.", openAi.Requests[1].ToJsonString());
        Assert.Equal("Sorry.", TextOf(events));
    }

    [Fact]
    public async Task A_question_ends_the_answer()
    {
        static JsonObject Ask(string choices) => new()
        {
            ["type"] = "response.output_item.done",
            ["item"] = new JsonObject
            {
                ["type"] = "function_call", ["call_id"] = choices, ["namespace"] = "game", ["name"] = "ask_question",
                ["arguments"] = $$"""{"question":"Which job?","choices":[{{choices}}]}""",
            },
        };
        // One choice is refused, so the model asks again.
        openAi.NextAnswers.Enqueue(response => ScriptAsync(response, Ask("""{"label":"Warrior"}"""), new JsonObject { ["type"] = "response.completed" }));
        openAi.NextAnswers.Enqueue(response => ScriptAsync(response, Ask("""{"label":"Warrior"},{"label":"Sage"}"""), new JsonObject { ["type"] = "response.completed" }));

        var events = await AskAsync();
        Assert.Equal([true, false], events.OfType<AgentEvent.ToolFinished>().Select(done => done.Failed));
        Assert.Equal("Which job?", TextOf(events));
        Assert.Equal(2, openAi.Requests.Count);

        conversation.Add(new JsonObject { ["role"] = "user", ["content"] = "Sage" });
        await AskAsync();
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task Renews_a_token_that_was_refused()
    {
        openAi.ForgetAccessTokens();
        Assert.NotEmpty(TextOf(await AskAsync()));
        Assert.Equal(1, openAi.Refreshes);
    }

    [Fact]
    public async Task Waits_out_a_short_outage()
    {
        openAi.NextAnswers.Enqueue(response => FakeOpenAi.ErrorAsync(response, 503, "subscription_sharing_usage_unavailable"));
        Assert.NotEmpty(TextOf(await AskAsync()));
    }

    [Theory]
    [InlineData(429, "subscription_sharing_usage_limit_exceeded", PlanProblem.LimitReached)]
    [InlineData(403, "subscription_sharing_user_not_eligible", PlanProblem.NotEligible)]
    [InlineData(400, "subscription_sharing_unsupported_capability", PlanProblem.Failed)]
    public async Task Does_not_repeat_a_refusal(int status, string code, PlanProblem expected)
    {
        openAi.NextAnswers.Enqueue(response => FakeOpenAi.ErrorAsync(response, status, code));
        var error = await Assert.ThrowsAsync<PlanException>(AskAsync);
        Assert.Equal((expected, code), (error.Problem, error.Code));
        Assert.Single(openAi.Requests);
    }

    [Fact]
    public async Task Understands_a_refusal_without_a_code()
    {
        openAi.NextAnswers.Enqueue(response => response.JsonAsync(403, new JsonObject { ["detail"] = "Not here." }));
        Assert.Equal("http_403", (await Assert.ThrowsAsync<PlanException>(AskAsync)).Code);
    }

    [Fact]
    public async Task The_limit_can_arrive_after_the_answer_has_begun()
    {
        openAi.NextAnswers.Enqueue(response => ScriptAsync(response,
            new JsonObject { ["type"] = "response.output_text.delta", ["delta"] = "Let me" },
            JsonNode.Parse("""{"type":"response.failed","response":{"error":{"code":"subscription_sharing_usage_limit_exceeded"}}}""")!));
        Assert.Equal(PlanProblem.LimitReached, (await Assert.ThrowsAsync<PlanException>(AskAsync)).Problem);
        Assert.Single(conversation);
    }

    [Fact]
    public async Task An_answer_that_stops_halfway_is_not_complete()
    {
        openAi.NextAnswers.Enqueue(response => ScriptAsync(response, new JsonObject { ["type"] = "response.output_text.delta", ["delta"] = "Let me" }));
        Assert.Equal("stream_interrupted", (await Assert.ThrowsAsync<PlanException>(AskAsync)).Code);
    }

    [Fact]
    public async Task Lists_the_models_meant_for_people() =>
        Assert.Equal(
            ["fake-large", "fake-old", "fake-daily", "fake-small"], (await agent.GetModelsAsync(CancellationToken.None)).All.Select(model => model.Id));

    [Fact]
    public async Task Chooses_models_by_what_OpenAI_says_about_them()
    {
        var models = await agent.GetModelsAsync(CancellationToken.None);
        Assert.Equal("fake-daily", models.Default?.Id);
        Assert.Equal("fake-small", models.Quick?.Id);
        Assert.Equal(["fake-old"], models.All.Where(model => model.IsOlder).Select(model => model.Id));
        Assert.Equal(["low", "medium", "high", "xhigh"], models.All[0].Reasoning);
    }

    [Theory]
    [InlineData("fake-large", "high", "fake-large", "high")]
    [InlineData("fake-gone", "high", "fake-daily", "low")]
    [InlineData("", "", "fake-daily", "low")]
    [InlineData("fake-small", "xhigh", "fake-small", "medium")]
    public async Task A_choice_that_is_gone_becomes_the_default(string model, string reasoning, string expected, string expectedReasoning)
    {
        var options = (await agent.GetModelsAsync(CancellationToken.None)).Check(new AgentOptions(model, reasoning, ""));
        Assert.Equal((expected, expectedReasoning), (options.Model, options.Reasoning));
    }

    [Fact]
    public void Without_descriptions_the_first_model_answers() =>
        Assert.Equal("a", ModelList.Parse(JsonNode.Parse("""{"models":[{"slug":"a","visibility":"list"},{"slug":"b","visibility":"list"}]}""")).Default?.Id);

    private static async Task ScriptAsync(Response response, params JsonNode[] events)
    {
        await response.StartEventsAsync();
        foreach (var happened in events)
            await response.EventAsync(happened);
    }
}
