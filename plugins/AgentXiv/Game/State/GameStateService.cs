using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Reflection;
using System.Text.RegularExpressions;
using Dalamud.Game.Addon.Lifecycle;
using Dalamud.Game.Addon.Lifecycle.AddonArgTypes;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Game.ClientState.JobGauge.Types;
using Dalamud.Game.ClientState.Keys;
using Dalamud.Game.ClientState.Objects.Enums;
using Dalamud.Game.ClientState.Objects.SubKinds;
using Dalamud.Game.ClientState.Objects.Types;
using IGameObject = Dalamud.Game.ClientState.Objects.Types.IGameObject;
using Dalamud.Game.Config;
using Dalamud.Game.Inventory;
using Dalamud.Game.Inventory.InventoryEventArgTypes;
using Dalamud.Game.Network.Structures;
using Dalamud.Plugin.Services;
using Dalamud.Utility;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.Event;
using FFXIVClientStructs.FFXIV.Client.Enums;
using FFXIVClientStructs.FFXIV.Client.System.Framework;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using FFXIVClientStructs.FFXIV.Client.UI.Info;
using FFXIVClientStructs.FFXIV.Component.GUI;
using Lumina.Excel.Sheets;
using GamepadButtons = Dalamud.Game.ClientState.GamePad.GamepadButtons;
using NativeAddonToDoList = FFXIVClientStructs.FFXIV.Client.UI.AddonToDoList;
using NativeContentsFinder = FFXIVClientStructs.FFXIV.Client.Game.UI.ContentsFinder;
using NativeQueueInfo = FFXIVClientStructs.FFXIV.Client.Game.UI.QueueInfoState;
using NativePlayerState = FFXIVClientStructs.FFXIV.Client.Game.UI.PlayerState;
using NativeUIState = FFXIVClientStructs.FFXIV.Client.Game.UI.UIState;

namespace AgentXiv.Game.State;

/// <summary>
/// Reads the game state as plain snapshots, for the agent and the interface. Keeps what the game
/// only announces once: chat and duty progress.
/// All members must be used on the framework thread.
/// </summary>
public sealed class GameStateService : IDisposable
{
    public const int DefaultChatCapacity = 100;

    private static readonly GameInventoryType[] DefaultInventoryTypes = InventoryClassifier.AlwaysResident;

    private static readonly string[] TrackedAddons =
    [
        "InventoryBuddy",
        "InventoryBuddy2",
        "FreeCompanyChest",
        "RetainerGrid",
        "RetainerGrid0",
        "RetainerGrid1",
        "RetainerGrid2",
        "RetainerGrid3",
        "RetainerGrid4",
        "RetainerSell",
        "Cabinet",
        "CabinetWithdraw",
        "MiragePrismPrismBox",
        "MiragePrismMiragePlate",
        "LetterList",
        "LetterViewer",
        "CharacterInspect",
    ];

    private readonly IClientState clientState;
    private readonly IPlayerState playerState;
    private readonly IDataManager dataManager;
    private readonly IObjectTable objectTable;
    private readonly ICondition condition;
    private readonly ITargetManager targetManager;
    private readonly IPartyList partyList;
    private readonly IBuddyList buddyList;
    private readonly IDutyState dutyState;
    private readonly IFateTable fateTable;
    private readonly IGameInventory gameInventory;
    private readonly IAetheryteList aetheryteList;
    private readonly IUnlockState unlockState;
    private readonly IChatGui chatGui;
    private readonly IGameGui gameGui;
    private readonly IAddonLifecycle addonLifecycle;
    private readonly IPluginLog log;
    private readonly IAddonLifecycle.AddonEventDelegate addonSetupHandler;
    private readonly IAddonLifecycle.AddonEventDelegate dutyListDrawHandler;
    private readonly IAddonLifecycle.AddonEventDelegate dutyListFinalizeHandler;

    private readonly object chatLock = new();
    private readonly LinkedList<ChatMessageSnapshot> chatMessages = new();
    private readonly int chatCapacity;

    private readonly object examineLock = new();
    private uint? lastExamineEntityId;
    private string? lastExamineName;
    private DateTimeOffset? lastExamineAt;

    private readonly object playerSnapshotLock = new();
    private PlayerSnapshot? lastLoadedPlayer;
    private DateTimeOffset? lastLoadedPlayerAt;
    private static readonly TimeSpan PlayerLoadGrace = TimeSpan.FromSeconds(30);

    private uint trackedDutyCfcId;
    private string? trackedDutyRunId;
    private DateTimeOffset? trackedDutyEnteredAt;
    private bool trackedDutyCompleted;
    private uint dutyObjectiveCfcId;
    private IReadOnlyList<DutyObjectiveSnapshot> dutyObjectives = Array.Empty<DutyObjectiveSnapshot>();
    private long lastDutyObjectiveCaptureTick;

    private bool disposed;

    public FreshnessRegistry Freshness { get; } = new();
    public EquipmentIdentifier EquipmentIdentifier { get; } = new();

    public GameStateService(
        IClientState clientState,
        IPlayerState playerState,
        IDataManager dataManager,
        IObjectTable objectTable,
        ICondition condition,
        ITargetManager targetManager,
        IPartyList partyList,
        IBuddyList buddyList,
        IDutyState dutyState,
        IFateTable fateTable,
        IGameInventory gameInventory,
        IAetheryteList aetheryteList,
        IUnlockState unlockState,
        IChatGui chatGui,
        IGameGui gameGui,
        IAddonLifecycle addonLifecycle,
        IPluginLog log,
        int chatCapacity = DefaultChatCapacity)
    {
        this.clientState = clientState;
        this.playerState = playerState;
        this.dataManager = dataManager;
        this.objectTable = objectTable;
        this.condition = condition;
        this.targetManager = targetManager;
        this.partyList = partyList;
        this.buddyList = buddyList;
        this.dutyState = dutyState;
        this.fateTable = fateTable;
        this.gameInventory = gameInventory;
        this.aetheryteList = aetheryteList;
        this.unlockState = unlockState;
        this.chatGui = chatGui;
        this.gameGui = gameGui;
        this.addonLifecycle = addonLifecycle;
        this.log = log;
        this.chatCapacity = Math.Max(1, chatCapacity);
        addonSetupHandler = OnAddonSetup;
        dutyListDrawHandler = OnDutyListDraw;
        dutyListFinalizeHandler = OnDutyListFinalize;

        chatGui.ChatMessageUnhandled += OnChatMessage;
        chatGui.ChatMessageHandled += OnChatMessage;
        gameInventory.InventoryChanged += OnInventoryChanged;
        clientState.Login += OnLogin;
        clientState.Logout += OnLogout;
        clientState.TerritoryChanged += OnTerritoryChanged;
        dutyState.DutyStarted += OnDutyStarted;
        dutyState.DutyWiped += OnDutyLifecycle;
        dutyState.DutyRecommenced += OnDutyLifecycle;
        dutyState.DutyCompleted += OnDutyCompleted;
        unlockState.Unlock += OnUnlock;

        addonLifecycle.RegisterListener(AddonEvent.PostSetup, TrackedAddons, addonSetupHandler);
        addonLifecycle.RegisterListener(AddonEvent.PostDraw, "_ToDoList", dutyListDrawHandler);
        addonLifecycle.RegisterListener(AddonEvent.PreFinalize, "_ToDoList", dutyListFinalizeHandler);

        if (clientState.IsLoggedIn)
            SeedLiveInventoryOnLogin();
    }

    public void Dispose()
    {
        if (disposed)
            return;
        disposed = true;

        chatGui.ChatMessageUnhandled -= OnChatMessage;
        chatGui.ChatMessageHandled -= OnChatMessage;
        gameInventory.InventoryChanged -= OnInventoryChanged;
        clientState.Login -= OnLogin;
        clientState.Logout -= OnLogout;
        clientState.TerritoryChanged -= OnTerritoryChanged;
        dutyState.DutyStarted -= OnDutyStarted;
        dutyState.DutyWiped -= OnDutyLifecycle;
        dutyState.DutyRecommenced -= OnDutyLifecycle;
        dutyState.DutyCompleted -= OnDutyCompleted;
        unlockState.Unlock -= OnUnlock;
        addonLifecycle.UnregisterListener(AddonEvent.PostSetup, TrackedAddons, addonSetupHandler);
        addonLifecycle.UnregisterListener(AddonEvent.PostDraw, "_ToDoList", dutyListDrawHandler);
        addonLifecycle.UnregisterListener(AddonEvent.PreFinalize, "_ToDoList", dutyListFinalizeHandler);
    }

    // ── Composite ───────────────────────────────────────────────────────────

    // ── Readers ─────────────────────────────────────────────────────────────

    public SessionSnapshot GetSession()
    {
        var territoryId = clientState.TerritoryType;
        string? idleBlock = null;
        var idle = false;
        if (clientState.IsLoggedIn)
        {
            idle = clientState.IsClientIdle(out var flag);
            if (!idle && flag != ConditionFlag.None)
                idleBlock = flag.ToString();
        }

        return new SessionSnapshot(
            IsLoggedIn: clientState.IsLoggedIn,
            ClientLanguage: clientState.ClientLanguage.ToString(),
            TerritoryId: territoryId,
            TerritoryName: ObjectMapper.ResolveTerritoryLabel(dataManager, territoryId),
            MapId: clientState.MapId,
            Instance: clientState.Instance,
            IsPvP: clientState.IsPvP,
            IsPvPExcludingDen: clientState.IsPvPExcludingDen,
            IsGPosing: clientState.IsGPosing,
            IsClientIdle: idle,
            IdleBlockingCondition: idleBlock);
    }

