using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Channels;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Chats;

/// <param name="Kept">The address of a file that a waiting message has already and keeps. Then there is no data.</param>
public sealed record Upload(string Name, string MediaType, byte[] Data, string? Kept = null);

/// <summary>
/// Runs the chats. Answers are written here and not in a browser tab, so closing the tab doesn't stop one
/// and every open tab shows the same.
/// </summary>
public sealed class ChatService : IDisposable
{
    private const int MaxTitleLength = 60;

    /// <summary>How full a conversation gets before it is summed up.</summary>
    private const double FullShare = 0.8;

    private const string SummaryRequest = """
        The conversation is getting long, so it will go on from your summary alone. Sum it up for yourself: what the player wants,
        what they decided, every fact, name, number and ID that still matters and where it came from, and what is left to do.
        Leave out greetings and anything that is settled. Write only the summary.
        """;

    private static readonly string NameRequest = $"""
        Name the conversation that starts with the player's message. Answer with two lines and nothing else.
        Line 1: the ID of the one icon that fits best, from the list below.
        Line 2: a title of 2 to 6 words in title case, in the player's language, that says what it is about instead of repeating their words.

        {ReadIcons()}
        """;

    private static readonly string RenameRequest = $"""
        Name the conversation again, now that the player's message has its first answer. Answer with two lines and nothing else.
        Line 1: when it is mostly about one item, job, action, mount, minion or emote, that one's full name exactly as the answer writes it, so that the conversation gets its picture. A question that ends in one recommendation is about what was recommended. When it is about several things or something else, the ID of the one icon that fits best, from the list below.
        Line 2: a title. Keep the old one, letter for letter, when it still fits. Otherwise 2 to 6 words in title case, in the player's language, that say what it turned out to be about.

        {ReadIcons()}
        """;

    private static readonly HashSet<string> Topics = [.. ReadTopics().Select(topic => topic.Key)];

    private readonly ChatStore store;
    private readonly Agent agent;
    private readonly Func<CancellationToken, Task<string?>> getAccount;
    private readonly string instructions;
    private readonly Func<CancellationToken, Task<string>> describeNow;
    private readonly Action<string, Exception> onError;
    private readonly Func<string, uint?>? findIcon;

    /// <summary>New chats until their first answer is there, with the player's words and the title that the first naming gave them.</summary>
    private readonly Dictionary<string, (string Message, Task<string> Title)> unanswered = [];
    private readonly Lock gate = new();
    private readonly Dictionary<string, Run> runs = [];
    private readonly Dictionary<string, List<Queued>> queues = [];
    private readonly List<Listener> listeners = [];
    private readonly CancellationTokenSource unloading = new();
    private bool disposed;

    /// <summary>A message that waits for its turn.</summary>
    private sealed record Queued(ChatMessage Message, string Model, string Reasoning);

    private sealed record Listener(string? ChatId, Channel<JsonObject> Events);

    /// <summary>An answer being written. Everything in it is guarded by <see cref="gate"/>.</summary>
    private sealed class Run(ChatMessage answer)
    {
        public ChatMessage Answer { get; } = answer;
        public CancellationTokenSource Stop { get; } = new();
        public TaskCompletionSource Finished { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public bool NewPart { get; set; }

        /// <summary>The player pressed Stop, so the messages that wait go on waiting.</summary>
        public bool IsPaused { get; set; }

        /// <summary>The player's next message cut the answer short, and not Stop.</summary>
        public bool IsSteered { get; set; }

        /// <summary>The pictures that tools took, by their data URL, and the file each is saved in.</summary>
        public Dictionary<string, string> Pictures { get; } = [];
    }

    /// <summary>An answer stopped because of something the player may have to look at.</summary>
    public event Action<PlanProblem>? AnswerFailed;

    /// <param name="describeNow">What the model should know at this moment, such as the time. It goes with each message and isn't kept.</param>
    /// <param name="getAccount">Tells which ChatGPT account answers.</param>
    /// <param name="findIcon">Finds the icon of something in the game by its name.</param>
    public ChatService(
        ChatStore store,
        Agent agent,
        string instructions,
        Func<CancellationToken, Task<string>> describeNow,
        Func<CancellationToken, Task<string?>> getAccount,
        Action<string, Exception> onError,
        Func<string, uint?>? findIcon = null)
    {
        (this.store, this.agent, this.instructions, this.describeNow, this.getAccount, this.onError, this.findIcon) =
            (store, agent, instructions, describeNow, getAccount, onError, findIcon);

        // The game closed while these were being written.
        foreach (var chat in store.List())
        {
            if (store.Messages(chat.Id) is [.., { Role: "assistant" } last] && (string?)last.Content["state"] == "running")
            {
                last.Content["state"] = "stopped";
                store.Save(chat.Id, last);
            }
        }
    }

