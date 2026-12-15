using System;
using System.Linq;
using System.Numerics;
using AgentBridge.Events;
using AgentBridge.GameState;
using Dalamud.Game.ClientState.Objects.Types;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game.Control;
using FFXIVClientStructs.FFXIV.Client.Game.Event;
using FFXIVClientStructs.FFXIV.Client.Game.Object;
using FFXIVClientStructs.FFXIV.Client.UI;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using FFXIVClientStructs.FFXIV.Component.GUI;

namespace AgentBridge.Navigation;

/// <summary>
/// Walking (through vnavmesh), travel (through Lifestream) and interacting with objects.
/// All members must be used on the framework thread.
/// </summary>
public sealed class NavigationService : IDisposable
{
    /// <summary>Default distance to stop from an NPC or object: close enough to interact with it.</summary>
    public const float DefaultApproachRange = 2.75f;

    /// <summary>Entity id shared by objects that exist only on this client, such as most furniture and event objects.</summary>
    private const uint NoEntityId = 0xE0000000;

    /// <summary>How long the character may stand still on a path before the path is planned again.</summary>
    private const int StuckTimeoutMs = 1500;

    /// <summary>Slower than this many yalms per second counts as standing still.</summary>
    private const float StuckSpeed = 0.35f;

    private const int MaxRepaths = 2;

    private readonly VnavmeshClient vnav;
    private readonly LifestreamClient life;
    private readonly GameStateService gameState;
    private readonly IObjectTable objectTable;
    private readonly ITargetManager targetManager;
    private readonly IGameGui gameGui;
    private readonly IFramework framework;
    private readonly IPluginLog log;
    private readonly GameEventWatcher? events;

    // The move in progress, if this service started it.
    private Vector3? activeDest;
    private float activeRange;
    private bool activeFly;
    private string? activeLabel;
    private Vector3? lastPos;
    private long stuckMs;
    private int repathCount;

    /// <summary>A stop was asked for while vnavmesh was still looking for a path, which it cannot cancel.</summary>
    private bool stopWhenPathFound;

    public NavigationService(
        VnavmeshClient vnav,
        LifestreamClient life,
        GameStateService gameState,
        IObjectTable objectTable,
        ITargetManager targetManager,
        IGameGui gameGui,
        IFramework framework,
        IPluginLog log,
        GameEventWatcher? events = null)
    {
        this.vnav = vnav;
        this.life = life;
        this.gameState = gameState;
        this.objectTable = objectTable;
        this.targetManager = targetManager;
        this.gameGui = gameGui;
        this.framework = framework;
        this.log = log;
        this.events = events;
        framework.Update += OnFrameworkUpdate;
    }

    public void Dispose()
    {
        framework.Update -= OnFrameworkUpdate;
    }

    public NavStatusSnapshot GetStatus()
    {
        var player = gameState.GetPlayer();
        Vec3Dto? pos = player.Position;

        return new NavStatusSnapshot(
            VnavmeshLoaded: vnav.IsPluginLoaded,
            VnavmeshReady: vnav.IsPluginLoaded && vnav.IsReady,
            BuildProgress: vnav.BuildProgress,
            PathRunning: vnav.IsPathRunning,
            PathfindInProgress: vnav.IsPathfindInProgress,
            WaypointCount: vnav.NumWaypoints,
            LifestreamLoaded: life.IsPluginLoaded,
            LifestreamBusy: life.IsPluginLoaded && life.IsBusy,
            ActiveAetheryteId: life.IsPluginLoaded ? life.GetActiveAetheryte() : 0,
            CanChangeInstance: life.IsPluginLoaded && life.CanChangeInstance,
            CurrentInstance: life.IsPluginLoaded ? life.CurrentInstance : 0,
            InstanceCount: life.IsPluginLoaded ? life.NumberOfInstances : 0,
            PlayerPosition: pos,
            StuckMs: stuckMs,
            ActiveMoveLabel: activeLabel,
            ActiveRange: activeDest is null ? null : activeRange,
            RepathCount: repathCount);
    }