    public PlayerSnapshot GetPlayer()
    {
        if (!clientState.IsLoggedIn || !playerState.IsLoaded)
        {
            lock (playerSnapshotLock)
            {
                if (lastLoadedPlayer is not null
                    && lastLoadedPlayerAt is not null
                    && DateTimeOffset.UtcNow - lastLoadedPlayerAt.Value <= PlayerLoadGrace)
                    return lastLoadedPlayer;
            }

            return new PlayerSnapshot(
                IsLoaded: false,
                HasGameObject: false,
                Name: null,
                EntityId: 0,
                ContentId: 0,
                CurrentWorld: NamedId.Empty,
                HomeWorld: NamedId.Empty,
                ClassJob: NamedId.Empty,
                ClassJobAbbreviation: null,
                Level: 0,
                IsLevelSynced: false,
                EffectiveLevel: 0,
                Sex: null,
                Race: NamedId.Empty,
                Tribe: NamedId.Empty,
                GrandCompany: NamedId.Empty,
                GuardianDeity: NamedId.Empty,
                BirthMonth: 0,
                BirthDay: 0,
                HomeAetheryte: NamedId.Empty,
                FavoriteAetherytes: Array.Empty<NamedId>(),
                FreeAetheryte: NamedId.Empty,
                BaseRestedExperience: 0,
                PlayerCommendations: 0,
                DeliveryLevel: 0,
                IsMentor: false,
                IsBattleMentor: false,
                IsTradeMentor: false,
                IsNovice: false,
                IsReturner: false,
                BaseStrength: 0,
                BaseDexterity: 0,
                BaseVitality: 0,
                BaseIntelligence: 0,
                BaseMind: 0,
                BasePiety: 0,
                Position: null,
                Rotation: null,
                CurrentHp: null,
                MaxHp: null,
                CurrentMp: null,
                MaxMp: null,
                CurrentGp: null,
                MaxGp: null,
                CurrentCp: null,
                MaxCp: null,
                ShieldPercentage: null,
                IsDead: null,
                IsTargetable: null,
                TargetObjectId: null,
                IsCasting: null,
                CastActionId: null,
                CurrentCastTime: null,
                TotalCastTime: null,
                Statuses: Array.Empty<StatusSnapshot>(),
                CompanyTag: null,
                OnlineStatus: null,
                StatusFlags: null,
                Mount: null,
                Minion: null);
        }

        var ps = playerState;
        var local = objectTable.LocalPlayer;

        NamedId race = NamedId.Empty, tribe = NamedId.Empty, gc = NamedId.Empty, deity = NamedId.Empty;
        NamedId homeAetheryte = NamedId.Empty, freeAetheryte = NamedId.Empty;
        var favorites = new List<NamedId>();

        if (ps.Race.IsValid)
        {
            try { race = new NamedId(ps.Race.RowId, ps.Race.Value.Masculine.ToString()); }
            catch { race = new NamedId(ps.Race.RowId, null); }
        }

        if (ps.Tribe.IsValid)
        {
            try { tribe = new NamedId(ps.Tribe.RowId, ps.Tribe.Value.Masculine.ToString()); }
            catch { tribe = new NamedId(ps.Tribe.RowId, null); }
        }

        if (ps.GrandCompany.IsValid)
        {
            try { gc = new NamedId(ps.GrandCompany.RowId, ps.GrandCompany.Value.Name.ToString()); }
            catch { gc = new NamedId(ps.GrandCompany.RowId, null); }
        }

        if (ps.GuardianDeity.IsValid)
        {
            try { deity = new NamedId(ps.GuardianDeity.RowId, ps.GuardianDeity.Value.Name.ToString()); }
            catch { deity = new NamedId(ps.GuardianDeity.RowId, null); }
        }

        if (ps.HomeAetheryte.IsValid)
        {
            try
            {
                string? n = null;
                if (ps.HomeAetheryte.Value.PlaceName.IsValid)
                    n = ps.HomeAetheryte.Value.PlaceName.Value.Name.ToString();
                homeAetheryte = new NamedId(ps.HomeAetheryte.RowId, n);
            }
            catch { homeAetheryte = new NamedId(ps.HomeAetheryte.RowId, null); }
        }

        if (ps.FreeAetheryte.IsValid)
        {
            try
            {
                string? n = null;
                if (ps.FreeAetheryte.Value.PlaceName.IsValid)
                    n = ps.FreeAetheryte.Value.PlaceName.Value.Name.ToString();
                freeAetheryte = new NamedId(ps.FreeAetheryte.RowId, n);
            }
            catch { freeAetheryte = new NamedId(ps.FreeAetheryte.RowId, null); }
        }

        foreach (var fav in ps.FavoriteAetherytes)
        {
            if (!fav.IsValid)
                continue;
            string? name = null;
            try
            {
                if (fav.Value.PlaceName.IsValid)
                    name = fav.Value.PlaceName.Value.Name.ToString();
            }
            catch { /* sheet edge cases */ }
            favorites.Add(new NamedId(fav.RowId, name));
        }

        Vec3Dto? position = null;
        float? rotation = null;
        uint? curHp = null, maxHp = null, curMp = null, maxMp = null;
        uint? curGp = null, maxGp = null, curCp = null, maxCp = null;
        byte? shield = null;
        bool? isDead = null, isTargetable = null, isCasting = null;
        ulong? targetId = null;
        uint? castActionId = null;
        float? castTime = null, totalCast = null;
        IReadOnlyList<StatusSnapshot> statuses = Array.Empty<StatusSnapshot>();

        string? companyTag = null;
        NamedId? onlineStatus = null;
        string? statusFlags = null;
        NamedId? mount = null;
        NamedId? minion = null;

        if (local is not null && local.IsValid())
        {
            position = Vec3Dto.From(local.Position);
            rotation = local.Rotation;
            curHp = local.CurrentHp;
            maxHp = local.MaxHp;
            curMp = local.CurrentMp;
            maxMp = local.MaxMp;
            curGp = local.CurrentGp;
            maxGp = local.MaxGp;
            curCp = local.CurrentCp;
            maxCp = local.MaxCp;
            shield = local.ShieldPercentage;
            isDead = local.IsDead;
            isTargetable = local.IsTargetable;
            targetId = local.TargetObjectId;
            isCasting = local.IsCasting;
            castActionId = local.CastActionId;
            castTime = local.CurrentCastTime;
            totalCast = local.TotalCastTime;
            statuses = ObjectMapper.MapStatuses(local.StatusList, dataManager);

            companyTag = local.CompanyTag.TextValue;
            if (string.IsNullOrWhiteSpace(companyTag))
                companyTag = null;
            statusFlags = local.StatusFlags.ToString();
            if (local.OnlineStatus.IsValid)
            {
                try { onlineStatus = new NamedId(local.OnlineStatus.RowId, local.OnlineStatus.Value.Name.ToString()); }
                catch { onlineStatus = new NamedId(local.OnlineStatus.RowId, null); }
            }

            if (local.CurrentMount is { IsValid: true } m)
            {
                try { mount = new NamedId(m.RowId, m.Value.Singular.ToString()); }
                catch { mount = new NamedId(m.RowId, null); }
            }

            if (local.CurrentMinion is { IsValid: true } pet)
            {
                try { minion = new NamedId(pet.RowId, pet.Value.Singular.ToString()); }
                catch { minion = new NamedId(pet.RowId, null); }
            }
        }

        var snapshot = new PlayerSnapshot(
            IsLoaded: true,
            HasGameObject: local is not null && local.IsValid(),
            Name: ps.CharacterName,
            EntityId: ps.EntityId,
            ContentId: ps.ContentId,
            CurrentWorld: ObjectMapper.NamedFromRowRefWorld(ps.CurrentWorld),
            HomeWorld: ObjectMapper.NamedFromRowRefWorld(ps.HomeWorld),
            ClassJob: ObjectMapper.NamedFromRowRefClassJob(ps.ClassJob),
            ClassJobAbbreviation: ObjectMapper.ClassJobAbbr(ps.ClassJob),
            Level: ps.Level,
            IsLevelSynced: ps.IsLevelSynced,
            EffectiveLevel: ps.EffectiveLevel,
            Sex: ps.Sex.ToString(),
            Race: race,
            Tribe: tribe,
            GrandCompany: gc,
            GuardianDeity: deity,
            BirthMonth: ps.BirthMonth,
            BirthDay: ps.BirthDay,
            HomeAetheryte: homeAetheryte,
            FavoriteAetherytes: favorites,
            FreeAetheryte: freeAetheryte,
            BaseRestedExperience: ps.BaseRestedExperience,
            PlayerCommendations: ps.PlayerCommendations,
            DeliveryLevel: ps.DeliveryLevel,
            IsMentor: ps.IsMentor,
            IsBattleMentor: ps.IsBattleMentor,
            IsTradeMentor: ps.IsTradeMentor,
            IsNovice: ps.IsNovice,
            IsReturner: ps.IsReturner,
            BaseStrength: ps.BaseStrength,
            BaseDexterity: ps.BaseDexterity,
            BaseVitality: ps.BaseVitality,
            BaseIntelligence: ps.BaseIntelligence,
            BaseMind: ps.BaseMind,
            BasePiety: ps.BasePiety,
            Position: position,
            Rotation: rotation,
            CurrentHp: curHp,
            MaxHp: maxHp,
            CurrentMp: curMp,
            MaxMp: maxMp,
            CurrentGp: curGp,
            MaxGp: maxGp,
            CurrentCp: curCp,
            MaxCp: maxCp,
            ShieldPercentage: shield,
            IsDead: isDead,
            IsTargetable: isTargetable,
            TargetObjectId: targetId,
            IsCasting: isCasting,
            CastActionId: castActionId,
            CurrentCastTime: castTime,
            TotalCastTime: totalCast,
            Statuses: statuses,
            CompanyTag: companyTag,
            OnlineStatus: onlineStatus,
            StatusFlags: statusFlags,
            Mount: mount,
            Minion: minion);

        lock (playerSnapshotLock)
        {
            lastLoadedPlayer = snapshot;
            lastLoadedPlayerAt = DateTimeOffset.UtcNow;
        }

        return snapshot;
    }

