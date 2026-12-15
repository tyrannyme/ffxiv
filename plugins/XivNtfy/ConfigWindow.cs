using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using System.Text.RegularExpressions;
using Dalamud.Bindings.ImGui;
using Dalamud.Interface.Utility.Raii;
using Dalamud.Interface.Windowing;

namespace XivNtfy;

public sealed class ConfigWindow : Window
{
    private static readonly string[] KindNames = ["Game event", "Log message", "Chat", "Window", "Yes/No prompt"];
    private static readonly string[] FeedFilters = ["Everything", .. KindNames];

    private readonly Plugin plugin;
    private Configuration Config => plugin.Configuration;

    private Rule? focusRule;
    private bool focusRulesTab;
    private int feedFilter;
    private string feedSearch = string.Empty;
    private readonly Dictionary<string, string> drafts = new();

    public ConfigWindow(Plugin plugin)
        : base("XIV ntfy##XivNtfyConfig")
    {
        this.plugin = plugin;
        Size = new Vector2(560, 620);
        SizeCondition = ImGuiCond.FirstUseEver;
    }

    public override void Draw()
    {
        if (!ImGui.BeginTabBar("tabs"))
            return;

        if (ImGui.BeginTabItem("Settings"))
        {
            DrawSettings();
            ImGui.EndTabItem();
        }

        var rulesFlags = focusRulesTab ? ImGuiTabItemFlags.SetSelected : ImGuiTabItemFlags.None;
        focusRulesTab = false;
        if (ImGui.BeginTabItem("Rules", rulesFlags))
        {
            DrawRules();
            ImGui.EndTabItem();
        }

        if (ImGui.BeginTabItem("Live feed"))
        {
            DrawFeed();
            ImGui.EndTabItem();
        }

        ImGui.EndTabBar();
    }