    public void Dispose()
    {
        Task[] finishing;
        lock (gate)
        {
            disposed = true;
            unloading.Cancel();
            foreach (var run in runs.Values)
                run.Stop.Cancel();
            finishing = [.. runs.Values.Select(run => run.Finished.Task)];
            foreach (var listener in listeners)
                listener.Events.Writer.TryComplete();
        }

        Task.WaitAll(finishing, TimeSpan.FromSeconds(2));
        lock (gate)
        {
            foreach (var chatId in queues.Keys.ToArray())
                ClearQueue(chatId);
        }
    }

    /// <summary>
    /// Everything a tab needs: the list, one chat, and then each change. A tab that reconnects starts over
    /// with the first event, so it can't miss anything.
    /// </summary>
    public async IAsyncEnumerable<JsonObject> WatchAsync(string? chatId, [EnumeratorCancellation] CancellationToken ct)
    {
        var listener = new Listener(chatId, Channel.CreateUnbounded<JsonObject>(new UnboundedChannelOptions { SingleReader = true }));
        JsonObject first;
        lock (gate)
        {
            first = new JsonObject
            {
                ["type"] = "snapshot",
                ["chats"] = JsonSerializer.SerializeToNode(store.List(), ChatStore.Json),
                ["messages"] = chatId is null ? null : new JsonArray([.. Messages(chatId).Select(Describe)]),
                ["queue"] = chatId is null ? null : DescribeQueue(chatId),
                ["running"] = DescribeRunning(),
            };
            listeners.Add(listener);
        }

        try
        {
            yield return first;
            await foreach (var change in listener.Events.Reader.ReadAllAsync(ct).ConfigureAwait(false))
                yield return change;
        }
        finally
        {
            lock (gate)
                listeners.Remove(listener);
        }
    }

    /// <summary>
    /// Sends the player's message, starting the chat if it is new. While an answer is being written the message
    /// waits behind it, or cuts it short when it steers. With the ID of a message that waits, it changes that one.
    /// </summary>
    /// <param name="messageId">The page's own ID for it. One that is sent already isn't sent again.</param>
    /// <returns>False when it wants to keep a file that the waiting message doesn't have.</returns>
    public bool Send(string chatId, string text, IReadOnlyList<Upload> uploads, string model, string reasoning, bool steer = false, string? messageId = null)
    {
        lock (gate)
        {
            if (messageId is not null && store.Messages(chatId).Any(message => message.Id == messageId))
                return true;
            var queue = queues.GetValueOrDefault(chatId, []);
            var place = queue.FindIndex(queued => queued.Message.Id == messageId);
            var before = place < 0 ? [] : queue[place].Message.Parts.OfType<JsonObject>().Where(part => part["url"] is not null).ToDictionary(part => (string)part["url"]!);
            if (uploads.Any(upload => upload.Kept is not null && !before.ContainsKey(upload.Kept)))
                return false;

            var parts = new JsonArray([.. uploads.Select(upload => upload.Kept is not null ? before[upload.Kept].DeepClone() : new JsonObject
            {
                ["type"] = "file",
                ["filename"] = upload.Name,
                ["mediaType"] = upload.MediaType,
                ["size"] = upload.Data.Length,
                ["url"] = store.SaveFile(upload.Data, upload.MediaType),
            })]);
            if (text.Length > 0)
                parts.Add(new JsonObject { ["type"] = "text", ["text"] = text });
            store.DeleteFiles(before.Values.Where(part => uploads.All(upload => upload.Kept != (string?)part["url"])));

            var message = CreateMessage("user", parts);
            var next = new Queued(messageId is null ? message : message with { Id = messageId }, model, reasoning);
            queues[chatId] = queue;
            if (place >= 0)
                queue.RemoveAt(place);
            queue.Insert(steer ? 0 : place >= 0 ? place : queue.Count, next);

            var run = runs.GetValueOrDefault(chatId);
            var isOnlyChange = place >= 0 && !steer;
            if (run is null && !isOnlyChange)
            {
                SendNext(chatId);
                return true;
            }

            PublishQueue(chatId);
            // Whoever sends something after pressing Stop wants to go on.
            if (run is not null && !isOnlyChange)
                run.IsPaused = false;
            if (steer && run is { Stop.IsCancellationRequested: false })
            {
                run.IsSteered = true;
                run.Stop.Cancel();
            }

            return true;
        }
    }

