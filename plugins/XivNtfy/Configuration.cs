using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using Dalamud.Configuration;
using Dalamud.Game;

namespace XivNtfy;

// Stored as integers: only append new kinds.
public enum TriggerKind
{
    /// <summary>A built-in game event. Match: one name from <see cref="GameEvents.All"/>.</summary>
    Game,

    /// <summary>A LogMessage sheet row was printed. Match: comma-separated row ids.</summary>
    LogMessage,

    /// <summary>A chat line arrived. Match: regex over "Sender: message"; Channels: XivChatType names.</summary>
    Chat,

    /// <summary>A game window opened. Match: comma-separated addon names.</summary>
    Window,

    /// <summary>A Yes/No prompt opened. Match: regex over its text. The phone gets Yes and No buttons.</summary>
    Prompt,
}

[Serializable]
public class Rule
{
    public string Name { get; set; } = "New rule";
    public bool Enabled { get; set; } = true;
    public TriggerKind Kind { get; set; } = TriggerKind.Chat;
    public string Match { get; set; } = string.Empty;

    /// <summary>Chat only: comma-separated XivChatType names. Empty matches every channel.</summary>
    public string Channels { get; set; } = string.Empty;

    /// <summary>ntfy priority, 1 (min) to 5 (urgent).</summary>
    public int Priority { get; set; } = 3;

    /// <summary>
    /// Window whose closing means the event was handled, so the phone notification is dismissed.
    /// Prompt and Window rules use their own window when this is empty.
    /// </summary>
    public string ClearOn { get; set; } = string.Empty;

    /// <summary>Re-alert at urgent priority every N seconds until handled. 0 is off. Needs a window to watch.</summary>
    public int RepeatSeconds { get; set; }

    /// <summary>Chat commands offered as phone buttons, e.g. "/p On my way!" or "/r Back in 10".</summary>
    public List<string> Replies { get; set; } = [];

    /// <summary>Notification icon: a bundled icon name, a game icon number, or an image URL. See <see cref="Icons"/>.</summary>
    public string Icon { get; set; } = string.Empty;

    /// <summary>
    /// Stay quiet while in an instance (duty, raid, trial, dungeon), e.g. ready checks before every pull.
    /// On by default; see <see cref="Configuration.MattersInDuty"/> for the rules that keep it off.
    /// </summary>
    public bool SkipInDuty { get; set; } = true;
}

[Serializable]
public class Configuration : IPluginConfiguration
{
    public const int CurrentVersion = 4;

    public int Version { get; set; } = CurrentVersion;

    public string Server { get; set; } = "https://ntfy.sh";
    public string Topic { get; set; } = NewTopic();

    /// <summary>Optional ntfy access token for protected topics or self-hosted servers.</summary>
    public string Token { get; set; } = string.Empty;

    /// <summary>
    /// Optional token used only by phone buttons. It is stored inside every notification, so ideally it
    /// can do nothing but publish to <see cref="ReplyTopic"/>. Empty falls back to <see cref="Token"/>.
    /// </summary>
    public string ButtonToken { get; set; } = string.Empty;

    /// <summary>Rules only fire while the game window is in the background.</summary>
    public bool OnlyWhenUnfocused { get; set; } = true;

    /// <summary>Include player names and chat text. Off sends only the rule name.</summary>
    public bool IncludeDetails { get; set; } = true;

    /// <summary>Rule icons and, for duty pops, the duty's banner art.</summary>
    public bool ShowImages { get; set; } = true;

    /// <summary>Also show each notification on this PC's desktop (see <see cref="Desktop"/> for each OS).</summary>
    public bool DesktopNotifications { get; set; }

    /// <summary>Add phone buttons (Yes/No, replies) and listen for presses on <see cref="ReplyTopic"/>.</summary>
    public bool EnableButtons { get; set; } = true;

    // Starts empty: Newtonsoft appends to a pre-filled list on load. Plugin seeds defaults for a fresh config.
    public List<Rule> Rules { get; set; } = [];

    /// <summary>Button presses go here. Don't subscribe to it on the phone.</summary>
    public string ReplyTopic => Topic.Trim() + "-reply";

    public void Save() => Plugin.PluginInterface.SavePluginConfig(this);