    /// <summary>
    /// Walks to a point, or to within <paramref name="range"/> yalms of it.
    /// </summary>
    public NavActionResult MoveTo(float x, float y, float z, bool fly = false, float? range = null)
    {
        if (!vnav.IsPluginLoaded)
            return NavActionResult.Fail("vnavmesh is not loaded.");
        if (!vnav.IsReady)
            return NavActionResult.Fail($"Navmesh not ready (build progress {vnav.BuildProgress:P0}).");

        var dest = new Vector3(x, y, z);
        // The exact point may lie inside or under geometry.
        var snapped = vnav.NearestPoint(dest, 4f, 4f) ?? dest;
        return StartMove(snapped, fly, range ?? 0, $"point ({x:F1}, {y:F1}, {z:F1})");
    }

    public NavActionResult MoveToEntity(uint entityId, bool fly = false, float? stopRange = null)
    {
        var obj = objectTable.SearchByEntityId(entityId);
        if (obj is null)
            return NavActionResult.Fail(NotFound(entityId));

        if (!vnav.IsPluginLoaded || !vnav.IsReady)
            return NavActionResult.Fail("vnavmesh not ready.");

        var range = stopRange is > 0 ? stopRange.Value : DefaultApproachRange;
        return ApproachObject(obj, range, fly);
    }

    public NavActionResult MoveToTarget(bool fly = false, float? stopRange = null)
    {
        var t = targetManager.Target;
        if (t is null || !t.IsValid())
            return NavActionResult.Fail("No hard target.");
        return ApproachObject(t, stopRange is > 0 ? stopRange.Value : DefaultApproachRange, fly);
    }

    /// <summary>
    /// Walks to the nearest object with this name. See <see cref="ApproachObject"/>.
    /// </summary>
    public NavActionResult ApproachByName(string name, float range = DefaultApproachRange, bool fly = false)
    {
        if (string.IsNullOrWhiteSpace(name))
            return NavActionResult.Fail("name required.");
        if (!vnav.IsPluginLoaded || !vnav.IsReady)
            return NavActionResult.Fail("vnavmesh not ready.");

        var obj = FindNearestByName(name.Trim());
        if (obj is null)
            return NavActionResult.Fail($"No targetable “{name.Trim()}” nearby.");

        return ApproachObject(obj, range > 0 ? range : DefaultApproachRange, fly);
    }

    /// <summary>
    /// Walks to a spot <paramref name="range"/> yalms from the object, on the side the player comes from,
    /// so that the path does not end behind a counter or inside a stall.
    /// </summary>
    private NavActionResult ApproachObject(IGameObject obj, float range, bool fly = false)
    {
        if (!vnav.IsPluginLoaded || !vnav.IsReady)
            return NavActionResult.Fail("vnavmesh not ready.");

        var player = gameState.GetPlayer();
        if (player.Position is not { } ppos)
            return NavActionResult.Fail("No local player position.");

        var playerPos = new Vector3(ppos.X, ppos.Y, ppos.Z);
        var targetPos = obj.Position;
        var dist = Vector3.Distance(playerPos, targetPos);
        var name = obj.Name.TextValue;

        if (dist <= range + 0.35f)
        {
            StopPath();
            return NavActionResult.Success(
                $"Already within {dist:F1}y of {name} (range {range:F1}). Stopped.");
        }

        var toPlayer = playerPos - targetPos;
        toPlayer.Y = 0;
        if (toPlayer.LengthSquared() < 0.0001f)
            toPlayer = new Vector3(0, 0, 1);
        else
            toPlayer = Vector3.Normalize(toPlayer);

        var spot = targetPos + toPlayer * range;
        var snapped = vnav.NearestPoint(spot, 5f, 6f) ?? spot;
        // The nearest walkable point can end up right at the object.
        if (Vector3.Distance(snapped, targetPos) < range * 0.55f)
        {
            var backed = targetPos + toPlayer * Math.Max(range, 2f);
            snapped = vnav.NearestPoint(backed, 5f, 6f) ?? backed;
        }

        var label = $"{name} (range {range:F1}y, currently {dist:F1}y)";
        // Some slack, or the character circles around the exact point.
        return StartMove(snapped, fly, range: 0.6f, label);
    }

