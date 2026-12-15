using System;
using Dalamud.Game.Command;
using Dalamud.Interface.Windowing;
using Dalamud.IoC;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;
using AgentBridge.Actions;
using AgentBridge.Capture;
using AgentBridge.Events;
using AgentBridge.GameState;
using AgentBridge.Host;
using AgentBridge.Navigation;
using AgentBridge.Windows;

namespace AgentBridge;

public sealed class Plugin : IDalamudPlugin
{
    [PluginService] internal static IDalamudPluginInterface PluginInterface { get; private set; } = null!;
    [PluginService] internal static ICommandManager CommandManager { get; private set; } = null!;
    [PluginService] internal static IClientState ClientState { get; private set; } = null!;
    [PluginService] internal static IPlayerState PlayerState { get; private set; } = null!;
    [PluginService] internal static IDataManager DataManager { get; private set; } = null!;
    [PluginService] internal static IObjectTable ObjectTable { get; private set; } = null!;
    [PluginService] internal static ICondition Condition { get; private set; } = null!;
    [PluginService] internal static ITargetManager TargetManager { get; private set; } = null!;
    [PluginService] internal static IPartyList PartyList { get; private set; } = null!;
    [PluginService] internal static IBuddyList BuddyList { get; private set; } = null!;
    [PluginService] internal static IDutyState DutyState { get; private set; } = null!;
    [PluginService] internal static IFateTable FateTable { get; private set; } = null!;
    [PluginService] internal static IGameInventory GameInventory { get; private set; } = null!;
    [PluginService] internal static IAetheryteList AetheryteList { get; private set; } = null!;
    [PluginService] internal static IUnlockState UnlockState { get; private set; } = null!;
    [PluginService] internal static IJobGauges JobGauges { get; private set; } = null!;
    [PluginService] internal static IChatGui ChatGui { get; private set; } = null!;
    [PluginService] internal static IToastGui ToastGui { get; private set; } = null!;
    [PluginService] internal static IMarketBoard MarketBoard { get; private set; } = null!;
    [PluginService] internal static IPartyFinderGui PartyFinderGui { get; private set; } = null!;
    [PluginService] internal static IGameGui GameGui { get; private set; } = null!;
    [PluginService] internal static IGameConfig GameConfig { get; private set; } = null!;
    [PluginService] internal static IKeyState KeyState { get; private set; } = null!;
    [PluginService] internal static IGamepadState GamepadState { get; private set; } = null!;
    [PluginService] internal static IFramework Framework { get; private set; } = null!;
    [PluginService] internal static IAddonLifecycle AddonLifecycle { get; private set; } = null!;
    [PluginService] internal static IPluginLog Log { get; private set; } = null!;

    private const string CommandName = "/agentbridge";
    private const string CommandAlias = "/ab";

    public Configuration Configuration { get; init; }
    public GameStateService GameState { get; private set; } = null!;
    public GameEventLog EventLog { get; private set; } = null!;
    public GameEventWatcher EventWatcher { get; private set; } = null!;
    public NavigationService Navigation { get; private set; } = null!;
    public PlayerActionService PlayerActions { get; private set; } = null!;
    public QuestService Quests { get; private set; } = null!;
    public KeyInjector Keys { get; private set; } = null!;
    public ScreenshotService Screenshots { get; private set; } = null!;
    public LoopbackHttpServer? HttpServer { get; private set; }

    public readonly WindowSystem WindowSystem = new("AgentBridge");
    private ConfigWindow ConfigWindow { get; init; }
    private MainWindow MainWindow { get; init; }

