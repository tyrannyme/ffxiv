using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Chats;
using AgentXiv.DevHost;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

public sealed class ChatTests : IAsyncLifetime
{
    private readonly string folder = Directory.CreateTempSubdirectory("agentxiv-").FullName;
    private readonly FakeOpenAi openAi = new();
    private readonly HttpClient http = new(new HttpClientHandler { AllowAutoRedirect = false });
    private readonly CredentialStore credentials;
    private readonly ChatStore store;
    private readonly List<string> errors = [];
    private readonly string id = Guid.NewGuid().ToString();
    private ChatService chats = null!;

    public ChatTests()
    {
        credentials = new CredentialStore(folder, new TestProtector());
        store = new ChatStore(folder);
    }

    public async Task InitializeAsync()
    {
        var signIn = new SignIn(http, credentials, openAi.Endpoints);
        using var response = await http.GetAsync(await signIn.StartAsync("http://127.0.0.1:7414/auth/callback", null, default));
        await signIn.FinishAsync(LocalServer.ParseForm(response.Headers.Location!.Query.TrimStart('?')), default);
        var tool = new Tool("game", "search_items", "Find items.", new JsonObject { ["type"] = "object" },
            (_, _) => Task.FromResult("""[{"name":"Potion","itemLevel":5}]"""));
        var agent = new Agent(http, signIn, openAi.Endpoints, [tool]) { Wait = (_, _) => Task.CompletedTask };
        chats = new ChatService(store, agent, async ct => (await credentials.ReadAsync(ct)).ActiveClientId, (message, _) => errors.Add(message));
    }

    public Task DisposeAsync()
    {
        chats.Dispose();
        credentials.Dispose();
        http.Dispose();
        openAi.Dispose();
        Directory.Delete(folder, recursive: true);
        return Task.CompletedTask;
    }

    private void Send(string text, string model = "fake-large", params Upload[] uploads) => chats.Send(id, text, uploads, model, "low");

    /// <summary>Follows the chat as a tab does, until the answer has ended.</summary>
    private async Task<JsonObject> FinishAsync()
    {
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(10));
        await foreach (var change in chats.WatchAsync(id, timeout.Token))
        {
            var message = change["message"] ?? (change["messages"] as JsonArray)?.LastOrDefault();
            if ((string?)message?["role"] == "assistant" && (string?)message["state"] != "running")
                return message.AsObject();
        }