    public void Unqueue(string chatId, string queuedId)
    {
        lock (gate)
        {
            if (!queues.TryGetValue(chatId, out var queue) || queue.Find(queued => queued.Message.Id == queuedId) is not { } found)
                return;
            queue.Remove(found);
            store.DeleteFiles(found.Message.Parts);
            PublishQueue(chatId);
        }
    }

    /// <summary>Forgets the messages that wait, with their files.</summary>
    private void ClearQueue(string chatId)
    {
        if (queues.Remove(chatId, out var queue))
            store.DeleteFiles(queue.SelectMany(queued => queued.Message.Parts));
    }

    private void SendNext(string chatId)
    {
        if (disposed || !queues.TryGetValue(chatId, out var queue) || queue.Count == 0)
            return;
        var (message, model, reasoning) = queue[0];
        queue.RemoveAt(0);

        var now = DateTimeOffset.UtcNow;
        var text = (string?)message.Parts.FirstOrDefault(part => (string?)part!["type"] == "text")?["text"] ?? "";
        var existing = store.Get(chatId);
        var chat = existing ?? new Chat
        {
            Id = chatId,
            Title = CreateTitle(text, (string?)message.Parts[0]!["filename"]),
            Model = model,
            Reasoning = reasoning,
            CreatedAt = now,
            UpdatedAt = now,
        };
        SaveChat(chat with { Model = model, Reasoning = reasoning, UpdatedAt = now });
        message.Content["createdAt"] = now;
        // The message first, so that a tab never has neither of the two.
        SaveMessage(chatId, message);
        PublishQueue(chatId);
        if (existing is null && text.Length > 0)
            unanswered[chatId] = (text, Task.Run(() => NameAsync(chatId, chat.Title, text)));
        Start(chatId, new AgentOptions(model, reasoning, instructions));
    }

    /// <summary>Throws the last answer away and writes another.</summary>
    public void Retry(string chatId)
    {
        lock (gate)
        {
            if (runs.ContainsKey(chatId) || store.Get(chatId) is not { } chat)
                return;
            if (store.Messages(chatId) is [.., { Role: "assistant" } last])
            {
                store.DeleteMessage(chatId, last);
                Publish(chatId, new JsonObject { ["type"] = "message-removed", ["id"] = last.Id });
            }

            Start(chatId, new AgentOptions(chat.Model, chat.Reasoning, instructions));
        }
    }

    /// <summary>Stops the answer, keeping what there is of it, and waits until it has stopped. The messages that wait go on waiting.</summary>
    public Task StopAsync(string chatId)
    {
        lock (gate)
        {
            if (!runs.TryGetValue(chatId, out var run))
                return Task.CompletedTask;
            run.IsPaused = true;
            run.Stop.Cancel();
            return run.Finished.Task;
        }
    }

    public void Change(string chatId, Func<Chat, Chat> change)
    {
        lock (gate)
        {
            if (store.Get(chatId) is { } chat)
                SaveChat(change(chat));
        }
    }

    public async Task DeleteAsync(string chatId)
    {
        lock (gate)
        {
            ClearQueue(chatId);
            unanswered.Remove(chatId);
        }

        await StopAsync(chatId).ConfigureAwait(false);
        lock (gate)
        {
            store.Delete(chatId);
            Publish(null, new JsonObject { ["type"] = "chat-removed", ["id"] = chatId });
        }
    }

    /// <summary>Tells every tab something that isn't about one chat.</summary>
    public void Announce(JsonObject change)
    {
        lock (gate)
            Publish(null, change);
    }

