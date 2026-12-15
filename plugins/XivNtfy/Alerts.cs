using System;
using System.Collections.Generic;
using System.Security.Cryptography;

namespace XivNtfy;

/// <summary>
/// Turns a matched rule into a phone notification and keeps it live: it is dismissed when the game
/// window it is about goes away, repeated while nobody handles it, and its buttons act in the game.
/// </summary>
public sealed class Alerts
{
    private const int MaxButtons = 3; // ntfy's limit
    private const int MaxRepeats = 3;
    private static readonly TimeSpan Lifetime = TimeSpan.FromMinutes(15);

    /// <summary>How long a watched window may take to appear before the alert counts as handled.</summary>
    private static readonly TimeSpan OpenGrace = TimeSpan.FromSeconds(5);

    private readonly Configuration config;
    private readonly Notifier notifier;
    private readonly List<Alert> live = [];
    private readonly Dictionary<string, Press> presses = new();
    private bool shutDown;

    private sealed class Alert
    {
        public required string SequenceId { get; init; }
        public required Rule Rule { get; init; }
        public required string Title { get; init; }
        public required string Message { get; init; }
        public required List<PhoneButton> Buttons { get; init; }
        public required Endpoint Endpoint { get; init; }
        public string? Image { get; init; }
        public required DateTime Created { get; init; }

        /// <summary>Window that means "still waiting" while it is open, or null when nothing is watched.</summary>
        public string? Watch { get; init; }

        /// <summary>For Yes/No windows, the exact prompt, so a different prompt doesn't count.</summary>
        public string? Prompt { get; init; }

        public bool SeenOpen { get; set; }
        public DateTime NextRepeat { get; set; }
        public int Repeats { get; set; }
    }

    /// <summary>What a phone button does when pressed. <see cref="Run"/> returns false when it couldn't.</summary>
    private sealed record Press(string SequenceId, string Label, Func<bool> Run, DateTime Expires);

    public Alerts(Configuration config, Notifier notifier)
    {
        this.config = config;
        this.notifier = notifier;
    }

    public void Fire(Rule rule, GameEvent ev)
    {
        var sequenceId = NewId();
        var endpoint = notifier.Current;
        var watch = rule.ClearOn.Trim() is { Length: > 0 } clearOn
            ? clearOn
            : rule.Kind switch
            {
                TriggerKind.Prompt => "SelectYesno",
                TriggerKind.Window => ev.Key,
                _ => null,
            };
        var prompt = rule.Kind == TriggerKind.Prompt ? ev.Key : null;

        var buttons = new List<PhoneButton>();
        if (config.EnableButtons)
        {
            if (prompt != null)
            {
                buttons.Add(AddPress(sequenceId, "Yes", () => Game.AnswerPrompt(prompt, yes: true)));
                buttons.Add(AddPress(sequenceId, "No", () => Game.AnswerPrompt(prompt, yes: false)));
            }

            foreach (var reply in rule.Replies)
            {
                if (buttons.Count >= MaxButtons)
                    break;
                if (ResolveReply(reply.Trim(), ev) is not { } command)
                    continue;
                buttons.Add(AddPress(sequenceId, ReplyLabel(command), () =>
                {
                    Game.SendChat(command);
                    return true;
                }));
            }
        }

        var message = config.IncludeDetails ? ev.Detail : string.Empty;
        notifier.Send(rule.Name, message, rule.Priority, sequenceId, buttons, endpoint, rule.Icon, ev.Image);

        if (watch == null && buttons.Count == 0)
            return;

        var now = DateTime.UtcNow;
        live.Add(new Alert
        {
            SequenceId = sequenceId,
            Rule = rule,
            Title = rule.Name,
            Message = message,
            Buttons = buttons,
            Endpoint = endpoint,
            Image = ev.Image,
            Watch = watch,
            Prompt = watch == "SelectYesno" ? prompt : null,
            Created = now,
            NextRepeat = now + TimeSpan.FromSeconds(Math.Max(rule.RepeatSeconds, 1)),
        });
    }

    /// <summary>
    /// Dismisses every live alert and forgets all buttons. Used when connection settings change: old
    /// buttons post to a reply topic nobody listens to any more.
    /// </summary>
    public void Reset()
    {
        foreach (var alert in live)
            notifier.Clear(alert.Endpoint, alert.SequenceId);
        live.Clear();
        presses.Clear();
    }

    /// <summary>Plugin unload: ignore presses still in flight. Phone notifications are left as they are.</summary>
    public void Shutdown()
    {
        live.Clear();
        presses.Clear();
        shutDown = true;
    }

