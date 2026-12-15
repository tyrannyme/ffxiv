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
using Dalamud.Game.Gui.PartyFinder.Types;
using Dalamud.Game.Inventory;
using Dalamud.Game.Inventory.InventoryEventArgTypes;
using Dalamud.Game.Network.Structures;
using Dalamud.Plugin.Services;
using Dalamud.Utility;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.Event;
using FFXIVClientStructs.FFXIV.Client.System.Framework;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using FFXIVClientStructs.FFXIV.Client.UI.Info;
using FFXIVClientStructs.FFXIV.Component.GUI;
using Lumina.Excel.Sheets;
using GamepadButtons = Dalamud.Game.ClientState.GamePad.GamepadButtons;
using NativeAddonToDoList = FFXIVClientStructs.FFXIV.Client.UI.AddonToDoList;
using NativeUIState = FFXIVClientStructs.FFXIV.Client.Game.UI.UIState;

namespace AgentBridge.GameState;

/// <summary>
/// Reads the game state as plain snapshots, for the HTTP API and the main window. Keeps what the game
/// only announces once: chat, market board and Party Finder listings, and duty progress.
/// All members must be used on the framework thread.
/// </summary>
public sealed class GameStateService : IDisposable
{
    public const int DefaultChatCapacity = 100;
    public const int DefaultPartyFinderCapacity = 50;
    public const int DefaultNearbyLimit = 50;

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
        "LookingForGroup",
        "LookingForGroupDetail",
        "ItemSearchResult",
        "ItemSearch",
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
    private readonly IJobGauges jobGauges;
    private readonly IChatGui chatGui;
    private readonly IMarketBoard marketBoard;
    private readonly IPartyFinderGui partyFinderGui;
    private readonly IGameGui gameGui;
    private readonly IGameConfig gameConfig;
    private readonly IKeyState keyState;
    private readonly IGamepadState gamepadState;
    private readonly IAddonLifecycle addonLifecycle;
    private readonly IPluginLog log;
    private readonly IAddonLifecycle.AddonEventDelegate addonSetupHandler;
    private readonly IAddonLifecycle.AddonEventDelegate dutyListDrawHandler;
    private readonly IAddonLifecycle.AddonEventDelegate dutyListFinalizeHandler;

    private readonly object chatLock = new();
    private readonly LinkedList<ChatMessageSnapshot> chatMessages = new();
    private readonly int chatCapacity;

    private readonly object marketLock = new();
    private MarketOfferingsSnapshot? latestOfferings;
    private MarketHistorySnapshot? latestHistory;
    private MarketTaxRatesSnapshot? latestTaxRates;

