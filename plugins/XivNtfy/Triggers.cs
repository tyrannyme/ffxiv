using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using Dalamud.Game.Addon.Lifecycle;
using Dalamud.Game.Addon.Lifecycle.AddonArgTypes;
using Dalamud.Game.Chat;
using Dalamud.Game.DutyState;
using Dalamud.Game.Text.SeStringHandling.Payloads;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Component.GUI;
using Lumina.Excel.Sheets;

namespace XivNtfy;

/// <summary>
/// Something that happened in the game. <see cref="Key"/> is what rules match on: a log message id,
/// chat channel, window name, prompt text, or game event name.
/// </summary>
public sealed record GameEvent(TriggerKind Kind, string Key, string Text, string Detail)
{
    public DateTime Time { get; } = DateTime.Now;

    /// <summary>"Name@World" of the player who sent a chat line, for reply buttons.</summary>
    public string? ReplyTo { get; init; }

    /// <summary>A picture for the notification, such as the duty's banner art.</summary>
    public string? Image { get; init; }
}

/// <summary>Turns game signals into <see cref="GameEvent"/>s, keeps a recent feed, and fires matching rules.</summary>
public sealed class Triggers : IDisposable
{
    private const int FeedSize = 150;
    private static readonly TimeSpan Cooldown = TimeSpan.FromSeconds(5);
    private static readonly TimeSpan RetainerPoll = TimeSpan.FromSeconds(10);

    private readonly Configuration config;
    private readonly Alerts alerts;
    private readonly Dictionary<Rule, DateTime> lastFired = new();
    private readonly Dictionary<string, Regex?> regexCache = new();
    private readonly HashSet<ulong> retainersOut = new();
    private DateTime nextRetainerPoll;

    /// <summary>Recent events, newest first, for the settings window's feed.</summary>
    public LinkedList<GameEvent> Feed { get; } = new();

    public Triggers(Configuration config, Alerts alerts)
    {
        this.config = config;
        this.alerts = alerts;

        Plugin.ClientState.CfPop += OnCfPop;
        Plugin.ClientState.Login += OnLogin;
        Plugin.ClientState.Logout += OnLogout;
        Plugin.DutyState.DutyCompleted += OnDutyCompleted;
        Plugin.DutyState.DutyWiped += OnDutyWiped;
        Plugin.ChatGui.LogMessage += OnLogMessage;
        Plugin.ChatGui.ChatMessageUnhandled += OnChat;
        Plugin.ChatGui.ChatMessageHandled += OnChat;
        Plugin.AddonLifecycle.RegisterListener(AddonEvent.PostSetup, OnAddonSetup);
        Plugin.Framework.Update += OnUpdate;
    }

    public void Dispose()
    {
        Plugin.ClientState.CfPop -= OnCfPop;
        Plugin.ClientState.Login -= OnLogin;
        Plugin.ClientState.Logout -= OnLogout;
        Plugin.DutyState.DutyCompleted -= OnDutyCompleted;
        Plugin.DutyState.DutyWiped -= OnDutyWiped;
        Plugin.ChatGui.LogMessage -= OnLogMessage;
        Plugin.ChatGui.ChatMessageUnhandled -= OnChat;
        Plugin.ChatGui.ChatMessageHandled -= OnChat;
        Plugin.AddonLifecycle.UnregisterListener(AddonEvent.PostSetup, OnAddonSetup);
        Plugin.Framework.Update -= OnUpdate;
    }

    /// <summary>Returns the regex for a pattern, or null when it does not compile.</summary>
    public Regex? GetRegex(string pattern)
    {
        if (!regexCache.TryGetValue(pattern, out var regex))
        {
            try
            {
                regex = new Regex(pattern, RegexOptions.IgnoreCase | RegexOptions.CultureInvariant, TimeSpan.FromMilliseconds(50));
            }
            catch (ArgumentException)
            {
                regex = null;
            }

            regexCache[pattern] = regex;
        }

        return regex;
    }

    public bool Matches(Rule rule, GameEvent ev)
    {
        if (rule.Kind != ev.Kind)
            return false;

        return ev.Kind switch
        {
            TriggerKind.Chat => MatchesChannel(rule, ev.Key) && MatchesRegex(rule.Match, ev.Detail),
            TriggerKind.Prompt => MatchesRegex(rule.Match, ev.Key),
            _ => SplitList(rule.Match).Contains(ev.Key, StringComparer.OrdinalIgnoreCase),
        };
    }

    private void Raise(GameEvent ev)
    {
        Feed.AddFirst(ev);
        if (Feed.Count > FeedSize)
            Feed.RemoveLast();

        if (config.OnlyWhenUnfocused && Game.IsFocused())
            return;

        var now = DateTime.UtcNow;
        var inDuty = Game.IsInDuty();
        foreach (var rule in config.Rules)
        {
            if (!rule.Enabled || !Matches(rule, ev) || (rule.SkipInDuty && inDuty))
                continue;
            if (lastFired.TryGetValue(rule, out var last) && now - last < Cooldown)
                continue;

            lastFired[rule] = now;
            alerts.Fire(rule, ev);
        }
    }

