using System;
using System.Collections.Generic;
using System.Numerics;

namespace AgentBridge.GameState;

/// <summary>JSON-friendly 3D vector (world coordinates, yalms).</summary>
public readonly record struct Vec3Dto(float X, float Y, float Z)
{
    public static Vec3Dto From(Vector3 v) => new(v.X, v.Y, v.Z);

    public override string ToString() => $"({X:F1}, {Y:F1}, {Z:F1})";
}

/// <summary>JSON-friendly 2D vector.</summary>
public readonly record struct Vec2Dto(float X, float Y)
{
    public static Vec2Dto From(Vector2 v) => new(v.X, v.Y);

    public override string ToString() => $"({X:F1}, {Y:F1})";
}

/// <summary>Named game row reference (id + resolved display name).</summary>
public readonly record struct NamedId(uint Id, string? Name)
{
    public static NamedId Empty => new(0, null);

    public bool IsEmpty => Id == 0;

    public override string ToString() =>
        string.IsNullOrEmpty(Name) ? Id.ToString() : $"{Name} ({Id})";
}

// ── Session / player ────────────────────────────────────────────────────────

public sealed record SessionSnapshot(
    bool IsLoggedIn,
    string ClientLanguage,
    uint TerritoryId,
    string? TerritoryName,
    uint MapId,
    uint Instance,
    bool IsPvP,
    bool IsPvPExcludingDen,
    bool IsGPosing,
    bool IsClientIdle,
    string? IdleBlockingCondition);

public sealed record PlayerSnapshot(
    bool IsLoaded,
    bool HasGameObject,
    string? Name,
    uint EntityId,
    ulong ContentId,
    NamedId CurrentWorld,
    NamedId HomeWorld,
    NamedId ClassJob,
    string? ClassJobAbbreviation,
    short Level,
    bool IsLevelSynced,
    short EffectiveLevel,
    string? Sex,
    NamedId Race,
    NamedId Tribe,
    NamedId GrandCompany,
    NamedId GuardianDeity,
    byte BirthMonth,
    byte BirthDay,
    NamedId HomeAetheryte,
    IReadOnlyList<NamedId> FavoriteAetherytes,
    NamedId FreeAetheryte,
    uint BaseRestedExperience,
    int PlayerCommendations,
    byte DeliveryLevel,
    bool IsMentor,
    bool IsBattleMentor,
    bool IsTradeMentor,
    bool IsNovice,
    bool IsReturner,
    int BaseStrength,
    int BaseDexterity,
    int BaseVitality,
    int BaseIntelligence,
    int BaseMind,
    int BasePiety,
    // Live body (object table)
    Vec3Dto? Position,
    float? Rotation,
    uint? CurrentHp,
    uint? MaxHp,
    uint? CurrentMp,
    uint? MaxMp,
    uint? CurrentGp,
    uint? MaxGp,
    uint? CurrentCp,
    uint? MaxCp,
    byte? ShieldPercentage,
    bool? IsDead,
    bool? IsTargetable,
    ulong? TargetObjectId,
    bool? IsCasting,
    uint? CastActionId,
    float? CurrentCastTime,
    float? TotalCastTime,
    IReadOnlyList<StatusSnapshot> Statuses,
    string? CompanyTag,
    NamedId? OnlineStatus,
    string? StatusFlags,
    NamedId? Mount,
    NamedId? Minion);

public sealed record StatusSnapshot(
    uint StatusId,
    string? Name,
    ushort Param,
    float RemainingTime,
    uint SourceId);

// ── Conditions / targets / objects ──────────────────────────────────────────

public sealed record ConditionSnapshot(
    IReadOnlyList<string> ActiveFlags,
    int ActiveCount,
    int MaxEntries);

public sealed record TargetSnapshot(
    ObjectSnapshot? Target,
    ObjectSnapshot? SoftTarget,
    ObjectSnapshot? FocusTarget,
    ObjectSnapshot? MouseOverTarget,
    ObjectSnapshot? PreviousTarget,
    ObjectSnapshot? GPoseTarget);