        throw new InvalidOperationException("The stream ended.");
    }

    private static string TextOf(JsonObject message) =>
        string.Concat(message["parts"]!.AsArray().Where(part => (string?)part!["type"] == "text").Select(part => (string?)part!["text"])).Trim();

    private static Func<Response, Task> Hang(string text) => async response =>
    {
        await response.StartEventsAsync();
        await response.EventAsync(new JsonObject { ["type"] = "response.output_text.delta", ["delta"] = text });
        await Task.Delay(Timeout.Infinite, new CancellationTokenSource(TimeSpan.FromSeconds(10)).Token);
    };

    private async Task WaitForTextAsync(string text)
    {
        for (var i = 0; i < 500; i++)
        {
            using var once = new CancellationTokenSource();
            await foreach (var snapshot in chats.WatchAsync(id, once.Token))
            {
                if (TextOf(snapshot["messages"]!.AsArray().Last()!.AsObject()) == text)
                    return;
                break;
            }

            await Task.Delay(10);
        }

        Assert.Fail($"Never saw “{text}”.");
    }

    [Fact]
    public async Task A_message_starts_a_chat_and_gets_an_answer()
    {
        Send("Where do I buy a potion in Limsa Lominsa if I am a new player in a hurry?");
        var answer = await FinishAsync();

        Assert.Equal("done", (string?)answer["state"]);
        Assert.Equal("The closest match is Potion, item level 5.", TextOf(answer));
        Assert.Equal("output-available", (string?)answer["parts"]!.AsArray().Single(part => (string?)part!["type"] == "dynamic-tool")!["state"]);
        Assert.Equal("Where do I buy a potion in Limsa Lominsa if I am a new…", Assert.Single(store.List()).Title);
        Assert.Empty(openAi.Problems);
        Assert.Empty(errors);
    }

    [Fact]
    public async Task Tabs_never_see_what_is_for_the_model()
    {
        Send("potion");
        Assert.DoesNotContain("sealed", (await FinishAsync()).ToJsonString());
    }

    [Fact]
    public async Task The_next_message_carries_the_conversation()
    {
        Send("potion");
        await FinishAsync();
        Send("thanks");
        await FinishAsync();

        var input = openAi.Requests[2]["input"]!.ToJsonString();
        Assert.Contains("sealed", input);
        Assert.Contains("The closest match is Potion", input);
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task Another_model_does_not_get_reasoning_it_cannot_read()
    {
        Send("potion");
        await FinishAsync();
        Send("thanks", "fake-small");
        await FinishAsync();

        var input = openAi.Requests[2]["input"]!.ToJsonString();
        Assert.DoesNotContain("sealed", input);
        Assert.DoesNotContain("fc_1", input);
        Assert.Contains("function_call_output", input);
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task Stopping_keeps_what_was_written()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        await chats.StopAsync(id);
        Assert.Equal("stopped", (string?)(await FinishAsync())["state"]);

        Send("go on");
        await FinishAsync();
        Assert.Contains("Let me think", openAi.Requests[1]["input"]!.ToJsonString());
        Assert.Empty(openAi.Problems);
        Assert.Empty(errors);
    }

    [Fact]
    public async Task A_message_waits_for_the_answer_before_it()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        Send("second");
        Send("third");
        Assert.Equal(2, store.Messages(id).Count);

        chats.Send(id, "first, actually", [], "fake-large", "low", steer: true);
        for (var i = 0; i < 500 && store.Messages(id).Count < 8; i++)
            await Task.Delay(10);
        await FinishAsync();

        var asked = store.Messages(id).Where(message => message.Role == "user").Select(message => (string?)message.Parts[0]!["text"]);
        Assert.Equal(["potion", "first, actually", "second", "third"], asked);
        Assert.Empty(errors);
    }

    [Fact]
    public async Task After_a_problem_the_next_message_waits_for_the_player()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        openAi.NextAnswers.Enqueue(response => FakeOpenAi.ErrorAsync(response, 429, "subscription_sharing_usage_limit_exceeded"));
        Send("second");
        Send("third");
        await chats.StopAsync(id);
        for (var i = 0; i < 500 && store.Messages(id).Count(message => (string?)message.Content["state"] == "failed") == 0; i++)
            await Task.Delay(10);
        Assert.Equal(4, store.Messages(id).Count);

        chats.Retry(id);
        for (var i = 0; i < 500 && store.Messages(id).Count < 6; i++)
            await Task.Delay(10);
        Assert.Equal("done", (string?)(await FinishAsync())["state"]);
    }

    [Fact]
    public async Task A_problem_is_shown_and_can_be_retried()
    {
        openAi.NextAnswers.Enqueue(response => FakeOpenAi.ErrorAsync(response, 429, "subscription_sharing_usage_limit_exceeded"));
        Send("potion");
        Assert.Equal("LimitReached", (string?)(await FinishAsync())["problem"]!["problem"]);

        chats.Retry(id);
        Assert.Equal("done", (string?)(await FinishAsync())["state"]);
        Assert.Equal(2, store.Messages(id).Count);
    }

    [Fact]
    public async Task Pictures_reach_the_model_and_go_with_the_chat()
    {
        Send("What is this?", uploads: new Upload("shot.png", "image/png", [1, 2, 3]));
        await FinishAsync();

        Assert.Contains("data:image/png;base64,AQID", openAi.Requests[0]["input"]!.ToJsonString());
        Assert.Single(Directory.GetFiles(Path.Combine(folder, "files")));
        await chats.DeleteAsync(id);
        Assert.Empty(Directory.GetFiles(Path.Combine(folder, "files")));
        Assert.Empty(store.List());
        Assert.Empty(store.Messages(id));
    }

    [Theory]
    [InlineData("/files/../chats.sqlite")]
    [InlineData("/files/..\\chats.sqlite")]
    [InlineData("/files/C:secret.txt")]
    [InlineData("/files/")]
    [InlineData("/etc/hostname")]
    public void Only_files_from_chats_are_served(string url) => Assert.Null(store.FindFile(url));

    [Fact]
    public void An_answer_the_game_closed_on_is_stopped()
    {
        var now = DateTimeOffset.UtcNow;
        store.Save(new Chat { Id = id, Title = "Old", Model = "m", Reasoning = "low", CreatedAt = now, UpdatedAt = now });
        store.Save(id, new ChatMessage("1", new JsonObject { ["role"] = "assistant", ["state"] = "running", ["parts"] = new JsonArray() }, null));
        using var restarted = new ChatService(store, null!, _ => Task.FromResult<string?>(null), (_, _) => { });
        Assert.Equal("stopped", (string?)store.Messages(id).Single().Content["state"]);
    }
}
