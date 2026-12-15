using System;
using Dalamud.Plugin;
using Dalamud.Plugin.Ipc;
using Dalamud.Plugin.Services;

namespace AgentXiv.Game.Navigation;

/// <summary>Calls the Lifestream plugin. Every call has a fallback for when it is not loaded.</summary>
public sealed class LifestreamClient
{
    private readonly IDalamudPluginInterface pluginInterface;
    private readonly IPluginLog log;

    private readonly ICallGateSubscriber<bool> isBusy;
    private readonly ICallGateSubscriber<object> abort;
    private readonly ICallGateSubscriber<uint, byte, bool> teleport;
    private readonly ICallGateSubscriber<bool> teleportToHome;
    private readonly ICallGateSubscriber<bool> teleportToFc;
    private readonly ICallGateSubscriber<bool> teleportToApartment;
    private readonly ICallGateSubscriber<string, bool> changeWorld;
    private readonly ICallGateSubscriber<string, object> executeCommand;
    private readonly ICallGateSubscriber<uint> getActiveAetheryte;
    private readonly ICallGateSubscriber<int> getCurrentInstance;
    private readonly ICallGateSubscriber<int, object> changeInstance;

    public LifestreamClient(IDalamudPluginInterface pluginInterface, IPluginLog log)
    {
        this.pluginInterface = pluginInterface;
        this.log = log;

        isBusy = pluginInterface.GetIpcSubscriber<bool>("Lifestream.IsBusy");
        abort = pluginInterface.GetIpcSubscriber<object>("Lifestream.Abort");
        teleport = pluginInterface.GetIpcSubscriber<uint, byte, bool>("Lifestream.Teleport");
        teleportToHome = pluginInterface.GetIpcSubscriber<bool>("Lifestream.TeleportToHome");
        teleportToFc = pluginInterface.GetIpcSubscriber<bool>("Lifestream.TeleportToFC");
        teleportToApartment = pluginInterface.GetIpcSubscriber<bool>("Lifestream.TeleportToApartment");
        changeWorld = pluginInterface.GetIpcSubscriber<string, bool>("Lifestream.ChangeWorld");
        executeCommand = pluginInterface.GetIpcSubscriber<string, object>("Lifestream.ExecuteCommand");
        getActiveAetheryte = pluginInterface.GetIpcSubscriber<uint>("Lifestream.GetActiveAetheryte");
        getCurrentInstance = pluginInterface.GetIpcSubscriber<int>("Lifestream.GetCurrentInstance");
        changeInstance = pluginInterface.GetIpcSubscriber<int, object>("Lifestream.ChangeInstance");
    }

    public bool IsPluginLoaded => IpcUtil.PluginLoaded(pluginInterface, "Lifestream");

    public bool IsBusy => IpcUtil.SafeFunc(() => isBusy.InvokeFunc(), false, log);

    public bool Abort() => IpcUtil.SafeAction(() => abort.InvokeAction(), log, "Lifestream.Abort failed");

    public bool Teleport(uint aetheryteId, byte subIndex = 0) =>
        IpcUtil.SafeFunc(() => teleport.InvokeFunc(aetheryteId, subIndex), false, log);

    public bool TeleportToHome() => IpcUtil.SafeFunc(() => teleportToHome.InvokeFunc(), false, log);

    public bool TeleportToFc() => IpcUtil.SafeFunc(() => teleportToFc.InvokeFunc(), false, log);

    public bool TeleportToApartment() => IpcUtil.SafeFunc(() => teleportToApartment.InvokeFunc(), false, log);

    public bool ChangeWorld(string world) =>
        IpcUtil.SafeFunc(() => changeWorld.InvokeFunc(world), false, log);

    /// <summary>Runs a <c>/li</c> command. Lifestream does not report whether it understood the arguments. Nothing the model wrote may reach this: see <see cref="TravelNames"/>.</summary>
    public bool ExecuteLi(string arguments) =>
        IpcUtil.SafeAction(() => executeCommand.InvokeAction(arguments), log);

    public uint GetActiveAetheryte() =>
        IpcUtil.SafeFunc(() => getActiveAetheryte.InvokeFunc(), 0u, log);

    public int CurrentInstance => IpcUtil.SafeFunc(() => getCurrentInstance.InvokeFunc(), 0, log);

}