    /// <summary>The levels of all jobs, and the stats of the one they are.</summary>
    public unsafe ProgressSnapshot GetProgress()
    {
        var state = NativePlayerState.Instance();
        var jobs = dataManager.GetExcelSheet<ClassJob>();
        var growth = dataManager.GetExcelSheet<ParamGrow>();
        var levels = new List<JobLevelSnapshot>();
        var locked = new List<string>();
        // A class and what it becomes have the same place in the list of levels.
        foreach (var same in jobs.Where(job => job.RowId > 0 && job.ExpArrayIndex >= 0 && !job.Abbreviation.IsEmpty).OrderBy(job => job.UIPriority).GroupBy(job => job.ExpArrayIndex))
        {
            var level = (int)playerState.GetClassJobLevel(same.First());
            var known = same.Where(job => job.JobIndex > 0 && level > 0 && (job.ClassJobParent.RowId == job.RowId || QuestManager.IsQuestComplete(job.UnlockQuest.RowId))).ToArray();
            var ends = same.Where(job => job.JobIndex > 0).DefaultIfEmpty(same.First()).ToArray();
            locked.AddRange(ends.Where(job => level == 0 || (job.JobIndex > 0 && known.All(one => one.RowId != job.RowId))).Select(job => job.Abbreviation.ToString()));
            if (level > 0)
            {
                var names = known.Length > 0 ? known : [.. same.Where(job => job.JobIndex == 0)];
                levels.Add(new(string.Join('/', names.Select(job => job.Abbreviation.ToString())), level, FindNext(same.First(), level) is { } next ? (int)(next.Have * 100 / next.Need) : null));
            }
        }

        var mine = playerState.ClassJob.Value;
        // Only the bar at the bottom of the screen has the rested bonus in full.
        var hud = AgentHUD.Instance();
        (long, long, long)? experience = FindNext(mine, playerState.Level) is { } now ? (now.Have, now.Need, hud is null ? 0 : hud->ExpRestedExperience) : null;
        var stats = dataManager.GetExcelSheet<BaseParam>();
        return new(levels, locked, experience, [.. FindStats(mine).Select(stat => (stats.GetRow(stat).Name.ToString(), state->Attributes[(int)stat]))]);

        (long Have, long Need)? FindNext(ClassJob job, int level) =>
            level < state->MaxLevel && growth.GetRowOrDefault((uint)level) is { ExpToNext: > 0 } row && playerState.GetClassJobExperience(job) is var have
                // A limited job stops earlier than the others, and nothing says where.
                && !(job.IsLimitedJob && have == 0) ? (have, row.ExpToNext) : null;
    }

    /// <summary>The numbers of the stats that matter to a job: BaseParam, which the character's list of stats uses too.</summary>
    private static uint[] FindStats(ClassJob job)
    {
        const uint piety = 6, tenacity = 19, defense = 21, directHit = 22, magicDefense = 24, criticalHit = 27, determination = 44, skillSpeed = 45, spellSpeed = 46;
        const uint intelligence = 4, mind = 5, vitality = 3;
        if (job.DohDolJobIndex >= 0)
            return job.RowId < FirstGatherer ? [70, 71, 11] : [72, 73, 10];
        return
        [
            job.PrimaryStat, vitality, criticalHit, determination, directHit, job.PrimaryStat is (byte)intelligence or (byte)mind ? spellSpeed : skillSpeed,
            .. job.Role switch { 1 => [tenacity], 4 => [piety], _ => Array.Empty<uint>() }, defense, magicDefense,
        ];
    }

    private const uint FirstGatherer = 16;

    public ConditionSnapshot GetConditions()
    {
        var flags = condition.AsReadOnlySet()
            .Where(f => f != ConditionFlag.None)
            .Select(f => f.ToString())
            .OrderBy(s => s, StringComparer.Ordinal)
            .ToList();

        return new ConditionSnapshot(flags, flags.Count, condition.MaxEntries);
    }

    public TargetSnapshot GetTargets()
    {
        return new TargetSnapshot(
            ObjectMapper.Map(targetManager.Target, dataManager),
            ObjectMapper.Map(targetManager.SoftTarget, dataManager),
            ObjectMapper.Map(targetManager.FocusTarget, dataManager),
            ObjectMapper.Map(targetManager.MouseOverTarget, dataManager),
            ObjectMapper.Map(targetManager.PreviousTarget, dataManager),
            ObjectMapper.Map(targetManager.GPoseTarget, dataManager));
    }

    public NearbySnapshot GetNearby(string? nameContains, byte maxDistance, int limit, bool playersOnly)
    {
        var matched = new List<ObjectSnapshot>(64);
        var scanned = 0;
        var localPlayer = objectTable.LocalPlayer;
        var localEntityId = localPlayer is not null && localPlayer.IsValid() ? localPlayer.EntityId : 0u;

        IEnumerable<IGameObject> source = playersOnly
            ? objectTable.PlayerObjects.Cast<IGameObject>()
            : objectTable;

        // Full walk so we can sort by distance (not table order).
        foreach (var obj in source)
        {
            if (obj is null || !obj.IsValid())
                continue;

            scanned++;

            if (localEntityId != 0 && obj.EntityId == localEntityId)
                continue;

            if (obj.CurrentDistance > maxDistance)
                continue;

            var mapped = ObjectMapper.Map(obj, dataManager);
            if (mapped is null || (nameContains is not null && !mapped.Name.Contains(nameContains, StringComparison.OrdinalIgnoreCase)))
                continue;

            matched.Add(mapped);
        }

        matched.Sort((a, b) => a.CurrentDistance.CompareTo(b.CurrentDistance));
        var returned = matched.Count <= limit ? matched : matched.GetRange(0, limit);

        return new NearbySnapshot(
            scanned,
            matched.Count,
            returned.Count,
            maxDistance,
            playersOnly ? "Player" : null,
            returned);
    }

    public ObjectSnapshot? GetObjectByEntityId(uint entityId)
    {
        var obj = objectTable.SearchByEntityId(entityId);
        return ObjectMapper.Map(obj, dataManager);
    }

    public AppearanceSnapshot GetAppearance(uint entityId)
    {
        var obj = objectTable.SearchByEntityId(entityId);
        var appearance = ObjectMapper.MapAppearance(obj, dataManager, EquipmentIdentifier);
        if (appearance is null)
        {
            return new AppearanceSnapshot(
                Found: false,
                Subject: null,
                Customize: Array.Empty<byte>(),
                CustomizeNamed: new Dictionary<string, byte>(),
                CompanyTag: null,
                OnlineStatus: null,
                StatusFlags: null,
                Mount: null,
                Minion: null,
                Equipment: Array.Empty<EquipmentSlotAppearance>(),
                Weapons: Array.Empty<WeaponAppearance>(),
                Note: $"No spawned object with entityId {entityId}.");
        }

        Freshness.MarkRevalidated(FreshnessKeys.Appearance, $"entity:{entityId}");
        return appearance;
    }

    public ExamineSnapshot GetExamine()
    {
        var slots = new List<ExamineSlotSnapshot>();
        try
        {
            var span = gameInventory.GetInventoryItems(GameInventoryType.Examine);
            var index = 0;
            foreach (var item in span)
            {
                var slotName = ObjectMapper.EquipmentSlotName(index);
                if (!item.IsEmpty && item.ItemId != 0)
                {
                    var glamourId = item.GlamourId;
                    var visibleId = glamourId != 0 ? glamourId : item.BaseItemId;
                    byte stain0 = 0, stain1 = 0;
                    var stains = item.Stains;
                    if (stains.Length > 0)
                        stain0 = stains[0];
                    if (stains.Length > 1)
                        stain1 = stains[1];

                    slots.Add(new ExamineSlotSnapshot(
                        index,
                        slotName,
                        item.BaseItemId,
                        ObjectMapper.ResolveItemName(item.BaseItemId),
                        glamourId,
                        glamourId == 0 ? null : ObjectMapper.ResolveItemName(glamourId),
                        visibleId,
                        ObjectMapper.ResolveItemName(visibleId),
                        item.IsHq,
                        stain0,
                        stain1,
                        item.Quantity));
                }

                index++;
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "GetExamine inventory read failed");
        }

        uint? subjectEntityId;
        string? subjectName;
        DateTimeOffset? capturedAt;
        lock (examineLock)
        {
            subjectEntityId = lastExamineEntityId;
            subjectName = lastExamineName;
            capturedAt = lastExamineAt;
        }

        ObjectSnapshot? subject = null;
        if (subjectEntityId is { } eid)
            subject = GetObjectByEntityId(eid);

        var hasData = slots.Count > 0;

        string? subjectNote = null;
        if (hasData && subjectName is null && subjectEntityId is null)
            subjectNote = " Gear is present but subject identity was not captured (retarget or re-examine).";

        return new ExamineSnapshot(
            HasData: hasData,
            SubjectEntityId: subjectEntityId,
            SubjectName: subjectName,
            Subject: subject,
            CapturedAt: capturedAt,
            Slots: slots,
            Note: hasData
                ? "The last examined player's gear. The visible item is the glamour if there is one."
                  + subjectNote
                : "No examine data. Target a player and use the in-game Examine action first.");
    }