    /// <summary>Anyone who knows a public ntfy.sh topic can read it, so start with an unguessable one.</summary>
    public static string NewTopic() => "xiv-" + Convert.ToHexString(RandomNumberGenerator.GetBytes(10)).ToLowerInvariant();

    /// <summary>Brings older saved configs up to date. Returns true when something changed.</summary>
    public bool Migrate()
    {
        if (Version >= CurrentVersion)
            return false;

        if (Version < 2)
        {
            // Untouched v1 defaults become their v2 versions (index 0 was the old DutyPop kind).
            // Edited rules are kept as they are.
            string[][] v1Defaults =
            [
                ["Duty pop", "0", ""],
                ["Ready check", "1", "3791"],
                ["Party invite", "1", "3"],
            ];
            var defaults = DefaultRules();
            for (var i = 0; i < Rules.Count; i++)
            {
                var rule = Rules[i];
                var untouched = v1Defaults.Any(d => d[0] == rule.Name && d[1] == ((int)rule.Kind).ToString() && d[2] == rule.Match);
                if (untouched && defaults.Find(d => d.Name == rule.Name) is { } replacement)
                {
                    replacement.Enabled = rule.Enabled;
                    replacement.Priority = rule.Priority;
                    Rules[i] = replacement;
                }
                else if (rule.Kind == TriggerKind.Game && rule.Match.Length == 0)
                {
                    rule.Match = GameEvents.DutyPop;
                }
            }

            // Add only what v2 introduced, so rules the user deleted in v1 stay deleted.
            var v1Names = v1Defaults.Select(d => d[0]).Concat(["Trade request", "Materia meld request", "Tell"]).ToHashSet();
            var present = Rules.Select(r => r.Name).ToHashSet(StringComparer.OrdinalIgnoreCase);
            Rules.AddRange(defaults.Where(r => !v1Names.Contains(r.Name) && !present.Contains(r.Name)));
        }

        // v3: icons for the default rules that don't have one yet.
        if (Version < 3)
        {
            foreach (var rule in Rules)
            {
                if (rule.Icon.Length == 0 && DefaultIcons.TryGetValue(rule.Name, out var icon))
                    rule.Icon = icon;
            }
        }

        // v4: Logout used to mean any logout; disconnects now have their own event. Rules go quiet in
        // duties (older rules load with SkipInDuty on), except those that are about the duty or the connection.
        if (Version < 4)
        {
            foreach (var rule in Rules)
            {
                if (rule.Kind == TriggerKind.Game && rule.Match == GameEvents.Logout)
                    rule.Match = GameEvents.Disconnect;
                rule.SkipInDuty = !MattersInDuty(rule);
            }
        }

        Version = CurrentVersion;
        return true;
    }

    /// <summary>Adds default rules whose names aren't in use.</summary>
    public void AddMissingDefaults()
    {
        var names = Rules.Select(r => r.Name).ToHashSet(StringComparer.OrdinalIgnoreCase);
        Rules.AddRange(DefaultRules().Where(r => !names.Contains(r.Name)));
    }

    // LogMessage ids come from the LogMessage sheet, so they work in every client language.
    // Prompt rules match English text and add Yes/No buttons; other clients get the log message version.
    public static List<Rule> DefaultRules()
    {
        var rules = Plugin.ClientState.ClientLanguage == ClientLanguage.English ? EnglishDefaults() : AnyLanguageDefaults();
        foreach (var rule in rules)
        {
            rule.Icon = DefaultIcons.GetValueOrDefault(rule.Name, string.Empty);
            rule.SkipInDuty = !MattersInDuty(rule);
        }

        return rules;
    }

    /// <summary>
    /// Rules that should still notify inside a duty: duty pops, disconnects, the duty's own events, and
    /// the AFK warnings that come before being kicked. Everything else stays quiet there by default.
    /// </summary>
    public static bool MattersInDuty(Rule rule) =>
        rule.Kind switch
        {
            TriggerKind.Game => rule.Match is GameEvents.DutyPop or GameEvents.Disconnect or GameEvents.DutyComplete or GameEvents.DutyWiped,
            TriggerKind.LogMessage => rule.Match.Split(',', StringSplitOptions.TrimEntries).Any(id => id is "1479" or "916"),
            _ => false,
        };

