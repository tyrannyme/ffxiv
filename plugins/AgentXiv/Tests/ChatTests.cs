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
    private byte[]? picture;
    private bool isPictureForPlayer = true;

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
            (_, _) => Task.FromResult(picture is null
                ? new ToolResult("""[{"name":"Potion","itemLevel":5}]""")
                : new ToolResult("""[{"name":"Potion","itemLevel":5}]""", picture, IsPictureForPlayer: isPictureForPlayer)));
        var agent = new Agent(http, signIn, openAi.Endpoints, [tool]) { Wait = (_, _) => Task.CompletedTask };
        chats = new ChatService(store, agent, "Be kind.", _ => Task.FromResult("It is noon."), async ct => (await credentials.ReadAsync(ct)).ActiveClientId, (message, _) => errors.Add(message), MadeUpGame.Files.FindOwnIcon);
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
    public void The_Dev_copy_gets_the_chats_once()
    {
        var (installed, dev) = (Path.Combine(folder, "installed"), Path.Combine(folder, "dev"));
        ChatStore.CopyOnce(installed, dev);
        Assert.False(Directory.Exists(dev));

        var chat = new Chat { Id = "a", Title = "Mine", Model = "", Reasoning = "low", CreatedAt = default, UpdatedAt = default };
        var before = new ChatStore(installed);
        before.Save(chat);
        var picture = before.SaveFile([1, 2, 3], "image/png");
        ChatStore.CopyOnce(installed, dev);
        var copy = new ChatStore(dev);
        Assert.Equal("Mine", copy.Get("a")!.Title);
        Assert.True(File.Exists(copy.FindFile(picture)));

        copy.Delete("a");
        ChatStore.CopyOnce(installed, dev);
        Assert.Empty(copy.List());
        Assert.Single(before.List());
    }

    [Fact]
    public async Task A_message_starts_a_chat_and_gets_an_answer()
    {
        Send("Where do I buy a potion in Limsa Lominsa if I am a new player in a hurry?");
        var answer = await FinishAsync();

        Assert.Equal("done", (string?)answer["state"]);
        Assert.Equal("The closest match is Potion, item level 5.", TextOf(answer));
        Assert.Equal("output-available", (string?)answer["parts"]!.AsArray().Single(part => (string?)part!["type"] == "dynamic-tool")!["state"]);
        Assert.Empty(openAi.Problems);
        Assert.Empty(errors);
    }

    [Fact]
    public async Task Chats_are_found_by_what_was_said()
    {
        Send("potion");
        await FinishAsync();
        Assert.Equal([id], store.Search("CLOSEST match"));
        Assert.Empty(store.Search("assistant"));
        Assert.Empty(store.Search(" "));
    }

    [Fact]
    public async Task The_moment_goes_with_the_last_message_and_is_not_kept()
    {
        Send("potion");
        await FinishAsync();
        Send("thanks");
        await FinishAsync();

        var input = openAi.Requests[^1]["input"]!.AsArray();
        var note = Assert.Single(input, item => (string?)item!["role"] == "developer");
        Assert.Equal("It is noon.", (string?)note!["content"]);
        Assert.Equal("thanks", (string?)input[note.GetElementIndex() + 1]!["content"]![0]!["text"]);
    }

    [Fact]
    public async Task Sources_are_listed_and_not_in_the_sentence()
    {
        const string Written = "It opens on Friday. ([site](https://example.com/a?utm_source=openai))";
        openAi.NextAnswers.Enqueue(async response =>
        {
            await response.StartEventsAsync();
            foreach (var piece in Written.Chunk(7))
                await response.EventAsync(new JsonObject { ["type"] = "response.output_text.delta", ["delta"] = new string(piece) });
            var note = new JsonObject { ["type"] = "url_citation", ["url"] = "https://example.com/a?utm_source=openai", ["title"] = "A page" };
            var text = new JsonObject { ["type"] = "output_text", ["text"] = Written, ["annotations"] = new JsonArray(note) };
            await response.EventAsync(new JsonObject
            {
                ["type"] = "response.output_item.done",
                ["item"] = new JsonObject { ["type"] = "message", ["role"] = "assistant", ["content"] = new JsonArray(text) },
            });
            await response.EventAsync(new JsonObject { ["type"] = "response.completed", ["response"] = new JsonObject() });
        });
        Send("when?");
        var answer = await FinishAsync();

        Assert.Equal("It opens on Friday.", TextOf(answer));
        var source = Assert.Single(answer["sources"]!.AsArray());
        Assert.Equal("https://example.com/a", (string?)source!["url"]);
        Assert.Equal("A page", (string?)source["title"]);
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
        Assert.Equal("steered", (string?)store.Messages(id)[1].Content["state"]);
        Assert.Empty(errors);
    }

    [Fact]
    public async Task Every_tab_knows_which_chats_are_being_answered()
    {
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(10));
        var seen = new List<int>();
        openAi.NextAnswers.Enqueue(Hang("Hm"));
        // A tab with another chat open.
        await foreach (var change in chats.WatchAsync(Guid.NewGuid().ToString(), timeout.Token))
        {
            if (change["running"] is not JsonArray running)
                continue;
            Assert.All(running, chat => Assert.Equal(id, (string?)chat));
            seen.Add(running.Count);
            if (seen.Count == 1)
                Send("potion");
            else if (running.Count == 0)
                break;
            else
                _ = chats.StopAsync(id);
        }

        Assert.Equal([0, 1, 0], seen);
    }

    /// <summary>What waits, as a tab that just opened sees it.</summary>
    private async Task<JsonArray> ReadQueueAsync()
    {
        await foreach (var change in chats.WatchAsync(id, default))
            return change["queue"]!.DeepClone().AsArray();
        return [];
    }

    private string[] Asked() => [.. store.Messages(id).Where(message => message.Role == "user").Select(message => (string)message.Parts[^1]!["text"]!)];

    private int CountFiles() => Directory.GetFiles(Path.Combine(folder, "files")).Length;

    [Fact]
    public async Task Stop_keeps_the_queue_waiting_until_the_player_goes_on()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        Send("second");
        await chats.StopAsync(id);
        await Task.Delay(100);
        Assert.Equal(["potion"], Asked());
        Assert.Equal("second", (string?)Assert.Single(await ReadQueueAsync())!["parts"]![0]!["text"]);

        Send("third");
        await WaitAsync(() => store.Messages(id).Count == 6);
        await FinishAsync();
        Assert.Equal(["potion", "second", "third"], Asked());
    }

    [Fact]
    public async Task Sending_while_the_answer_still_stops_goes_on()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        var stopping = chats.StopAsync(id);
        Send("second");
        await stopping;
        await WaitAsync(() => store.Messages(id).Count == 4);
        await FinishAsync();
        Assert.Equal(["potion", "second"], Asked());
    }

    [Fact]
    public async Task A_message_keeps_the_ID_of_the_page_and_is_sent_once()
    {
        var mine = Guid.NewGuid().ToString();
        Assert.True(chats.Send(id, "potion", [], "fake-large", "low", messageId: mine));
        Assert.True(chats.Send(id, "potion", [], "fake-large", "low", steer: true, messageId: mine));
        await FinishAsync();
        Assert.Equal(2, store.Messages(id).Count);
        Assert.Equal(mine, store.Messages(id)[0].Id);
        Assert.Empty(await ReadQueueAsync());
    }

    [Fact]
    public async Task A_waiting_message_can_be_changed_where_it_stands_and_sent_now()
    {
        var mine = Guid.NewGuid().ToString();
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        chats.Send(id, "old", [new("a.png", "image/png", [1]), new("b.png", "image/png", [2])], "fake-large", "low", messageId: mine);
        Send("last");
        var files = (await ReadQueueAsync())[0]!["parts"]!.AsArray().Where(part => part!["url"] is not null).Select(part => (string)part!["url"]!).ToArray();
        Assert.Equal(2, CountFiles());

        // A file of nobody changes nothing.
        Assert.False(chats.Send(id, "bad", [new("", "", [], "/files/other.png")], "fake-large", "low", messageId: mine));
        Assert.False(chats.Send(id, "bad", [new("", "", [], files[0])], "fake-large", "low"));

        Assert.True(chats.Send(id, "new", [new("", "", [], files[1])], "fake-large", "low", messageId: mine));
        var queue = await ReadQueueAsync();
        Assert.Equal([mine, (string)queue[1]!["id"]!], queue.Select(one => (string)one!["id"]!));
        Assert.Equal(["b.png", null], queue[0]!["parts"]!.AsArray().Select(part => (string?)part!["filename"]));
        Assert.Equal("user", (string?)queue[0]!["role"]);
        Assert.Equal(1, CountFiles());
        Assert.Equal(["potion"], Asked());

        await chats.StopAsync(id);
        // Changing it doesn't send it, not even when nothing runs.
        Assert.True(chats.Send(id, "newer", [new("", "", [], files[1])], "fake-large", "low", messageId: mine));
        Assert.Equal(["potion"], Asked());
        Assert.True(chats.Send(id, "newest", [new("", "", [], files[1])], "fake-large", "low", steer: true, messageId: mine));
        await WaitAsync(() => store.Messages(id).Count == 6);
        await FinishAsync();
        Assert.Equal(["potion", "newest", "last"], Asked());
        Assert.Equal(1, CountFiles());
        Assert.Empty(errors);
    }

    [Fact]
    public async Task Files_of_a_message_that_is_never_sent_are_deleted()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        Send("one", uploads: new Upload("a.png", "image/png", [1]));
        Send("two", uploads: new Upload("b.png", "image/png", [2]));
        Assert.Equal(2, CountFiles());
        chats.Unqueue(id, (string)(await ReadQueueAsync())[0]!["id"]!);
        Assert.Equal(1, CountFiles());
        await chats.DeleteAsync(id);
        Assert.Equal(0, CountFiles());
    }

    [Fact]
    public async Task After_a_problem_the_next_message_waits_for_the_player()
    {
        openAi.NextAnswers.Enqueue(Hang("Let me think"));
        Send("potion");
        await WaitForTextAsync("Let me think");
        openAi.NextAnswers.Enqueue(response => FakeOpenAi.ErrorAsync(response, 429, "subscription_sharing_usage_limit_exceeded"));
        Send("third");
        chats.Send(id, "second", [], "fake-large", "low", steer: true);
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
        var told = new List<PlanProblem>();
        chats.AnswerFailed += told.Add;
        Send("potion");
        Assert.Equal("LimitReached", (string?)(await FinishAsync())["problem"]!["problem"]);
        Assert.Equal([PlanProblem.LimitReached], told);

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
        using var restarted = new ChatService(store, null!, "", _ => Task.FromResult("It is noon."), _ => Task.FromResult<string?>(null), (_, _) => { });
        Assert.Equal("stopped", (string?)store.Messages(id).Single().Content["state"]);
    }

    private async Task WaitAsync(Func<bool> done)
    {
        for (var i = 0; i < 500 && !done(); i++)
            await Task.Delay(10);
        Assert.True(done());
    }

    [Fact]
    public async Task A_new_chat_gets_a_name_and_an_icon()
    {
        Send("Where do I buy a potion in Limsa Lominsa if I am a new player in a hurry?");
        await FinishAsync();
        await WaitAsync(() => store.List() is [{ Icon: not null }]);
        Assert.Equal(("Shopping For Potions", "potion"), (store.List()[0].Title, store.List()[0].Icon));
        Assert.All(openAi.SmallRequests, request => Assert.Equal("fake-small", (string?)request["model"]));
    }

    [Theory]
    // What the answer was about, by the name of the thing.
    [InlineData("Moon Chair\nA Chair For The Harbor", "1", "A Chair For The Harbor")]
    [InlineData("`Moon Knight`\nShopping For Potions", "62300", "Shopping For Potions")]
    [InlineData("map\nWhere To Buy", "map", "Where To Buy")]
    // Nothing in the game has these names, so the first icon stays.
    [InlineData("Sun Chair\nWhere To Buy", "potion", "Where To Buy")]
    [InlineData("100\nWhere To Buy", "potion", "Where To Buy")]
    [InlineData("nonsense", "potion", "Shopping For Potions")]
    public async Task The_first_answer_says_what_a_chat_is_about(string second, string icon, string title)
    {
        openAi.SecondName = second;
        Send("Where do I buy a potion in Limsa Lominsa if I am a new player in a hurry?");
        await FinishAsync();
        await WaitAsync(() => openAi.SmallRequests.Count == 2 && store.List()[0].Icon == icon && store.List()[0].Title == title);

        // The next answers don't change it again.
        Send("potion");
        await FinishAsync();
        await Task.Delay(50);
        Assert.Equal(2, openAi.SmallRequests.Count);
    }

    [Fact]
    public async Task The_players_own_name_for_a_chat_stays()
    {
        Send("Where do I buy a potion in Limsa Lominsa if I am a new player in a hurry?");
        chats.Change(id, chat => chat with { Title = "Mine" });
        await FinishAsync();
        await WaitAsync(() => openAi.SmallRequests.Count == 2 && store.List() is [{ Icon: not null }]);
        await Task.Delay(50);
        Assert.Equal("Mine", store.List()[0].Title);
    }

    [Fact]
    public async Task A_model_that_is_gone_is_replaced_instead_of_failing()
    {
        Send("potion", "fake-gone");
        Assert.Equal("done", (string?)(await FinishAsync())["state"]);
        Assert.Equal(("", ""), (store.List()[0].Model, store.List()[0].Reasoning));
        Assert.Equal("fake-daily", (string?)openAi.Requests[0]["model"]);
    }

    [Fact]
    public async Task Only_a_choice_the_player_made_is_kept()
    {
        Send("potion", "");
        await FinishAsync();
        Assert.Equal("fake-daily", (string?)openAi.Requests[0]["model"]);
        Assert.Equal("", store.List()[0].Model);

        Send("potion", "fake-large");
        await FinishAsync();
        Assert.Equal("fake-large", (string?)openAi.Requests[^1]["model"]);
        Assert.Equal("fake-large", store.List()[0].Model);
    }

    [Fact]
    public void Chats_that_the_first_builds_put_on_the_first_model_follow_the_default()
    {
        var models = ModelList.Parse(JsonNode.Parse("""{"models":[{"slug":"first","visibility":"list"},{"slug":"other","visibility":"list"}]}"""));
        Save("first", "medium");
        Save("other", "medium");
        Save("first", "high");
        chats.ForgetFirstDefault(models);
        Assert.Equal(["", "first", "other"], store.List().Select(chat => chat.Model).Order(StringComparer.Ordinal));

        // From now on the same choice is the player's own.
        Save("first", "medium");
        chats.ForgetFirstDefault(models);
        Assert.Equal(2, store.List().Count(chat => chat.Model == "first"));

        void Save(string model, string reasoning) => store.Save(new Chat
        {
            Id = Guid.NewGuid().ToString(), Title = "Old", Model = model, Reasoning = reasoning, CreatedAt = DateTimeOffset.UtcNow, UpdatedAt = DateTimeOffset.UtcNow,
        });
    }

    [Fact]
    public async Task A_picture_from_a_tool_reaches_the_player_and_the_model()
    {
        picture = [1, 2, 3];
        Send("potion");
        var part = (await FinishAsync())["parts"]!.AsArray().Single(part => (string?)part!["type"] == "dynamic-tool")!;
        Assert.Equal([1, 2, 3], File.ReadAllBytes(store.FindFile((string?)part["picture"])!));
        Assert.Contains("data:image/jpeg;base64,AQID", openAi.Requests[1]["input"]!.ToJsonString());
        Assert.DoesNotContain("AQID", store.Messages(id)[1].Items!.ToJsonString());

        Send("thanks");
        await FinishAsync();
        Assert.Contains("data:image/jpeg;base64,AQID", openAi.Requests[2]["input"]!.ToJsonString());

        await chats.DeleteAsync(id);
        Assert.Empty(Directory.GetFiles(Path.Combine(folder, "files")));
    }

    [Fact]
    public async Task A_picture_only_the_model_needs_is_gone_after_its_answer()
    {
        (picture, isPictureForPlayer) = ([1, 2, 3], false);
        Send("potion");
        var part = (await FinishAsync())["parts"]!.AsArray().Single(part => (string?)part!["type"] == "dynamic-tool")!;
        Assert.Null(part["picture"]);
        Assert.Contains("AQID", openAi.Requests[1]["input"]!.ToJsonString());
        Assert.Empty(Directory.GetFiles(Path.Combine(folder, "files")));

        // OpenAI refuses the whole conversation for one picture it can't read, so words stand in for it.
        Send("thanks");
        await FinishAsync();
        var input = openAi.Requests[2]["input"]!.ToJsonString();
        Assert.Contains("The picture is gone", input);
        Assert.DoesNotContain("input_image", input);
        Assert.DoesNotContain("not-kept", input);
    }

    [Fact]
    public async Task A_full_conversation_goes_on_from_a_summary()
    {
        openAi.NextAnswers.Enqueue(async response =>
        {
            await response.StartEventsAsync();
            await response.EventAsync(JsonNode.Parse("""{"type":"response.output_text.delta","delta":"A long answer."}""")!);
            await response.EventAsync(JsonNode.Parse("""{"type":"response.completed","response":{"usage":{"input_tokens":900,"output_tokens":50}}}""")!);
        });
        Send("first", "fake-daily");
        Assert.False((await FinishAsync()).ContainsKey("summary"));
        Send("second", "fake-daily");
        await WaitAsync(() => store.Messages(id) is [.., var last] && (string?)last.Content["state"] == "done");

        var input = openAi.Requests[1]["input"]!.ToJsonString();
        Assert.Contains("The player wants potions.", input);
        Assert.Contains("second", input);
        Assert.DoesNotContain("first", input);
        Assert.Equal(4, store.Messages(id).Count);
        Assert.Empty(openAi.Problems);
        Assert.Empty(errors);
    }

    [Fact]
    public async Task The_player_can_ask_for_a_summary()
    {
        Send("potion");
        await FinishAsync();
        await chats.SumUpAsync(id, default);
        Assert.True((bool?)(await FinishAsync())["summary"]);
        Send("thanks");
        await FinishAsync();
        // The summary, the note about the moment, and the message.
        Assert.Equal(3, openAi.Requests[2]["input"]!.AsArray().Count);
    }
}
