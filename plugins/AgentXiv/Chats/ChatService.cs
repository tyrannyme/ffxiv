using System;
using System.Collections.Generic;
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

public sealed record Upload(string Name, string MediaType, byte[] Data);

/// <summary>
/// Runs the chats. Answers are written here and not in a browser tab, so closing the tab doesn't stop one
/// and every open tab shows the same.
/// </summary>
public sealed class ChatService : IDisposable
{
    private const string Instructions = "You are Agent XIV, a companion for Final Fantasy XIV players. Look items up instead of guessing.";
    private const int MaxTitleLength = 60;

    private readonly ChatStore store;
    private readonly Agent agent;
    private readonly Func<CancellationToken, Task<string?>> getAccount;
    private readonly Action<string, Exception> onError;
    private readonly Lock gate = new();
    private readonly Dictionary<string, Run> runs = [];
    private readonly Dictionary<string, List<Queued>> queues = [];
    private readonly List<Listener> listeners = [];
    private bool disposed;

    /// <summary>A message that waits for its turn.</summary>
    private sealed record Queued(string Id, string Text, IReadOnlyList<Upload> Uploads, string Model, string Reasoning);

    private sealed record Listener(string? ChatId, Channel<JsonObject> Events);

    /// <summary>An answer being written. Everything in it is guarded by <see cref="gate"/>.</summary>
    private sealed class Run(ChatMessage answer)
    {
        public ChatMessage Answer { get; } = answer;
        public CancellationTokenSource Stop { get; } = new();
        public TaskCompletionSource Finished { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public bool NewPart { get; set; }
    }

    /// <param name="getAccount">Tells which ChatGPT account answers.</param>
    public ChatService(ChatStore store, Agent agent, Func<CancellationToken, Task<string?>> getAccount, Action<string, Exception> onError)
    {
        (this.store, this.agent, this.getAccount, this.onError) = (store, agent, getAccount, onError);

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
            foreach (var run in runs.Values)
                run.Stop.Cancel();
            finishing = [.. runs.Values.Select(run => run.Finished.Task)];
            foreach (var listener in listeners)
                listener.Events.Writer.TryComplete();
        }

        Task.WaitAll(finishing, TimeSpan.FromSeconds(2));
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
    /// waits behind it, or cuts it short when it steers.
    /// </summary>
    public void Send(string chatId, string text, IReadOnlyList<Upload> uploads, string model, string reasoning, bool steer = false)
    {
        lock (gate)
        {
            if (!queues.TryGetValue(chatId, out var queue))
                queues[chatId] = queue = [];
            queue.Insert(steer ? 0 : queue.Count, new Queued(Guid.NewGuid().ToString(), text, uploads, model, reasoning));
            if (!runs.TryGetValue(chatId, out var run))
            {
                SendNext(chatId);
                return;
            }

            PublishQueue(chatId);
            if (steer)
                run.Stop.Cancel();
        }
    }

    public void Unqueue(string chatId, string queuedId)
    {
        lock (gate)
        {
            if (queues.TryGetValue(chatId, out var queue) && queue.RemoveAll(queued => queued.Id == queuedId) > 0)
                PublishQueue(chatId);
        }
    }

    private void SendNext(string chatId)
    {
        if (disposed || !queues.TryGetValue(chatId, out var queue) || queue.Count == 0)
            return;
        var (_, text, uploads, model, reasoning) = queue[0];
        queue.RemoveAt(0);
        PublishQueue(chatId);

        var now = DateTimeOffset.UtcNow;
        var chat = store.Get(chatId) ?? new Chat
        {
            Id = chatId,
            Title = CreateTitle(text, uploads),
            Model = model,
            Reasoning = reasoning,
            CreatedAt = now,
            UpdatedAt = now,
        };
        SaveChat(chat with { Model = model, Reasoning = reasoning, UpdatedAt = now });

        var parts = new JsonArray();
        foreach (var upload in uploads)
        {
            parts.Add(new JsonObject
            {
                ["type"] = "file",
                ["filename"] = upload.Name,
                ["mediaType"] = upload.MediaType,
                ["size"] = upload.Data.Length,
                ["url"] = store.SaveFile(upload.Data, upload.MediaType),
            });
        }

        if (text.Length > 0)
            parts.Add(new JsonObject { ["type"] = "text", ["text"] = text });
        SaveMessage(chatId, CreateMessage("user", parts));
        Start(chatId, new AgentOptions(model, reasoning, Instructions));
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
                store.DeleteMessage(chatId, last.Id);
                Publish(chatId, new JsonObject { ["type"] = "message-removed", ["id"] = last.Id });
            }

            Start(chatId, new AgentOptions(chat.Model, chat.Reasoning, Instructions));
        }
    }

    /// <summary>Stops the answer, keeping what there is of it, and waits until it has stopped.</summary>
    public Task StopAsync(string chatId)
    {
        lock (gate)
        {
            if (!runs.TryGetValue(chatId, out var run))
                return Task.CompletedTask;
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
            queues.Remove(chatId);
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
            var author = $"{await getAccount(run.Stop.Token).ConfigureAwait(false)}/{options.Model}";
            lock (gate)
                run.Answer.Content["author"] = author;
            conversation = CreateConversation(earlier, author);
            before = conversation.Count;
            await foreach (var happened in agent.RunAsync(options, conversation, run.Stop.Token).ConfigureAwait(false))
            {
                lock (gate)
                    Apply(chatId, run, happened);
            }
        }
        catch (OperationCanceledException)
        {
            state = "stopped";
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
                // The text of a request that didn't finish isn't in the conversation yet.
                if (state != "done" && run.Answer.Parts is [.., var last] && (string?)last!["type"] == "text")
                    items.Add(new JsonObject { ["role"] = "assistant", ["content"] = (string?)last["text"] });
                SaveMessage(chatId, run.Answer with { Items = items });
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
            if (state != "failed")
                SendNextSafely(chatId);
        }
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
                part[tool.Failed ? "errorText" : "output"] = tool.Failed ? tool.Output : ParseOrText(tool.Output);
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
        foreach (var message in messages)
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

        var data = $"data:{mediaType};base64,{Convert.ToBase64String(File.ReadAllBytes(path))}";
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

    private void PublishQueue(string chatId) =>
        Publish(chatId, new JsonObject { ["type"] = "queue", ["queue"] = DescribeQueue(chatId) });

    private JsonArray DescribeQueue(string chatId) => new([.. queues.GetValueOrDefault(chatId, []).Select(queued => new JsonObject
    {
        ["id"] = queued.Id,
        // A message can be files alone.
        ["text"] = queued.Text.Length > 0 ? queued.Text : string.Join(", ", queued.Uploads.Select(upload => upload.Name)),
    })]);

    private static JsonObject Describe(ChatMessage message)
    {
        var description = message.Content.DeepClone().AsObject();
        description["id"] = message.Id;
        description.Remove("author");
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

    private static string CreateTitle(string text, IReadOnlyList<Upload> uploads)
    {
        var line = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        if (line.Length == 0)
            return uploads.Count > 0 ? uploads[0].Name : "New conversation";
        if (line.Length <= MaxTitleLength)
            return line;
        var space = line.LastIndexOf(' ', MaxTitleLength);
        return line[..(space > MaxTitleLength / 2 ? space : MaxTitleLength)] + "…";
    }
}
