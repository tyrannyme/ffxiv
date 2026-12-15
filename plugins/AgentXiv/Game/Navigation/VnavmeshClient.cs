using System.Numerics;
using Dalamud.Plugin;
using Dalamud.Plugin.Ipc;
using Dalamud.Plugin.Services;

namespace AgentXiv.Game.Navigation;

/// <summary>Calls the vnavmesh plugin. Every call has a fallback for when it is not loaded.</summary>
public sealed class VnavmeshClient
{
    private readonly IDalamudPluginInterface pluginInterface;
    private readonly IPluginLog log;

    private readonly ICallGateSubscriber<bool> isReady;
    private readonly ICallGateSubscriber<float> buildProgress;
    private readonly ICallGateSubscriber<bool> pathIsRunning;
    private readonly ICallGateSubscriber<int> pathNumWaypoints;
    private readonly ICallGateSubscriber<object> pathStop;
    private readonly ICallGateSubscriber<Vector3, bool, bool> pathfindAndMoveTo;
    private readonly ICallGateSubscriber<Vector3, bool, float, bool> pathfindAndMoveCloseTo;
    private readonly ICallGateSubscriber<bool> simpleMoveInProgress;
    private readonly ICallGateSubscriber<Vector3, float, float, Vector3?> nearestPoint;
    private readonly ICallGateSubscriber<Vector3?> flagToPoint;

    public VnavmeshClient(IDalamudPluginInterface pluginInterface, IPluginLog log)
    {
        this.pluginInterface = pluginInterface;
        this.log = log;

        isReady = pluginInterface.GetIpcSubscriber<bool>("vnavmesh.Nav.IsReady");
        buildProgress = pluginInterface.GetIpcSubscriber<float>("vnavmesh.Nav.BuildProgress");
        pathIsRunning = pluginInterface.GetIpcSubscriber<bool>("vnavmesh.Path.IsRunning");
        pathNumWaypoints = pluginInterface.GetIpcSubscriber<int>("vnavmesh.Path.NumWaypoints");
        pathStop = pluginInterface.GetIpcSubscriber<object>("vnavmesh.Path.Stop");
        pathfindAndMoveTo = pluginInterface.GetIpcSubscriber<Vector3, bool, bool>("vnavmesh.SimpleMove.PathfindAndMoveTo");
        pathfindAndMoveCloseTo = pluginInterface.GetIpcSubscriber<Vector3, bool, float, bool>("vnavmesh.SimpleMove.PathfindAndMoveCloseTo");
        simpleMoveInProgress = pluginInterface.GetIpcSubscriber<bool>("vnavmesh.SimpleMove.PathfindInProgress");
        nearestPoint = pluginInterface.GetIpcSubscriber<Vector3, float, float, Vector3?>("vnavmesh.Query.Mesh.NearestPoint");
        flagToPoint = pluginInterface.GetIpcSubscriber<Vector3?>("vnavmesh.Query.Mesh.FlagToPoint");
    }

    public bool IsPluginLoaded => IpcUtil.PluginLoaded(pluginInterface, "vnavmesh");

    public bool IsReady => IpcUtil.SafeFunc(() => isReady.InvokeFunc(), false, log);

    public float BuildProgress => IpcUtil.SafeFunc(() => buildProgress.InvokeFunc(), -1f, log);

    public bool IsPathRunning => IpcUtil.SafeFunc(() => pathIsRunning.InvokeFunc(), false, log);

    public int NumWaypoints => IpcUtil.SafeFunc(() => pathNumWaypoints.InvokeFunc(), 0, log);

    public bool IsPathfindInProgress => IpcUtil.SafeFunc(() => simpleMoveInProgress.InvokeFunc(), false, log);

    public bool Stop() => IpcUtil.SafeAction(() => pathStop.InvokeAction(), log, "vnavmesh Path.Stop failed");

    public bool MoveTo(Vector3 dest, bool fly = false) =>
        IpcUtil.SafeFunc(() => pathfindAndMoveTo.InvokeFunc(dest, fly), false, log, "vnavmesh PathfindAndMoveTo failed");

    public bool MoveCloseTo(Vector3 dest, bool fly, float range) =>
        IpcUtil.SafeFunc(() => pathfindAndMoveCloseTo.InvokeFunc(dest, fly, range), false, log);

    public Vector3? NearestPoint(Vector3 p, float halfExtentXZ = 5f, float halfExtentY = 5f) =>
        IpcUtil.SafeFunc(() => nearestPoint.InvokeFunc(p, halfExtentXZ, halfExtentY), null, log);

    public Vector3? FlagToPoint() =>
        IpcUtil.SafeFunc(() => flagToPoint.InvokeFunc(), null, log);
}