    public unsafe NavActionResult MoveToMapFlag(bool fly = false)
    {
        if (!vnav.IsPluginLoaded || !vnav.IsReady)
            return NavActionResult.Fail("vnavmesh not ready.");

        // vnavmesh reads only the flag's coordinates, which mean something else in another zone.
        var map = AgentMap.Instance();
        if (map is not null && map->FlagMarkerCount > 0 && map->FlagMapMarkers[0].TerritoryId != map->CurrentTerritoryId)
            return NavActionResult.Fail("The map flag is in another zone. Travel there first.");

        var flag = vnav.FlagToPoint();
        if (flag is null)
            return NavActionResult.Fail("No map flag set (or flag not on mesh).");

        var p = flag.Value;
        return StartMove(p, fly, 0, $"map flag ({p.X:F1}, {p.Y:F1}, {p.Z:F1})");
    }

    public NavActionResult Stop()
    {
        if (!vnav.IsPluginLoaded && !life.IsPluginLoaded)
            return NavActionResult.Fail("Neither vnavmesh nor Lifestream is loaded.");

        StopPath();
        if (life.IsPluginLoaded)
            life.Abort();

        return NavActionResult.Success("Stop requested (vnavmesh path + Lifestream tasks).");
    }

    public NavActionResult TeleportAetheryte(uint aetheryteId, byte subIndex = 0)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");
        if (life.IsBusy)
            return NavActionResult.Fail("Lifestream is busy.");

