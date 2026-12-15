using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game;

/// <summary>
/// What happens at fixed times that the game's files don't have. Each repeats from its first time on, in UTC, so
/// daylight saving changes nothing. Checked on 2026-12-15 on the page next to each.
/// </summary>
public static class FixedTimes
{
    private const string Lodestone = "https://na.finalfantasyxiv.com/lodestone/playguide/contentsguide/goldsaucer";
    private const string Wiki = "https://ffxiv.consolegameswiki.com/wiki/Timers";

    /// <param name="Lasts">For something that is open for a while instead of happening at once.</param>
    public sealed record FixedTime(string Name, string What, DateTimeOffset First, TimeSpan Every, string Source, TimeSpan Lasts = default)
    {
        public DateTimeOffset NextAfter(DateTimeOffset now) => LastBefore(now) + Every;

        /// <summary>When it closes, or null when it isn't open.</summary>
        public DateTimeOffset? OpenUntil(DateTimeOffset now) => LastBefore(now) + Lasts is var end && end > now ? end : null;

        private DateTimeOffset LastBefore(DateTimeOffset now) => First + Every * ((now - First).Ticks / Every.Ticks);
    }

    private static readonly TimeSpan Day = TimeSpan.FromDays(1);
    private static readonly TimeSpan Week = TimeSpan.FromDays(7);

    public static readonly IReadOnlyList<FixedTime> All =
    [
        new("Daily reset", "Duty Roulette bonuses, Allied Society quests, Mini Cactpot tickets", At(1, 15), Day, Wiki),
        new("Grand Company reset", "supply and provisioning missions, squadron training", At(1, 20), Day, Wiki),
        new("Levequest allowances", "3 more", At(1, 0), TimeSpan.FromHours(12), Wiki),
        new("Weekly reset", "weekly tomestone cap, raid loot, Custom Deliveries, Challenge Log, new Fashion Report theme", At(2, 8), Week, Wiki),
        new("Fashion Report judging", "the theme is out from the weekly reset on", At(5, 8), Week, $"{Lodestone}/fashionreport/", TimeSpan.FromDays(4)),
        new("Ocean fishing boarding", "", At(1, 0), TimeSpan.FromHours(2), "https://ffxiv.consolegameswiki.com/wiki/Ocean_Fishing", TimeSpan.FromMinutes(15)),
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

    private static FixedTime Drawing(DateTimeOffset first) => new("Jumbo Cactpot drawing", "", first, Week, $"{Lodestone}/cactpot/");

    /// <summary>A time in the first week of 2024, which started on a Monday.</summary>
    private static DateTimeOffset At(int day, int hour) => new(2024, 1, day, hour, 0, 0, TimeSpan.Zero);

    /// <summary>The next time of each, a line for each.</summary>
    public static IEnumerable<string> Describe(PlayerClock clock, uint? region, DateTimeOffset now) => All
        .Append(FindJumboCactpot(region)).OfType<FixedTime>()
        .OrderBy(time => time.NextAfter(now))
        .Select(time =>
        {
            var open = time.OpenUntil(now) is { } end ? $"open now, until {clock.Describe(end, now)}; then again " : time.Lasts > TimeSpan.Zero ? "closed, opens " : "";
            return $"- {time.Name}: {open}{clock.Describe(time.NextAfter(now), now)}{(time.What.Length > 0 ? $" ({time.What})" : "")}";
        });
}