    public PartySnapshot GetParty()
    {
        var members = new List<PartyMemberSnapshot>(partyList.Length);
        var leaderIndex = partyList.PartyLeaderIndex;
        var i = 0u;

        foreach (var m in partyList)
        {
            members.Add(new PartyMemberSnapshot(
                Name: m.Name.TextValue,
                EntityId: m.EntityId,
                ContentId: m.ContentId,
                ClassJob: ObjectMapper.NamedFromRowRefClassJob(m.ClassJob),
                ClassJobAbbreviation: ObjectMapper.ClassJobAbbr(m.ClassJob),
                Level: m.Level,
                CurrentHp: m.CurrentHP,
                MaxHp: m.MaxHP,
                CurrentMp: m.CurrentMP,
                MaxMp: m.MaxMP,
                World: ObjectMapper.NamedFromRowRefWorld(m.World),
                Territory: m.Territory.IsValid
                    ? new NamedId(m.Territory.RowId, ObjectMapper.ResolveTerritoryName(dataManager, m.Territory.RowId))
                    : NamedId.Empty,
                Position: Vec3Dto.From(m.Position),
                IsLeader: i == leaderIndex,
                HasGameObject: m.GameObject is not null && m.GameObject.IsValid()));
            i++;
        }

        return new PartySnapshot(
            partyList.Length,
            partyList.PartyId,
            leaderIndex,
            partyList.IsAlliance,
            members);
    }

    public BuddySnapshot GetBuddies()
    {
        BuddyMemberSnapshot? MapBuddy(Dalamud.Game.ClientState.Buddy.IBuddyMember? b)
        {
            if (b is null)
                return null;

            string? name = null;
            var go = b.GameObject;
            if (go is not null && go.IsValid())
                name = go.Name.TextValue;

            return new BuddyMemberSnapshot(b.EntityId, b.DataID, b.CurrentHP, b.MaxHP, name, go is not null && go.IsValid());
        }

        var battle = new List<BuddyMemberSnapshot>();
        foreach (var b in buddyList)
        {
            var mapped = MapBuddy(b);
            if (mapped is not null)
                battle.Add(mapped);
        }

        return new BuddySnapshot(
            buddyList.Length,
            MapBuddy(buddyList.CompanionBuddy),
            MapBuddy(buddyList.PetBuddy),
            battle);
    }

    /// <summary>
    /// What every enemy casts now, not only the player's target: bosses cast while nobody can target them, and much is
    /// cast by helpers that nobody sees.
    /// </summary>
    public IReadOnlyList<CastSnapshot> GetEnemyCasts()
    {
        var actions = dataManager.GetExcelSheet<Lumina.Excel.Sheets.Action>(Dalamud.Game.ClientLanguage.English);
        var casts = new List<CastSnapshot>();
        foreach (var enemy in objectTable.OfType<IBattleNpc>())
        {
            if (enemy.BattleNpcKind != BattleNpcSubKind.Combatant || !enemy.IsCasting)
                continue;
            if (actions.GetRowOrDefault(enemy.CastActionId)?.Name.ExtractText() is { Length: > 0 } action)
                casts.Add(new CastSnapshot(
                    enemy.EntityId, enemy.Name.TextValue, enemy.NameId, enemy.CastActionId, action, enemy.CurrentCastTime, enemy.TotalCastTime));
        }

        return casts;
    }

    /// <summary>The name of the target, when it is an enemy.</summary>
    public string? GetEnemyTarget() =>
        targetManager.Target is IBattleNpc { BattleNpcKind: BattleNpcSubKind.Combatant } enemy ? enemy.Name.TextValue : null;

    public DutySnapshot GetDuty()
    {
        if (!TryGetStableDutyCfcId(out var id))
        {
            ResetDutyRun();
            return new DutySnapshot(
                false,
                0,
                null,
                null,
                null,
                false,
                null,
                Array.Empty<DutyObjectiveSnapshot>());
        }

        var cfc = dutyState.ContentFinderCondition;
        string? name = null;
        if (cfc.IsValid)
        {
            name = cfc.Value.Name.ToString();
        }

        SyncDutyRun(id);

        return new DutySnapshot(
            dutyState.IsDutyStarted,
            id,
            name,
            trackedDutyRunId,
            trackedDutyEnteredAt,
            trackedDutyCompleted,
            ReadDutyTimeRemaining(),
            ReadDutyObjectives());
    }

    /// <summary>The Duty Finder's queue, or null when the player isn't in one.</summary>
    public unsafe QueueSnapshot? GetQueue()
    {
        var finder = NativeContentsFinder.Instance();
        if (finder is null)
            return null;
        ref var queue = ref finder->QueueInfo;
        ref var info = ref queue.InfoState;
        QueueStep? step = queue.QueueState switch
        {
            ContentsFinderQueueState.Pending => QueueStep.Joining,
            ContentsFinderQueueState.Queued => info.IsReservingServer ? QueueStep.ReservingServer : QueueStep.Waiting,
            ContentsFinderQueueState.Ready => QueueStep.Ready,
            ContentsFinderQueueState.Accepted => QueueStep.Accepted,
            _ => null,
        };
        if (step is null)
            return null;

        var duties = new List<string>();
        var roulette = queue.QueuedContentRouletteId;
        var ids = new List<uint>();
        if (queue.QueuedContentRouletteId > 0)
            Add(dataManager.GetExcelSheet<ContentRoulette>().GetRowOrDefault(queue.QueuedContentRouletteId)?.Name.ToString());
        foreach (var entry in queue.QueuedEntries)
        {
            if (entry.Id > 0 && entry.ContentType is ContentsType.Roulette or ContentsType.Regular)
            {
                Add(entry.ContentType == ContentsType.Roulette
                    ? dataManager.GetExcelSheet<ContentRoulette>().GetRowOrDefault(entry.Id)?.Name.ToString()
                    : dataManager.GetExcelSheet<ContentFinderCondition>().GetRowOrDefault(entry.Id)?.Name.ToString());
                if (entry.ContentType == ContentsType.Roulette)
                    roulette = (byte)entry.Id;
                else
                    ids.Add(entry.Id);
            }
        }

        var job = dataManager.GetExcelSheet<ClassJob>().GetRowOrDefault(queue.QueuedClassJobId)?.Abbreviation.ToString();
        var waited = DateTimeOffset.UtcNow - DateTimeOffset.FromUnixTimeSeconds(queue.EnteredQueueTimestamp);
        // The rest only means something while the game looks for people.
        var isWaiting = step == QueueStep.Waiting;
        return new QueueSnapshot(
            step.Value,
            duties,
            string.IsNullOrEmpty(job) ? null : job,
            queue.EnteredQueueTimestamp > 0 && waited < TimeSpan.FromDays(1) ? TimeSpan.FromSeconds(Math.Max(0, Math.Floor(waited.TotalSeconds))) : null,
            isWaiting && info is { ContentType: NativeQueueInfo.QueueContentType.PositionAndWaitTime, PositionInQueue: > 0 } ? info.PositionInQueue : null,
            isWaiting && info is { ContentType: <= NativeQueueInfo.QueueContentType.WaitTime, AverageWaitTime: > 0 } ? info.AverageWaitTime : null,
            !isWaiting ? null : info.ContentType switch
            {
                NativeQueueInfo.QueueContentType.THDAndWaitTime =>
                    [$"tanks {info.TanksFound}/{info.TanksNeeded}", $"healers {info.HealersFound}/{info.HealersNeeded}", $"DPS {info.DPSFound}/{info.DPSNeeded}"],
                NativeQueueInfo.QueueContentType.PlayersAndWaitTime => [$"players {info.PlayersFound}/{info.PlayersNeeded}"],
                _ => null,
            },
            roulette > 0 ? new(roulette, []) : new(0, ids));

        void Add(string? name)
        {
            if (!string.IsNullOrEmpty(name) && !duties.Contains(name))
                duties.Add(name);
        }
    }

    public IReadOnlyList<DutyUnlockSnapshot> GetDutyUnlocks(IEnumerable<uint> contentFinderConditionIds)
    {
        return contentFinderConditionIds
            .Where(id => id > 0)
            .Distinct()
            .Take(500)
            .Select(id => new DutyUnlockSnapshot(
                id,
                QueryDutyUnlock(id),
                QueryDutyCompletion(id)))
            .ToList();
    }

