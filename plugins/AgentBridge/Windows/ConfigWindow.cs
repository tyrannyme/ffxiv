using System;
using System.Numerics;
using AgentBridge.Host;
using Dalamud.Bindings.ImGui;
using Dalamud.Interface.Windowing;

namespace AgentBridge.Windows;

public class ConfigWindow : Window, IDisposable
{
    private readonly Plugin plugin;
    private readonly Configuration configuration;

    private string tokenDraft = string.Empty;
    private int portDraft = LoopbackHttpServer.DefaultPort;
    private bool draftsLoaded;

    public ConfigWindow(Plugin plugin)
        : base("Agent Bridge Settings##AgentBridgeConfig")
    {
        Flags = ImGuiWindowFlags.NoCollapse;

        Size = new Vector2(420, 280);
        SizeCondition = ImGuiCond.FirstUseEver;

        this.plugin = plugin;
        configuration = plugin.Configuration;
    }

    public void Dispose() { }

    public override void OnOpen()
    {
        tokenDraft = configuration.HttpToken ?? string.Empty;
        portDraft = configuration.HttpPort is > 0 and < 65536
            ? configuration.HttpPort
            : LoopbackHttpServer.DefaultPort;
        draftsLoaded = true;
    }

    public override void PreDraw()
    {
        if (configuration.IsConfigWindowMovable)
            Flags &= ~ImGuiWindowFlags.NoMove;
        else
            Flags |= ImGuiWindowFlags.NoMove;
    }

    public override void Draw()
    {
        if (!draftsLoaded)
            OnOpen();

        var openOnStartup = configuration.OpenOnStartup;
        if (ImGui.Checkbox("Open main window on load", ref openOnStartup))
        {
            configuration.OpenOnStartup = openOnStartup;
            configuration.Save();
        }

        var movable = configuration.IsConfigWindowMovable;
        if (ImGui.Checkbox("Movable settings window", ref movable))
        {
            configuration.IsConfigWindowMovable = movable;
            configuration.Save();
        }

        ImGui.Separator();
        ImGui.TextUnformatted("HTTP API");
        ImGui.TextDisabled("Used by Agent XIV. Only programs on this PC can reach it (127.0.0.1).");

        var httpEnabled = configuration.HttpEnabled;
        if (ImGui.Checkbox("Enable HTTP API", ref httpEnabled))
        {
            configuration.HttpEnabled = httpEnabled;
            configuration.Save();
            plugin.ApplyHttpConfig();
        }

        ImGui.SetNextItemWidth(120);
        if (ImGui.InputInt("Port", ref portDraft))
            portDraft = Math.Clamp(portDraft, 1, 65535);

        ImGui.SetNextItemWidth(280);
        ImGui.InputText("Token (optional)", ref tokenDraft, 128);
        ImGui.TextDisabled("Leave empty for Agent XIV, which does not send one.");

        if (ImGui.Button("Apply HTTP settings"))
        {
            configuration.HttpPort = portDraft;
            configuration.HttpToken = tokenDraft ?? string.Empty;
            configuration.Save();
            plugin.ApplyHttpConfig();
        }

        ImGui.SameLine();
        if (ImGui.Button("Restart HTTP"))
            plugin.ApplyHttpConfig();

        var server = plugin.HttpServer;
        if (server is { IsListening: true })
            ImGui.Text($"Listening: {server.BaseUrl}");
        else if (!configuration.HttpEnabled)
            ImGui.TextDisabled("HTTP is disabled.");
        else if (server?.LastError is { } err)
            ImGui.TextColored(new Vector4(1f, 0.4f, 0.4f, 1f), $"Error: {err}");
        else
            ImGui.TextColored(new Vector4(1f, 0.6f, 0.3f, 1f), "HTTP not listening.");
    }
}