    /// <summary>Bundled icon for each default rule, by rule name.</summary>
    private static readonly Dictionary<string, string> DefaultIcons = new()
    {
        ["Duty pop"] = "duty-finder",
        ["Ready check"] = "flag",
        ["Party invite"] = "party",
        ["Trade request"] = "gift",
        ["Materia meld request"] = "crystal",
        ["Tell"] = "chat",
        ["Disconnected"] = "bolt",
        ["Logged in"] = "key",
        ["AFK disconnect warning"] = "clock",
        ["Duty inactivity warning"] = "clock",
        ["Retainers back"] = "bell",
        ["Party Finder full"] = "search",
        ["Duty complete"] = "trophy",
        ["Wipe"] = "flame",
        ["Market sale"] = "coin",
        ["Inventory full"] = "bag",
    };

    private static List<Rule> AnyLanguageDefaults()
    {
        var rules = EnglishDefaults();
        rules[rules.FindIndex(r => r.Name == "Ready check")] =
            new() { Name = "Ready check", Kind = TriggerKind.LogMessage, Match = "3791", Priority = 5, Replies = ["/p One sec!"] };
        rules[rules.FindIndex(r => r.Name == "Party invite")] =
            new() { Name = "Party invite", Kind = TriggerKind.LogMessage, Match = "3", Priority = 4 };
        return rules;
    }

    private static List<Rule> EnglishDefaults() =>
    [
        new()
        {
            Name = "Duty pop", Kind = TriggerKind.Game, Match = GameEvents.DutyPop, Priority = 5,
            ClearOn = "ContentsFinderConfirm", RepeatSeconds = 15, Replies = ["/p On my way!"],
        },
        new()
        {
            Name = "Ready check", Kind = TriggerKind.Prompt, Match = "ready check", Priority = 5,
            Replies = ["/p One sec!"],
        },
        new() { Name = "Party invite", Kind = TriggerKind.Prompt, Match = @"party\?", Priority = 4 },
        new() { Name = "Trade request", Kind = TriggerKind.LogMessage, Match = "34", Priority = 4, ClearOn = "Trade" },
        new() { Name = "Materia meld request", Kind = TriggerKind.LogMessage, Match = "1217", Priority = 4 },
        new()
        {
            Name = "Tell", Kind = TriggerKind.Chat, Channels = "TellIncoming", Priority = 3,
            Replies = ["/r AFK, back soon!", "/r Back in 5 minutes."],
        },
        new() { Name = "Disconnected", Kind = TriggerKind.Game, Match = GameEvents.Disconnect, Priority = 5 },
        new() { Name = "Logged in", Kind = TriggerKind.Game, Match = GameEvents.Login, Priority = 3 },
        new() { Name = "AFK disconnect warning", Kind = TriggerKind.LogMessage, Match = "1479", Priority = 5 },
        new() { Name = "Duty inactivity warning", Kind = TriggerKind.LogMessage, Match = "916", Priority = 5 },
        new() { Name = "Retainers back", Kind = TriggerKind.Game, Match = GameEvents.RetainersReady, Priority = 3 },
        new() { Name = "Party Finder full", Kind = TriggerKind.LogMessage, Match = "983,984", Priority = 4 },
        new() { Name = "Duty complete", Kind = TriggerKind.Game, Match = GameEvents.DutyComplete, Priority = 3 },
        new() { Name = "Wipe", Kind = TriggerKind.Game, Match = GameEvents.DutyWiped, Priority = 3, Enabled = false },
        new() { Name = "Market sale", Kind = TriggerKind.LogMessage, Match = "745,748,384", Priority = 2 },
        new() { Name = "Inventory full", Kind = TriggerKind.LogMessage, Match = "1234,1872,460,1288,1289", Priority = 4 },
    ];
}

/// <summary>Names for <see cref="TriggerKind.Game"/> rules.</summary>
public static class GameEvents
{
    public const string DutyPop = "DutyPop";

    /// <summary>Connection lost or kicked (any logout the game doesn't report as normal).</summary>
    public const string Disconnect = "Disconnect";

    /// <summary>Normal logout: logging out, returning to title, or closing the game.</summary>
    public const string Logout = "Logout";
    public const string Login = "Login";
    public const string RetainersReady = "RetainersReady";
    public const string DutyComplete = "DutyComplete";
    public const string DutyWiped = "DutyWiped";

    public static readonly string[] All = [DutyPop, Disconnect, Logout, Login, RetainersReady, DutyComplete, DutyWiped];
}