    public IReadOnlyList<FateSnapshot> GetFates()
    {
        var list = new List<FateSnapshot>(fateTable.Length);
        foreach (var fate in fateTable)
        {
            if (fate is null || !fateTable.IsValid(fate))
                continue;

            list.Add(new FateSnapshot(
                fate.FateId,
                fate.Name.TextValue,
                fate.Objective.TextValue,
                fate.State.ToString(),
                fate.Progress,
                fate.Level,
                fate.MaxLevel,
                fate.TimeRemaining,
                fate.Duration,
                fate.StartTimeEpoch,
                fate.HasBonus,
                fate.HandInCount,
                Vec3Dto.From(fate.Position),
                fate.Radius));
        }

        return list;
    }

    public InventorySnapshot GetInventory(IReadOnlyList<GameInventoryType>? types = null)
    {
        types ??= DefaultInventoryTypes;
        var items = new List<InventoryItemSnapshot>();
        var containers = new List<string>();
        var counts = new Dictionary<GameInventoryType, int>();
        var freshnessList = new List<ContainerFreshness>();

        foreach (var type in types)
        {
            containers.Add(type.ToString());
            var count = 0;
            ReadOnlySpan<GameInventoryItem> span;
            try
            {
                span = gameInventory.GetInventoryItems(type);
            }
            catch (Exception ex)
            {
                log.Debug(ex, "GetInventoryItems failed for {Type}", type);
                freshnessList.Add(Freshness.GetContainerMeta(type, 0));
                continue;
            }

            foreach (var item in span)
            {
                if (item.IsEmpty || item.ItemId == 0)
                    continue;

                count++;
                items.Add(new InventoryItemSnapshot(
                    type.ToString(),
                    item.InventorySlot,
                    item.ItemId,
                    item.BaseItemId,
                    ObjectMapper.ResolveItemName(item.BaseItemId),
                    item.Quantity,
                    item.IsHq,
                    item.IsCollectable,
                    item.SpiritbondOrCollectability,
                    item.Condition,
                    ReadCrafterContentId(item)));
            }

            counts[type] = count;
            // Reading does not make containers that the server sends on request any fresher.
            freshnessList.Add(Freshness.GetContainerMeta(type, count));
        }

        return new InventorySnapshot(containers, items.Count, items, freshnessList);
    }