    public Plugin()
    {
        Configuration = PluginInterface.GetPluginConfig() as Configuration ?? new Configuration();

        GameState = new GameStateService(
            ClientState,
            PlayerState,
            DataManager,
            ObjectTable,
            Condition,
            TargetManager,
            PartyList,
            BuddyList,
            DutyState,
            FateTable,
            GameInventory,
            AetheryteList,
            UnlockState,
            JobGauges,
            ChatGui,
            MarketBoard,
            PartyFinderGui,
            GameGui,
            GameConfig,
            KeyState,
            GamepadState,
            AddonLifecycle,
            Log);

        EventLog = new GameEventLog(
            PluginInterface.ConfigDirectory.FullName,
            Log,
            onAppend: () => GameState.Freshness.MarkRevalidated(FreshnessKeys.Events, "game_event"));
        var vnav = new VnavmeshClient(PluginInterface, Log);
        var life = new LifestreamClient(PluginInterface, Log);
        EventWatcher = new GameEventWatcher(
            EventLog,
            GameState,
            life,
            ClientState,
            DataManager,
            ObjectTable,
            Condition,
            TargetManager,
            BuddyList,
            DutyState,
            GameInventory,
            MarketBoard,
            ChatGui,
            ToastGui,
            Framework,
            AddonLifecycle,
            Log);
        Navigation = new NavigationService(
            vnav, life, GameState, ObjectTable, TargetManager, GameGui, Framework, Log, EventWatcher);
        PlayerActions = new PlayerActionService(
            GameState, vnav, ObjectTable, TargetManager, DataManager, ClientState, UnlockState, Log, EventWatcher);
        Quests = new QuestService(DataManager, Log);
        Keys = new KeyInjector(KeyState, Framework, Log);
        Screenshots = new ScreenshotService(PluginInterface, Keys, Framework, GameConfig, Log);

        ApplyHttpConfig();

        ConfigWindow = new ConfigWindow(this);
        MainWindow = new MainWindow(this);

        WindowSystem.AddWindow(ConfigWindow);
        WindowSystem.AddWindow(MainWindow);

        CommandManager.AddHandler(CommandName, new CommandInfo(OnCommand)
        {
            HelpMessage = "Open or close the Agent Bridge window.",
        });
        CommandManager.AddHandler(CommandAlias, new CommandInfo(OnCommand)
        {
            HelpMessage = "Alias for /agentbridge.",
        });

        PluginInterface.UiBuilder.Draw += WindowSystem.Draw;
        PluginInterface.UiBuilder.OpenConfigUi += ToggleConfigUi;
        PluginInterface.UiBuilder.OpenMainUi += ToggleMainUi;

        if (Configuration.OpenOnStartup)
            MainWindow.IsOpen = true;

        Log.Information("Agent Bridge loaded ({0}).", PluginInterface.Manifest.AssemblyVersion);
    }

    public void Dispose()
    {
        PluginInterface.UiBuilder.Draw -= WindowSystem.Draw;
        PluginInterface.UiBuilder.OpenConfigUi -= ToggleConfigUi;
        PluginInterface.UiBuilder.OpenMainUi -= ToggleMainUi;

        WindowSystem.RemoveAllWindows();

        ConfigWindow.Dispose();
        MainWindow.Dispose();

        HttpServer?.Dispose();
        HttpServer = null;

        Screenshots.Dispose();
        Navigation.Dispose();
        Keys.Dispose();
        EventWatcher.Dispose();
        EventLog.Dispose();
        GameState.Dispose();

        CommandManager.RemoveHandler(CommandName);
        CommandManager.RemoveHandler(CommandAlias);
    }

    /// <summary>Starts, restarts or stops the HTTP server to match the configuration.</summary>
    public void ApplyHttpConfig()
    {
        HttpServer?.Dispose();
        HttpServer = null;

        if (!Configuration.HttpEnabled)
        {
            Log.Information("Loopback HTTP disabled in config.");
            return;
        }

        var port = Configuration.HttpPort;
        if (port is <= 0 or >= 65536)
            port = LoopbackHttpServer.DefaultPort;

        try
        {
            var server = new LoopbackHttpServer(
                GameState,
                Navigation,
                PlayerActions,
                Quests,
                Screenshots,
                EventLog,
                Framework,
                Log,
                port,
                Configuration.HttpToken,
                PluginInterface.Manifest.AssemblyVersion?.ToString() ?? "0.0.0.0");
            // Kept even when Start fails, so that the windows can show why.
            HttpServer = server;
            server.Start();
        }
        catch (Exception ex)
        {
            Log.Error(ex, "Could not start loopback HTTP server on port {Port}", port);
        }
    }

    private void OnCommand(string command, string args)
    {
        MainWindow.Toggle();
    }

    public void ToggleConfigUi() => ConfigWindow.Toggle();
    public void ToggleMainUi() => MainWindow.Toggle();
}
