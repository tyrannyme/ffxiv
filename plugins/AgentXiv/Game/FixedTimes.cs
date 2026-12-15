using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game;

/// <summary>
/// What happens at fixed times that the game doesn't give in numbers. Each repeats from its first time on, in UTC, so
/// daylight saving changes nothing. The game says most of them in its texts, with the hour in Japan and the weekday in a
/// macro: "DevHost find &lt;sqpack folder&gt; all 'setresettime'" prints them. All were compared on 2026-12-15, for patch 7.58.
/// </summary>
public static class FixedTimes
{
    private const string Wiki = "https://ffxiv.consolegameswiki.com/wiki";

    /// <param name="Source">The sheet and row of the game's text, or two sources that don't copy each other.</param>
    /// <param name="Lasts">For something that is open for a while instead of happening at once.</param>
    /// <param name="OnRequest">Not in the note that comes with every message, because few questions need it.</param>
    public sealed record FixedTime(
        string Name, string What, DateTimeOffset First, TimeSpan Every, string Source, TimeSpan Lasts = default, bool OnRequest = false)
    {
        public DateTimeOffset NextAfter(DateTimeOffset now) => LastBefore(now) + Every;

        /// <summary>When it closes, or null when it isn't open.</summary>
        public DateTimeOffset? OpenUntil(DateTimeOffset now) => LastBefore(now) + Lasts is var end && end > now ? end : null;

        private DateTimeOffset LastBefore(DateTimeOffset now) => First + Every * ((now - First).Ticks / Every.Ticks);
    }

    private static readonly TimeSpan Day = TimeSpan.FromDays(1);
    private static readonly TimeSpan Week = TimeSpan.FromDays(7);

    public static readonly FixedTime DailyReset = new("Daily reset", "Duty Roulette bonuses, Allied Society quests, mark bills, Mini Cactpot tickets", At(1, 15), Day,
        "ContentRoulette 1, HowToPage 1441 and 1792, ComDefMobOfficer_00180 11, CmnGscDailyLotDescription_00226 2");

    public static readonly FixedTime WeeklyReset = new(
        "Weekly reset", "weekly tomestone cap, loot of raids that still limit it, Custom Deliveries, Wondrous Tails, elite mark bills, Challenge Log, squadron missions, new Fashion Report theme",
        At(2, 8), Week, "HowToPage 1382, DescriptionString 1643, CmnCntWeeklyBingo_00372 23, ComDefMobOfficer_00180 21, MainCommand 60, ComArmGcArmyOfficer_00342 57, CtsFckAttendant_00454 9");

    public static readonly FixedTime Leves = new("Levequest allowances", "3 more", At(1, 0), TimeSpan.FromHours(12), $"HowToPage 501 for the 12 hours, {Wiki}/Timers and github.com/MidoriKami/DailyDuty for when");

    public static readonly FixedTime Boats = new("Ocean fishing boarding", "", At(1, 0), TimeSpan.FromHours(2),
        "DescriptionString 320 for the length, github.com/priestkos/ocean-fishing and github.com/Ottermandias/GatherBuddy for when", TimeSpan.FromMinutes(15), OnRequest: true);

    public static readonly IReadOnlyList<FixedTime> All =
    [
        DailyReset,
        new("Grand Company reset", "supply and provisioning missions, squadron training", At(1, 20), Day, "ComArmGcArmyOfficer_00342 72 for the training, DailyDuty and the wiki's Timers for the missions"),
        Leves,
        WeeklyReset,
        new("Fashion Report judging", "the theme is out from the weekly reset on", At(5, 8), Week, "CtsFckAttendant_00454 10", TimeSpan.FromDays(4)),
        Boats,
        Gate(0, "Cliffhanger, Leap of Faith or Air Force One"),
        Gate(20, "The Slice Is Right, Any Way the Wind Blows or Air Force One"),
        Gate(40, "Leap of Faith, The Slice Is Right or Air Force One"),
        new("Cosmic Exploration daily reset", "daily successes", At(1, 9), Day, "DescriptionString 1361", OnRequest: true),
        new("Housing lottery entry period", "results come when it closes; maintenance can move it, and Timers in the game shows it", At(1, 15), TimeSpan.FromDays(9),
            "DescriptionString 553 for the five and four days, https://eorzea-weather.com/en/housing for when", TimeSpan.FromDays(5), OnRequest: true),
    ];

    /// <summary>Which of the three it is, is chance.</summary>
    private static FixedTime Gate(int minute, string which) => new(
        "GATE at the Gold Saucer", $"one of {which}", At(1, 0).AddMinutes(minute), TimeSpan.FromHours(1), "CmnGscEstablishmentGuidance_00241 36 to 38, and the notes of patch 7.4 for the minutes", OnRequest: true);

    /// <summary>The drawing of the Jumbo Cactpot, by the number of the region in the game's WorldDCGroupType sheet.</summary>
    public static FixedTime? FindJumboCactpot(uint? region) => region switch
    {
        1 => Drawing(At(6, 12)),
        2 or 7 => Drawing(At(7, 2)),
        3 => Drawing(At(6, 19)),
        4 => Drawing(At(6, 9)),
        _ => null,
    };

    private static FixedTime Drawing(DateTimeOffset first) => new("Jumbo Cactpot drawing", "", first, Week, "Addon 9280, which has all regions");

    /// <summary>A time in the first week of 2024, which started on a Monday.</summary>
    private static DateTimeOffset At(int day, int hour) => new(2024, 1, day, hour, 0, 0, TimeSpan.Zero);

    /// <summary>The next time of each, a line for each.</summary>
    /// <param name="from">The moment to start at, when that isn't now.</param>
    public static IEnumerable<string> Describe(PlayerClock clock, uint? region, DateTimeOffset now, bool all = false, DateTimeOffset? from = null) => All
        .Where(time => all || !time.OnRequest)
        .Append(FindJumboCactpot(region)).OfType<FixedTime>()
        .OrderBy(time => time.NextAfter(from ?? now))
        .Select(time =>
        {
            var open = time.OpenUntil(from ?? now) is { } end ? $"open{(from is null ? " now" : "")}, until {clock.Describe(end, now)}; then again " : time.Lasts > TimeSpan.Zero ? "closed, opens " : "";
            return $"- {time.Name}: {open}{clock.Describe(time.NextAfter(from ?? now), now)}{(time.What.Length > 0 ? $" ({time.What})" : "")}";
        });
}
