using System;
using System.Collections.Generic;

namespace AgentBridge.Events;

/// <summary>Event kinds as stored in the log and accepted by <c>/v1/events?kinds=</c>.</summary>
public static class GameEventKinds
{
    public const string ZoneChange = "zone_change";
    public const string TargetChange = "target_change";
    public const string CurrencyIn = "currency_in";
    public const string CurrencyOut = "currency_out";
    public const string Emote = "emote";
    public const string EmotedAt = "emoted_at";
    public const string QuestComplete = "quest_complete";
    public const string QuestAdvance = "quest_advance";
    public const string JobChange = "job_change";
    public const string DutyStart = "duty_start";
    public const string DutyComplete = "duty_complete";
    public const string MinionChange = "minion_change";
    public const string TravelStart = "travel_start";
    public const string TravelFinish = "travel_finish";
    public const string Countdown = "countdown";
    public const string PetSummon = "pet_summon";
    public const string WeatherChange = "weather_change";
    public const string EquipmentChange = "equipment_change";
    public const string GlamourPlate = "glamour_plate";
    public const string FcLogin = "fc_login";
    public const string FcLogout = "fc_logout";
    public const string Trade = "trade";
    public const string MarketBuy = "market_buy";
    public const string MailIn = "mail_in";
    public const string MailOut = "mail_out";
    public const string InventoryMove = "inventory_move";
}

public sealed record GameEventRecord(
    long Id,
    DateTimeOffset At,
    string Kind,
    string Summary,
    IReadOnlyDictionary<string, string>? Facts = null);

public sealed record GameEventQueryResult(
    int Capacity,
    int TotalStored,
    int Returned,
    long? SinceId,
    IReadOnlyList<GameEventRecord> Events);