    private void Start(string chatId, AgentOptions options)
    {
        var earlier = store.Messages(chatId);
        var answer = CreateMessage("assistant", []) with { Items = [] };
        answer.Content["state"] = "running";
        var run = new Run(answer);
        runs[chatId] = run;
        SaveMessage(chatId, answer);
        PublishRunning();
        _ = Task.Run(() => RunAsync(chatId, run, options, earlier));
    }

    private async Task RunAsync(string chatId, Run run, AgentOptions options, List<ChatMessage> earlier)
    {
        JsonArray conversation = [];
        var before = 0;
        var state = "done";
        JsonObject? problem = null;
        try
        {
            options = await CheckModelAsync(chatId, options, run.Stop.Token).ConfigureAwait(false);
            await SumUpIfFullAsync(chatId, earlier, options, run.Stop.Token).ConfigureAwait(false);
            var author = $"{await getAccount(run.Stop.Token).ConfigureAwait(false)}/{options.Model}";
            lock (gate)
                run.Answer.Content["author"] = author;
            conversation = CreateConversation(earlier, author);
            // Before the player's message, so that the model answers them and not this.
            conversation.Insert(Math.Max(0, conversation.Count - 1), new JsonObject
            {
                ["role"] = "developer",
                ["content"] = await describeNow(run.Stop.Token).ConfigureAwait(false),
            });
            before = conversation.Count;
            await foreach (var happened in agent.RunAsync(options, conversation, run.Stop.Token).ConfigureAwait(false))
            {
                lock (gate)
                    Apply(chatId, run, happened);
            }
        }
        catch (OperationCanceledException)
        {
            state = run.IsSteered ? "steered" : "stopped";
        }
        catch (Exception error)
        {
            state = "failed";
            var known = error as PlanException ?? new PlanException(PlanProblem.Failed, "unexpected", error);
            problem = new JsonObject { ["problem"] = known.Problem.ToString(), ["code"] = known.Code, ["requestId"] = known.RequestId };
            if (known.Problem == PlanProblem.Failed)
                onError($"An answer failed ({known.Code}, request {known.RequestId})", error);
            if (known.Problem == PlanProblem.SignedOut)
                Announce(new JsonObject { ["type"] = "account" });
            AnswerFailed?.Invoke(known.Problem);
        }

        lock (gate)
        {
            try
            {
                var content = run.Answer.Content;
                content["state"] = state;
                content["finishedAt"] = DateTimeOffset.UtcNow;
                if (problem is not null)
                    content["problem"] = problem;
                foreach (var part in run.Answer.Parts.OfType<JsonObject>().Where(part => (string?)part["state"] == "input-available"))
                {
                    part["state"] = "output-error";
                    part["errorText"] = "Stopped.";
                }

                var items = KeepComplete([.. conversation.Skip(before).Select(item => item!.DeepClone())]);
                KeepPicturesAsFiles(items, run.Pictures);
                // The text of a request that didn't finish isn't in the conversation yet.
                if (state != "done" && run.Answer.Parts is [.., var last] && (string?)last!["type"] == "text")
                    items.Add(new JsonObject { ["role"] = "assistant", ["content"] = (string?)last["text"] });
                SaveMessage(chatId, run.Answer with { Items = items });
                // An answer that was cut short may not say yet what it's about, so then the next one counts.
                if (state == "done" && unanswered.Remove(chatId, out var first))
                {
                    var answer = string.Join('\n', run.Answer.Parts.Where(part => (string?)part!["type"] == "text").Select(part => (string?)part!["text"]));
                    _ = Task.Run(() => NameAgainAsync(chatId, first.Title, first.Message, answer));
                }
            }
            catch (Exception error)
            {
                onError("An answer could not be saved", error);
            }
            finally
            {
                runs.Remove(chatId);
                run.Finished.SetResult();
            }

            // After a failure the next message would most likely fail too, so it waits for the player.
            if (state != "failed" && !run.IsPaused)
                SendNextSafely(chatId);
            PublishRunning();
        }
    }

    /// <summary>
    /// The first preview builds started every chat on the first model in the list, with medium reasoning, and saved
    /// that as if the player had chosen it.
    /// </summary>
    public void ForgetFirstDefault(ModelList models)
    {
        lock (gate)
        {
            if (models.All.Count == 0 || store.Version > 0)
                return;
            foreach (var chat in store.List())
            {
                if (chat.Model == models.All[0].Id && chat.Reasoning == "medium")
                    SaveChat(chat with { Model = "", Reasoning = "" });
            }

            store.Version = 1;
        }
    }

