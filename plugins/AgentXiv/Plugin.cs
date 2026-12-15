using System;
using System.IO;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Server;
using Dalamud.Game.Command;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;

namespace AgentXiv;

public sealed class Plugin : IDalamudPlugin
{
    private const string Command = "/agentxiv";

    private readonly IDalamudPluginInterface pluginInterface;
    private readonly ICommandManager commands;
    private readonly LiveGame game;
    private readonly GameMessages messages;
    private readonly App app;

    public Plugin(IDalamudPluginInterface pluginInterface, ICommandManager commands, IDataManager data, IChatGui chat, IFramework framework, IPluginLog log)
    {
        this.pluginInterface = pluginInterface;
        this.commands = commands;
        messages = new GameMessages(chat, framework, log);

        game = pluginInterface.Create<LiveGame>() ?? throw new InvalidOperationException("The game's services are missing.");
        try
        {
            app = new App(new AppOptions
            {
                WebRoot = Path.Combine(pluginInterface.AssemblyLocation.DirectoryName!, "web"),
                DataFolder = pluginInterface.ConfigDirectory.FullName,
                Protector = new WindowsProtector(),
                Files = new GameFiles(data.GameData),
                Game = game,
                OnAnswerFailed = problem => messages.AnswerFailed(problem, app!.Address),
                OnError = (message, error) => log.Error(error, "{Message}", message),
            });
        }
        catch
        {
            game.Dispose();
            throw;
        }

        commands.AddHandler(Command, new CommandInfo((_, _) => Open()) { HelpMessage = "Open Agent XIV in your browser." });
        pluginInterface.UiBuilder.OpenMainUi += Open;
        pluginInterface.UiBuilder.OpenConfigUi += OpenSettings;
        log.Information("Agent XIV is at {Address}", app.Address);
    }

    public void Dispose()
    {
        pluginInterface.UiBuilder.OpenConfigUi -= OpenSettings;
        pluginInterface.UiBuilder.OpenMainUi -= Open;
        commands.RemoveHandler(Command);
        app.Dispose();
        game.Dispose();
    }

    private void Open() => messages.Open(app.Address);

    private void OpenSettings() => messages.Open($"{app.Address}?settings", "Agent XIV's settings are");
}