    private readonly object pfLock = new();
    private readonly LinkedList<PartyFinderListingSnapshot> pfListings = new();
    private readonly int pfCapacity;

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
        IJobGauges jobGauges,
        IChatGui chatGui,
        IMarketBoard marketBoard,
        IPartyFinderGui partyFinderGui,
        IGameGui gameGui,
        IGameConfig gameConfig,
        IKeyState keyState,
        IGamepadState gamepadState,
        IAddonLifecycle addonLifecycle,
        IPluginLog log,
        int chatCapacity = DefaultChatCapacity,
        int partyFinderCapacity = DefaultPartyFinderCapacity)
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
        this.jobGauges = jobGauges;
        this.chatGui = chatGui;
        this.marketBoard = marketBoard;
        this.partyFinderGui = partyFinderGui;
        this.gameGui = gameGui;
        this.gameConfig = gameConfig;
        this.keyState = keyState;
        this.gamepadState = gamepadState;
        this.addonLifecycle = addonLifecycle;
        this.log = log;
        this.chatCapacity = Math.Max(1, chatCapacity);
        this.pfCapacity = Math.Max(1, partyFinderCapacity);
        addonSetupHandler = OnAddonSetup;
        dutyListDrawHandler = OnDutyListDraw;
        dutyListFinalizeHandler = OnDutyListFinalize;

        chatGui.ChatMessageUnhandled += OnChatMessage;
        chatGui.ChatMessageHandled += OnChatMessage;
        marketBoard.OfferingsReceived += OnOfferingsReceived;
        marketBoard.HistoryReceived += OnHistoryReceived;
        marketBoard.TaxRatesReceived += OnTaxRatesReceived;
        partyFinderGui.ReceiveListing += OnPartyFinderListing;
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
        marketBoard.OfferingsReceived -= OnOfferingsReceived;
        marketBoard.HistoryReceived -= OnHistoryReceived;
        marketBoard.TaxRatesReceived -= OnTaxRatesReceived;
        partyFinderGui.ReceiveListing -= OnPartyFinderListing;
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

    public FreshnessSnapshot GetFreshness() => Freshness.Snapshot();

    // ── Composite ───────────────────────────────────────────────────────────

    public GameStateSnapshot Capture(
        bool includeNearby = false,
        byte? nearbyMaxDistance = 50,
        int nearbyLimit = DefaultNearbyLimit,
        bool includeInventory = false,
        IReadOnlyList<GameInventoryType>? inventoryTypes = null)
    {
        return new GameStateSnapshot(
            CapturedAt: DateTimeOffset.UtcNow,
            Session: GetSession(),
            Player: GetPlayer(),
            Conditions: GetConditions(),
            Targets: GetTargets(),
            Party: GetParty(),
            Buddies: GetBuddies(),
            Duty: GetDuty(),
            Fates: GetFates(),
            Aetherytes: GetAetherytes(),
            JobGauge: GetJobGauge(),
            Unlocks: GetUnlockState(),
            Chat: GetChat(),
            MarketBoard: GetMarketBoard(),
            PartyFinder: GetPartyFinder(),
            GameGui: GetGameGui(),
            GameConfig: GetGameConfigSample(),
            Input: GetInput(),
            Nearby: includeNearby
                ? GetNearby(maxDistance: nearbyMaxDistance, limit: nearbyLimit)
                : null,
            Inventory: includeInventory
                ? GetInventory(inventoryTypes)
                : null);
    }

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

    public NearbySnapshot GetNearby(
        ObjectKind? kind = null,
        byte? maxDistance = 50,
        int limit = DefaultNearbyLimit,
        bool playersOnly = false)
    {
        limit = Math.Clamp(limit, 1, 500);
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

            if (kind is not null && obj.ObjectKind != kind.Value)
                continue;

            if (maxDistance is not null && obj.CurrentDistance > maxDistance.Value)
                continue;

            var mapped = ObjectMapper.Map(obj, dataManager);
            if (mapped is null)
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
            kind?.ToString() ?? (playersOnly ? "Player" : null),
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

    public IReadOnlyList<DutyUnlockSnapshot> GetDutyUnlocks(IEnumerable<uint> contentFinderConditionIds)
    {
        return contentFinderConditionIds
            .Where(id => id > 0)
            .Distinct()
            .Take(500)
            .Select(id => new DutyUnlockSnapshot(
                id,
                QueryUnlock("duty", id).Unlocked,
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

        var resetUtc = NextWeeklyResetUtc();
        var resetLocal = resetUtc.ToLocalTime().ToString("M/d H:mm", CultureInfo.InvariantCulture);
        return new CurrencySnapshot(
            balances,
            resetUtc,
            resetLocal,
            limitedId,
            limitedName);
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

    /// <summary>Filter inventory items by case-insensitive name substring (server-side).</summary>
    public InventorySnapshot FilterInventory(InventorySnapshot inv, string? nameContains)
    {
        if (string.IsNullOrWhiteSpace(nameContains))
            return inv;

        var needle = nameContains.Trim();
        var matched = inv.Items
            .Where(i =>
                (i.ItemName?.Contains(needle, StringComparison.OrdinalIgnoreCase) ?? false)
                || i.BaseItemId.ToString().Equals(needle, StringComparison.OrdinalIgnoreCase)
                || i.ItemId.ToString().Equals(needle, StringComparison.OrdinalIgnoreCase))
            .ToList();

        var containers = matched.Select(i => i.ContainerType).Distinct(StringComparer.OrdinalIgnoreCase).ToList();
        var freshness = inv.ContainerFreshness
            .Where(c => containers.Contains(c.Container, StringComparer.OrdinalIgnoreCase))
            .ToList();
        return new InventorySnapshot(containers, matched.Count, matched, freshness);
    }

    /// <summary>Main hand categories that leave the off hand free for a shield or a second tool.</summary>
    private static readonly uint[] OffhandCapableUICategories =
        [2, 6, 8, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32];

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
                if (entry.Type.IsValid)
                {
                    var m = entry.Type.Value;
                    if (grade >= 0 && grade < m.Item.Count && m.Item[grade].IsValid)
                    {
                        materiaItemId = m.Item[grade].RowId;
                        materiaName = m.Item[grade].Value.Name.ToString();
                    }
                }

                materia.Add(new EquippedMateriaSnapshot(entry.Type.RowId, (byte)grade, materiaItemId, materiaName));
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

            var uiCategory = row.ItemUICategory.IsValid ? row.ItemUICategory.RowId : 0u;
            var ilvl = row.LevelItem.IsValid ? row.LevelItem.RowId : 0u;
            if (i == 0 && !OffhandCapableUICategories.Contains(uiCategory))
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

    public AetheryteListSnapshot GetAetherytes()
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

            list.Add(new AetheryteSnapshot(
                entry.AetheryteId,
                name,
                entry.TerritoryId,
                ObjectMapper.ResolveTerritoryName(dataManager, entry.TerritoryId),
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

    public JobGaugeSnapshot GetJobGauge()
    {
        if (!clientState.IsLoggedIn || !playerState.IsLoaded || !playerState.ClassJob.IsValid)
            return new JobGaugeSnapshot(false, null, null, new Dictionary<string, string>());

        var abbr = playerState.ClassJob.Value.Abbreviation.ToString();
        var jobId = playerState.ClassJob.RowId;
        try
        {
            var gauge = TryGetGaugeForJob(jobId);
            if (gauge is null)
                return new JobGaugeSnapshot(false, abbr, null, new Dictionary<string, string>());

            var fields = new Dictionary<string, string>(StringComparer.Ordinal);
            var type = gauge.GetType();
            foreach (var prop in type.GetProperties(BindingFlags.Instance | BindingFlags.Public))
            {
                if (prop.GetIndexParameters().Length > 0)
                    continue;
                // Skip noise from base types.
                if (prop.Name is "Address" or "Struct")
                    continue;
                try
                {
                    var value = prop.GetValue(gauge);
                    fields[prop.Name] = value?.ToString() ?? "null";
                }
                catch
                {
                    fields[prop.Name] = "<error>";
                }
            }

            return new JobGaugeSnapshot(true, abbr, type.Name, fields);
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Job gauge read failed for job {Job}", jobId);
            return new JobGaugeSnapshot(false, abbr, null, new Dictionary<string, string>());
        }
    }

    public UnlockStateSnapshot GetUnlockState() =>
        new(unlockState.IsAchievementListLoaded, unlockState.IsTitleListLoaded);

    /// <summary>
    /// Query a single unlock by kind + row id. Supported kinds:
    /// achievement, action, mount, companion, emote, ornament, title, aethercurrent, adventure,
    /// aozaction, mcguffin, orchestrion and duty. Other kinds return an error text.
    /// </summary>
    public UnlockQueryResult QueryUnlock(string kind, uint rowId)
    {
        try
        {
            var k = NormalizeUnlockKind(kind);
            bool? result = k switch
            {
                "achievement" => QueryAchievement(rowId),
                "action" => QuerySheetUnlock<Lumina.Excel.Sheets.Action>(rowId, unlockState.IsActionUnlocked),
                "mount" => QuerySheetUnlock<Mount>(rowId, unlockState.IsMountUnlocked),
                "companion" => QuerySheetUnlock<Companion>(rowId, unlockState.IsCompanionUnlocked),
                "emote" => QuerySheetUnlock<Emote>(rowId, unlockState.IsEmoteUnlocked),
                "ornament" => QuerySheetUnlock<Ornament>(rowId, unlockState.IsOrnamentUnlocked),
                "title" => QuerySheetUnlock<Title>(rowId, unlockState.IsTitleUnlocked),
                "aethercurrent" => QuerySheetUnlock<AetherCurrent>(rowId, unlockState.IsAetherCurrentUnlocked),
                "adventure" => QuerySheetUnlock<Adventure>(rowId, unlockState.IsAdventureComplete),
                "aozaction" => QuerySheetUnlock<AozAction>(rowId, unlockState.IsAozActionUnlocked),
                "mcguffin" => QuerySheetUnlock<McGuffin>(rowId, unlockState.IsMcGuffinUnlocked),
                "orchestrion" => QuerySheetUnlock<Orchestrion>(rowId, unlockState.IsOrchestrionUnlocked),
                "duty" => QueryDutyUnlock(rowId),
                _ => null,
            };

            if (result is null && k is not (
                "achievement" or "action" or "mount" or "companion" or "emote" or "ornament" or "title"
                or "aethercurrent" or "adventure" or "aozaction" or "mcguffin" or "orchestrion" or "duty"))
            {
                return new UnlockQueryResult(kind, rowId, null, $"Unsupported unlock kind '{kind}'.");
            }

            return new UnlockQueryResult(k, rowId, result, null);
        }
        catch (Exception ex)
        {
            return new UnlockQueryResult(kind, rowId, null, ex.Message);
        }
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

    public MarketBoardSnapshot GetMarketBoard()
    {
        lock (marketLock)
        {
            return new MarketBoardSnapshot(latestOfferings, latestHistory, latestTaxRates);
        }
    }

    public PartyFinderBufferSnapshot GetPartyFinder()
    {
        lock (pfLock)
        {
            return new PartyFinderBufferSnapshot(pfCapacity, pfListings.Count, pfListings.ToList());
        }
    }

    public GameGuiSnapshot GetGameGui()
    {
        var hoveredItem = gameGui.HoveredItem;
        var itemId = (uint)hoveredItem;
        var action = gameGui.HoveredAction;

        return new GameGuiSnapshot(
            gameGui.GameUiHidden,
            hoveredItem,
            ObjectMapper.ResolveItemName(itemId),
            ItemUtil.IsHighQuality(itemId),
            action?.ActionId ?? 0,
            action?.BaseActionId ?? 0,
            action?.DetailKind.ToString());
    }

    public GameConfigSnapshot GetGameConfigSample()
    {
        var values = new Dictionary<string, string>(StringComparer.Ordinal);
        try
        {
            if (gameConfig.TryGet(UiConfigOption.NamePlateDispTypeSelf, out uint namePlate))
                values["UiConfig.NamePlateDispTypeSelf"] = namePlate.ToString();
            if (gameConfig.TryGet(SystemConfigOption.Gamma, out uint gamma))
                values["System.Gamma"] = gamma.ToString();
            if (gameConfig.TryGet(SystemConfigOption.MouseOpeLimit, out uint mouseOpe))
                values["System.MouseOpeLimit"] = mouseOpe.ToString();

            return new GameConfigSnapshot(true, null, values);
        }
        catch (Exception ex)
        {
            return new GameConfigSnapshot(false, ex.Message, values);
        }
    }

    /// <summary>Gamepad sticks and held buttons, and the pressed keys when asked for.</summary>
    public InputSnapshot GetInput(bool includeKeyboardScan = false)
    {
        var buttons = new List<string>();
        foreach (GamepadButtons button in Enum.GetValues<GamepadButtons>())
        {
            if (button == GamepadButtons.None)
                continue;
            try
            {
                if (gamepadState.Raw(button) > 0)
                    buttons.Add(button.ToString());
            }
            catch
            {
                // not every value is a button
            }
        }

        List<string>? keys = null;
        if (includeKeyboardScan)
        {
            keys = [];
            foreach (VirtualKey key in Enum.GetValues<VirtualKey>())
            {
                if (key is VirtualKey.NO_KEY or VirtualKey.SHIFT or VirtualKey.CONTROL or VirtualKey.MENU)
                    continue;
                try
                {
                    if (keyState[key])
                        keys.Add(key.ToString());
                }
                catch
                {
                    // not every key exists in the game's key state
                }
            }
        }

        return new InputSnapshot(
            Vec2Dto.From(gamepadState.LeftStick),
            Vec2Dto.From(gamepadState.RightStick),
            buttons,
            keys);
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
        lock (marketLock)
        {
            latestOfferings = null;
            latestHistory = null;
            latestTaxRates = null;
        }

        lock (pfLock)
            pfListings.Clear();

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
                case "LookingForGroup":
                case "LookingForGroupDetail":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.PartyFinder,
                        "Party Finder UI opened. revalidatedAt advances when listing packets are received.");
                    break;
                case "ItemSearch":
                case "ItemSearchResult":
                    Freshness.MarkUiOpened(
                        FreshnessKeys.MarketBoard,
                        "Market search UI opened. Offerings/history revalidate when the corresponding packets arrive.");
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

    private void OnOfferingsReceived(IMarketBoardCurrentOfferings offerings)
    {
        try
        {
            var listings = new List<MarketListingSnapshot>(offerings.ItemListings.Count);
            uint itemId = 0;
            foreach (var l in offerings.ItemListings)
            {
                if (itemId == 0 && l.ItemId != 0)
                    itemId = l.ItemId;
                listings.Add(new MarketListingSnapshot(
                    l.ItemId,
                    ObjectMapper.ResolveItemName(l.ItemId),
                    l.IsHq,
                    l.ItemQuantity,
                    l.PricePerUnit,
                    l.RetainerName,
                    l.ListingId));
            }

            var snap = new MarketOfferingsSnapshot(
                DateTimeOffset.UtcNow,
                itemId,
                ObjectMapper.ResolveItemName(itemId),
                listings.Count,
                listings);

            lock (marketLock)
                latestOfferings = snap;

            Freshness.MarkRevalidated(FreshnessKeys.MarketBoard, "offerings_received");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Failed to buffer market offerings");
        }
    }

    private void OnHistoryReceived(IMarketBoardHistory history)
    {
        try
        {
            var sales = new List<MarketHistoryEntrySnapshot>();
            foreach (var s in history.HistoryListings)
            {
                sales.Add(new MarketHistoryEntrySnapshot(
                    s.SalePrice,
                    s.Quantity,
                    s.IsHq,
                    s.BuyerName,
                    s.PurchaseTime));
            }

            var snap = new MarketHistorySnapshot(
                DateTimeOffset.UtcNow,
                history.ItemId,
                ObjectMapper.ResolveItemName(history.ItemId),
                sales);

            lock (marketLock)
                latestHistory = snap;

            Freshness.MarkRevalidated(FreshnessKeys.MarketBoard, "history_received");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Failed to buffer market history");
        }
    }

    private void OnTaxRatesReceived(IMarketTaxRates taxRates)
    {
        try
        {
            // One property per city.
            var map = new Dictionary<string, int>(StringComparer.Ordinal);
            foreach (var prop in taxRates.GetType().GetProperties(BindingFlags.Instance | BindingFlags.Public))
            {
                if (prop.PropertyType != typeof(int) && prop.PropertyType != typeof(uint))
                    continue;
                try
                {
                    var v = prop.GetValue(taxRates);
                    if (v is int i)
                        map[prop.Name] = i;
                    else if (v is uint u)
                        map[prop.Name] = (int)u;
                }
                catch { /* skip */ }
            }

            var snap = new MarketTaxRatesSnapshot(DateTimeOffset.UtcNow, map);
            lock (marketLock)
                latestTaxRates = snap;

            Freshness.MarkRevalidated(FreshnessKeys.MarketBoard, "tax_rates_received");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Failed to buffer market tax rates");
        }
    }

    private void OnPartyFinderListing(IPartyFinderListing listing, IPartyFinderListingEventArgs args)
    {
        try
        {
            string? dutyName = null;
            uint dutyId = 0;
            if (listing.Duty.IsValid)
            {
                dutyId = listing.Duty.RowId;
                dutyName = listing.Duty.Value.Name.ToString();
            }

            string? world = null;
            if (listing.CurrentWorld.IsValid)
                world = listing.CurrentWorld.Value.Name.ToString();

            var snap = new PartyFinderListingSnapshot(
                DateTimeOffset.UtcNow,
                listing.Name.TextValue,
                listing.Description.TextValue,
                listing.Category.ToString(),
                listing.DutyType.ToString(),
                dutyId,
                dutyName,
                world,
                listing.SlotsAvailable,
                listing.LastPatchHotfixTimestamp);

            lock (pfLock)
            {
                pfListings.AddFirst(snap);
                while (pfListings.Count > pfCapacity)
                    pfListings.RemoveLast();
            }

            Freshness.MarkRevalidated(FreshnessKeys.PartyFinder, "listing_received");
        }
        catch (Exception ex)
        {
            log.Debug(ex, "Failed to buffer party finder listing");
        }
    }

    // ── Helpers ─────────────────────────────────────────────────────────────

    private bool? QueryAchievement(uint rowId)
    {
        if (!unlockState.IsAchievementListLoaded)
            return null;
        if (!dataManager.GetExcelSheet<Achievement>().TryGetRow(rowId, out var row))
            return false;
        return unlockState.IsAchievementComplete(row);
    }

    private bool? QuerySheetUnlock<T>(uint rowId, Func<T, bool> predicate)
        where T : struct, Lumina.Excel.IExcelRow<T>
    {
        if (!dataManager.GetExcelSheet<T>().TryGetRow(rowId, out var row))
            return false;
        return predicate(row);
    }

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

    private JobGaugeBase? TryGetGaugeForJob(uint classJobId) =>
        classJobId switch
        {
            19 => jobGauges.Get<PLDGauge>(),
            20 => jobGauges.Get<MNKGauge>(),
            21 => jobGauges.Get<WARGauge>(),
            22 => jobGauges.Get<DRGGauge>(),
            23 => jobGauges.Get<BRDGauge>(),
            24 => jobGauges.Get<WHMGauge>(),
            25 => jobGauges.Get<BLMGauge>(),
            27 => jobGauges.Get<SMNGauge>(),
            28 => jobGauges.Get<SCHGauge>(),
            30 => jobGauges.Get<NINGauge>(),
            31 => jobGauges.Get<MCHGauge>(),
            32 => jobGauges.Get<DRKGauge>(),
            33 => jobGauges.Get<ASTGauge>(),
            34 => jobGauges.Get<SAMGauge>(),
            35 => jobGauges.Get<RDMGauge>(),
            37 => jobGauges.Get<GNBGauge>(),
            38 => jobGauges.Get<DNCGauge>(),
            39 => jobGauges.Get<RPRGauge>(),
            40 => jobGauges.Get<SGEGauge>(),
            41 => jobGauges.Get<VPRGauge>(),
            42 => jobGauges.Get<PCTGauge>(),
            _ => null,
        };
}