    /// <summary>Finds the model to ask. A choice that is gone from the account is forgotten instead of failing.</summary>
    private async Task<AgentOptions> CheckModelAsync(string chatId, AgentOptions wanted, CancellationToken ct)
    {
        var models = await agent.GetRecentModelsAsync(ct).ConfigureAwait(false);
        var options = models.Check(wanted);
        if (wanted.Model.Length > 0 && options != wanted)
        {
            var kept = options.Model == wanted.Model;
            Change(chatId, chat => chat with { Model = kept ? options.Model : "", Reasoning = kept ? options.Reasoning : "" });
        }

        return options;
    }

    /// <summary>Sums the conversation up before the new message when the last answer left little room.</summary>
    private async Task SumUpIfFullAsync(string chatId, List<ChatMessage> messages, AgentOptions options, CancellationToken ct)
    {
        if (messages.Count < 2 || messages[^2] is not { Role: "assistant" } last || last.Content["summary"] is not null)
            return;
        var room = (await agent.GetRecentModelsAsync(ct).ConfigureAwait(false)).All.FirstOrDefault(model => model.Id == options.Model)?.ContextTokens;
        if ((long?)last.Content["usage"]?["contextTokens"] > room * FullShare)
            await SumUpAsync(chatId, messages[..^1], options, ct).ConfigureAwait(false);
    }

    /// <summary>
    /// Sums the conversation up now. The messages stay for the player, but the model only sees the summary and
    /// what comes after it.
    /// </summary>
    public async Task SumUpAsync(string chatId, CancellationToken ct)
    {
        Chat? chat;
        List<ChatMessage> messages;
        lock (gate)
        {
            chat = runs.ContainsKey(chatId) ? null : store.Get(chatId);
            messages = store.Messages(chatId);
        }

        if (chat is null || messages.Count == 0 || messages[^1].Content["summary"] is not null)
            return;
        var options = await CheckModelAsync(chatId, new AgentOptions(chat.Model, chat.Reasoning, instructions), ct).ConfigureAwait(false);
        await SumUpAsync(chatId, messages, options, ct).ConfigureAwait(false);
    }

    private async Task SumUpAsync(string chatId, List<ChatMessage> messages, AgentOptions options, CancellationToken ct)
    {
        var conversation = CreateConversation(messages, $"{await getAccount(ct).ConfigureAwait(false)}/{options.Model}");
        conversation.Add(new JsonObject { ["role"] = "user", ["content"] = SummaryRequest });
        var summary = await agent.WriteAsync(options, conversation, ct).ConfigureAwait(false);
        lock (gate)
        {
            messages[^1].Content["summary"] = summary;
            if (store.Get(chatId) is not null)
                SaveMessage(chatId, messages[^1]);
        }
    }

    /// <summary>Gives a new chat a better title than its first words, and an icon. Without them the chat works as well. Returns the title it has then.</summary>
    private async Task<string> NameAsync(string chatId, string firstTitle, string message)
    {
        if (await AskForNameAsync(NameRequest, Shorten(message)).ConfigureAwait(false) is not { } name)
            return firstTitle;
        var title = name.Title ?? firstTitle;
        // The player may have typed one meanwhile.
        Change(chatId, chat => chat with { Icon = name.Icon, Title = chat.Title == firstTitle ? title : chat.Title });
        return title;
    }

    /// <summary>The first answer says what a chat is really about: "a better weapon" becomes that weapon, with its own icon.</summary>
    private async Task NameAgainAsync(string chatId, Task<string> naming, string message, string answer)
    {
        var title = await naming.ConfigureAwait(false);
        var about = $"The old title: {title}\n\nThe player:\n{Shorten(message)}\n\nThe answer:\n{Shorten(answer)}";
        if (answer.Length == 0 || await AskForNameAsync(RenameRequest, about).ConfigureAwait(false) is not { } name)
            return;
        // Only what the game knows gets on the page, and not the model's own words.
        var icon = Topics.Contains(name.Icon) ? name.Icon : findIcon?.Invoke(name.Icon)?.ToString(CultureInfo.InvariantCulture);
        Change(chatId, chat => chat with { Icon = icon ?? chat.Icon, Title = chat.Title == title ? name.Title ?? title : chat.Title });
    }