        var ok = life.Teleport(aetheryteId, subIndex);
        if (ok)
            NoteTravel($"Teleporting to aetheryte {aetheryteId} (sub {subIndex}).");
        return ok
            ? NavActionResult.Success($"Teleporting to aetheryte {aetheryteId} (sub {subIndex}).")
            : NavActionResult.Fail($"Teleport to aetheryte {aetheryteId} failed (locked? busy? invalid id?).");
    }

    public NavActionResult Aethernet(string destination)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");
        if (string.IsNullOrWhiteSpace(destination))
            return NavActionResult.Fail("Destination name required.");
        if (life.IsBusy)
            return NavActionResult.Fail("Lifestream is busy.");

        var ok = life.AethernetTeleport(destination.Trim());
        if (ok)
            NoteTravel($"Aethernet teleport to “{destination.Trim()}”.");
        return ok
            ? NavActionResult.Success($"Aethernet teleport queued to “{destination.Trim()}” (must be near an aetheryte/shard).")
            : NavActionResult.Fail($"Aethernet to “{destination}” failed.");
    }

    public NavActionResult TeleportHome() => LifeShortcut(() => life.TeleportToHome(), "home");
    public NavActionResult TeleportFc() => LifeShortcut(() => life.TeleportToFc(), "Free Company house");
    public NavActionResult TeleportApartment() => LifeShortcut(() => life.TeleportToApartment(), "apartment");

    public NavActionResult ChangeWorld(string world)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");
        if (string.IsNullOrWhiteSpace(world))
            return NavActionResult.Fail("World name required.");
        if (life.IsBusy)
            return NavActionResult.Fail("Lifestream is busy.");

        var ok = life.ChangeWorld(world.Trim());
        if (ok)
            NoteTravel($"World change to {world.Trim()}.");
        return ok
            ? NavActionResult.Success($"World change to {world.Trim()} started.")
            : NavActionResult.Fail($"Cannot visit world “{world}” (or Lifestream refused).");
    }

    public NavActionResult Li(string arguments)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");

        var ok = life.ExecuteLi(arguments ?? string.Empty);
        if (ok)
            NoteTravel($"Lifestream /li {(arguments ?? string.Empty).Trim()}".TrimEnd() + ".");
        return ok
            ? NavActionResult.Success($"Ran /li {arguments}".TrimEnd() + ".")
            : NavActionResult.Fail("Lifestream.ExecuteCommand failed.");
    }

    public NavActionResult TravelAddress(
        string? world,
        string city,
        int ward,
        int plot,
        bool isApartment = false,
        bool isSubdivision = false)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");
        if (life.IsBusy)
            return NavActionResult.Fail("Lifestream is busy.");
        if (string.IsNullOrWhiteSpace(city))
            return NavActionResult.Fail("city required (e.g. Goblet, Mist, Lavender Beds).");
        if (ward is < 1 or > 30)
            return NavActionResult.Fail("ward must be 1–30.");
        if (!isApartment && plot is (< 1 or > 60))
            return NavActionResult.Fail("plot must be 1–60.");
        if (isApartment && plot is (< 1 or > 90))
            return NavActionResult.Fail("apartment must be 1–90.");

        var prop = isApartment
            ? (isSubdivision ? $"Ward {ward} Subdivision Apartment {plot}" : $"Ward {ward} Apartment {plot}")
            : $"Ward {ward} Plot {plot}";

        var args = string.IsNullOrWhiteSpace(world)
            ? $"{city.Trim()}, {prop}"
            : $"{world.Trim()}, {city.Trim()}, {prop}";

        var ok = life.ExecuteLi(args);
        if (ok)
            NoteTravel($"Address travel: {args}.");
        return ok
            ? NavActionResult.Success($"Address travel queued: {args}.")
            : NavActionResult.Fail($"Address travel failed for: {args}.");
    }

    public NavActionResult ChangeInstance(int number)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");
        if (!life.CanChangeInstance)
            return NavActionResult.Fail("Cannot change instance here.");

        var ok = life.ChangeInstance(number);
        if (ok)
            NoteTravel($"Changing to instance {number}.");
        return ok
            ? NavActionResult.Success($"Changing to instance {number}.")
            : NavActionResult.Fail($"ChangeInstance({number}) failed.");
    }

    public NavActionResult Interact(uint entityId)
    {
        var obj = objectTable.SearchByEntityId(entityId);
        if (obj is null)
            return NavActionResult.Fail(NotFound(entityId));
        if (!obj.IsTargetable)
            return NavActionResult.Fail($"{obj.Name.TextValue} is not targetable.");

        return InteractObject(obj);
    }

    public NavActionResult InteractByName(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return NavActionResult.Fail("name required.");

        var best = FindNearestByName(name.Trim());
        if (best is null)
            return NavActionResult.Fail($"No targetable “{name.Trim()}” nearby.");

        var player = gameState.GetPlayer();
        var dist = player.Position is { } p
            ? Vector3.Distance(new Vector3(p.X, p.Y, p.Z), best.Position)
            : -1f;

        var result = InteractObject(best);
        return result.Ok && dist >= 0
            ? NavActionResult.Success($"{result.Text} ({dist:F1} yalms).")
            : result;
    }

    public unsafe NavActionResult ConfirmYes()
    {
        var dialog = FindYesNoDialog();
        if (dialog is null)
            return NavActionResult.Fail("No ready SelectYesno dialog.");

        dialog->FireCallbackInt(0);
        return NavActionResult.Success("Confirmed SelectYesno (Yes).");
    }

    /// <summary>Returns the open yes/no dialog whose Yes button can be pressed, or null.</summary>
    private unsafe AtkUnitBase* FindYesNoDialog()
    {
        for (var i = 1; i <= 4; i++)
        {
            var addon = (AtkUnitBase*)gameGui.GetAddonByName("SelectYesno", i).Address;
            if (addon is null || !addon->IsVisible || !addon->IsReady)
                continue;

            var yes = ((AddonSelectYesno*)addon)->YesButton;
            if (yes is not null && yes->IsEnabled)
                return addon;
        }

        return null;
    }

    /// <summary>
    /// Refuses an action that presses Yes by itself while another question is already open,
    /// because it would answer that one.
    /// </summary>
    private unsafe NavActionResult? CheckNoDialogOpen() =>
        FindYesNoDialog() is null
            ? null
            : NavActionResult.Fail("A yes/no dialog is already open. Answer it first, or POST /v1/interact/confirm-yes for Yes.");

    /// <summary>Leaves the current duty the way the Duty Finder's Leave button does.</summary>
    public NavActionResult LeaveDuty()
    {
        unsafe
        {
            if (!EventFramework.CanLeaveCurrentContent())
                return NavActionResult.Fail("Cannot leave current content (not in a leaveable duty, or cutscene/combat).");
            if (CheckNoDialogOpen() is { } refusal)
                return refusal;

            var agents = AgentModule.Instance();
            var agent = agents is null ? null : agents->GetAgentByInternalId(AgentId.ContentsFinderMenu);
            if (agent is null)
                return NavActionResult.Fail("ContentsFinderMenu agent unavailable.");

            var retVal = stackalloc AtkValue[1];
            var args = stackalloc AtkValue[1];
            args[0].SetInt(0);
            agent->ReceiveEvent(retVal, args, 1, 0);

            // The confirmation often opens right away.
            var confirm = ConfirmYes();
            return confirm.Ok
                ? NavActionResult.Success($"Leave duty requested and confirmed. {confirm.Text}")
                : NavActionResult.Success("Leave duty requested (confirm SelectYesno if prompted).");
        }
    }

    public NavActionResult EnterHouse()
    {
        if (CheckNoDialogOpen() is { } refusal)
            return refusal;

        var interact = InteractByName("Entrance");
        if (!interact.Ok)
            return interact;

        var confirm = ConfirmYes();
        if (confirm.Ok)
            return NavActionResult.Success($"Interacted with Entrance and confirmed enter. {interact.Text}");

        return NavActionResult.Success(
            $"Interacted with Entrance. If a confirm dialog appears, POST /v1/interact/confirm-yes. ({interact.Text})");
    }

    // ── internals ──────────────────────────────────────────────────────────

    private NavActionResult StartMove(Vector3 dest, bool fly, float range, string label)
    {
        bool ok;
        if (range > 0)
            ok = vnav.MoveCloseTo(dest, fly, range);
        else
            ok = vnav.MoveTo(dest, fly);

        if (!ok)
            return NavActionResult.Fail($"vnavmesh refused move to {label}.");

        stopWhenPathFound = false;
        activeDest = dest;
        activeRange = range;
        activeFly = fly;
        activeLabel = label;
        stuckMs = 0;
        repathCount = 0;
        lastPos = null;

        var rangeNote = range > 0 ? $" (stop within {range:F1}y)" : "";
        return NavActionResult.Success(
            $"Pathfinding to {label}{rangeNote} → ({dest.X:F1}, {dest.Y:F1}, {dest.Z:F1})"
            + (fly ? " (fly)." : "."));
    }

    private void StopPath()
    {
        ClearIntent();
        if (!vnav.IsPluginLoaded)
            return;

        vnav.Stop();
        stopWhenPathFound = vnav.IsPathfindInProgress;
    }

    private void ClearIntent()
    {
        activeDest = null;
        activeLabel = null;
        stuckMs = 0;
        lastPos = null;
    }

    private void OnFrameworkUpdate(IFramework fw)
    {
        if (stopWhenPathFound && !vnav.IsPathfindInProgress)
        {
            stopWhenPathFound = false;
            vnav.Stop();
        }

        if (activeDest is null)
            return;

        if (!vnav.IsPathRunning)
        {
            stuckMs = 0;
            lastPos = null;
            // Arrived, stopped by the player, or no path was found.
            if (!vnav.IsPathfindInProgress)
                ClearIntent();
            return;
        }

        if (objectTable.LocalPlayer is not { } player)
            return;

        var pos = player.Position;
        var dtMs = (long)Math.Max(1, fw.UpdateDelta.TotalMilliseconds);

        if (lastPos is { } prev)
        {
            var dist = Vector3.Distance(pos, prev);
            var speed = dist / (dtMs / 1000f);
            if (speed < StuckSpeed)
                stuckMs += dtMs;
            else
                stuckMs = 0;
        }

        lastPos = pos;

        if (stuckMs < StuckTimeoutMs)
            return;

        vnav.Stop();
        stuckMs = 0;
        lastPos = null;

        var label = activeLabel ?? "destination";
        if (repathCount >= MaxRepaths)
        {
            log.Warning("Still stuck on the way to {Label}; giving up.", label);
            ClearIntent();
            return;
        }

        repathCount++;
        log.Warning("Stuck on the way to {Label}; planning the path again ({N} of {Max}).", label, repathCount, MaxRepaths);
        var dest = activeDest.Value;
        var range = activeRange;
        var fly = activeFly;

        // Aim a little short of the destination: the last stretch may be what is blocked.
        var nudge = pos - dest;
        nudge.Y = 0;
        if (nudge.LengthSquared() > 0.01f)
        {
            nudge = Vector3.Normalize(nudge);
            dest += nudge * 1.25f;
            dest = vnav.NearestPoint(dest, 4f, 5f) ?? dest;
        }

        if (range > 0)
            _ = vnav.MoveCloseTo(dest, fly, range);
        else
            _ = vnav.MoveTo(dest, fly);

        activeDest = dest;
    }

    private static string NotFound(uint entityId) =>
        entityId == NoEntityId
            ? "This object has no id of its own. Use its name instead."
            : $"No object with entity id {entityId}.";

    private IGameObject? FindNearestByName(string name)
    {
        var player = gameState.GetPlayer();
        if (player.Position is not { } p)
            return null;

        var origin = new Vector3(p.X, p.Y, p.Z);
        IGameObject? best = null;
        var bestDist = float.MaxValue;

        foreach (var obj in objectTable)
        {
            if (obj is null || !obj.IsValid() || !obj.IsTargetable)
                continue;
            if (!obj.Name.TextValue.Equals(name, StringComparison.OrdinalIgnoreCase))
                continue;

            var d = Vector3.Distance(origin, obj.Position);
            if (d < bestDist)
            {
                bestDist = d;
                best = obj;
            }
        }

        return best;
    }

    private NavActionResult InteractObject(IGameObject obj)
    {
        try
        {
            targetManager.Target = obj;
            unsafe
            {
                var ts = TargetSystem.Instance();
                if (ts is null)
                    return NavActionResult.Fail("TargetSystem unavailable.");

                var go = (GameObject*)obj.Address;
                if (go is null)
                    return NavActionResult.Fail("Object address null.");

                ts->InteractWithObject(go, false);
            }

            return NavActionResult.Success($"Interacted with {obj.Name.TextValue} [id {obj.EntityId}].");
        }
        catch (Exception ex)
        {
            log.Warning(ex, "Interact failed for {Name} ({Id})", obj.Name.TextValue, obj.EntityId);
            return NavActionResult.Fail($"Interact failed: {ex.Message}");
        }
    }

    private NavActionResult LifeShortcut(Func<bool> action, string label)
    {
        if (!life.IsPluginLoaded)
            return NavActionResult.Fail("Lifestream is not loaded.");
        if (life.IsBusy)
            return NavActionResult.Fail("Lifestream is busy.");

        var ok = action();
        if (ok)
            NoteTravel($"Teleport to {label}.");
        return ok
            ? NavActionResult.Success($"Teleport to {label} queued.")
            : NavActionResult.Fail($"Teleport to {label} failed.");
    }

    private void NoteTravel(string summary) =>
        events?.NoteTravelStart(summary);
}

public sealed record NavStatusSnapshot(
    bool VnavmeshLoaded,
    bool VnavmeshReady,
    float BuildProgress,
    bool PathRunning,
    bool PathfindInProgress,
    int WaypointCount,
    bool LifestreamLoaded,
    bool LifestreamBusy,
    uint ActiveAetheryteId,
    bool CanChangeInstance,
    int CurrentInstance,
    int InstanceCount,
    Vec3Dto? PlayerPosition,
    long StuckMs = 0,
    string? ActiveMoveLabel = null,
    float? ActiveRange = null,
    int RepathCount = 0);

public sealed record NavActionResult(bool Ok, string Text)
{
    public static NavActionResult Success(string text) => new(true, text);
    public static NavActionResult Fail(string text) => new(false, text);
}
