using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using AgentXiv.Game.Events;
using AgentXiv.Game.State;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Game.ClientState.Objects.Types;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.Character;
using FFXIVClientStructs.FFXIV.Client.Game.Control;
using FFXIVClientStructs.FFXIV.Client.Game.Object;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using FFXIVClientStructs.FFXIV.Client.UI.Misc;
using Lumina.Excel.Sheets;
using AchievementSheet = Lumina.Excel.Sheets.Achievement;
using AchievementUi = FFXIVClientStructs.FFXIV.Client.Game.UI.Achievement;
using Character = FFXIVClientStructs.FFXIV.Client.Game.Character.Character;

namespace AgentXiv.Game.Actions;

/// <summary>
/// Map flag, targeting, emotes, gear sets and achievements.
/// All members must be used on the framework thread.
/// </summary>
public sealed class PlayerActionService
{
    /// <summary>The game's number for "nobody".</summary>
    private const uint NoEntityId = 0xE0000000;

    private readonly GameStateService gameState;
    private readonly Zones zones;
    private readonly IObjectTable objectTable;
    private readonly ITargetManager targetManager;
    private readonly IDataManager dataManager;
    private readonly IClientState clientState;
    private readonly ICondition condition;
    private readonly IUnlockState unlockState;
    private readonly IPluginLog log;
    private readonly GameEventWatcher? events;

    public PlayerActionService(
        GameStateService gameState,
        Zones zones,
        IObjectTable objectTable,
        ITargetManager targetManager,
        IDataManager dataManager,
        IClientState clientState,
        ICondition condition,
        IUnlockState unlockState,
        IPluginLog log,
        GameEventWatcher? events = null)
    {
        this.gameState = gameState;
        this.zones = zones;
        this.objectTable = objectTable;
        this.targetManager = targetManager;
        this.dataManager = dataManager;
        this.clientState = clientState;
        this.condition = condition;
        this.unlockState = unlockState;
        this.log = log;
        this.events = events;
    }

    // ── Map flag / pin ────────────────────────────────────────────────────

    /// <summary>Where the flag is, or null when there is none.</summary>
    public unsafe MapFlagSnapshot? GetMapFlag()
    {
        var map = AgentMap.Instance();
        if (map is null || map->FlagMarkerCount == 0)
            return null;
        var marker = map->FlagMapMarkers[0];
        // XFloat and YFloat are the X and Z of the world.
        if (zones.Find(marker.TerritoryId, marker.MapId) is not { } zone)
            return new MapFlagSnapshot("a zone without a name", marker.XFloat, marker.YFloat, null);
        var (x, y) = zone.ToMap(marker.XFloat, marker.YFloat);
        return new MapFlagSnapshot(zone.Name, x, y, zone.FindAetheryte(x, y));
    }

    /// <summary>Puts the flag in any zone, at the coordinates the map shows.</summary>
    public ActionResult SetMapFlagAt(string zoneName, float x, float y, bool openMap = false)
    {
        if (zones.Find(zoneName) is not { } zone)
            return ActionResult.Fail("The game has no zone with that name. Use the exact name.");
        if (!(x >= 1 && y >= 1 && x <= zone.Size && y <= zone.Size))
            return ActionResult.Fail($"The map of {zone.Name} goes from 1 to {zone.Size:0.0}.");
        var (worldX, worldZ) = zone.ToWorld(x, y);
        return PlaceFlag(zone.Id, zone.MapId, worldX, worldZ, openMap);
    }

    /// <summary>Puts the flag at a position in the world, in the zone the player is in.</summary>
    public ActionResult SetMapFlag(float x, float y, float z, bool openMap = false) =>
        PlaceFlag(clientState.TerritoryType, clientState.MapId, x, z, openMap);