    private async Task<(string Icon, string? Title)?> AskForNameAsync(string request, string about)
    {
        try
        {
            if ((await agent.GetRecentModelsAsync(unloading.Token).ConfigureAwait(false)).Quick is not { } model)
                return null;
            var answer = await agent.WriteAsync(
                new AgentOptions(model.Id, model.Reasoning[0], request), [new JsonObject { ["role"] = "user", ["content"] = about }], unloading.Token).ConfigureAwait(false);
            if (answer.Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries) is not [var icon, var title, ..])
                return null;
            title = title.Trim('"', '\'', '`', '*', '.', ' ');
            return (icon.Trim('`', '*', '.', ' '), title.Length is > 0 and <= MaxTitleLength ? title : null);
        }
        catch (Exception error) when (error is PlanException or OperationCanceledException)
        {
            // The answer itself shows what is wrong.
            return null;
        }
        catch (Exception error)
        {
            onError("A chat could not be named", error);
            return null;
        }
    }

    private static string Shorten(string text) => text[..Math.Min(text.Length, 2000)];

    private static string ReadIcons() => string.Join('\n', ReadTopics().Select(icon => $"{icon.Key}: {icon.Value}"));

    private static JsonObject ReadTopics()
    {
        using var stream = typeof(ChatService).Assembly.GetManifestResourceStream("thread-icons.json")!;
        return JsonNode.Parse(stream)!.AsObject();
    }

    private void SendNextSafely(string chatId)
    {
        try
        {
            SendNext(chatId);
        }
        catch (Exception error)
        {
            onError("A waiting message could not be sent", error);
        }
    }

    private void Apply(string chatId, Run run, AgentEvent happened)
    {
        var parts = run.Answer.Parts;
        switch (happened)
        {
            case AgentEvent.Text text:
                Append("text", text.Delta);
                break;
            case AgentEvent.Reasoning reasoning:
                Append("reasoning", reasoning.Delta);
                break;
            case AgentEvent.NewPart:
                run.NewPart = true;
                break;
            case AgentEvent.Cited page:
                AddSource(page.Url, page.Title);
                break;
            case AgentEvent.ToolStarted tool:
                parts.Add(new JsonObject
                {
                    ["type"] = "dynamic-tool",
                    ["toolCallId"] = tool.CallId,
                    ["toolName"] = tool.Name,
                    ["state"] = "input-available",
                    ["input"] = ParseOrText(tool.Arguments),
                });
                SaveMessage(chatId, run.Answer);
                break;
            case AgentEvent.ToolFinished tool:
                var part = parts.OfType<JsonObject>().Last(part => (string?)part["toolCallId"] == tool.CallId);
                part["state"] = tool.Failed ? "output-error" : "output-available";
                part[tool.Failed ? "errorText" : "output"] = tool.Failed ? tool.Result.Text : ParseOrText(tool.Result.Text);
                if (!tool.Failed && part["output"] is JsonObject found && found["source"] is JsonValue source && source.TryGetValue<string>(out var url))
                    AddSource(url, "");
                if (tool.Result is { Picture: { } picture, IsPictureForPlayer: true })
                    part["picture"] = run.Pictures[ToDataUrl(tool.Result.PictureType, picture)] = store.SaveFile(picture, tool.Result.PictureType);
                else if (tool.Result.Picture is { } own)
                    run.Pictures[ToDataUrl(tool.Result.PictureType, own)] = NotKept;
                foreach (var own in tool.Result.Pictures)
                    run.Pictures[own.ToDataUrl()] = NotKept;
                SaveMessage(chatId, run.Answer);
                break;
            case AgentEvent.StepFinished step:
                var usage = run.Answer.Content["usage"] as JsonObject;
                run.Answer.Content["usage"] = new JsonObject
                {
                    ["inputTokens"] = ((long?)usage?["inputTokens"] ?? 0) + step.InputTokens,
                    ["cachedTokens"] = ((long?)usage?["cachedTokens"] ?? 0) + step.CachedTokens,
                    ["outputTokens"] = ((long?)usage?["outputTokens"] ?? 0) + step.OutputTokens,
                    // How full the conversation is now.
                    ["contextTokens"] = step.InputTokens + step.OutputTokens,
                };
                break;
        }

        void AddSource(string address, string title)
        {
            if (!address.StartsWith("https://", StringComparison.Ordinal))
                return;
            var sources = run.Answer.Content["sources"] as JsonArray;
            if (sources is null)
                run.Answer.Content["sources"] = sources = [];
            if (!sources.Any(source => (string?)source!["url"] == address))
                sources.Add(new JsonObject { ["url"] = address, ["title"] = title });
        }

        void Append(string type, string delta)
        {
            if (!run.NewPart && parts is [.., JsonObject last] && (string?)last["type"] == type)
            {
                last["text"] = (string)last["text"]! + delta;
                Publish(chatId, new JsonObject { ["type"] = "delta", ["id"] = run.Answer.Id, ["part"] = parts.Count - 1, ["delta"] = delta });
                return;
            }

            run.NewPart = false;
            parts.Add(new JsonObject { ["type"] = type, ["text"] = delta });
            Publish(chatId, new JsonObject { ["type"] = "message", ["message"] = Describe(run.Answer) });
        }
    }