public sealed record ObjectSnapshot(
    string Name,
    uint? NameId,
    ulong GameObjectId,
    uint EntityId,
    uint BaseId,
    uint OwnerId,
    ushort ObjectIndex,
    string ObjectKind,
    byte SubKind,
    byte CurrentDistance,
    bool IsDead,
    bool IsTargetable,
    Vec3Dto Position,
    float Rotation,
    float HitboxRadius,
    ulong TargetObjectId,
    // Character fields (null when not a character)
    uint? CurrentHp,
    uint? MaxHp,
    uint? CurrentMp,
    uint? MaxMp,
    NamedId? ClassJob,
    string? ClassJobAbbreviation,
    byte? Level,
    byte? ShieldPercentage,
    // BattleChara
    bool? IsCasting,
    bool? IsCastInterruptible,
    uint? CastActionId,
    float? CurrentCastTime,
    float? TotalCastTime,
    IReadOnlyList<StatusSnapshot>? Statuses,
    // Character extras
    string? CompanyTag,
    NamedId? OnlineStatus,
    string? StatusFlags,
    NamedId? Mount,
    NamedId? Minion,
    // PlayerCharacter
    NamedId? CurrentWorld,
    NamedId? HomeWorld);

// ── Appearance / examine (other players) ────────────────────────────────────

public sealed record EquipmentSlotAppearance(
    string Slot,
    ushort ModelId,
    byte Variant,
    byte Stain0,
    byte Stain1,
    uint? ItemId,
    string? ItemName,
    bool Ambiguous,
    int MatchCount,
    IReadOnlyList<NamedId>? Candidates);

public sealed record WeaponAppearance(
    string Slot,
    ushort ModelId,
    ushort Type,
    ushort Variant,
    byte Stain0,
    byte Stain1,
    uint? ItemId,
    string? ItemName,
    bool Ambiguous,
    int MatchCount,
    IReadOnlyList<NamedId>? Candidates);

public sealed record AppearanceSnapshot(
    bool Found,
    ObjectSnapshot? Subject,
    IReadOnlyList<byte> Customize,
    IReadOnlyDictionary<string, byte> CustomizeNamed,
    string? CompanyTag,
    NamedId? OnlineStatus,
    string? StatusFlags,
    NamedId? Mount,
    NamedId? Minion,
    IReadOnlyList<EquipmentSlotAppearance> Equipment,
    IReadOnlyList<WeaponAppearance> Weapons,
    string Note);

public sealed record ExamineSlotSnapshot(
    int SlotIndex,
    string SlotName,
    uint ItemId,
    string? ItemName,
    uint GlamourId,
    string? GlamourName,
    uint VisibleItemId,
    string? VisibleItemName,
    bool IsHq,
    byte Stain0,
    byte Stain1,
    int Quantity);

public sealed record ExamineSnapshot(
    bool HasData,
    uint? SubjectEntityId,
    string? SubjectName,
    ObjectSnapshot? Subject,
    DateTimeOffset? CapturedAt,
    IReadOnlyList<ExamineSlotSnapshot> Slots,
    string Note);

// ── Own equipment (EquippedItems container) ─────────────────────────────────

public sealed record EquippedMateriaSnapshot(
    uint MateriaId,
    byte Grade,
    uint ItemId,
    string? ItemName);

public sealed record EquippedSlotSnapshot(
    int SlotIndex,
    string SlotName,
    uint ItemId,
    uint BaseItemId,
    string? ItemName,
    int ItemLevel,
    bool IsHq,
    uint GlamourId,
    string? GlamourName,
    byte Stain0,
    byte Stain1,
    string? Stain0Name,
    string? Stain1Name,
    int ConditionPercent,
    int SpiritbondPercent,
    IReadOnlyList<EquippedMateriaSnapshot> Materia);

public sealed record EquipmentSnapshot(
    bool IsLoaded,
    short AverageItemLevel,
    int EquippedCount,
    IReadOnlyList<EquippedSlotSnapshot> Slots,
    IReadOnlyList<string> EmptySlots);

public sealed record NearbySnapshot(
    /// <summary>Objects considered from the object table (full walk).</summary>
    int TotalScanned,
    /// <summary>Objects matching filters before applying limit.</summary>
    int Matched,
    /// <summary>Objects returned after distance sort + limit.</summary>
    int Returned,
    byte? MaxDistance,
    string? KindFilter,
    IReadOnlyList<ObjectSnapshot> Objects);

public sealed record ObjectLookupResult(
    bool Found,
    uint EntityId,
    ObjectSnapshot? Object);

// ── Party / buddies ─────────────────────────────────────────────────────────

public sealed record PartyMemberSnapshot(
    string Name,
    uint EntityId,
    ulong ContentId,
    NamedId ClassJob,
    string? ClassJobAbbreviation,
    byte Level,
    uint CurrentHp,
    uint MaxHp,
    ushort CurrentMp,
    ushort MaxMp,
    NamedId World,
    NamedId Territory,
    Vec3Dto Position,
    bool IsLeader,
    bool HasGameObject);