    private unsafe ActionResult PlaceFlag(uint territoryId, uint mapId, float worldX, float worldZ, bool openMap)
    {
        if (!clientState.IsLoggedIn || territoryId == 0 || mapId == 0)
            return ActionResult.Fail("No character is in the world.");
        var agent = AgentMap.Instance();
        if (agent is null)
            return ActionResult.Fail("The game isn't ready for that yet. It usually works a moment later.");
        agent->SetFlagMapMarker(territoryId, mapId, new Vector3(worldX, 0, worldZ));
        if (openMap)
            agent->OpenMap(mapId, territoryId);
        return ActionResult.Success(AgentFormat.MapFlag(GetMapFlag()).Text);
    }

    public ActionResult SetMapFlagHere(bool openMap = false)
    {
        var player = gameState.GetPlayer();
        if (player.Position is not { } p)
            return ActionResult.Fail("The game isn't ready for that yet. It usually works a moment later.");
        return SetMapFlag(p.X, p.Y, p.Z, openMap);
    }

    public ActionResult ClearMapFlag()
    {
        unsafe
        {
            var agent = AgentMap.Instance();
            if (agent is null)
                return ActionResult.Fail("The game isn't ready for that yet. It usually works a moment later.");
            agent->FlagMarkerCount = 0;
            return ActionResult.Success("Map pin cleared.");
        }
    }

    // ── Targeting ─────────────────────────────────────────────────────────

    /// <summary>Picking targets in a fight is fighting for the player.</summary>
    public const string NoTargetsInCombat = "They're in the middle of a fight, where they pick their own targets. Nothing changed.";

    public ActionResult SetTarget(uint? entityId, string? name, string slot = "hard")
    {
        if (condition[ConditionFlag.InCombat])
            return ActionResult.Fail(NoTargetsInCombat);
        IGameObject? obj = null;
        if (entityId is > 0)
            obj = objectTable.SearchByEntityId(entityId.Value);
        else if (!string.IsNullOrWhiteSpace(name))
            obj = FindNearestByName(name.Trim());
        else
            return ActionResult.Fail("Need entityId or name.");

        if (obj is null || !obj.IsValid())
            return ActionResult.Fail(
                entityId is > 0
                    ? $"No object with entity id {entityId}. Client-only objects have no id of their own; use the name."
                    : $"No targetable “{name}” nearby.");

        try
        {
            switch (slot.Trim().ToLowerInvariant())
            {
                case "soft":
                    targetManager.SoftTarget = obj;
                    break;
                case "focus":
                    targetManager.FocusTarget = obj;
                    break;
                case "hard":
                    targetManager.Target = obj;
                    break;
                default:
                    return ActionResult.Fail($"Unknown slot “{slot}”. Use hard, soft or focus.");
            }

            return ActionResult.Success(
                $"Set {slot} target to {obj.Name.TextValue} [id {obj.EntityId}].");
        }
        catch (Exception ex)
        {
            log.Warning(ex, "SetTarget failed");
            return ActionResult.Fail($"Set target failed: {ex.Message}");
        }
    }

    public ActionResult ClearTarget(string slot = "hard")
    {
        if (condition[ConditionFlag.InCombat])
            return ActionResult.Fail(NoTargetsInCombat);
        try
        {
            switch (slot.Trim().ToLowerInvariant())
            {
                case "soft":
                    targetManager.SoftTarget = null;
                    break;
                case "focus":
                    targetManager.FocusTarget = null;
                    break;
                case "all":
                    targetManager.Target = null;
                    targetManager.SoftTarget = null;
                    targetManager.FocusTarget = null;
                    break;
                case "hard":
                    targetManager.Target = null;
                    break;
                default:
                    return ActionResult.Fail($"Unknown slot “{slot}”. Use hard, soft, focus or all.");
            }

            return ActionResult.Success($"Cleared {slot} target.");
        }
        catch (Exception ex)
        {
            return ActionResult.Fail($"Clear target failed: {ex.Message}");
        }
    }

    // ── Emotes ────────────────────────────────────────────────────────────

