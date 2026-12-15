using System;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class MomentTests
{
    private static DateTimeOffset Utc(int month, int day, int hour, int minute = 0) => new(2026, month, day, hour, minute, 0, TimeSpan.Zero);

    private static PlayerClock Clock(int offset, DateTimeOffset? changesAt = null, int offsetAfter = 0, bool amPm = false)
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
        FixedTimes.Describe(clock, region, now).Single(line => line.StartsWith($"- {name}:", StringComparison.Ordinal));

    [Theory]
    [InlineData(14, 59, "today 15:00, in 1 min")]
    [InlineData(15, 0, "tomorrow 15:00, in 1 d")]
    [InlineData(15, 1, "tomorrow 15:00, in 23 h 59 min")]
    public void The_daily_reset_moves_on_when_it_happens(int hour, int minute, string expected) =>
        Assert.Contains(expected, Line("Daily reset", Clock(0), Utc(12, 15, hour, minute)), StringComparison.Ordinal);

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
