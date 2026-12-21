using System;
using System.IO;
using AgentXiv.ChatGpt;
using AgentXiv.Chats;
using AgentXiv.Game;
using AgentXiv.Server;
using Dalamud.Game.Command;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;

namespace AgentXiv;

public sealed class Plugin : IDalamudPlugin
{
    private readonly IDalamudPluginInterface pluginInterface;
    private readonly ICommandManager commands;
    private readonly LiveGame game;
    private readonly GameMessages messages;
    private readonly App app;

    public Plugin(IDalamudPluginInterface pluginInterface, ICommandManager commands, IDataManager data, IChatGui chat, IToastGui toasts, ICondition condition, IFramework framework, IPluginLog log)
    {
        this.pluginInterface = pluginInterface;
        this.commands = commands;
        var phone = new Phone(pluginInterface, log);
        messages = new GameMessages(chat, toasts, condition, framework, phone, log);

        game = pluginInterface.Create<LiveGame>() ?? throw new InvalidOperationException("The game's services are missing.");
        try
        {
            if (Variant.IsDev)
                CopyChats(log);
            app = new App(new AppOptions
            {
                WebRoot = Path.Combine(pluginInterface.AssemblyLocation.DirectoryName!, "web"),
                DataFolder = pluginInterface.ConfigDirectory.FullName,
                Protector = new WindowsProtector(),
                Files = new GameFiles(data.GameData),
                Game = game,
                OnAnswerFailed = problem => messages.AnswerFailed(problem, app!.Address),
                OnReminder = messages.Remind,
                HasPhone = () => phone.IsThere,
                OnError = (message, error) => log.Error(error, "{Message}", message),
            });
        }
        catch
        {
            game.Dispose();
            throw;
        }

        commands.AddHandler(Variant.Command, new CommandInfo((_, _) => Open()) { HelpMessage = $"Open {Variant.Name} in your browser." });
        pluginInterface.UiBuilder.OpenMainUi += Open;
        pluginInterface.UiBuilder.OpenConfigUi += OpenSettings;
        log.Information("{Name} is at {Address}", Variant.Name, app.Address);
    }

    public void Dispose()
    {
        pluginInterface.UiBuilder.OpenConfigUi -= OpenSettings;
        pluginInterface.UiBuilder.OpenMainUi -= Open;
        commands.RemoveHandler(Variant.Command);
        app.Dispose();
        game.Dispose();
    }

    /// <summary>Gives the Dev copy the chats of the installed one, once. It can't change those.</summary>
    private void CopyChats(IPluginLog log)
    {
        try
        {
            var folder = pluginInterface.ConfigDirectory;
            ChatStore.CopyOnce(Path.Combine(folder.Parent!.FullName, nameof(AgentXiv)), folder.FullName);
        }
        catch (Exception error)
        {
            log.Warning(error, "The chats could not be copied");
        }
    }

    private void Open() => messages.Open(app.Address);

    private void OpenSettings() => messages.Open($"{app.Address}?settings", $"{Variant.Name}'s settings are");
}