    /// <summary>
    /// Search the Emote sheet. When <paramref name="unlockedOnly"/> is true, only returns
    /// playable emotes the local player has unlocked (same idea as the in-game emote list).
    /// </summary>
    public EmoteSearchSnapshot SearchEmotes(string? query, int limit = 25, bool unlockedOnly = false)
    {
        limit = Math.Clamp(limit, 1, unlockedOnly ? 400 : 80);
        var sheet = dataManager.GetExcelSheet<Emote>();
        var needle = query?.Trim() ?? "";
        var hits = new List<EmoteRowDto>();

        foreach (var row in sheet)
        {
            if (row.RowId == 0)
                continue;
            // Unused rows that count as unlocked but cannot be played.
            if (row.RowId is 218 or 219)
                continue;

            var name = row.Name.ToString();
            if (string.IsNullOrWhiteSpace(name))
                continue;
            if (needle.Length > 0 && name.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0)
                continue;

            if (unlockedOnly)
            {
                // Every emote a player can use has a text command.
                if (!row.TextCommand.IsValid || row.TextCommand.RowId == 0)
                    continue;
                try
                {
                    if (!unlockState.IsEmoteUnlocked(row))
                        continue;
                }
                catch (Exception ex)
                {
                    log.Debug(ex, "IsEmoteUnlocked failed for emote {Id}", row.RowId);
                    continue;
                }
            }

            hits.Add(new EmoteRowDto((ushort)row.RowId, name));
            if (hits.Count >= limit)
                break;
        }

        return new EmoteSearchSnapshot(needle, hits, unlockedOnly);
    }

    /// <summary>
    /// Plays an emote as the game's own "/wave motion" does, with no line in the chat. The game sets the same flag for it.
    /// </summary>
    public ActionResult ExecuteEmote(ushort? emoteId, string? name)
    {
        ushort id = emoteId ?? 0;
        string? resolvedName = null;

        if (id == 0 && !string.IsNullOrWhiteSpace(name))
        {
            var needle = name.Trim();
            var sheet = dataManager.GetExcelSheet<Emote>();
            Emote? exact = null;
            Emote? partial = null;
            foreach (var row in sheet)
            {
                var n = row.Name.ToString();
                if (string.IsNullOrWhiteSpace(n))
                    continue;
                if (n.Equals(needle, StringComparison.OrdinalIgnoreCase))
                {
                    exact = row;
                    break;
                }

                if (partial is null && n.Contains(needle, StringComparison.OrdinalIgnoreCase))
                    partial = row;
            }

            var pick = exact ?? partial;
            if (pick is null)
                return ActionResult.Fail($"No emote matching “{needle}”.");
            id = (ushort)pick.Value.RowId;
            resolvedName = pick.Value.Name.ToString();
        }

        if (id == 0)
            return ActionResult.Fail("Need emoteId or name.");

        if (resolvedName is null)
        {
            if (!dataManager.GetExcelSheet<Emote>().TryGetRow(id, out var row))
                return ActionResult.Fail($"There is no emote #{id}.");
            resolvedName = row.Name.ToString();
        }

        unsafe
        {
            var em = EmoteManager.Instance();
            if (em is null)
                return ActionResult.Fail("The game isn't ready for that yet. It usually works a moment later.");

            if (!em->CanExecuteEmote(id))
                return ActionResult.Fail($"“{resolvedName}” doesn't work right now. They may be sitting, riding, busy, or not have it yet.");

            // The game only plays an emote toward the current target when it is passed along here.
            var opt = new EmoteController.PlayEmoteOption
            {
                VirtualTable = EmoteController.PlayEmoteOption.StaticVirtualTablePointer,
                TargetId = NoEntityId,
                DisableLogMessage = true,
            };
            string? toward = null;
            var target = targetManager.Target ?? targetManager.SoftTarget;
            if (target is not null && target.IsValid())
            {
                opt.TargetId = (GameObjectId)target.GameObjectId;
                toward = string.IsNullOrWhiteSpace(target.Name.TextValue)
                    ? $"id {target.EntityId}"
                    : target.Name.TextValue;

                var localPlayer = objectTable.LocalPlayer;
                var local = (Character*)(localPlayer?.Address ?? nint.Zero);
                if (local is not null)
                {
                    var resolvedId = local->ResolveTargetedEmoteId(id, &opt);
                    if (resolvedId != 0)
                        id = resolvedId;
                }
            }

            if (!em->ExecuteEmote(id, &opt))
                return ActionResult.Fail($"“{resolvedName}” didn't start. Standing still usually helps.");

            return ActionResult.Success(
                toward is null
                    ? $"Emote “{resolvedName}” (#{id}) started."
                    : $"Emote “{resolvedName}” (#{id}) toward {toward}.");
        }
    }

