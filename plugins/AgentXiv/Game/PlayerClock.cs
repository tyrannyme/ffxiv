using System;
using System.Globalization;
using System.Text.Json.Nodes;

namespace AgentXiv.Game;

/// <summary>
/// The player's own time. It comes from their browser with every message, because Wine can have the wrong zone.
/// </summary>
public sealed class PlayerClock
{
    private sealed record Zone(string Name, TimeSpan Offset, DateTimeOffset? ChangesAt, TimeSpan OffsetAfter, bool HasAmPm);

    private volatile Zone zone = new(
        TimeZoneInfo.Local.Id, TimeZoneInfo.Local.BaseUtcOffset, null, default, false);

    /// <summary>The zone's name, such as Europe/Lisbon.</summary>
    public string Name => zone.Name;

    /// <summary>Reads what web/src/lib/clock.ts sends. Keeps the last clock when there is none.</summary>
    public void Read(JsonNode? clock)
    {
        if (clock is not JsonObject)
            return;
        var offset = ReadOffset(clock["offset"]);
        var changesAt = (long?)clock["changesAt"];
        zone = new Zone(
            (string?)clock["zone"] is { Length: > 0 and <= 64 } name ? name : "unknown",
            offset,
            changesAt is { } at ? DateTimeOffset.FromUnixTimeMilliseconds(at) : null,
            ReadOffset(clock["offsetAfter"]),
            (bool?)clock["amPm"] == true);

        static TimeSpan ReadOffset(JsonNode? minutes) => TimeSpan.FromMinutes(Math.Clamp((int?)minutes ?? 0, -14 * 60, 14 * 60));
    }

    public DateTimeOffset ToLocal(DateTimeOffset time) =>
        time.ToOffset(zone is { ChangesAt: { } change } changing && time >= change ? changing.OffsetAfter : zone.Offset);

    /// <summary>Such as "Tuesday, December 15, 2026, 14:05".</summary>
    public string DescribeNow(DateTimeOffset now) =>
        $"{ToLocal(now).ToString("dddd, MMMM d, yyyy", CultureInfo.InvariantCulture)}, {DescribeTime(now)}";

    /// <summary>Such as "today 12:00, in 1 h 45 min".</summary>
    public string Describe(DateTimeOffset time, DateTimeOffset now)
    {
        var day = (ToLocal(time).Date - ToLocal(now).Date).Days switch
        {
            0 => "today",
            1 => "tomorrow",
            < 7 => ToLocal(time).ToString("dddd", CultureInfo.InvariantCulture),
            _ => ToLocal(time).ToString("dddd, MMMM d", CultureInfo.InvariantCulture),
        };
        return $"{day} {DescribeTime(time)}, in {DescribeSpan(time - now)}";
    }

    private string DescribeTime(DateTimeOffset time) =>
        ToLocal(time).ToString(zone.HasAmPm ? "h:mm tt" : "HH:mm", CultureInfo.InvariantCulture);

    private static string DescribeSpan(TimeSpan span)
    {
        var minutes = (long)Math.Ceiling(span.TotalMinutes);
        return (minutes / 1440, minutes % 1440 / 60, minutes % 60) switch
        {
            (0, 0, var left) => $"{left} min",
            (0, var hours, 0) => $"{hours} h",
            (0, var hours, var left) => $"{hours} h {left} min",
            (var days, 0, _) => $"{days} d",
            (var days, var hours, _) => $"{days} d {hours} h",
        };
    }
}