public sealed record PartySnapshot(
    int Length,
    long PartyId,
    uint PartyLeaderIndex,
    bool IsAlliance,
    IReadOnlyList<PartyMemberSnapshot> Members);

public sealed record BuddyMemberSnapshot(
    uint EntityId,
    uint DataId,
    uint CurrentHp,
    uint MaxHp,
    string? Name,
    bool HasGameObject);

public sealed record BuddySnapshot(
    int Length,
    BuddyMemberSnapshot? Companion,
    BuddyMemberSnapshot? Pet,
    IReadOnlyList<BuddyMemberSnapshot> BattleBuddies);

// ── Duty / FATEs ────────────────────────────────────────────────────────────

public sealed record DutySnapshot(
    bool IsDutyStarted,
    uint ContentFinderConditionId,
    string? ContentFinderConditionName,
    string? RunId,
    DateTimeOffset? EnteredAt,
    bool IsCompleted,
    float? TimeRemainingSeconds,
    IReadOnlyList<DutyObjectiveSnapshot> Objectives);

public sealed record DutyObjectiveSnapshot(
    string Text,
    int? Current,
    int? Required,
    bool IsCompleted);

public sealed record DutyUnlockSnapshot(
    uint ContentFinderConditionId,
    bool? Unlocked,
    bool? Completed);

public sealed record FateSnapshot(
    ushort FateId,
    string Name,
    string Objective,
    string State,
    byte Progress,
    byte Level,
    byte MaxLevel,
    long TimeRemaining,
    int Duration,
    int StartTimeEpoch,
    bool HasBonus,
    byte HandInCount,
    Vec3Dto Position,
    float Radius);

// ── Inventory / aetherytes ──────────────────────────────────────────────────

public sealed record InventoryItemSnapshot(
    string ContainerType,
    uint Slot,
    uint ItemId,
    uint BaseItemId,
    string? ItemName,
    int Quantity,
    bool IsHq,
    bool IsCollectable,
    uint SpiritbondOrCollectability,
    uint Condition,
    ulong CrafterContentId);

public sealed record InventorySnapshot(
    IReadOnlyList<string> Containers,
    int ItemCount,
    IReadOnlyList<InventoryItemSnapshot> Items,
    IReadOnlyList<ContainerFreshness> ContainerFreshness);

public sealed record CurrencyBalanceSnapshot(
    uint ItemId,
    string? Name,
    int Quantity,
    int? Capacity,
    int? WeeklyCount,
    int? WeeklyCap,
    string Container);

public sealed record CurrencySnapshot(
    IReadOnlyList<CurrencyBalanceSnapshot> Balances,
    DateTimeOffset? WeeklyResetAtUtc,
    string? WeeklyResetLocal,
    uint? LimitedTomestoneItemId,
    string? LimitedTomestoneName);

public sealed record SocialMemberSnapshot(
    ulong ContentId,
    string Name,
    NamedId CurrentWorld,
    NamedId HomeWorld,
    NamedId Location,
    string OnlineStatus,
    bool IsOnline,
    byte JobId,
    string? JobAbbreviation);

public sealed record SocialRosterSnapshot(
    string Kind,
    bool Loaded,
    int TotalCount,
    IReadOnlyList<SocialMemberSnapshot> Members,
    string Note);

public sealed record AetheryteSnapshot(
    uint AetheryteId,
    string? Name,
    uint TerritoryId,
    string? TerritoryName,
    byte SubIndex,
    byte Ward,
    byte Plot,
    uint GilCost,
    bool IsFavourite,
    bool IsSharedHouse,
    bool IsApartment);

public sealed record AetheryteListSnapshot(
    int Count,
    IReadOnlyList<AetheryteSnapshot> Aetherytes);

// ── Job gauge / unlocks ─────────────────────────────────────────────────────

public sealed record JobGaugeSnapshot(
    bool Available,
    string? JobAbbreviation,
    string? GaugeType,
    IReadOnlyDictionary<string, string> Fields);

public sealed record UnlockStateSnapshot(
    bool IsAchievementListLoaded,
    bool IsTitleListLoaded);

public sealed record UnlockQueryResult(
    string Kind,
    uint RowId,
    bool? Unlocked,
    string? Error);

public sealed record UnlockCatalogEntry(uint Id, string Name);