    // ── Gearsets ──────────────────────────────────────────────────────────

    public GearsetListSnapshot ListGearsets(string? query, int limit = 40)
    {
        limit = Math.Clamp(limit, 1, 100);
        var needle = query?.Trim() ?? "";
        var list = new List<GearsetRowDto>();

        unsafe
        {
            var gsm = RaptureGearsetModule.Instance();
            if (gsm is null)
                return new GearsetListSnapshot(needle, list, null);

            var active = gsm->CurrentGearsetIndex;

            for (var i = 0; i < 100; i++)
            {
                if (!gsm->IsValidGearset(i))
                    continue;
                var gs = gsm->GetGearset(i);
                if (gs is null)
                    continue;

                var name = GearsetName(gs);
                if (string.IsNullOrWhiteSpace(name))
                    name = $"Gearset {i + 1}";

                if (needle.Length > 0 && name.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0)
                    continue;

                string? jobAbbr = null;
                if (dataManager.GetExcelSheet<ClassJob>().TryGetRow(gs->ClassJob, out var job))
                    jobAbbr = job.Abbreviation.ToString();

                list.Add(new GearsetRowDto(i, name, jobAbbr, gs->ItemLevel, i == active));
                if (list.Count >= limit)
                    break;
            }

            return new GearsetListSnapshot(needle, list, active >= 0 ? active : null);
        }
    }

    public ActionResult EquipGearset(int? index, string? name)
    {
        if (GearChange.FindProblem(flag => condition[flag]) is { } problem)
            return ActionResult.Fail($"{problem} Nothing changed.");
        unsafe
        {
            var gsm = RaptureGearsetModule.Instance();
            if (gsm is null)
                return ActionResult.Fail("The game isn't ready for that yet. It usually works a moment later.");

            var idx = index ?? -1;
            string? resolved = null;

            if (idx < 0 && !string.IsNullOrWhiteSpace(name))
            {
                var needle = name.Trim();
                int? exact = null;
                int? partial = null;
                string? exactName = null;
                string? partialName = null;
                for (var i = 0; i < 100; i++)
                {
                    if (!gsm->IsValidGearset(i))
                        continue;
                    var gs = gsm->GetGearset(i);
                    if (gs is null)
                        continue;
                    var n = GearsetName(gs);
                    if (string.IsNullOrWhiteSpace(n))
                        continue;
                    if (n.Equals(needle, StringComparison.OrdinalIgnoreCase))
                    {
                        exact = i;
                        exactName = n;
                        break;
                    }

                    if (partial is null && n.Contains(needle, StringComparison.OrdinalIgnoreCase))
                    {
                        partial = i;
                        partialName = n;
                    }
                }

                idx = exact ?? partial ?? -1;
                resolved = exactName ?? partialName;
                if (idx < 0)
                    return ActionResult.Fail($"No gearset matching “{needle}”.");
            }

            if (idx < 0 || !gsm->IsValidGearset(idx))
                return ActionResult.Fail("Need a valid gearset index or name.");

            if (resolved is null)
            {
                var gs = gsm->GetGearset(idx);
                resolved = gs is not null ? GearsetName(gs) : $"#{idx}";
            }

            // The game would put on the rest and leave the slot empty.
            if (FindMissing(gsm->GetGearset(idx)) is { Count: > 0 } missing)
                return ActionResult.Fail(
                    $"The gear set “{resolved}” is missing {string.Join(", ", missing)}. A set only finds what is worn or in the armoury chest. Nothing changed.");

            var result = gsm->EquipGearset(idx);
            // 0 is success, -1 is failure.
            if (result != 0)
                return ActionResult.Fail($"The game didn't put on “{resolved}”. Nothing changed.");

            events?.SuppressEquipmentChanges(TimeSpan.FromSeconds(4));
            return ActionResult.Success($"Equipping gearset “{resolved}” (index {idx}).");
        }
    }

