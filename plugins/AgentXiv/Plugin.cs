using System;
using System.IO;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Server;
using Dalamud.Game.Command;
using Dalamud.IoC;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;
using Dalamud.Utility;

namespace AgentXiv;

public sealed class Plugin : IDalamudPlugin
{
    private const string Command = "/agentxiv";

    private readonly IDalamudPluginInterface pluginInterface;
    private readonly ICommandManager commands;
    private readonly App app;

    public Plugin(IDalamudPluginInterface pluginInterface, ICommandManager commands, IDataManager data, IPluginLog log)
    {
        this.pluginInterface = pluginInterface;
        this.commands = commands;

        app = new App(new AppOptions
        {
            WebRoot = Path.Combine(pluginInterface.AssemblyLocation.DirectoryName!, "web"),
            DataFolder = pluginInterface.ConfigDirectory.FullName,
            Protector = new WindowsProtector(),
            Files = new GameFiles(data.GameData),
            OnError = (message, error) => log.Error(error, "{Message}", message),
        });

        commands.AddHandler(Command, new CommandInfo((_, _) => Open()) { HelpMessage = "Open Agent XIV in your browser." });
        pluginInterface.UiBuilder.OpenMainUi += Open;
        log.Information("Agent XIV is at {Address}", app.Address);
    }

    public void Dispose()
    {
        pluginInterface.UiBuilder.OpenMainUi -= Open;
        commands.RemoveHandler(Command);
        app.Dispose();
    }

    private void Open() => Util.OpenLink(app.Address);
}
