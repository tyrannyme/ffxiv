using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game;

/// <summary>
/// What happens at fixed times that the game's files don't have. Each repeats from its first time on, in UTC, so
/// daylight saving changes nothing. Checked on 2026-12-15 on the two pages next to each. Destructoid,
/// Icy Veins and MMOGAH only open in a browser, so of those it was the search result.
/// </summary>
public static class FixedTimes
{
    private const string Lodestone = "https://na.finalfantasyxiv.com/lodestone/playguide/contentsguide/goldsaucer";
    private const string Wiki = "https://ffxiv.consolegameswiki.com/wiki";
    private const string Timers = $"{Wiki}/Timers";
    private const string Resets = "https://www.inverse.com/gaming/final-fantasy-14-ffxiv-weekly-daily-reset-time-endwalker";

    /// <param name="Lasts">For something that is open for a while instead of happening at once.</param>
    /// <param name="OnRequest">Not in the note that comes with every message, because few questions need it.</param>
    public sealed record FixedTime(
        string Name, string What, DateTimeOffset First, TimeSpan Every, string Source, string SecondSource, TimeSpan Lasts = default, bool OnRequest = false)
    {
        public DateTimeOffset NextAfter(DateTimeOffset now) => LastBefore(now) + Every;

        /// <summary>When it closes, or null when it isn't open.</summary>
        public DateTimeOffset? OpenUntil(DateTimeOffset now) => LastBefore(now) + Lasts is var end && end > now ? end : null;

        private DateTimeOffset LastBefore(DateTimeOffset now) => First + Every * ((now - First).Ticks / Every.Ticks);
    }

    private static readonly TimeSpan Day = TimeSpan.FromDays(1);
    private static readonly TimeSpan Week = TimeSpan.FromDays(7);

    public static readonly FixedTime DailyReset = new("Daily reset", "Duty Roulette bonuses, Allied Society quests, Mini Cactpot tickets", At(1, 15), Day, Timers, Resets);

    public static readonly FixedTime WeeklyReset = new("Weekly reset", "weekly tomestone cap, raid loot, Custom Deliveries, Challenge Log, new Fashion Report theme", At(2, 8), Week, Timers, Resets);

    public static readonly FixedTime Leves = new("Levequest allowances", "3 more", At(1, 0), TimeSpan.FromHours(12), Timers,
        "https://www.destructoid.com/ffxiv-reset-timer-explained-when-does-the-daily-and-weekly-reset-happen/");

    public static readonly FixedTime Boats = new("Ocean fishing boarding", "", At(1, 0), TimeSpan.FromHours(2), $"{Wiki}/Ocean_Fishing",
        "https://www.gladiatorboost.com/tools/ffxiv-ocean-fishing-schedule", TimeSpan.FromMinutes(15), OnRequest: true);

    public static readonly IReadOnlyList<FixedTime> All =
    [
        DailyReset,
        new("Grand Company reset", "supply and provisioning missions, squadron training", At(1, 20), Day, Timers, Resets),
        Leves,
        WeeklyReset,
        new("Fashion Report judging", "the theme is out from the weekly reset on", At(5, 8), Week,
            $"{Lodestone}/fashionreport/", $"{Wiki}/Fashion_Report", TimeSpan.FromDays(4)),
        Boats,
        // Which GATE it is differs between sources, so it isn't said.
        new("Next GATE at the Gold Saucer", "", At(1, 0), TimeSpan.FromMinutes(20), $"{Wiki}/GATE",
            "https://www.icy-veins.com/ffxiv/gold-saucer-hub", OnRequest: true),
        new("Cosmic Exploration daily reset", "daily successes", At(1, 9), Day, $"{Wiki}/Stellar_Successes", "https://www.mmogah.com/ffxiv/timers", OnRequest: true),
        // Some articles count four days for the entry period and are a day off after that. The Lodestone says five, and then four for the results.
        new("Housing lottery entry period", "results come when it closes; maintenance can move it, and Timers in the game shows it", At(1, 15), TimeSpan.FromDays(9),
            "https://na.finalfantasyxiv.com/lodestone/playguide/contentsguide/housing_land/", "https://eorzea-weather.com/en/housing", TimeSpan.FromDays(5), OnRequest: true),
    ];

    /// <summary>The drawing of the Jumbo Cactpot, by the number of the region in the game's WorldDCGroupType sheet.</summary>
    public static FixedTime? FindJumboCactpot(uint? region) => region switch
    {
        1 => Drawing(At(6, 12)),
        2 => Drawing(At(7, 2)),
        3 => Drawing(At(6, 19)),
        4 => Drawing(At(6, 9)),
        _ => null,
    };

    private static FixedTime Drawing(DateTimeOffset first) => new("Jumbo Cactpot drawing", "", first, Week, $"{Lodestone}/cactpot/", $"{Wiki}/Jumbo_Cactpot");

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