    /// <summary>The names of a set's pieces that are neither worn nor in the armoury chest.</summary>
    private unsafe List<string> FindMissing(RaptureGearsetModule.GearsetEntry* set)
    {
        var wanted = new List<uint>();
        foreach (ref var item in set->Items)
        {
            if (item.ItemId != 0)
                wanted.Add(item.ItemId);
        }

        var here = new List<uint>();
        foreach (var place in GearPlaces)
        {
            var container = InventoryManager.Instance()->GetInventoryContainer(place);
            for (var slot = 0; container is not null && slot < container->Size; slot++)
            {
                var item = container->Items[slot];
                if (item.ItemId != 0)
                    here.Add(item.ItemId + (item.Flags.HasFlag(InventoryItem.ItemFlags.HighQuality) ? HighQuality : 0));
            }
        }

        var items = dataManager.GetExcelSheet<Item>();
        return [.. GearChange.FindMissing(wanted, here).Select(item =>
            $"{items.GetRowOrDefault(item % HighQuality)?.Name.ExtractText() ?? "an item"}{(item >= HighQuality ? " HQ" : "")}")];
    }

    /// <summary>The game adds this to the number of an item in high quality.</summary>
    private const uint HighQuality = 1_000_000;

    private static readonly InventoryType[] GearPlaces =
    [
        InventoryType.EquippedItems, InventoryType.ArmoryMainHand, InventoryType.ArmoryOffHand, InventoryType.ArmoryHead, InventoryType.ArmoryBody,
        InventoryType.ArmoryHands, InventoryType.ArmoryLegs, InventoryType.ArmoryFeets, InventoryType.ArmoryEar, InventoryType.ArmoryNeck,
        InventoryType.ArmoryWrist, InventoryType.ArmoryRings, InventoryType.ArmorySoulCrystal,
    ];

    // ── Achievements ──────────────────────────────────────────────────────

    public AchievementSearchSnapshot SearchAchievements(string? query, int limit = 25)
    {
        limit = Math.Clamp(limit, 1, 80);
        var needle = query?.Trim() ?? "";
        var sheet = dataManager.GetExcelSheet<AchievementSheet>();
        var hits = new List<AchievementRowDto>();

        unsafe
        {
            var ach = AchievementUi.Instance();
            var listLoaded = unlockState.IsAchievementListLoaded;

            foreach (var row in sheet)
            {
                if (row.RowId == 0)
                    continue;
                var name = row.Name.ToString();
                if (string.IsNullOrWhiteSpace(name))
                    continue;

                var (titleId, titleLabel) = ResolveAchievementTitle(row);
                if (needle.Length > 0
                    && name.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0
                    && !row.Description.ToString().Contains(needle, StringComparison.OrdinalIgnoreCase)
                    && (titleLabel is null
                        || titleLabel.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0))
                    continue;

                bool? complete = null;
                if (listLoaded && ach is not null)
                {
                    try { complete = ach->IsComplete((int)row.RowId); }
                    catch { complete = null; }
                }

                hits.Add(new AchievementRowDto(
                    row.RowId,
                    name,
                    row.Description.ToString(),
                    row.Points,
                    complete,
                    titleId,
                    titleLabel));

                if (hits.Count >= limit)
                    break;
            }

            return new AchievementSearchSnapshot(needle, listLoaded, hits);
        }
    }