    /// <summary>Gil, GC seals, tomestones (with weekly cap/reset), MGP, Wolf Marks, and elemental crystals.</summary>
    public unsafe CurrencySnapshot GetCurrency()
    {
        var inv = GetInventory([GameInventoryType.Currency, GameInventoryType.Crystals]);
        uint? limitedId = null;
        string? limitedName = null;
        try
        {
            foreach (var row in dataManager.GetExcelSheet<TomestonesItem>())
            {
                if (row.Tomestones.RowId == 3 && row.Item.RowId != 0)
                {
                    limitedId = row.Item.RowId;
                    limitedName = ObjectMapper.ResolveItemName(row.Item.RowId);
                    break;
                }
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "TomestonesItem sheet read failed");
        }

        int? weeklyCount = null;
        int? weeklyCap = null;
        try
        {
            var im = InventoryManager.Instance();
            if (im is not null)
            {
                weeklyCap = InventoryManager.GetLimitedTomestoneWeeklyLimit();
                weeklyCount = im->GetWeeklyAcquiredTomestoneCount();
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Weekly tomestone count read failed");
        }

        var itemSheet = dataManager.GetExcelSheet<Item>();
        var balances = new List<CurrencyBalanceSnapshot>(inv.Items.Count);
        foreach (var item in inv.Items)
        {
            int? capacity = null;
            try
            {
                if (item.BaseItemId is 20 or 21 or 22)
                {
                    // The limit for company seals depends on the rank.
                    var gc = playerState.GrandCompany;
                    if (gc.IsValid && gc.RowId != 0)
                    {
                        var im = InventoryManager.Instance();
                        if (im is not null)
                            capacity = (int)im->GetMaxCompanySeals((byte)gc.RowId);
                    }
                }
                else if (itemSheet.TryGetRow(item.BaseItemId, out var sheetItem) && sheetItem.StackSize > 1)
                {
                    capacity = (int)sheetItem.StackSize;
                }
            }
            catch
            {
                capacity = null;
            }

            int? wCount = null;
            int? wCap = null;
            if (limitedId is uint lim && item.BaseItemId == lim)
            {
                wCount = weeklyCount;
                wCap = weeklyCap;
            }

            balances.Add(new CurrencyBalanceSnapshot(
                item.BaseItemId,
                item.ItemName,
                item.Quantity,
                capacity,
                wCount,
                wCap,
                item.ContainerType));
        }

        balances.AddRange(ReadOtherCurrencies());
        var resetUtc = NextWeeklyResetUtc();
        var resetLocal = resetUtc.ToLocalTime().ToString("M/d H:mm", CultureInfo.InvariantCulture);
        return new CurrencySnapshot(
            balances,
            resetUtc,
            resetLocal,
            limitedId,
            limitedName);
    }

    /// <summary>Scrips, hunt seals, Ventures, society currencies and the like, which aren't in any container. What only counts on the island or in the field stays out.</summary>
    private static unsafe List<CurrencyBalanceSnapshot> ReadOtherCurrencies()
    {
        var found = new List<CurrencyBalanceSnapshot>();
        var manager = CurrencyManager.Instance();
        if (manager is null)
            return found;
        foreach (var pair in manager->SpecialItemBucket)
            Add(pair.Item1, pair.Item2.Count, pair.Item2.MaxCount);
        foreach (var pair in manager->ItemBucket)
            Add(pair.Item1, pair.Item2.Count, pair.Item2.IsUnlimited ? 0u : pair.Item2.MaxCount);
        return found;

        void Add(uint item, uint count, uint most)
        {
            // Some are placeholders without a name.
            if (ObjectMapper.ResolveItemName(item) is { Length: > 0 } name && found.All(one => one.ItemId != item))
                found.Add(new(item, name, (int)count, most > 0 ? (int)most : null, null, null, "Other"));
        }
    }

    public CurrencySnapshot FilterCurrency(CurrencySnapshot snap, string? nameContains)
    {
        if (string.IsNullOrWhiteSpace(nameContains))
            return snap;

        var needle = nameContains.Trim();
        var matched = snap.Balances
            .Where(b =>
                (b.Name?.Contains(needle, StringComparison.OrdinalIgnoreCase) ?? false)
                || b.ItemId.ToString().Equals(needle, StringComparison.OrdinalIgnoreCase))
            .ToList();
        return snap with { Balances = matched };
    }

    /// <summary>FFXIV weekly reset: Tuesday 08:00 UTC.</summary>
    public static DateTimeOffset NextWeeklyResetUtc()
    {
        var now = DateTimeOffset.UtcNow;
        var today = new DateTimeOffset(now.Year, now.Month, now.Day, 8, 0, 0, TimeSpan.Zero);
        var daysUntilTuesday = ((int)DayOfWeek.Tuesday - (int)now.DayOfWeek + 7) % 7;
        var candidate = today.AddDays(daysUntilTuesday);
        if (candidate <= now)
            candidate = candidate.AddDays(7);
        return candidate;
    }


    /// <summary>
    /// Currently equipped gear from the always-resident EquippedItems container:
    /// per-slot item, ilvl, HQ, glamour, dyes, materia, condition/spiritbond, avg item level.
    /// </summary>
    public EquipmentSnapshot GetEquipment()
    {
        const int slotCount = 14;
        var slots = new List<EquippedSlotSnapshot>(slotCount);
        var emptySlots = new List<string>();

        if (!clientState.IsLoggedIn || !playerState.IsLoaded)
            return new EquipmentSnapshot(false, 0, 0, slots, emptySlots);

        ReadOnlySpan<GameInventoryItem> span;
        try
        {
            span = gameInventory.GetInventoryItems(GameInventoryType.EquippedItems);
        }
        catch (Exception ex)
        {
            log.Debug(ex, "GetEquipment read failed");
            return new EquipmentSnapshot(false, 0, 0, slots, emptySlots);
        }

        var itemSheet = dataManager.GetExcelSheet<Item>();
        var stainSheet = dataManager.GetExcelSheet<Stain>();

        var bySlot = new GameInventoryItem?[slotCount];
        foreach (var item in span)
        {
            if (item.InventorySlot < slotCount)
                bySlot[item.InventorySlot] = item;
        }

        for (var i = 0; i < slotCount; i++)
        {
            if (i == 5)
                continue; // waist, no longer used

            var slotName = ObjectMapper.EquipmentSlotName(i);
            var item = bySlot[i];
            if (item is null || item.Value.IsEmpty || item.Value.ItemId == 0)
            {
                emptySlots.Add(slotName);
                continue;
            }

            var it = item.Value;
            var ilvl = 0;
            if (itemSheet.TryGetRow(it.BaseItemId, out var row) && row.LevelItem.IsValid)
                ilvl = (int)row.LevelItem.RowId;

            var glamourId = it.GlamourId;
            string? glamourName = glamourId != 0
                ? ObjectMapper.ResolveItemName(glamourId)
                : null;

            byte stain0 = 0, stain1 = 0;
            var stains = it.Stains;
            if (stains.Length > 0)
                stain0 = stains[0];
            if (stains.Length > 1)
                stain1 = stains[1];

            string? stain0Name = null, stain1Name = null;
            if (stain0 != 0 && stainSheet.TryGetRow(stain0, out var s0) && !s0.Name.IsEmpty)
                stain0Name = s0.Name.ToString();
            if (stain1 != 0 && stainSheet.TryGetRow(stain1, out var s1) && !s1.Name.IsEmpty)
                stain1Name = s1.Name.ToString();

            var materia = new List<EquippedMateriaSnapshot>(5);
            foreach (var entry in it.MateriaEntries)
            {
                var grade = (int)entry.Grade.RowId;
                uint materiaItemId = 0;
                string? materiaName = null;
                string? stat = null;
                var amount = 0;
                if (entry.Type.IsValid)
                {
                    var m = entry.Type.Value;
                    if (grade >= 0 && grade < m.Item.Count && m.Item[grade].IsValid)
                    {
                        materiaItemId = m.Item[grade].RowId;
                        materiaName = m.Item[grade].Value.Name.ToString();
                    }

                    if (materiaItemId == 0 && grade >= 0 && grade < m.Value.Count && m.Value[grade] > 0)
                    {
                        stat = ChosenStats.FindName(m.BaseParam.RowId) ?? m.BaseParam.ValueNullable?.Name.ToString();
                        amount = m.Value[grade];
                    }
                }

                materia.Add(new EquippedMateriaSnapshot(entry.Type.RowId, (byte)grade, materiaItemId, materiaName, stat, amount));
            }

            slots.Add(new EquippedSlotSnapshot(
                SlotIndex: i,
                SlotName: slotName,
                ItemId: it.ItemId,
                BaseItemId: it.BaseItemId,
                ItemName: ObjectMapper.ResolveItemName(it.BaseItemId),
                ItemLevel: ilvl,
                IsHq: it.IsHq,
                GlamourId: glamourId,
                GlamourName: glamourName,
                Stain0: stain0,
                Stain1: stain1,
                Stain0Name: stain0Name,
                Stain1Name: stain1Name,
                // Condition is 0–30000 (100%), spiritbond 0–10000 (100%).
                ConditionPercent: (int)Math.Round(it.Condition / 300.0),
                SpiritbondPercent: (int)(it.SpiritbondOrCollectability / 100),
                Materia: materia));
        }

        return new EquipmentSnapshot(
            true,
            ComputeAverageItemLevel(bySlot, itemSheet),
            slots.Count,
            slots,
            emptySlots);
    }

    /// <summary>
    /// Character-sheet average item level: weapon/armor/accessory slots except waist;
    /// a main hand that cannot pair with an off hand counts for both weapon slots.
    /// </summary>
    private static short ComputeAverageItemLevel(GameInventoryItem?[] bySlot, Lumina.Excel.ExcelSheet<Item> itemSheet)
    {
        const int countedSlots = 12;
        uint sum = 0;
        for (var i = 0; i < 13; i++)
        {
            if (i == 5)
                continue; // waist, no longer used

            var item = bySlot[i];
            if (item is null || item.Value.IsEmpty || item.Value.ItemId == 0)
                continue;

            if (!itemSheet.TryGetRow(item.Value.BaseItemId, out var row))
                continue;

            var ilvl = row.LevelItem.IsValid ? row.LevelItem.RowId : 0u;
            // Slot category 1 is a main hand that leaves room for a shield or a second tool. Other weapons count twice.
            if (i == 0 && row.EquipSlotCategory.RowId != 1)
            {
                sum += ilvl;
                i++; // skip the off hand
            }

            sum += ilvl;
        }

        return (short)(sum / countedSlots);
    }

    public unsafe SocialRosterSnapshot GetFriends(string? query = null, ulong? contentId = null)
    {
        var proxy = InfoProxyFriendList.Instance();
        if (proxy is null)
            return EmptySocialRoster("friends", "Friend List is unavailable. Open Social > Friend List and try again.");

        return MapSocialRoster("friends", proxy->CharDataSpan, query, contentId,
            "Friend List is game-cached; open it if a known friend or current location is missing.");
    }

    public unsafe SocialRosterSnapshot GetFreeCompanyMembers(string? query = null, ulong? contentId = null)
    {
        var proxy = InfoProxyFreeCompanyMember.Instance();
        if (proxy is null)
            return EmptySocialRoster("free_company", "Free Company member list is unavailable. Open Free Company > Members and try again.");

        return MapSocialRoster("free_company", proxy->CharDataSpan, query, contentId,
            "Free Company roster is game-cached; open Free Company > Members if entries or locations are missing.");
    }

    private static SocialRosterSnapshot EmptySocialRoster(string kind, string note) =>
        new(kind, false, 0, [], note);

    private unsafe SocialRosterSnapshot MapSocialRoster(
        string kind,
        ReadOnlySpan<InfoProxyCommonList.CharacterData> entries,
        string? query,
        ulong? contentId,
        string note)
    {
        var needle = query?.Trim();
        var members = new List<SocialMemberSnapshot>();
        var totalCount = 0;

        foreach (ref readonly var entry in entries)
        {
            var name = entry.NameString;
            if (entry.ContentId == 0 || string.IsNullOrWhiteSpace(name))
                continue;

            totalCount++;
            if (contentId is > 0 && entry.ContentId != contentId.Value)
                continue;
            if (!string.IsNullOrWhiteSpace(needle)
                && !name.Contains(needle, StringComparison.OrdinalIgnoreCase))
                continue;

            var currentWorld = ResolveWorld(entry.CurrentWorld);
            var homeWorld = ResolveWorld(entry.HomeWorld);
            var location = new NamedId(
                entry.Location,
                ObjectMapper.ResolveTerritoryName(dataManager, entry.Location));

            string? jobAbbreviation = null;
            if (entry.Job > 0 && dataManager.GetExcelSheet<ClassJob>().TryGetRow(entry.Job, out var job))
                jobAbbreviation = job.Abbreviation.ToString();

            members.Add(new SocialMemberSnapshot(
                entry.ContentId,
                name,
                currentWorld,
                homeWorld,
                location,
                entry.State.ToString(),
                entry.State.HasFlag(InfoProxyCommonList.CharacterData.OnlineStatus.Online),
                entry.Job,
                string.IsNullOrWhiteSpace(jobAbbreviation) ? null : jobAbbreviation));
        }

        return new SocialRosterSnapshot(kind, true, totalCount, members, note);
    }

    private NamedId ResolveWorld(ushort worldId)
    {
        if (worldId != 0 && dataManager.GetExcelSheet<World>().TryGetRow(worldId, out var world))
            return new NamedId(worldId, world.Name.ToString());
        return new NamedId(worldId, null);
    }

    private static unsafe ulong ReadCrafterContentId(GameInventoryItem item)
    {
        var address = item.Address;
        if (address == 0)
            return 0;
        return ((FFXIVClientStructs.FFXIV.Client.Game.InventoryItem*)address)->GetCrafterContentId();
    }

    public AetheryteListSnapshot GetAetherytes(string? nameContains)
    {
        var list = new List<AetheryteSnapshot>(aetheryteList.Length);
        for (var i = 0; i < aetheryteList.Length; i++)
        {
            var entry = aetheryteList[i];
            if (entry is null)
                continue;

            string? name = null;
            if (entry.AetheryteData.IsValid)
            {
                try { name = entry.AetheryteData.Value.PlaceName.Value.Name.ToString(); }
                catch { /* ignore */ }
            }

            var territory = ObjectMapper.ResolveTerritoryName(dataManager, entry.TerritoryId);
            if (nameContains is not null && !$"{name}\n{territory}".Contains(nameContains, StringComparison.OrdinalIgnoreCase))
                continue;

            list.Add(new AetheryteSnapshot(
                entry.AetheryteId,
                name,
                entry.TerritoryId,
                territory,
                entry.SubIndex,
                entry.Ward,
                entry.Plot,
                entry.GilCost,
                entry.IsFavourite,
                entry.IsSharedHouse,
                entry.IsApartment));
        }

        return new AetheryteListSnapshot(list.Count, list);
    }

    /// <summary>
    /// Lists mounts, minions, fashion accessories, orchestrion rolls, titles, emotes or duties by name.
    /// </summary>
    public UnlockCatalogSnapshot SearchUnlockCatalog(
        string kind,
        string? query = null,
        int limit = 100,
        bool unlockedOnly = true)
    {
        var k = NormalizeUnlockKind(kind);
        limit = Math.Clamp(limit, 1, unlockedOnly ? 500 : 100);
        var needle = query?.Trim() ?? "";

        return k switch
        {
            "mount" => SearchUnlockSheet<Mount>(
                k, needle, limit, unlockedOnly,
                row => SheetName(row.Singular),
                unlockState.IsMountUnlocked),
            "companion" => SearchUnlockSheet<Companion>(
                k, needle, limit, unlockedOnly,
                row => SheetName(row.Singular),
                unlockState.IsCompanionUnlocked),
            "ornament" => SearchUnlockSheet<Ornament>(
                k, needle, limit, unlockedOnly,
                row => SheetName(row.Singular),
                unlockState.IsOrnamentUnlocked),
            "orchestrion" => SearchUnlockSheet<Orchestrion>(
                k, needle, limit, unlockedOnly,
                row =>
                {
                    var name = row.Name.ToString();
                    return string.IsNullOrWhiteSpace(name) ? null : name;
                },
                unlockState.IsOrchestrionUnlocked),
            "title" => SearchTitles(needle, limit, unlockedOnly),
            "emote" => SearchUnlockSheet<Emote>(
                k, needle, limit, unlockedOnly,
                row =>
                {
                    if (row.RowId is 218 or 219)
                        return null;
                    if (!row.TextCommand.IsValid || row.TextCommand.RowId == 0)
                        return null;
                    var name = row.Name.ToString();
                    return string.IsNullOrWhiteSpace(name) ? null : name;
                },
                unlockState.IsEmoteUnlocked),
            "duty" => SearchUnlockSheet<ContentFinderCondition>(
                k,
                needle,
                limit,
                unlockedOnly,
                row =>
                {
                    var name = row.Name.ToString();
                    return string.IsNullOrWhiteSpace(name) ? null : name;
                },
                row => IsDutyUnlocked(row) == true),
            _ => new UnlockCatalogSnapshot(
                k,
                needle,
                unlockedOnly,
                null,
                $"Unsupported unlock catalog kind '{kind}'. Use mount, companion (minion), ornament (fashion), orchestrion, title, emote, or duty.",
                Array.Empty<UnlockCatalogEntry>()),
        };
    }

    public unsafe EnvironmentSnapshot GetEnvironment()
    {
        long eorzeaSeconds = 0;
        byte weatherId = 0;
        var weatherForced = false;
        try
        {
            var fw = Framework.Instance();
            if (fw is not null)
                eorzeaSeconds = fw->ClientTime.EorzeaTime;
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Eorzea time read failed");
        }

        try
        {
            var wm = WeatherManager.Instance();
            if (wm is not null)
            {
                weatherId = wm->GetCurrentWeather();
                weatherForced = wm->WeatherOverride != 0;
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Weather read failed");
        }

        string? weatherName = null;
        if (weatherId != 0)
        {
            try
            {
                var sheet = dataManager.GetExcelSheet<Weather>();
                if (sheet.TryGetRow(weatherId, out var row))
                {
                    var name = row.Name.ToString();
                    if (!string.IsNullOrWhiteSpace(name))
                        weatherName = name;
                }
            }
            catch (Exception ex)
            {
                log.Debug(ex, "Weather sheet resolve failed for {Id}", weatherId);
            }
        }

        var dto = DateTimeOffset.FromUnixTimeSeconds(Math.Max(0, eorzeaSeconds));
        var hour = dto.Hour;
        var minute = dto.Minute;
        var tod = hour switch
        {
            >= 6 and < 12 => "morning",
            >= 12 and < 17 => "afternoon",
            >= 17 and < 20 => "evening",
            _ => "night",
        };

        return new EnvironmentSnapshot(
            eorzeaSeconds,
            hour,
            minute,
            tod,
            weatherId,
            weatherName,
            weatherForced);
    }

    public ChatBufferSnapshot GetChat(int? limit = null, string? typeContains = null)
    {
        lock (chatLock)
        {
            IEnumerable<ChatMessageSnapshot> msgs = chatMessages;
            if (!string.IsNullOrWhiteSpace(typeContains))
            {
                var needle = typeContains.Trim();
                msgs = msgs.Where(m =>
                    m.Type.Contains(needle, StringComparison.OrdinalIgnoreCase));
            }

            var list = msgs.ToList();
            if (limit is > 0 && list.Count > limit.Value)
                list = list.TakeLast(limit.Value).ToList();

            return new ChatBufferSnapshot(
                chatCapacity,
                chatMessages.Count,
                chatGui.LastLinkedItemId,
                list);
        }
    }

    // ── Event handlers ──────────────────────────────────────────────────────

    private void OnLogin()
    {
        SeedLiveInventoryOnLogin();
        Freshness.MarkRevalidated(FreshnessKeys.Session, "login");
        Freshness.MarkRevalidated(FreshnessKeys.Player, "login");
    }

    private void OnLogout(int type, int code)
    {
        lock (playerSnapshotLock)
        {
            lastLoadedPlayer = null;
            lastLoadedPlayerAt = null;
        }
        Freshness.ResetSession();
        lock (chatLock)
            chatMessages.Clear();
        lock (examineLock)
        {
            lastExamineEntityId = null;
            lastExamineName = null;
            lastExamineAt = null;
        }

        ResetDutyRun();
    }

    private void OnTerritoryChanged(uint territoryId)
    {
        ResetDutyRun();
        Freshness.MarkRevalidated(FreshnessKeys.Session, $"territory:{territoryId}");
        Freshness.Invalidate(
            FreshnessKeys.GlamourDresser,
            "Zone changed — glamour dresser client cache cleared. Open the dresser again to revalidate.");
    }

    private void OnDutyLifecycle(Dalamud.Game.DutyState.IDutyStateEventArgs args)
    {
        ClearDutyObjectives();
        Freshness.MarkRevalidated(FreshnessKeys.Duty, "duty_event");
    }

    private void OnDutyStarted(Dalamud.Game.DutyState.IDutyStateEventArgs args)
    {
        SyncDutyRun(args.ContentFinderCondition.IsValid ? args.ContentFinderCondition.RowId : 0);
        trackedDutyCompleted = false;
        OnDutyLifecycle(args);
    }

    private void OnDutyCompleted(Dalamud.Game.DutyState.IDutyStateEventArgs args)
    {
        SyncDutyRun(args.ContentFinderCondition.IsValid ? args.ContentFinderCondition.RowId : 0);
        trackedDutyCompleted = true;
        OnDutyLifecycle(args);
    }

    private void SyncDutyRun(uint cfcId)
    {
        if (cfcId == 0)
        {
            ResetDutyRun();
            return;
        }

        if (trackedDutyCfcId == cfcId && trackedDutyRunId is not null)
            return;

        trackedDutyCfcId = cfcId;
        trackedDutyRunId = Guid.NewGuid().ToString("N");
        trackedDutyEnteredAt = DateTimeOffset.UtcNow;
        trackedDutyCompleted = false;
    }

    private void ResetDutyRun()
    {
        ClearDutyObjectives();
        trackedDutyCfcId = 0;
        trackedDutyRunId = null;
        trackedDutyEnteredAt = null;
        trackedDutyCompleted = false;
    }

    private static unsafe float? ReadDutyTimeRemaining()
    {
        var framework = EventFramework.Instance();
        if (framework is null)
            return null;

        var director = framework->GetContentDirector();
        if (director is null || director->ContentTimeLeft <= 0)
            return null;

        return director->ContentTimeLeft;
    }

    private IReadOnlyList<DutyObjectiveSnapshot> ReadDutyObjectives()
    {
        return TryGetStableDutyCfcId(out var cfcId) && cfcId == dutyObjectiveCfcId
            ? dutyObjectives
            : Array.Empty<DutyObjectiveSnapshot>();
    }

    /// <summary>
    /// The game can still name the previous duty while zoning or queueing, so the duty only counts when
    /// the player is bound by one and stands in its zone.
    /// </summary>
    private bool TryGetStableDutyCfcId(out uint cfcId)
    {
        cfcId = 0;
        if (!clientState.IsLoggedIn
            || !condition.Any(
                ConditionFlag.BoundByDuty,
                ConditionFlag.BoundByDuty56,
                ConditionFlag.BoundByDuty95))
            return false;

        var cfc = dutyState.ContentFinderCondition;
        if (!cfc.IsValid || cfc.Value.TerritoryType.RowId != clientState.TerritoryType)
            return false;

        cfcId = cfc.RowId;
        return cfcId != 0;
    }

    private unsafe void OnDutyListDraw(AddonEvent type, AddonArgs args)
    {
        if (disposed || !TryGetStableDutyCfcId(out var cfcId))
        {
            ClearDutyObjectives();
            return;
        }

        // The window is only guaranteed to exist during this callback, so the texts are copied here.
        var now = Environment.TickCount64;
        if (now - lastDutyObjectiveCaptureTick < 250)
            return;
        lastDutyObjectiveCaptureTick = now;

        var todo = (NativeAddonToDoList*)args.Addon.Address;
        if (todo is null)
            return;

        var nodePointers = todo->DutyFinderTextNodes.AsSpan();
        if (nodePointers.Length > 32)
            return;

        var snapshots = new List<DutyObjectiveSnapshot>();
        foreach (var nodePointer in nodePointers)
        {
            var node = nodePointer.Value;
            if (node is null || node->AtkResNode.Type != NodeType.Text)
                continue;

            var text = node->NodeText.ToString().Trim();
            if (!IsDutyObjectiveText(text) || snapshots.Any(item => item.Text == text))
                continue;

            var match = Regex.Match(text, @"(?<current>\d+)\s*/\s*(?<required>\d+)");
            int? current = match.Success && int.TryParse(match.Groups["current"].Value, out var c)
                ? c
                : null;
            int? required = match.Success && int.TryParse(match.Groups["required"].Value, out var r)
                ? r
                : null;
            snapshots.Add(new DutyObjectiveSnapshot(
                text,
                current,
                required,
                current is not null && required is not null && current >= required));
        }

        dutyObjectiveCfcId = cfcId;
        dutyObjectives = snapshots;
    }

    private void OnDutyListFinalize(AddonEvent type, AddonArgs args) => ClearDutyObjectives();

    private void ClearDutyObjectives()
    {
        dutyObjectiveCfcId = 0;
        dutyObjectives = Array.Empty<DutyObjectiveSnapshot>();
        lastDutyObjectiveCaptureTick = 0;
    }

    private static bool IsDutyObjectiveText(string text)
    {
        return text == "???" || Regex.IsMatch(text, @"\d+\s*/\s*\d+");
    }

    private void OnUnlock(Lumina.Excel.RowRef rowRef)
    {
        Freshness.MarkRevalidated(FreshnessKeys.Unlocks, $"unlock:{rowRef}");
    }

    private void OnInventoryChanged(IReadOnlyCollection<InventoryEventArgs> events)
    {
        try
        {
            var examineTouched = false;
            foreach (var e in events)
            {
                Freshness.MarkContainerRevalidated(e.Item.ContainerType, e.Type.ToString());
                if (e is InventoryComplexEventArgs complex)
                    Freshness.MarkContainerRevalidated(complex.SourceInventory, e.Type.ToString());

                if (e.Item.ContainerType is GameInventoryType.Examine
                    || (e is InventoryComplexEventArgs c
                        && (c.SourceInventory is GameInventoryType.Examine
                            || c.TargetInventory is GameInventoryType.Examine)))
                    examineTouched = true;
            }

            if (examineTouched)
                CaptureExamineSubject("inventory_examine");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Inventory freshness update failed");
        }
    }

    private void CaptureExamineSubject(string trigger)
    {
        try
        {
            // The container keeps the last plate after the window closes, when the examined player is unknown.
            if (!IsCharacterInspectOpen())
                return;

            var entityId = ReadExaminedEntityId();
            if (entityId == 0)
                return;

            lock (examineLock)
            {
                lastExamineEntityId = entityId;
                lastExamineName = objectTable.SearchByEntityId(entityId)?.Name.TextValue;
                lastExamineAt = DateTimeOffset.UtcNow;
            }

            Freshness.MarkRevalidated(FreshnessKeys.Examine, trigger);
        }
        catch (Exception ex)
        {
            log.Debug(ex, "CaptureExamineSubject failed");
        }
    }

    private static unsafe uint ReadExaminedEntityId()
    {
        var agent = AgentInspect.Instance();
        return agent is null ? 0 : agent->CurrentEntityId;
    }

    private bool IsCharacterInspectOpen()
    {
        try
        {
            var addon = gameGui.GetAddonByName("CharacterInspect");
            return !addon.IsNull && addon.IsVisible;
        }
        catch
        {
            return false;
        }
    }

    private void OnAddonSetup(AddonEvent type, AddonArgs args)
    {
        try
        {
            var name = args.AddonName;
            switch (name)
            {
                case "InventoryBuddy":
                case "InventoryBuddy2":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.SaddleBag,
                        "Saddlebag UI opened. Container revalidatedAt updates when inventory events arrive for SaddleBag*.");
                    break;
                case "FreeCompanyChest":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.FreeCompanyChest,
                        "Free Company chest UI opened. Containers revalidate on inventory events for FreeCompany*.");
                    break;
                case "RetainerGrid":
                case "RetainerGrid0":
                case "RetainerGrid1":
                case "RetainerGrid2":
                case "RetainerGrid3":
                case "RetainerGrid4":
                case "RetainerSell":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.Retainer,
                        "Retainer UI opened. Retainer containers revalidate on inventory events.");
                    break;
                case "Cabinet":
                case "CabinetWithdraw":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.Armoire,
                        "Armoire opened. Its contents are not available here.");
                    break;
                case "MiragePrismPrismBox":
                case "MiragePrismMiragePlate":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.GlamourDresser,
                        "Glamour dresser opened. Its contents are not available here.");
                    break;
                case "LetterList":
                case "LetterViewer":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.Mail,
                        "Mailbox opened. The letters are not available here.");
                    break;
                case "CharacterInspect":
                    CaptureExamineSubject("ui_character_inspect");
                    Freshness.MarkUiOpened(
                        FreshnessKeys.Examine,
                        "CharacterInspect opened. Examine inventory revalidates as gear packets arrive.");
                    break;
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Addon setup freshness update failed for {Addon}", args.AddonName);
        }
    }

    private void SeedLiveInventoryOnLogin()
    {
        try
        {
            var any = false;
            foreach (var type in InventoryClassifier.AlwaysResident)
            {
                try
                {
                    _ = gameInventory.GetInventoryItems(type);
                    Freshness.MarkContainerRevalidated(type, "login_seed");
                    any = true;
                }
                catch
                {
                    // not loaded
                }
            }

            if (any)
                Freshness.MarkRevalidated(FreshnessKeys.Inventory, "login_seed");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Inventory login seed failed");
        }
    }

    private void OnChatMessage(Dalamud.Game.Chat.IChatMessage message)
    {
        try
        {
            var snap = new ChatMessageSnapshot(
                DateTimeOffset.UtcNow,
                message.LogKind.ToString(),
                message.Sender.TextValue,
                message.Message.TextValue,
                message.Timestamp,
                message.IsHandled);

            lock (chatLock)
            {
                chatMessages.AddLast(snap);
                while (chatMessages.Count > chatCapacity)
                    chatMessages.RemoveFirst();
            }

            Freshness.MarkRevalidated(FreshnessKeys.Chat, "chat_message");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Failed to buffer chat message");
        }
    }

    // ── Helpers ─────────────────────────────────────────────────────────────

    private bool? QueryDutyUnlock(uint contentFinderConditionId) =>
        dataManager.GetExcelSheet<ContentFinderCondition>().TryGetRow(contentFinderConditionId, out var row)
            ? IsDutyUnlocked(row)
            : false;

    /// <summary>Null for kinds of duties that the game does not track this way, such as guildhests.</summary>
    private bool? IsDutyUnlocked(ContentFinderCondition row)
    {
        if (row.Content.TryGetValue<InstanceContent>(out var instance))
            return unlockState.IsInstanceContentUnlocked(instance);
        if (row.Content.TryGetValue<PublicContent>(out var publicContent))
            return unlockState.IsPublicContentUnlocked(publicContent);
        return null;
    }

    private bool? QueryDutyCompletion(uint contentFinderConditionId)
    {
        if (!dataManager.GetExcelSheet<ContentFinderCondition>()
                .TryGetRow(contentFinderConditionId, out var row))
            return null;

        if (row.Content.Is<InstanceContent>())
            return NativeUIState.IsInstanceContentCompleted(row.Content.RowId);
        if (row.Content.Is<PublicContent>())
            return NativeUIState.IsPublicContentCompleted(row.Content.RowId);
        return null;
    }

    private static string NormalizeUnlockKind(string kind)
    {
        var k = kind.Trim().ToLowerInvariant();
        return k switch
        {
            "minion" or "minions" or "pet" => "companion",
            "companions" => "companion",
            "mounts" => "mount",
            "fashion" or "ornaments" or "fashionaccessory" or "fashion-accessory" => "ornament",
            "titles" => "title",
            "orchestrions" or "song" or "songs" or "bgm" => "orchestrion",
            "emotes" => "emote",
            _ => k,
        };
    }

    private static string? SheetName(object? value)
    {
        if (value is null)
            return null;
        var name = value.ToString();
        return string.IsNullOrWhiteSpace(name) ? null : name.Trim();
    }

    private UnlockCatalogSnapshot SearchUnlockSheet<T>(
        string kind,
        string needle,
        int limit,
        bool unlockedOnly,
        Func<T, string?> nameOf,
        Func<T, bool> isUnlocked)
        where T : struct, Lumina.Excel.IExcelRow<T>
    {
        var hits = new List<UnlockCatalogEntry>(Math.Min(limit, 64));
        foreach (var row in dataManager.GetExcelSheet<T>())
        {
            if (row.RowId == 0)
                continue;
            var name = nameOf(row);
            if (name is null)
                continue;
            if (needle.Length > 0 && name.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0)
                continue;
            if (unlockedOnly)
            {
                try
                {
                    if (!isUnlocked(row))
                        continue;
                }
                catch (Exception ex)
                {
                    log.Debug(ex, "Unlock check failed for {Kind} #{Id}", kind, row.RowId);
                    continue;
                }
            }

            hits.Add(new UnlockCatalogEntry(row.RowId, name));
            if (hits.Count >= limit)
                break;
        }

        return new UnlockCatalogSnapshot(kind, needle, unlockedOnly, null, null, hits);
    }

    private UnlockCatalogSnapshot SearchTitles(string needle, int limit, bool unlockedOnly)
    {
        string? note = null;
        bool? listLoaded = unlockState.IsTitleListLoaded;
        if (unlockedOnly && listLoaded is false)
            note = "Title list not loaded yet — open the Titles window in-game once for a complete unlocked set.";

        var hits = new List<UnlockCatalogEntry>(Math.Min(limit, 64));
        foreach (var row in dataManager.GetExcelSheet<Title>())
        {
            if (row.RowId == 0)
                continue;

            var masculine = SheetName(row.Masculine);
            var feminine = SheetName(row.Feminine);
            var name = masculine;
            if (feminine is not null && !string.Equals(masculine, feminine, StringComparison.Ordinal))
                name = string.IsNullOrEmpty(masculine) ? feminine : $"{masculine} / {feminine}";
            if (string.IsNullOrWhiteSpace(name))
                continue;

            if (needle.Length > 0
                && (masculine is null || masculine.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0)
                && (feminine is null || feminine.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0))
                continue;

            if (unlockedOnly)
            {
                try
                {
                    if (!unlockState.IsTitleUnlocked(row))
                        continue;
                }
                catch (Exception ex)
                {
                    log.Debug(ex, "IsTitleUnlocked failed for #{Id}", row.RowId);
                    continue;
                }
            }

            hits.Add(new UnlockCatalogEntry(row.RowId, name));
            if (hits.Count >= limit)
                break;
        }

        return new UnlockCatalogSnapshot("title", needle, unlockedOnly, listLoaded, note, hits);
    }

}
