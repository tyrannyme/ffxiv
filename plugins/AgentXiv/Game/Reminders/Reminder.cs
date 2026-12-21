using System;

namespace AgentXiv.Game.Reminders;

/// <summary>What the player waits for. A time, an event, a weather, a catch and a boat are worked out ahead. The rest is up to the running game.</summary>
public enum ReminderKind { Time, Event, Weather, Catch, Boat, Retainers, Voyages, Squadron, Items, Level }

/// <summary>Something the player asked to be told about.</summary>
/// <param name="Name">What it is called on the page.</param>
/// <param name="Icon">The number of its icon in the game, or 0.</param>
/// <param name="Thing">The number of the item, the job, the zone of a weather, or the region whose drawing it is.</param>
/// <param name="Words">The time on the player's clock, the name of the event or the weather, what the boat has to stop at, or whose venture it is.</param>
/// <param name="Amount">How many items, or which level.</param>
/// <param name="MinutesBefore">How long before it they want to hear about it.</param>
/// <param name="EveryTime">They want to hear about the next ones too.</param>
/// <param name="Character">Whose it is, when it is about a character: the game's number for them.</param>
/// <param name="Next">When it is next. Null while that isn't known.</param>
/// <param name="ToldAt">When they were last told.</param>
/// <param name="Told">What they were told then.</param>
public sealed record Reminder(
    string Id, ReminderKind Kind, string Name, uint Icon, uint Thing, string Words, long Amount, int MinutesBefore, bool EveryTime, ulong? Character,
    Window? Next, DateTimeOffset? ToldAt = null, string? Told = null)
{
    /// <summary>There is nothing left to wait for.</summary>
    public bool IsOver => ToldAt is not null && !EveryTime;
}