    private void DrawSettings()
    {
        var changed = false;
        var reconnect = false;

        // Connection settings apply when you leave the field, never halfway through typing.
        if (CommittedEdit("Server", Config.Server) is { } server)
        {
            Config.Server = server;
            changed = reconnect = true;
        }

        if (CommittedEdit("Topic", Config.Topic) is { } topic)
        {
            Config.Topic = topic;
            changed = reconnect = true;
        }

        ImGui.SameLine();
        if (ImGui.SmallButton("New"))
        {
            Config.Topic = Configuration.NewTopic();
            changed = reconnect = true;
        }

        if (CommittedEdit("Access token", Config.Token, ImGuiInputTextFlags.Password) is { } token)
        {
            Config.Token = token;
            changed = reconnect = true;
        }

        Hint("Subscribe to this topic in the ntfy app. Anyone who knows a public topic can read it, so a self-hosted server with a token is best.");

        ImGui.Spacing();
        var unfocused = Config.OnlyWhenUnfocused;
        if (ImGui.Checkbox("Only notify while the game is in the background", ref unfocused))
        {
            Config.OnlyWhenUnfocused = unfocused;
            changed = true;
        }

        var details = Config.IncludeDetails;
        if (ImGui.Checkbox("Include player names and chat text", ref details))
        {
            Config.IncludeDetails = details;
            changed = true;
        }

        var images = Config.ShowImages;
        if (ImGui.Checkbox("Icons and duty art", ref images))
        {
            Config.ShowImages = images;
            changed = true;
        }

        using (ImRaii.Disabled(!Desktop.Supported))
        {
            var desktop = Config.DesktopNotifications;
            if (ImGui.Checkbox("Desktop notifications on this PC", ref desktop))
            {
                Config.DesktopNotifications = desktop;
                changed = true;
            }
        }

        if (!Desktop.Supported)
        {
            Hint("Not available on this system.");
        }
        else if (Config.DesktopNotifications)
        {
            Hint(plugin.Notifier.DesktopProblem ?? Desktop.Platform switch
            {
                Desktop.Host.MacOS => "Untested on macOS. Shows the first alert only (no updates or auto-dismiss), under Script Editor's name; macOS asks for permission the first time.",
                Desktop.Host.Windows => "Untested on Windows. Shows one notification at a time from a tray icon; it clears itself like the phone one.",
                _ => "Uses notify-send. They follow the same rules as the phone and clear themselves the same way.",
            } + " Buttons stay on the phone.");
        }

        var buttons = Config.EnableButtons;
        if (ImGui.Checkbox("Phone buttons (Yes/No, quick replies)", ref buttons))
        {
            Config.EnableButtons = buttons;
            changed = reconnect = true;
        }

        if (Config.EnableButtons)
        {
            if (CommittedEdit("Button token", Config.ButtonToken, ImGuiInputTextFlags.Password) is { } buttonToken)
            {
                Config.ButtonToken = buttonToken;
                changed = true;
            }

            Hint($"Presses arrive on \"{Config.ReplyTopic}\". Don't subscribe to it on the phone. The button token travels inside every notification, so give it permission to publish to that topic only. Empty uses the access token. {plugin.Replies.Status}");

            if (!Config.Server.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
                ImGui.TextColored(new Vector4(1f, 0.6f, 0.3f, 1f), "Buttons send a token over this connection. Use an https:// server.");
        }

        ImGui.Spacing();
        if (ImGui.Button("Send test notification"))
            plugin.Notifier.Send("XIV ntfy", "Test notification from FFXIV.", icon: "bell");
        ImGui.SameLine();
        using (ImRaii.Disabled(!Config.EnableButtons))
        {
            if (ImGui.Button("Test phone button"))
                plugin.Alerts.SendButtonTest();
        }

        Hint(plugin.Notifier.Status);

        if (changed)
            Config.Save();
        if (reconnect)
        {
            plugin.Alerts.Reset();
            plugin.Replies.Restart();
        }
    }

    private void DrawRules()
    {
        Hint("Rules match game events and send a notification. Find new events in the Live feed tab and press \"Notify me\".");

        Rule? remove = null;
        for (var i = 0; i < Config.Rules.Count; i++)
        {
            var rule = Config.Rules[i];
            ImGui.PushID(i);
            if (DrawRule(rule, out var delete))
                Config.Save();
            if (delete)
                remove = rule;
            ImGui.PopID();
        }

        focusRule = null;

        if (remove != null)
        {
            Config.Rules.Remove(remove);
            Config.Save();
        }

        ImGui.Spacing();
        if (ImGui.Button("Add rule"))
        {
            var rule = new Rule();
            Config.Rules.Add(rule);
            focusRule = rule;
            Config.Save();
        }

        ImGui.SameLine();
        if (ImGui.Button("Add missing default rules"))
        {
            Config.AddMissingDefaults();
            Config.Save();
        }
    }

    /// <summary>Draws one rule. Returns true when it changed.</summary>
    private bool DrawRule(Rule rule, out bool delete)
    {
        delete = false;
        var changed = false;

        var enabled = rule.Enabled;
        if (ImGui.Checkbox("##enabled", ref enabled))
        {
            rule.Enabled = enabled;
            changed = true;
        }

        ImGui.SameLine();
        if (rule == focusRule)
            ImGui.SetNextItemOpen(true);
        if (!ImGui.CollapsingHeader($"{rule.Name}  ·  {KindNames[(int)rule.Kind]}###rule"))
            return changed;

        if (rule == focusRule)
            ImGui.SetScrollHereY();
        ImGui.Indent();

        var name = rule.Name;
        if (ImGui.InputText("Name", ref name, 64))
        {
            rule.Name = name;
            changed = true;
        }

        var kind = (int)rule.Kind;
        if (ImGui.Combo("Trigger", ref kind, KindNames, KindNames.Length))
        {
            rule.Kind = (TriggerKind)kind;
            changed = true;
        }

        changed |= DrawMatch(rule);

        changed |= DrawIconPicker(rule);

        var priority = rule.Priority;
        if (ImGui.SliderInt("Priority", ref priority, 1, 5))
        {
            rule.Priority = priority;
            changed = true;
        }

        var clearOn = rule.ClearOn;
        var clearHint = rule.Kind switch
        {
            TriggerKind.Prompt => "the prompt itself",
            TriggerKind.Window => "the window itself",
            _ => "window name, optional",
        };
        if (ImGui.InputTextWithHint("Dismiss when closed", clearHint, ref clearOn, 64))
        {
            rule.ClearOn = clearOn;
            changed = true;
        }

        var watches = rule.ClearOn.Trim().Length > 0 || rule.Kind is TriggerKind.Prompt or TriggerKind.Window;
        using (ImRaii.Disabled(!watches))
        {
            var repeat = rule.RepeatSeconds;
            if (ImGui.InputInt("Repeat every (s)", ref repeat))
            {
                rule.RepeatSeconds = Math.Clamp(repeat, 0, 600);
                changed = true;
            }
        }

        Hint(watches
            ? "The phone notification disappears when that window closes. Repeat re-alerts at urgent priority until then (0 = off, at most 3 times)."
            : "Set a window to dismiss on to make the notification clear itself and allow repeats.");

        var skipInDuty = rule.SkipInDuty;
        if (ImGui.Checkbox("Not in duties", ref skipInDuty))
        {
            rule.SkipInDuty = skipInDuty;
            changed = true;
        }

        Hint("Stay quiet inside a duty, raid, trial or dungeon, such as for the ready check before every pull.");

        var replies = string.Join('\n', rule.Replies);
        if (ImGui.InputTextMultiline("Reply buttons", ref replies, 1024, new Vector2(0, ImGui.GetTextLineHeight() * 3.5f)))
        {
            rule.Replies = replies.Split('\n').Select(r => r.TrimEnd('\r')).ToList();
            changed = true;
        }

        Hint(rule.Kind == TriggerKind.Prompt
            ? "One chat command per line, e.g. \"/p One sec!\". Prompts already use two of the three buttons for Yes and No."
            : "One chat command per line, e.g. \"/p On my way!\" or \"/r Back in 10\". Up to three.");

        if (ImGui.Button("Test"))
            plugin.Notifier.Send(rule.Name, "Test notification from FFXIV.", rule.Priority, icon: rule.Icon);
        ImGui.SameLine();
        if (ImGui.Button("Delete") && ImGui.GetIO().KeyCtrl)
            delete = true;
        if (ImGui.IsItemHovered())
            ImGui.SetTooltip("Hold Ctrl and click to delete.");

        ImGui.Unindent();
        ImGui.Spacing();
        return changed;
    }

    /// <summary>Icon field with a preview and a grid of the bundled icons. Returns true when it changed.</summary>
    private bool DrawIconPicker(Rule rule)
    {
        var changed = false;
        var bundled = plugin.Icons.Bundled;
        var preview = new Vector2(ImGui.GetFrameHeight());

        if (bundled.Contains(rule.Icon))
            ImGui.Image(Texture(rule.Icon).Handle, preview);
        else
            ImGui.Dummy(preview);
        ImGui.SameLine();

        if (ImGui.Button("Pick"))
            ImGui.OpenPopup("icons");
        ImGui.SameLine();

        var icon = rule.Icon;
        if (ImGui.InputTextWithHint("Icon", "icon name, game icon number, or image URL", ref icon, 512))
        {
            rule.Icon = icon.Trim();
            changed = true;
        }

        if (ImGui.BeginPopup("icons"))
        {
            for (var i = 0; i < bundled.Count; i++)
            {
                if (i % 11 != 0)
                    ImGui.SameLine();
                ImGui.PushID(bundled[i]);
                if (ImGui.ImageButton(Texture(bundled[i]).Handle, new Vector2(36)))
                {
                    rule.Icon = bundled[i];
                    changed = true;
                    ImGui.CloseCurrentPopup();
                }
                ImGui.PopID();

                if (ImGui.IsItemHovered())
                    ImGui.SetTooltip(bundled[i]);
            }

            if (ImGui.Button("No icon"))
            {
                rule.Icon = string.Empty;
                changed = true;
                ImGui.CloseCurrentPopup();
            }

            ImGui.EndPopup();
        }

        return changed;
    }

    private static Dalamud.Interface.Textures.TextureWraps.IDalamudTextureWrap Texture(string bundledIcon) =>
        Plugin.TextureProvider.GetFromFile(Icons.BundledPath(bundledIcon)).GetWrapOrEmpty();

    private bool DrawMatch(Rule rule)
    {
        var changed = false;
        var match = rule.Match;

        switch (rule.Kind)
        {
            case TriggerKind.Game:
                var index = Math.Max(Array.IndexOf(GameEvents.All, match), 0);
                if (ImGui.Combo("Event", ref index, GameEvents.All, GameEvents.All.Length) || match != GameEvents.All[index])
                {
                    rule.Match = GameEvents.All[index];
                    changed = true;
                }
                return changed;

            case TriggerKind.LogMessage:
                changed = ImGui.InputTextWithHint("Message ids", "e.g. 3791, 34", ref match, 512);
                break;

            case TriggerKind.Window:
                changed = ImGui.InputTextWithHint("Window names", "e.g. Trade, RetainerList", ref match, 512);
                break;

            case TriggerKind.Chat:
            case TriggerKind.Prompt:
                changed = ImGui.InputTextWithHint("Text regex", "empty matches everything", ref match, 512);
                break;
        }

        if (changed)
            rule.Match = match;

        if (rule.Kind is TriggerKind.Chat or TriggerKind.Prompt && match.Length > 0 && plugin.Triggers.GetRegex(match) == null)
            ImGui.TextColored(new Vector4(1f, 0.4f, 0.4f, 1f), "This regex does not compile.");

        if (rule.Kind == TriggerKind.Chat)
        {
            var channels = rule.Channels;
            if (ImGui.InputTextWithHint("Channels", "any, or e.g. TellIncoming, FreeCompany", ref channels, 256))
            {
                rule.Channels = channels;
                changed = true;
            }
        }

        return changed;
    }

    private void DrawFeed()
    {
        Hint("Everything the plugin can react to, newest first. Do the thing in game, then press \"Notify me\" on its line.");

        ImGui.SetNextItemWidth(150);
        ImGui.Combo("##filter", ref feedFilter, FeedFilters, FeedFilters.Length);
        ImGui.SameLine();
        ImGui.SetNextItemWidth(-1);
        ImGui.InputTextWithHint("##search", "Search", ref feedSearch, 128);

        if (!ImGui.BeginChild("feed", Vector2.Zero, true))
        {
            ImGui.EndChild();
            return;
        }

        var i = 0;
        foreach (var ev in plugin.Triggers.Feed)
        {
            if (feedFilter > 0 && (int)ev.Kind != feedFilter - 1)
                continue;
            if (feedSearch.Length > 0 && !ev.Text.Contains(feedSearch, StringComparison.OrdinalIgnoreCase))
                continue;

            ImGui.PushID(i++);
            if (ImGui.SmallButton("Notify me"))
                AddRuleFrom(ev);

            var covered = Config.Rules.Any(r => r.Enabled && plugin.Triggers.Matches(r, ev));
            ImGui.SameLine();
            ImGui.TextDisabled(ev.Time.ToString("HH:mm:ss"));
            ImGui.SameLine();
            if (covered)
                ImGui.TextColored(new Vector4(0.55f, 0.85f, 0.55f, 1f), ev.Text);
            else
                ImGui.TextUnformatted(ev.Text);
            ImGui.PopID();
        }

        ImGui.EndChild();
    }

    private void AddRuleFrom(GameEvent ev)
    {
        var rule = ev.Kind switch
        {
            TriggerKind.Game => new Rule { Name = ev.Text, Match = ev.Key },
            TriggerKind.LogMessage => new Rule { Name = Shorten(ev.Text), Match = ev.Key },
            TriggerKind.Chat => new Rule { Name = $"{ev.Key} message", Channels = ev.Key },
            TriggerKind.Window => new Rule { Name = $"{ev.Key} window", Match = ev.Key },
            _ => new Rule { Name = Shorten(ev.Key), Match = Regex.Escape(FirstLine(ev.Key)) },
        };
        rule.Kind = ev.Kind;
        rule.SkipInDuty = !Configuration.MattersInDuty(rule);

        Config.Rules.Add(rule);
        Config.Save();
        focusRule = rule;
        focusRulesTab = true;
    }

    private static string FirstLine(string text) => text.Split('\n')[0].Trim();

    private static string Shorten(string text)
    {
        var line = FirstLine(text);
        return line.Length <= 40 ? line : line[..39] + "…";
    }

    /// <summary>A text field that returns its new value only once editing ends, or null.</summary>
    private string? CommittedEdit(string label, string value, ImGuiInputTextFlags flags = ImGuiInputTextFlags.None)
    {
        var text = drafts.TryGetValue(label, out var draft) ? draft : value;
        ImGui.InputText(label, ref text, 256, flags);

        if (ImGui.IsItemDeactivatedAfterEdit())
        {
            drafts.Remove(label);
            return text.Trim();
        }

        if (ImGui.IsItemActive())
            drafts[label] = text;
        else
            drafts.Remove(label);
        return null;
    }

    /// <summary>Dimmed help text that wraps to the window width.</summary>
    private static void Hint(string text)
    {
        ImGui.PushStyleColor(ImGuiCol.Text, ImGui.GetStyle().Colors[(int)ImGuiCol.TextDisabled]);
        ImGui.TextWrapped(text);
        ImGui.PopStyleColor();
    }
}
