using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game;

/// <summary>A time that something is open, such as a gathering node. The end isn't part of it.</summary>
public readonly record struct Window(DateTimeOffset Start, DateTimeOffset End);

/// <summary>When something is open each day in Eorzea: the minute after midnight it starts, and for how many.</summary>
public readonly record struct DailyHours(int Start, int Length)
{
    public bool IsAlways => Length >= EorzeaClock.DayMinutes;

    /// <summary>From one hour to another, which can be on the next day. 0 to 24 is always.</summary>
    public static DailyHours Between(double from, double until)
    {
        var (start, end) = ((int)Math.Round(from * 60), (int)Math.Round(until * 60));
        return new(start, end > start ? end - start : end - start + EorzeaClock.DayMinutes);
    }
}

/// <summary>
/// The time in Eorzea, where an hour takes 175 seconds, and what follows from it. There a day has 24 hours, a month
/// 32 days, and the weather changes at 00:00, 08:00 and 16:00.
/// </summary>
public static class EorzeaClock
{
    public const int DayMinutes = 24 * 60;

    public static readonly TimeSpan Day = TimeSpan.FromSeconds(24 * 175);
    public static readonly TimeSpan WeatherPeriod = TimeSpan.FromSeconds(8 * 175);

    /// <summary>Four days each, from the first of the month on: https://ffxiv.consolegameswiki.com/wiki/Eorzea_Time and https://github.com/EltonChou/EorzeaEnv (2026-12-15).</summary>
    private static readonly string[] MoonPhases =
        ["New Moon", "Waxing Crescent", "Waxing Half Moon", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Waning Half Moon", "Waning Crescent"];

    /// <summary>Such as "14:05".</summary>
    public static string DescribeTime(DateTimeOffset time)
    {
        var minute = (int)((time - FindStart(time, Day)) * DayMinutes / Day);
        return $"{minute / 60:D2}:{minute % 60:D2}";
    }

    public static string FindMoonPhase(DateTimeOffset time) => MoonPhases[(FindDay(time) - 1) / 4];

    /// <summary>The day of the month, from 1 to 32.</summary>
    public static int FindDay(DateTimeOffset time) => (int)((time - DateTimeOffset.UnixEpoch).Ticks / Day.Ticks % 32) + 1;

    /// <summary>When the weather of this moment began.</summary>
    public static DateTimeOffset FindWeatherStart(DateTimeOffset time) => FindStart(time, WeatherPeriod);

    /// <summary>
    /// The number from 0 to 99 that decides the weather everywhere. Rogueadyn found it in the game, for SaintCoinach:
    /// https://github.com/xivapi/SaintCoinach/blob/master/SaintCoinach/Xiv/WeatherRate.cs. The tests compare it with
    /// what others published.
    /// </summary>
    public static int RollWeather(DateTimeOffset time)
    {
        var seconds = time.ToUnixTimeSeconds();
        var hour = seconds / 175;
        // The weather from 00:00 on counts as 8, from 08:00 on as 16 and from 16:00 on as 0.
        var period = (uint)((hour + 8 - hour % 8) % 24);
        var seed = (uint)(seconds / 4200) * 100 + period;
        var mixed = (seed << 11) ^ seed;
        mixed = (mixed >> 8) ^ mixed;
        return (int)(mixed % 100);
    }

    /// <summary>Every window that is open at this moment or opens after it, without an end.</summary>
    public static IEnumerable<Window> FindWindows(IReadOnlyList<DailyHours> hours, DateTimeOffset from)
    {
        // One that started yesterday can still be open.
        for (var day = FindStart(from, Day) - Day; ; day += Day)
        {
            foreach (var open in hours.OrderBy(open => open.Start))
            {
                var window = new Window(day + Day * open.Start / DayMinutes, day + Day * (open.Start + open.Length) / DayMinutes);
                if (window.End > from)
                    yield return window;
            }
        }
    }

    private static DateTimeOffset FindStart(DateTimeOffset time, TimeSpan every) =>
        new(time.UtcTicks - (time - DateTimeOffset.UnixEpoch).Ticks % every.Ticks, TimeSpan.Zero);
}