public sealed record UnlockCatalogSnapshot(
    string Kind,
    string Query,
    bool UnlockedOnly,
    bool? TitleListLoaded,
    string? Note,
    IReadOnlyList<UnlockCatalogEntry> Items);

public sealed record EnvironmentSnapshot(
    long EorzeaUnixSeconds,
    int Hour,
    int Minute,
    string TimeOfDay,
    byte WeatherId,
    string? WeatherName,
    bool WeatherForced);

// ── Event-buffered: chat / market / party finder ────────────────────────────

public sealed record ChatMessageSnapshot(
    DateTimeOffset ReceivedAt,
    string Type,
    string Sender,
    string Message,
    int GameTimestamp,
    bool IsHandled);

public sealed record ChatBufferSnapshot(
    int Capacity,
    int Count,
    uint LastLinkedItemId,
    IReadOnlyList<ChatMessageSnapshot> Messages);

public sealed record MarketListingSnapshot(
    uint ItemId,
    string? ItemName,
    bool IsHq,
    uint Quantity,
    uint PricePerUnit,
    string RetainerName,
    ulong ListingId);

public sealed record MarketOfferingsSnapshot(
    DateTimeOffset ReceivedAt,
    uint ItemId,
    string? ItemName,
    int ListingCount,
    IReadOnlyList<MarketListingSnapshot> Listings);

public sealed record MarketHistoryEntrySnapshot(
    uint PricePerUnit,
    uint Quantity,
    bool IsHq,
    string BuyerName,
    DateTime PurchaseTime);

public sealed record MarketHistorySnapshot(
    DateTimeOffset ReceivedAt,
    uint ItemId,
    string? ItemName,
    IReadOnlyList<MarketHistoryEntrySnapshot> Sales);

public sealed record MarketTaxRatesSnapshot(
    DateTimeOffset ReceivedAt,
    IReadOnlyDictionary<string, int> CityTaxRates);

public sealed record MarketBoardSnapshot(
    MarketOfferingsSnapshot? LatestOfferings,
    MarketHistorySnapshot? LatestHistory,
    MarketTaxRatesSnapshot? LatestTaxRates);

public sealed record PartyFinderListingSnapshot(
    DateTimeOffset ReceivedAt,
    string Name,
    string Description,
    string Category,
    string DutyType,
    uint DutyId,
    string? DutyName,
    string? CurrentWorld,
    byte SlotsAvailable,
    int LastPatchHotfixTimestamp);

public sealed record PartyFinderBufferSnapshot(
    int Capacity,
    int Count,
    IReadOnlyList<PartyFinderListingSnapshot> Listings);

// ── GUI / config / input ────────────────────────────────────────────────────

public sealed record GameGuiSnapshot(
    bool GameUiHidden,
    ulong HoveredItemId,
    string? HoveredItemName,
    bool HoveredItemIsHq,
    uint HoveredActionId,
    uint HoveredActionBaseId,
    string? HoveredActionKind);

public sealed record GameConfigSnapshot(
    bool Available,
    string? Error,
    IReadOnlyDictionary<string, string> SampleValues);

/// <summary><see cref="PressedKeys"/> is null when the keyboard was not read.</summary>
public sealed record InputSnapshot(
    Vec2Dto LeftStick,
    Vec2Dto RightStick,
    IReadOnlyList<string> PressedGamepadButtons,
    IReadOnlyList<string>? PressedKeys);

// ── Composite ───────────────────────────────────────────────────────────────

/// <summary>
/// Everything at once. Nearby objects and the inventory are only included on request.
/// </summary>
public sealed record GameStateSnapshot(
    DateTimeOffset CapturedAt,
    SessionSnapshot Session,
    PlayerSnapshot Player,
    ConditionSnapshot Conditions,
    TargetSnapshot Targets,
    PartySnapshot Party,
    BuddySnapshot Buddies,
    DutySnapshot Duty,
    IReadOnlyList<FateSnapshot> Fates,
    AetheryteListSnapshot Aetherytes,
    JobGaugeSnapshot JobGauge,
    UnlockStateSnapshot Unlocks,
    ChatBufferSnapshot Chat,
    MarketBoardSnapshot MarketBoard,
    PartyFinderBufferSnapshot PartyFinder,
    GameGuiSnapshot GameGui,
    GameConfigSnapshot GameConfig,
    InputSnapshot Input,
    NearbySnapshot? Nearby = null,
    InventorySnapshot? Inventory = null);