    private void OnCfPop(ContentFinderCondition duty)
    {
        var name = duty.Name.ExtractText();
        if (name.Length == 0)
            name = "Duty Finder";
        // The confirm window gives 45 seconds.
        var ev = new GameEvent(TriggerKind.Game, GameEvents.DutyPop, $"Duty pop: {name}", $"{name} · accept by {DateTime.Now.AddSeconds(45):HH:mm:ss}")
        {
            // Roulettes don't reveal the duty, so they have no banner.
            Image = duty.Image > 0 ? Icons.GameIconUrl(duty.Image) : null,
        };

        // Dalamud raises CfPop from a thread-pool task; everything else here lives on the framework thread.
        Plugin.Framework.RunOnFrameworkThread(() => Raise(ev));
    }

    private void OnLogin() =>
        Raise(new GameEvent(TriggerKind.Game, GameEvents.Login, "Logged in", "You're logged in."));

    /// <summary>Logout code for a normal logout, return to title or game exit; lost connections use 90000s.</summary>
    private const int NormalLogoutCode = 10000;

    private void OnLogout(int type, int code) =>
        Raise(code == NormalLogoutCode
            ? new GameEvent(TriggerKind.Game, GameEvents.Logout, $"Logged out (type {type}, code {code})", "Logged out of the game.")
            : new GameEvent(TriggerKind.Game, GameEvents.Disconnect, $"Disconnected (type {type}, code {code})", $"Lost connection to the game (type {type}, code {code})."));

    private void OnDutyCompleted(IDutyStateEventArgs args) =>
        Raise(new GameEvent(TriggerKind.Game, GameEvents.DutyComplete, "Duty complete", DutyName(args)));

    private void OnDutyWiped(IDutyStateEventArgs args) =>
        Raise(new GameEvent(TriggerKind.Game, GameEvents.DutyWiped, "Wipe", DutyName(args)));

    private static string DutyName(IDutyStateEventArgs args)
    {
        var name = args.ContentFinderCondition.ValueNullable?.Name.ExtractText();
        return string.IsNullOrEmpty(name) ? string.Empty : name;
    }

    private void OnLogMessage(ILogMessage message)
    {
        var id = message.LogMessageId.ToString();
        var template = message.GameData.ValueNullable?.Text.ExtractText().Trim() ?? string.Empty;
        var source = message.SourceEntity?.Name.ExtractText() ?? string.Empty;
        var text = source.Length > 0 ? $"{source} · {template}" : template;
        Raise(new GameEvent(TriggerKind.LogMessage, id, $"#{id} {text}", source));
    }

    private void OnChat(IChatMessage message)
    {
        var sender = message.Sender.TextValue.Trim();
        var line = sender.Length > 0 ? $"{sender}: {message.Message.TextValue}" : message.Message.TextValue;
        var channel = message.LogKind.ToString();
        var player = message.Sender.Payloads.OfType<PlayerPayload>().FirstOrDefault();
        var world = player?.World.ValueNullable?.Name.ExtractText();
        var replyTo = player != null && !string.IsNullOrEmpty(world) ? $"{player.PlayerName}@{world}" : null;
        Raise(new GameEvent(TriggerKind.Chat, channel, $"[{channel}] {line}", line) { ReplyTo = replyTo });
    }

    private unsafe void OnAddonSetup(AddonEvent type, AddonArgs args)
    {
        var name = args.AddonName;
        if (name == "SelectYesno")
        {
            var prompt = Game.ReadPrompt((AtkUnitBase*)args.Addon.Address);
            Raise(new GameEvent(TriggerKind.Prompt, prompt, $"Prompt: {prompt}", prompt));
            return;
        }

        Raise(new GameEvent(TriggerKind.Window, name, $"Window: {name}", string.Empty));
    }

    private void OnUpdate(IFramework framework)
    {
        alerts.Tick();

        if (DateTime.UtcNow < nextRetainerPoll)
            return;
        nextRetainerPoll = DateTime.UtcNow + RetainerPoll;
        PollRetainers();
    }

    /// <summary>Raises RetainersReady when a venture we saw in progress finishes.</summary>
    private unsafe void PollRetainers()
    {
        var manager = RetainerManager.Instance();
        if (manager == null || !manager->IsReady)
            return;

        var now = (uint)DateTimeOffset.UtcNow.ToUnixTimeSeconds();
        var back = new List<string>();
        foreach (ref var retainer in manager->Retainers)
        {
            if (retainer.RetainerId == 0)
                continue;
            if (retainer.VentureId == 0 || retainer.VentureComplete == 0)
            {
                retainersOut.Remove(retainer.RetainerId);
                continue;
            }

            if (retainer.VentureComplete > now)
                retainersOut.Add(retainer.RetainerId);
            else if (retainersOut.Remove(retainer.RetainerId))
                back.Add(retainer.NameString);
        }

        if (back.Count > 0)
            Raise(new GameEvent(TriggerKind.Game, GameEvents.RetainersReady, "Retainers back", $"{string.Join(", ", back)} finished their ventures."));
    }

    private bool MatchesRegex(string pattern, string text)
    {
        if (pattern.Length == 0)
            return true;
        try
        {
            return GetRegex(pattern)?.IsMatch(text) ?? false;
        }
        catch (RegexMatchTimeoutException)
        {
            return false;
        }
    }

    private static bool MatchesChannel(Rule rule, string channel)
    {
        var channels = SplitList(rule.Channels).ToList();
        return channels.Count == 0 || channels.Contains(channel, StringComparer.OrdinalIgnoreCase);
    }

    private static IEnumerable<string> SplitList(string value) =>
        value.Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);
}
