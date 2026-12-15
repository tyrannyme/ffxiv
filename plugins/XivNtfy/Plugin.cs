using Dalamud.Game.Command;
using Dalamud.Interface.Windowing;
using Dalamud.IoC;
using Dalamud.Plugin;
using Dalamud.Plugin.Ipc;
using Dalamud.Plugin.Services;

namespace XivNtfy;

public sealed class Plugin : IDalamudPlugin
{
    [PluginService] internal static IDalamudPluginInterface PluginInterface { get; private set; } = null!;
    [PluginService] internal static ICommandManager CommandManager { get; private set; } = null!;
    [PluginService] internal static IClientState ClientState { get; private set; } = null!;
    [PluginService] internal static IDutyState DutyState { get; private set; } = null!;
    [PluginService] internal static ICondition Condition { get; private set; } = null!;
    [PluginService] internal static IChatGui ChatGui { get; private set; } = null!;
    [PluginService] internal static IGameGui GameGui { get; private set; } = null!;
    [PluginService] internal static IFramework Framework { get; private set; } = null!;
    [PluginService] internal static IAddonLifecycle AddonLifecycle { get; private set; } = null!;
    [PluginService] internal static ITextureProvider TextureProvider { get; private set; } = null!;
    [PluginService] internal static IPluginLog Log { get; private set; } = null!;

    private const string Command = "/ntfy";

    public Configuration Configuration { get; }
    public Icons Icons { get; } = new();
    public Notifier Notifier { get; }
    public Alerts Alerts { get; }
    public Triggers Triggers { get; }
    public ReplyListener Replies { get; }

    private readonly WindowSystem windowSystem = new("XivNtfy");
    private readonly ConfigWindow configWindow;

    /// <summary>Lets other plugins send through this plugin's ntfy settings: (title, message, priority 1–5).</summary>
    private readonly ICallGateProvider<string, string, int, object?> sendIpc;

    public Plugin()
    {
        if (PluginInterface.GetPluginConfig() is Configuration saved)
        {
            Configuration = saved;
            if (Configuration.Migrate())
                Configuration.Save();
        }
        else
        {
            // Save right away so the generated topic stays stable across loads.
            Configuration = new Configuration { Rules = Configuration.DefaultRules() };
            Configuration.Save();
        }

        Notifier = new Notifier(Configuration, Icons);
        Alerts = new Alerts(Configuration, Notifier);
        Triggers = new Triggers(Configuration, Alerts);
        Replies = new ReplyListener(Configuration, Notifier, Alerts);

        configWindow = new ConfigWindow(this);
        windowSystem.AddWindow(configWindow);

        CommandManager.AddHandler(Command, new CommandInfo(OnCommand)
        {
            HelpMessage = "Open settings. /ntfy <message> sends a notification.",
        });

        sendIpc = PluginInterface.GetIpcProvider<string, string, int, object?>("XivNtfy.Send");
        sendIpc.RegisterAction((title, message, priority) => Notifier.Send(title, message, priority));

        PluginInterface.UiBuilder.Draw += windowSystem.Draw;
        PluginInterface.UiBuilder.OpenConfigUi += configWindow.Toggle;
        PluginInterface.UiBuilder.OpenMainUi += configWindow.Toggle;
    }

    public void Dispose()
    {
        PluginInterface.UiBuilder.Draw -= windowSystem.Draw;
        PluginInterface.UiBuilder.OpenConfigUi -= configWindow.Toggle;
        PluginInterface.UiBuilder.OpenMainUi -= configWindow.Toggle;
        windowSystem.RemoveAllWindows();

        sendIpc.UnregisterAction();
        CommandManager.RemoveHandler(Command);
        Triggers.Dispose();
        Replies.Dispose();
        Alerts.Shutdown();
        Notifier.Dispose();
    }

    private void OnCommand(string command, string args)
    {
        if (string.IsNullOrWhiteSpace(args))
            configWindow.Toggle();
        else
            Notifier.Send("FFXIV", args.Trim());
    }
}