    /// <summary>Turns the saved messages back into what the model sees.</summary>
    private JsonArray CreateConversation(List<ChatMessage> messages, string author)
    {
        var conversation = new JsonArray();
        var summary = messages.FindLastIndex(message => message.Content["summary"] is not null);
        if (summary >= 0)
            conversation.Add(new JsonObject { ["role"] = "user", ["content"] = $"Our conversation so far, summed up by you:\n\n{messages[summary].Content["summary"]}" });
        foreach (var message in messages.Skip(summary + 1))
        {
            if (message.Role == "user")
            {
                conversation.Add(new JsonObject { ["role"] = "user", ["content"] = new JsonArray([.. message.Parts.OfType<JsonObject>().Select(ToInput)]) });
            }
            else if (message.Items is { Count: > 0 } items)
            {
                // Only the account and model that wrote the reasoning can read it.
                var sameAuthor = (string?)message.Content["author"] == author;
                foreach (var item in items.Select(item => item!.DeepClone().AsObject()))
                {
                    if (!sameAuthor)
                    {
                        if ((string?)item["type"] == "reasoning")
                            continue;
                        // With its ID, OpenAI would miss the reasoning that belongs to it.
                        item.Remove("id");
                    }

                    foreach (var picture in PicturesIn(item).ToArray())
                    {
                        if (store.FindFile((string?)picture["image_url"]) is { } path)
                            picture["image_url"] = ToDataUrl(path.EndsWith(".png", StringComparison.Ordinal) ? "image/png" : "image/jpeg", File.ReadAllBytes(path));
                        else
                            picture.ReplaceWith(new JsonObject { ["type"] = "input_text", ["text"] = "[The picture is gone. Use the tool again to see it.]" });
                    }

                    conversation.Add(item);
                }
            }
            else
            {
                // An answer that was cut short, or a chat from before Agent XIV was a plugin.
                var text = string.Join("\n\n", message.Parts.Where(part => (string?)part?["type"] == "text").Select(part => (string?)part!["text"]));
                if (text.Length > 0)
                    conversation.Add(new JsonObject { ["role"] = "assistant", ["content"] = text });
            }
        }

        return conversation;
    }

    private JsonObject ToInput(JsonObject part)
    {
        if ((string?)part["type"] == "text")
            return new JsonObject { ["type"] = "input_text", ["text"] = (string?)part["text"] };

        var name = (string?)part["filename"] ?? "file";
        var mediaType = (string?)part["mediaType"] ?? "";
        if (store.FindFile((string?)part["url"]) is not { } path)
            return new JsonObject { ["type"] = "input_text", ["text"] = $"[The file {name} is gone.]" };
        if (mediaType.StartsWith("text/", StringComparison.Ordinal))
            return new JsonObject { ["type"] = "input_text", ["text"] = $"File {name}:\n{File.ReadAllText(path)}" };

        var data = ToDataUrl(mediaType, File.ReadAllBytes(path));
        return mediaType.StartsWith("image/", StringComparison.Ordinal)
            ? new JsonObject { ["type"] = "input_image", ["image_url"] = data }
            : new JsonObject { ["type"] = "input_file", ["filename"] = name, ["file_data"] = data };
    }

