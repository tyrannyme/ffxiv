using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Reminders;

/// <summary>Works out when something is next, for what needs no running game. A moment is a window that ends when it starts.</summary>
public sealed class Occasions(GameFiles files, PlayerClock clock)
{
    private static readonly TimeSpan Day = TimeSpan.FromDays(1);

    /// <summary>The times that fit the words, such as "GATE", which are several with the same name.</summary>
    /// <param name="region">Whose Jumbo Cactpot is meant.</param>
    public static IReadOnlyList<FixedTimes.FixedTime> FindEvents(string words, uint? region)
    {
        FixedTimes.FixedTime[] all = [.. FixedTimes.All.Append(FixedTimes.FindJumboCactpot(region)).OfType<FixedTimes.FixedTime>()];
        var first = all.FirstOrDefault(time => time.Name.Equals(words, StringComparison.OrdinalIgnoreCase))
            ?? all.FirstOrDefault(time => time.Name.Contains(words, StringComparison.OrdinalIgnoreCase) || words.Contains(time.Name, StringComparison.OrdinalIgnoreCase));
        return first is null ? [] : [.. all.Where(time => time.Name == first.Name)];
    }

    /// <summary>The place in the field where an item is gathered at certain hours, or null when that is all day or nowhere.</summary>
    public GatheringNode? FindNode(uint item)
    {
        var nodes = files.Almanac.Nodes.Where(node => node.Items.Contains(item)).ToArray();
        return nodes.Any(node => node.Hours.Count == 0) ? null : nodes.MinBy(node => node.Level);
    }

    /// <summary>What is open at this moment or comes after it, earliest first. Empty for what only the running game knows.</summary>
    public IEnumerable<Window> Find(ReminderKind kind, uint thing, string words, DateTimeOffset from) => kind switch
    {
        ReminderKind.Time => FindTimes(words, from),
        ReminderKind.Event => FindEvents(FindEvents(words, thing), from),
        ReminderKind.Weather => files.Almanac.FindZone(thing) is { } zone ? FindWeather(zone, words, from) : [],
        ReminderKind.Catch when FindNode(thing) is { } node => EorzeaClock.FindWindows(node.Hours, from),
        ReminderKind.Catch when files.Almanac.Fish.GetValueOrDefault(thing) is { Disputed: false } fish && !(fish.Hours.IsAlways && !fish.HasWeather) =>
            Almanac.FindBites(fish, TimeTools.FindSpot(files.Almanac, thing) is { } spot ? files.Almanac.FindZone(spot.Territory) : null, from, TimeTools.Ahead),
        ReminderKind.Boat => TimeTools.FindBoats(files.Almanac, from, line => words.Split(' ', StringSplitOptions.RemoveEmptyEntries).All(word => line.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .Select(boat => boat.Leaves).Distinct().Select(leaves => new Window(leaves, leaves + FixedTimes.Boats.Lasts)),
        _ => [],
    };

    /// <summary>A date comes once. Only an hour comes again every day.</summary>
    private IEnumerable<Window> FindTimes(string words, DateTimeOffset from)
    {
        while (clock.Parse(words, from) is { } at && at >= from)
        {
            yield return new(at, at);
            from = at.AddMinutes(1);
        }
    }

    private static IEnumerable<Window> FindEvents(IReadOnlyList<FixedTimes.FixedTime> times, DateTimeOffset from)
    {
        while (times.Count > 0)
        {
            var next = times.Select(time => time.OpenUntil(from) is { } end ? new Window(end - time.Lasts, end) : new Window(time.NextAfter(from), time.NextAfter(from) + time.Lasts)).MinBy(window => window.Start);
            yield return next;
            from = next.End;
        }
    }

    private static IEnumerable<Window> FindWeather(WeatherZone zone, string name, DateTimeOffset from)
    {
        var until = from + TimeTools.Ahead;
        for (var start = EorzeaClock.FindWeatherStart(from); start < until; start += EorzeaClock.WeatherPeriod)
        {
            if (!Is(start))
                continue;
            var first = start;
            // The same weather can come several times in a row.
            while (Is(start + EorzeaClock.WeatherPeriod) && start - first < Day)
                start += EorzeaClock.WeatherPeriod;
            yield return new(first, start + EorzeaClock.WeatherPeriod);
        }

        bool Is(DateTimeOffset time) => zone.FindWeather(time)?.Name.Equals(name, StringComparison.OrdinalIgnoreCase) == true;
    }
}