    public AchievementDetailSnapshot GetAchievement(uint id, bool requestProgress = true)
    {
        if (!dataManager.GetExcelSheet<AchievementSheet>().TryGetRow(id, out var row))
            return new AchievementDetailSnapshot(
                id, null, null, 0, null, null, null, false, false, null, null);

        var name = row.Name.ToString();
        var desc = row.Description.ToString();
        var points = row.Points;
        var (titleId, titleLabel) = ResolveAchievementTitle(row);
        bool? complete = null;
        uint? progCur = null;
        uint? progMax = null;
        var listLoaded = unlockState.IsAchievementListLoaded;

        unsafe
        {
            var ach = AchievementUi.Instance();
            if (ach is not null)
            {
                if (listLoaded)
                {
                    try { complete = ach->IsComplete((int)id); }
                    catch { /* ignore */ }
                }

                // The server sends progress for one achievement at a time, some time after a request.
                if (ach->ProgressAchievementId == id
                    && ach->ProgressRequestState == AchievementUi.AchievementState.Loaded)
                {
                    progCur = ach->ProgressCurrent;
                    progMax = ach->ProgressMax;
                }
                else if (requestProgress && complete is not true)
                {
                    try { ach->RequestAchievementProgress(id); }
                    catch (Exception ex)
                    {
                        log.Debug(ex, "RequestAchievementProgress({Id}) failed", id);
                    }
                }
            }
        }

        return new AchievementDetailSnapshot(
            id,
            name,
            desc,
            points,
            complete,
            progCur,
            progMax,
            listLoaded,
            requestProgress,
            titleId,
            titleLabel);
    }

    private static (uint? TitleId, string? TitleLabel) ResolveAchievementTitle(AchievementSheet row)
    {
        try
        {
            if (!row.Title.IsValid || row.Title.RowId == 0)
                return (null, null);
            var title = row.Title.Value;
            var masculine = title.Masculine.ToString()?.Trim();
            var feminine = title.Feminine.ToString()?.Trim();
            string? label = null;
            if (!string.IsNullOrWhiteSpace(masculine) && !string.IsNullOrWhiteSpace(feminine)
                && !string.Equals(masculine, feminine, StringComparison.Ordinal))
                label = $"{masculine} / {feminine}";
            else if (!string.IsNullOrWhiteSpace(masculine))
                label = masculine;
            else if (!string.IsNullOrWhiteSpace(feminine))
                label = feminine;
            return (row.Title.RowId, label);
        }
        catch
        {
            return (null, null);
        }
    }

    // ── helpers ───────────────────────────────────────────────────────────

    private static unsafe string GearsetName(RaptureGearsetModule.GearsetEntry* gs)
    {
        if (gs is null)
            return "";
        return gs->NameString;
    }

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
}

// ── DTOs ──────────────────────────────────────────────────────────────────

/// <summary>X and Y are what the map shows.</summary>
public sealed record MapFlagSnapshot(string Zone, double X, double Y, ZoneAetheryte? Aetheryte);

public sealed record EmoteRowDto(ushort Id, string Name);

public sealed record EmoteSearchSnapshot(string Query, IReadOnlyList<EmoteRowDto> Emotes, bool UnlockedOnly = false);

public sealed record GearsetRowDto(int Index, string Name, string? Job, short ItemLevel, bool Active);

public sealed record GearsetListSnapshot(string Query, IReadOnlyList<GearsetRowDto> Gearsets, int? ActiveIndex);

public sealed record AchievementRowDto(
    uint Id,
    string Name,
    string Description,
    uint Points,
    bool? Complete,
    uint? TitleId = null,
    string? Title = null);

public sealed record AchievementSearchSnapshot(
    string Query,
    bool ListLoaded,
    IReadOnlyList<AchievementRowDto> Achievements);

public sealed record AchievementDetailSnapshot(
    uint Id,
    string? Name,
    string? Description,
    uint Points,
    bool? Complete,
    uint? ProgressCurrent,
    uint? ProgressMax,
    bool ListLoaded,
    bool ProgressRequested,
    uint? TitleId = null,
    string? Title = null);