    /// <summary>
    /// Leaves out tool calls that were stopped before their result. OpenAI refuses a conversation with a
    /// call that has no result, or with reasoning that leads to nothing.
    /// </summary>
    private static JsonArray KeepComplete(JsonNode[] items)
    {
        var answered = items.Where(item => (string?)item["type"] == "function_call_output").Select(item => (string?)item["call_id"]).ToHashSet();
        var kept = items.Where(item => (string?)item["type"] != "function_call" || answered.Contains((string?)item["call_id"])).ToList();
        while (kept is [.., var last] && (string?)last["type"] == "reasoning")
            kept.RemoveAt(kept.Count - 1);
        return [.. kept];
    }

    /// <summary>Stands where a file would, for a picture that only one answer needed.</summary>
    private const string NotKept = "not-kept";

    private static string ToDataUrl(string mediaType, byte[] data) => $"data:{mediaType};base64,{Convert.ToBase64String(data)}";

    private static IEnumerable<JsonObject> PicturesIn(JsonNode? item) =>
        (item?["output"] as JsonArray ?? []).OfType<JsonObject>().Where(part => (string?)part["type"] == "input_image");

    /// <summary>Pictures are too large for the database, so the saved conversation only says which file each one is.</summary>
    private static void KeepPicturesAsFiles(JsonArray items, Dictionary<string, string> files)
    {
        foreach (var picture in items.SelectMany(PicturesIn))
        {
            if (files.TryGetValue((string?)picture["image_url"] ?? "", out var file))
                picture["image_url"] = file;
        }
    }

    private List<ChatMessage> Messages(string chatId)
    {
        var messages = store.Messages(chatId);
        // The saved copy of a running answer is behind.
        if (runs.TryGetValue(chatId, out var run) && messages.FindIndex(message => message.Id == run.Answer.Id) is >= 0 and var index)
            messages[index] = run.Answer;
        return messages;
    }

    private void SaveChat(Chat chat)
    {
        store.Save(chat);
        Publish(null, new JsonObject { ["type"] = "chat", ["chat"] = JsonSerializer.SerializeToNode(chat, ChatStore.Json) });
    }

    private void SaveMessage(string chatId, ChatMessage message)
    {
        store.Save(chatId, message);
        Publish(chatId, new JsonObject { ["type"] = "message", ["message"] = Describe(message) });
    }

    /// <param name="chatId">The tabs that get it, or null for all of them.</param>
    private void Publish(string? chatId, JsonObject change)
    {
        // A node has one parent, but it is only read from here on, so tabs can share it.
        foreach (var listener in listeners.Where(listener => chatId is null || listener.ChatId == chatId))
            listener.Events.Writer.TryWrite(change);
    }

    /// <summary>The chats with an answer on its way, for the list in every tab.</summary>
    private void PublishRunning() => Publish(null, new JsonObject { ["type"] = "running", ["running"] = DescribeRunning() });

    private JsonArray DescribeRunning() => [.. runs.Keys.Select(id => JsonValue.Create(id))];

    private void PublishQueue(string chatId) =>
        Publish(chatId, new JsonObject { ["type"] = "queue", ["queue"] = DescribeQueue(chatId) });

    private JsonArray DescribeQueue(string chatId) => new([.. queues.GetValueOrDefault(chatId, []).Select(queued => Describe(queued.Message))]);

    private static JsonObject Describe(ChatMessage message)
    {
        var description = message.Content.DeepClone().AsObject();
        description["id"] = message.Id;
        description.Remove("author");
        // The player sees that there is a summary, and their own messages above it.
        if (description["summary"] is not null)
            description["summary"] = true;
        return description;
    }

    private static ChatMessage CreateMessage(string role, JsonArray parts) => new(
        Guid.NewGuid().ToString(),
        new JsonObject { ["role"] = role, ["createdAt"] = DateTimeOffset.UtcNow, ["parts"] = parts },
        null);

    private static JsonNode? ParseOrText(string text)
    {
        try
        {
            return JsonNode.Parse(text);
        }
        catch (JsonException)
        {
            return text;
        }
    }

    private static string CreateTitle(string text, string? file)
    {
        var line = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        if (line.Length == 0)
            return file ?? "New conversation";
        if (line.Length <= MaxTitleLength)
            return line;
        var space = line.LastIndexOf(' ', MaxTitleLength);
        return line[..(space > MaxTitleLength / 2 ? space : MaxTitleLength)] + "…";
    }
}