    /// <summary>Per frame: drop stale alerts, dismiss handled ones, and re-alert the rest.</summary>
    public void Tick()
    {
        if (live.Count == 0 && presses.Count == 0)
            return;

        var now = DateTime.UtcNow;
        foreach (var (token, press) in presses)
        {
            if (now > press.Expires)
                presses.Remove(token);
        }

        live.RemoveAll(alert =>
        {
            if (now - alert.Created > Lifetime)
                return true;
            if (alert.Watch == null)
                return false;

            // Polling covers windows that are hidden rather than destroyed, and reused instances.
            if (Game.IsWindowOpen(alert.Watch, alert.Prompt))
            {
                alert.SeenOpen = true;
                return false;
            }

            if (!alert.SeenOpen && now - alert.Created < OpenGrace)
                return false;

            notifier.Clear(alert.Endpoint, alert.SequenceId);
            ForgetPresses(alert.SequenceId);
            return true;
        });

        foreach (var alert in live)
        {
            if (alert.Watch == null || alert.Rule.RepeatSeconds <= 0 || alert.Repeats >= MaxRepeats || now < alert.NextRepeat)
                continue;

            alert.Repeats++;
            alert.NextRepeat = now + TimeSpan.FromSeconds(alert.Rule.RepeatSeconds);
            // Same sequence id: replaces the notification instead of stacking a new one.
            notifier.Send($"Still waiting: {alert.Title}", alert.Message, 5, alert.SequenceId, alert.Buttons, alert.Endpoint, alert.Rule.Icon, alert.Image);
        }
    }

    /// <summary>Round-trip check: a notification whose button prints to game chat.</summary>
    public void SendButtonTest()
    {
        var sequenceId = NewId();
        var button = AddPress(sequenceId, "It works!", () => true);
        notifier.Send("XIV ntfy", "Press the button below. Game chat should confirm it arrived.", 3, sequenceId, [button], icon: "bell");
    }

    /// <summary>A phone button was pressed. <paramref name="body"/> is the token the button carried.</summary>
    public void OnPress(string body)
    {
        var token = body.Trim();
        if (shutDown || !presses.TryGetValue(token, out var press))
            return; // Unknown or already used. Nothing else can trigger an action.
        if (DateTime.UtcNow > press.Expires)
        {
            presses.Remove(token);
            return;
        }

        bool done;
        try
        {
            done = press.Run();
        }
        catch (Exception ex)
        {
            Plugin.Log.Error(ex, "Phone button {Label} failed", press.Label);
            done = false;
        }

        var alert = live.Find(a => a.SequenceId == press.SequenceId);
        if (done)
        {
            presses.Remove(token);
            // You answered, so stop nagging. Tracking continues until the window goes away.
            if (alert != null)
                alert.Repeats = MaxRepeats;
            Plugin.ChatGui.Print($"Phone: {press.Label}", "XIV ntfy");
            return;
        }

        Plugin.ChatGui.PrintError($"Phone: couldn't do \"{press.Label}\".", "XIV ntfy");
        if (alert != null)
        {
            // The phone dismissed the notification on press; bring it back with its buttons.
            notifier.Send(alert.Title, $"Couldn't do \"{press.Label}\" yet. {alert.Message}".Trim(), alert.Rule.Priority, alert.SequenceId, alert.Buttons, alert.Endpoint, alert.Rule.Icon, alert.Image);
        }
        else
        {
            presses.Remove(token);
            notifier.Send("Couldn't do that", $"\"{press.Label}\" didn't go through. It was already closed.", 3);
        }
    }

    private PhoneButton AddPress(string sequenceId, string label, Func<bool> run)
    {
        // The token is the only thing a button sends, so publishing to the reply topic can't run anything else.
        var token = NewId() + NewId();
        presses[token] = new Press(sequenceId, label, run, DateTime.UtcNow + Lifetime);
        return new PhoneButton(label, token);
    }

    private void ForgetPresses(string sequenceId)
    {
        foreach (var (token, press) in presses)
        {
            if (press.SequenceId == sequenceId)
                presses.Remove(token);
        }
    }

    /// <summary>
    /// "/r" replies to whoever told you last when pressed, which may be someone else by then.
    /// Address the sender of this event instead, or drop the button when there isn't one.
    /// </summary>
    private static string? ResolveReply(string command, GameEvent ev)
    {
        if (command.Length == 0)
            return null;

        foreach (var prefix in new[] { "/r ", "/reply " })
        {
            if (!command.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                continue;
            return ev.ReplyTo is { } target ? $"/tell {target} {command[prefix.Length..].Trim()}" : null;
        }

        return command;
    }

    /// <summary>"/p On my way!" → "On my way!". Commands without text keep their full form.</summary>
    private static string ReplyLabel(string command)
    {
        if (!command.StartsWith('/'))
            return command;
        if (command.StartsWith("/tell ", StringComparison.OrdinalIgnoreCase))
        {
            // "/tell First Last@World text" → "text"
            var at = command.IndexOf('@');
            var space = at > 0 ? command.IndexOf(' ', at) : -1;
            return space > 0 && space < command.Length - 1 ? command[(space + 1)..] : command;
        }

        var first = command.IndexOf(' ');
        return first > 0 && first < command.Length - 1 ? command[(first + 1)..] : command;
    }

    private static string NewId() => Convert.ToHexString(RandomNumberGenerator.GetBytes(8)).ToLowerInvariant();
}
