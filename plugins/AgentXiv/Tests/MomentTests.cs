using System;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class MomentTests
{
    internal static DateTimeOffset Utc(int month, int day, int hour, int minute = 0) => new(2026, month, day, hour, minute, 0, TimeSpan.Zero);

    internal static PlayerClock Clock(int offset, DateTimeOffset? changesAt = null, int offsetAfter = 0, bool amPm = false)
    {
        var clock = new PlayerClock();
        clock.Read(new JsonObject
        {
            ["zone"] = "Example/Place",
            ["offset"] = offset,
            ["changesAt"] = changesAt?.ToUnixTimeMilliseconds(),
            ["offsetAfter"] = offsetAfter,
            ["amPm"] = amPm,
        });
        return clock;
    }

    private static string Line(string name, PlayerClock clock, DateTimeOffset now, uint? region = null) =>
        FixedTimes.Describe(clock, region, now).Single(line => line.StartsWith($"- {name}:", StringComparison.Ordinal)).WithoutTimeLinks();

    [Theory]
    [InlineData(14, 59, "today 15:00, in 1 min")]
    [InlineData(15, 0, "tomorrow 15:00, in 1 d")]
    [InlineData(15, 1, "tomorrow 15:00, in 23 h 59 min")]
    public void The_daily_reset_moves_on_when_it_happens(int hour, int minute, string expected) =>
        Assert.Contains(expected, Line("Daily reset", Clock(0), Utc(12, 15, hour, minute)), StringComparison.Ordinal);

    [Fact]
    public void A_moment_has_its_address_for_the_page() => Assert.Equal(
        $"today [15:00](/time/{Utc(12, 15, 15).ToUnixTimeSeconds()}), in 1 h", Clock(0).Describe(Utc(12, 15, 15), Utc(12, 15, 14)));

    [Fact]
    public void Times_are_the_players_own()
    {
        Assert.Contains("tomorrow 12:00 AM, in 1 h", Line("Daily reset", Clock(9 * 60, amPm: true), Utc(12, 15, 14)), StringComparison.Ordinal);
        Assert.Contains("today 20:30, in 1 h", Line("Daily reset", Clock(5 * 60 + 30), Utc(12, 15, 14)), StringComparison.Ordinal);
        Assert.Equal("Tuesday, December 15, 2026, 07:00", Clock(-7 * 60).DescribeNow(Utc(12, 15, 14)));
    }

    [Fact]
    public void Daylight_saving_moves_what_comes_after_it()
    {
        // In Central Europe summer time ends on Sunday 25 October 2026 at 01:00 UTC.
        var clock = Clock(120, Utc(10, 25, 1), 60);
        Assert.Contains("today 17:00", Line("Daily reset", clock, Utc(10, 24, 12)), StringComparison.Ordinal);
        Assert.Contains("tomorrow 16:00", Line("Daily reset", clock, Utc(10, 24, 16)), StringComparison.Ordinal);
        Assert.Contains("Tuesday 09:00", Line("Weekly reset", clock, Utc(10, 24, 12)), StringComparison.Ordinal);
    }

    [Fact]
    public void Summer_time_moves_what_comes_after_it()
    {
        // In Central Europe it starts on Sunday 29 March 2026 at 01:00 UTC.
        var clock = Clock(60, Utc(3, 29, 1), 120);
        Assert.Contains("today 16:00, in 3 h", Line("Daily reset", clock, Utc(3, 28, 12)), StringComparison.Ordinal);
        Assert.Contains("tomorrow 17:00, in 23 h", Line("Daily reset", clock, Utc(3, 28, 16)), StringComparison.Ordinal);
        Assert.Contains("Tuesday 10:00", Line("Weekly reset", clock, Utc(3, 28, 12)), StringComparison.Ordinal);
    }

    [Fact]
    public void A_written_time_is_the_players_own()
    {
        var spring = Clock(60, Utc(3, 29, 1), 120);
        var now = Utc(3, 28, 12);
        Assert.Equal(Utc(3, 28, 19), spring.Parse("20:00", now));
        Assert.Equal(Utc(3, 29, 10), spring.Parse("12:00", now));
        Assert.Equal(Utc(3, 29, 18), spring.Parse("2026-03-29T20:00", now));
        // The hour that is skipped counts on from before it, and the hour that comes twice is the first.
        Assert.Equal(Utc(3, 29, 1, 30), spring.Parse("2026-03-29 02:30", now));
        Assert.Equal(Utc(10, 25, 0, 30), Clock(120, Utc(10, 25, 1), 60).Parse("2026-10-25 02:30", Utc(10, 24, 12)));
        Assert.Equal(Utc(10, 25, 2, 30), Clock(120, Utc(10, 25, 1), 60).Parse("2026-10-25 03:30", Utc(10, 24, 12)));
        Assert.Null(spring.Parse("soon", now));
    }

    [Theory]
    // It closed on 1 October 2026 and opened again on the 5th: https://centralgamehub.com/ffxiv-housing-lottery-schedule-for-october-2026/
    [InlineData(9, 30, 16, "open now, until tomorrow 15:00")]
    [InlineData(10, 1, 15, "closed, opens Monday 15:00, in 4 d")]
    // 16 to 21 December: https://eorzea-weather.com/en/housing
    [InlineData(12, 15, 12, "closed, opens tomorrow 15:00")]
    [InlineData(12, 16, 15, "open now, until Monday 15:00, in 5 d")]
    public void The_housing_lottery_is_open_for_five_days_of_nine(int month, int day, int hour, string expected) => Assert.Contains(
        expected, FixedTimes.Describe(Clock(0), null, Utc(month, day, hour), all: true).Single(line => line.Contains("lottery", StringComparison.Ordinal)).WithoutTimeLinks(), StringComparison.Ordinal);

    [Fact]
    public void Resets_go_over_the_end_of_a_month()
    {
        var now = Utc(9, 30, 16);
        Assert.Equal(Utc(10, 1, 15), FixedTimes.DailyReset.NextAfter(now));
        Assert.Equal(Utc(10, 1, 0), FixedTimes.Leves.NextAfter(now));
        Assert.Equal(Utc(10, 6, 8), FixedTimes.WeeklyReset.NextAfter(now));
        Assert.Equal(Utc(12, 22, 8), FixedTimes.WeeklyReset.NextAfter(Utc(12, 15, 8)));
    }

    [Fact]
    public void Only_what_most_questions_need_comes_with_a_message()
    {
        var lines = string.Join('\n', FixedTimes.Describe(Clock(0), 3, Utc(12, 15, 12)));
        Assert.DoesNotContain("GATE", lines, StringComparison.Ordinal);
        Assert.DoesNotContain("lottery", lines, StringComparison.Ordinal);
        Assert.Contains("GATE", string.Join('\n', FixedTimes.Describe(Clock(0), 3, Utc(12, 15, 12), all: true)), StringComparison.Ordinal);
    }

    [Theory]
    [InlineData(15, 7, "open now, until today 08:00, in 1 h; then again Friday 08:00")]
    [InlineData(15, 8, "closed, opens Friday 08:00, in 3 d")]
    [InlineData(18, 8, "open now, until Tuesday 08:00, in 4 d")]
    public void Fashion_Report_is_judged_from_Friday_to_the_weekly_reset(int day, int hour, string expected) =>
        Assert.Contains(expected, Line("Fashion Report judging", Clock(0), Utc(12, day, hour)), StringComparison.Ordinal);

    [Fact]
    public void Each_region_has_its_own_Jumbo_Cactpot()
    {
        var now = Utc(12, 15, 12);
        Assert.Contains("Saturday 12:00", Line("Jumbo Cactpot drawing", Clock(0), now, 1), StringComparison.Ordinal);
        Assert.Contains("Sunday 02:00", Line("Jumbo Cactpot drawing", Clock(0), now, 2), StringComparison.Ordinal);
        Assert.Contains("Saturday 19:00", Line("Jumbo Cactpot drawing", Clock(0), now, 3), StringComparison.Ordinal);
        Assert.Contains("Saturday 09:00", Line("Jumbo Cactpot drawing", Clock(0), now, 4), StringComparison.Ordinal);
        // Without a region nobody guesses.
        Assert.DoesNotContain(FixedTimes.Describe(Clock(0), null, now), line => line.Contains("Jumbo", StringComparison.Ordinal));
    }

    [Theory]
    [InlineData("It opens on Friday. ([site](https://example.com/a(b)?utm_source=openai)) Bring a hat.", "It opens on Friday. Bring a hat.")]
    [InlineData("One. ([a](https://a.example/?utm_source=openai), [b](https://b.example/?utm_source=openai))\n\nTwo.", "One.\n\nTwo.")]
    [InlineData("It is the second. ([site.example](https://www.site.example/best))", "It is the second.")]
    [InlineData("Keep ([this](/?mode=raid&duty=4)) and f(x) and ([unfinished", "Keep ([this](/?mode=raid&duty=4)) and f(x) and ([unfinished")]
    public void Links_to_sources_leave_the_sentences(string written, string expected)
    {
        for (var size = 1; size < 12; size++)
        {
            var filter = new CitationFilter();
            Assert.Equal(expected, string.Concat(written.Chunk(size).Select(piece => filter.Read(new string(piece)))) + filter.Finish());
        }
    }
}
