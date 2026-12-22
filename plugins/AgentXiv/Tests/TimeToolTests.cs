using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using Xunit;
using static AgentXiv.Tests.MomentTests;

namespace AgentXiv.Tests;

public sealed class TimeToolTests
{
    /// <summary>The start of a day in Eorzea, and of a month.</summary>
    internal static readonly DateTimeOffset Midnight = DateTimeOffset.FromUnixTimeSeconds(1_767_225_600 / (4200 * 32) * (4200 * 32));

    private static readonly WeatherZone Harbor = new(1, "Moon Harbor", [new(50, 1, "Clear Skies"), new(100, 7, "Rain")], false);

    /// <summary>Like Empyreum, the table stops at 90. And like some old zones, it has one weather twice.</summary>
    private static readonly WeatherZone Gap = new(2, "Quiet Gap", [new(20, 1, "Clear Skies"), new(60, 3, "Clouds"), new(90, 1, "Clear Skies")], true);

    private static readonly Voyage Indigo = new("Moon Strait", [new("Moon Bay", "day", [30]), new("Moon Strait", "sunset", [31])]);
    private static readonly Voyage Ruby = new("Quiet Coast", [new("Quiet Coast", "night", [32])]);

    private static readonly Almanac Made = new(
        [Harbor, Gap],
        [
            new(NodeKind.Unspoiled, "Miner", 50, "Moon Harbor", "Old Pit", 10.5, 20, null, [new(60, 120), new(13 * 60, 120)], [100]),
            new(NodeKind.Ephemeral, "Botanist", 60, "Quiet Gap", "Tall Grove", 1, 2, null, [DailyHours.Between(20, 0)], [102]),
            new(NodeKind.Regular, "Botanist", 5, "Quiet Gap", "Low Grove", 3, 4, null, [], [102]),
        ],
        [new(10, "Long Pier", 1, "Moon Harbor", 5, 6, 20, false, [103, 104, 105]), new(30, "Moon Bay", 3, "The boat", 0, 0, 1, false, [106])],
        [.. Enumerable.Repeat((Indigo, Ruby), 143), (Ruby, Indigo)],
        new[]
        {
            "103\t0\t22\t3.5\t1\t7\t101\t104x2\t60\tPrecision\tlight\t0\t\t10",
            "104\t0\t0\t24\t\t\t101|102 103\t\t\tPowerful\theavy\t0\tAmbitious\t10",
            "105\t1\t0\t24\t\t\t101\t\t\t\t\t0\t\t10",
        }.Select(FishNeeds.Parse).ToDictionary(fish => fish.Id),
        new HashSet<uint> { 104 });

    internal static readonly GameFiles Files = new(null!, new GameNames(
        [.. new[] { "Moon Chair", "Moon Nut", "Moon Plank", "Moon Eel", "Moon Carp", "Moon Squid", "Moon Whale" }
            .Select((name, index) => new ItemMatch(100 + (uint)index, name, 1, "Other", 1, 100, true))],
        new Dictionary<uint, string>(), [], [new JobMatch(200, "MKN", "Moon Knight", "tank")], Made));

    private static readonly TimeTools Tools = new(Files, Clock(0), null);

    /// <summary>
    /// Forecasts that others published, as the part of the zone's table that the roll has to be in: the test of
    /// github.com/eorzea-weather/node-eorzea-weather, and those of github.com/EltonChou/EorzeaEnv (2026-12-15).
    /// </summary>
    [Theory]
    [InlineData(1522399121, 60, 90)] // Showers in Eureka Anemos
    [InlineData(1542651599, 10, 28)] // Fog in Eureka Pagos
    [InlineData(1542591400, 64, 82)] // Umbral Wind in Eureka Pyros
    [InlineData(1542591400, 70, 80)] // Fog in the Sea of Clouds
    [InlineData(1542591400, 35, 75)] // Fair Skies in the Ruby Sea
    public void The_weather_is_what_others_published(long time, int from, int below) =>
        Assert.InRange(EorzeaClock.RollWeather(DateTimeOffset.FromUnixTimeSeconds(time)), from, below - 1);

    [Fact]
    public void An_hour_in_Eorzea_takes_175_seconds()
    {
        Assert.Equal("00:00", EorzeaClock.DescribeTime(Midnight));
        Assert.Equal("13:30", EorzeaClock.DescribeTime(Midnight + TimeSpan.FromSeconds(13.5 * 175)));
        // From EorzeaEnv's tests: one weather lasts from 12345200 to 12346600, and three quarters and half of the moon are lit at these times.
        Assert.Equal(DateTimeOffset.FromUnixTimeSeconds(12345200), EorzeaClock.FindWeatherStart(DateTimeOffset.FromUnixTimeSeconds(12346599)));
        Assert.Equal(DateTimeOffset.FromUnixTimeSeconds(12346600), EorzeaClock.FindWeatherStart(DateTimeOffset.FromUnixTimeSeconds(12346600)));
        Assert.Equal("Waxing Gibbous", EorzeaClock.FindMoonPhase(DateTimeOffset.FromUnixTimeSeconds(12700000)));
        Assert.Equal("Waning Half Moon", EorzeaClock.FindMoonPhase(DateTimeOffset.FromUnixTimeSeconds(12879000)));
        Assert.Equal((1, "New Moon"), (EorzeaClock.FindDay(Midnight), EorzeaClock.FindMoonPhase(Midnight)));
        Assert.Equal((32, "Waning Crescent"), (EorzeaClock.FindDay(Midnight - TimeSpan.FromSeconds(1)), EorzeaClock.FindMoonPhase(Midnight - TimeSpan.FromSeconds(1))));
        Assert.Equal("Full Moon", EorzeaClock.FindMoonPhase(Midnight + EorzeaClock.Day * 16));
    }

    [Fact]
    public void A_gap_in_the_weather_table_is_never_guessed()
    {
        var periods = Enumerable.Range(0, 1000).Select(index => Midnight + EorzeaClock.WeatherPeriod * index).ToArray();
        var gap = periods.First(time => EorzeaClock.RollWeather(time) >= 90);
        Assert.Null(Gap.FindWeather(gap));
        Assert.Equal("Clear Skies", Gap.FindWeather(periods.First(time => EorzeaClock.RollWeather(time) is >= 60 and < 90))!.Name);
        var answer = Tools.DescribeSchedule("weather", "quiet gap", null, null, null, gap);
        Assert.Contains("- not known, the game's table has a gap: now, until", answer, StringComparison.Ordinal);
        Assert.Contains("finished the story", answer, StringComparison.Ordinal);
    }

    [Fact]
    public void Finds_the_next_time_of_a_weather_and_the_zone_of_a_spot()
    {
        var rain = Enumerable.Range(1, 100).Select(index => Midnight + EorzeaClock.WeatherPeriod * index).First(time => Harbor.FindWeather(time)!.Name == "Rain");
        var answer = Tools.DescribeSchedule("weather", "Long Pier", null, "rain", null, Midnight);
        Assert.Contains("Weather in Moon Harbor", answer, StringComparison.Ordinal);
        Assert.Contains($"- Rain: {Clock(0).Describe(rain, Midnight)}", answer, StringComparison.Ordinal);
        Assert.DoesNotContain("- Clear Skies", answer, StringComparison.Ordinal);
        Assert.Contains("None in the next 60 days", Tools.DescribeSchedule("weather", "Moon Harbor", null, "Snow", null, Midnight), StringComparison.Ordinal);
        Assert.Contains("no forecast", Tools.DescribeSchedule("weather", "Nowhere", null, null, null, Midnight), StringComparison.Ordinal);
    }

    [Theory]
    [InlineData(0, 60, 180)]
    [InlineData(179, 60, 180)]
    [InlineData(180, 780, 900)]
    [InlineData(900, 1500, 1620)]
    public void A_node_opens_twice_a_day(int minute, int start, int end)
    {
        var now = Midnight + EorzeaClock.Day * minute / 1440;
        Assert.Equal(
            new Window(Midnight + EorzeaClock.Day * start / 1440, Midnight + EorzeaClock.Day * end / 1440),
            EorzeaClock.FindWindows(Made.Nodes[0].Hours, now).First());
    }

    [Fact]
    public void A_window_can_go_over_midnight()
    {
        var hours = DailyHours.Between(22, 3.5);
        Assert.Equal(330, hours.Length);
        Assert.True(DailyHours.Between(0, 24).IsAlways);
        var early = EorzeaClock.FindWindows([hours], Midnight + EorzeaClock.Day / 24).First();
        Assert.Equal((Midnight - EorzeaClock.Day * 2 / 24, Midnight + EorzeaClock.Day * 3.5 / 24), (early.Start, early.End));
    }

    [Fact]
    public void Lists_open_nodes_and_the_next()
    {
        var answer = Tools.DescribeSchedule("nodes", null, null, null, null, Midnight + TimeSpan.FromSeconds(175));
        Assert.Contains("Open now: 1\n- now, until", answer, StringComparison.Ordinal);
        Assert.Contains("Miner 50, unspoiled node at Old Pit, Moon Harbor (10.5, 20.0): Moon Chair", answer, StringComparison.Ordinal);
        Assert.Contains("Botanist 60, ephemeral", answer, StringComparison.Ordinal);
        Assert.DoesNotContain("Low Grove", answer, StringComparison.Ordinal);
        Assert.DoesNotContain("Old Pit", Tools.DescribeSchedule("nodes", null, null, "moon plank", null, Midnight), StringComparison.Ordinal);
        Assert.DoesNotContain("Tall Grove", Tools.DescribeSchedule("nodes", "Moon Harbor", null, null, null, Midnight), StringComparison.Ordinal);
    }

    [Fact]
    public void The_table_of_boats_starts_136_boats_before_1970()
    {
        // The real table has 144 routes. This one has its other boat at the last of them.
        var last = DateTimeOffset.UnixEpoch + TimeSpan.FromHours(2 * 7);
        Assert.Equal(Ruby, Made.FindVoyages(last).Indigo);
        Assert.Equal(Indigo, Made.FindVoyages(last + TimeSpan.FromHours(2)).Indigo);
        Assert.Equal(Ruby, Made.FindVoyages(last + TimeSpan.FromHours(2 * 144 + 1)).Indigo);
    }

    [Fact]
    public void A_boat_is_boarding_for_a_quarter_of_an_hour()
    {
        Assert.Contains("- boarding now, until today 12:15, in 5 min: Indigo", Tools.DescribeSchedule("boats", null, null, "moon bay day", null, Utc(12, 15, 12, 10)).WithoutTimeLinks(), StringComparison.Ordinal);
        Assert.Contains("- today 14:00, in 1 h 45 min: Ruby", Tools.DescribeSchedule("boats", null, null, "ruby", null, Utc(12, 15, 12, 15)).WithoutTimeLinks(), StringComparison.Ordinal);
    }

    [Fact]
    public void Starts_at_the_moment_they_ask_about()
    {
        Assert.Contains("- tomorrow 20:00, in 1 d 8 h: Indigo", Tools.DescribeSchedule("boats", null, "2026-12-16 18:30", null, null, Utc(12, 15, 12)).WithoutTimeLinks(), StringComparison.Ordinal);
        Assert.Contains("GATE at the Gold Saucer: today 18:40, in 6 h 40 min (one of Leap of Faith, The Slice Is Right or Air Force One)", Tools.DescribeSchedule("events", null, "18:30", null, null, Utc(12, 15, 12)).WithoutTimeLinks(), StringComparison.Ordinal);
        Assert.Contains("is over", Tools.DescribeSchedule("boats", null, "2026-12-14 18:30", null, null, Utc(12, 15, 12)), StringComparison.Ordinal);
        Assert.Contains("too far ahead", Tools.DescribeSchedule("boats", null, "2027-12-14 18:30", null, null, Utc(12, 15, 12)), StringComparison.Ordinal);
        Assert.Contains("isn't a time", Tools.DescribeSchedule("boats", null, "soon", null, null, Utc(12, 15, 12)), StringComparison.Ordinal);
    }

    [Fact]
    public void A_fish_bites_when_hour_weather_and_the_weather_before_fit()
    {
        var eel = Made.Fish[103];
        var windows = Almanac.FindBites(eel, Harbor, Midnight, TimeSpan.FromDays(3)).ToArray();
        Assert.NotEmpty(windows);
        for (var minute = 0; minute < 60 * EorzeaClock.DayMinutes; minute += 10)
        {
            var time = Midnight + EorzeaClock.Day * minute / EorzeaClock.DayMinutes;
            var fits = minute % EorzeaClock.DayMinutes is >= 22 * 60 or < 3 * 60 + 30
                && Harbor.FindWeather(time)!.Name == "Clear Skies" && Harbor.FindWeather(time - EorzeaClock.WeatherPeriod)!.Name == "Rain";
            Assert.Equal(fits, windows.Any(window => window.Start <= time && time < window.End));
        }

        // With no need but the hours, what goes over midnight is one window.
        var free = eel with { Weather = [], WeatherBefore = [] };
        Assert.Equal(TimeSpan.FromSeconds(5.5 * 175), Almanac.FindBites(free, null, Midnight + EorzeaClock.Day / 2, TimeSpan.FromHours(1)).First() is var whole ? whole.End - whole.Start : default);
    }

    [Fact]
    public void Says_when_and_how_to_catch_a_fish()
    {
        var eel = Tools.DescribeCatch("moon eel", Midnight);
        Assert.Contains("Long Pier, Moon Harbor (5.0, 6.0), level 20", eel, StringComparison.Ordinal);
        Assert.Contains("Needs 22:00 to 03:30 in Eorzea, Clear Skies, right after Rain. Next: ", eel, StringComparison.Ordinal);
        Assert.Contains("First catch 2 × Moon Carp for Fisher's Intuition, which lasts 60 seconds. For Moon Carp: It needs no certain time", eel, StringComparison.Ordinal);
        Assert.Contains("needs no certain time or weather. Bait: Moon Nut or Moon Plank, then mooch Moon Eel. Needs Ambitious Lure.", eel, StringComparison.Ordinal);
        var carp = Tools.DescribeCatch("104", Midnight);
        Assert.Contains("Bait: Moon Nut or Moon Plank, then mooch Moon Eel.", carp, StringComparison.Ordinal);
        Assert.Contains("Needs Ambitious Lure.", carp, StringComparison.Ordinal);
    }

    [Fact]
    public void Says_what_it_does_not_know_about_a_fish()
    {
        var squid = Tools.DescribeCatch("Moon Squid", Midnight);
        Assert.Contains("isn't known for sure", squid, StringComparison.Ordinal);
        Assert.Contains("https://www.garlandtools.org/db/#item/105", squid, StringComparison.Ordinal);
        Assert.DoesNotContain("Next:", squid, StringComparison.Ordinal);
        var whale = Tools.DescribeCatch("Moon Whale", Midnight);
        Assert.Contains("only caught from the ocean fishing boats, at Moon Bay", whale, StringComparison.Ordinal);
        Assert.Contains("isn't known here", whale, StringComparison.Ordinal);
    }

    [Fact]
    public void Finds_a_material_and_asks_when_several_match()
    {
        var plank = Tools.DescribeCatch("Moon Plank", Midnight);
        Assert.Contains("Low Grove, Quiet Gap (3.0, 4.0): there all day", plank, StringComparison.Ordinal);
        Assert.Contains("Tall Grove", plank, StringComparison.Ordinal);
        Assert.Contains("Several match, so ask for one of them: ", Tools.DescribeCatch("moon", Midnight), StringComparison.Ordinal);
        Assert.Contains("isn't gathered or fished", Tools.DescribeCatch("Moon Nut", Midnight), StringComparison.Ordinal);
        Assert.Contains("Nothing that is gathered", Tools.DescribeCatch("Sun", Midnight), StringComparison.Ordinal);
    }

    [Fact]
    public void The_fish_data_is_whole_and_leaves_out_what_sources_disagree_on()
    {
        var all = FishNeeds.ReadAll();
        Assert.Equal(1110, all.Count);
        Assert.Equal(6, all.Values.Count(fish => fish.Disputed));
        // Snailfish: one source still says 10.
        Assert.Equal([(21179u, 7)], all[21180].First);
        Assert.All(all.Values.Where(fish => fish.Disputed), fish => Assert.True(fish.Hours.IsAlways && !fish.HasWeather));
        Assert.All(all.Values, fish => Assert.InRange(fish.Hours.Start, 0, EorzeaClock.DayMinutes - 1));
    }

    [Fact]
    public void What_the_game_has_not_loaded_is_unknown_and_not_none()
    {
        var empty = new OpenTasks();
        Assert.Null(empty.Summarize(Utc(12, 15, 12)));
        var answer = empty.Describe(Clock(0), Utc(12, 15, 12), withChallenges: false);
        var unknown = answer[answer.IndexOf("Not known", StringComparison.Ordinal)..];
        foreach (var name in new[] { "Duty roulettes", "Treasure map: open Timers once", "Challenge Log: open the Challenge Log once", "Retainer ventures: use a summoning bell once", "weekly raid loot" })
            Assert.Contains(name, unknown, StringComparison.Ordinal);
        Assert.DoesNotContain(": 0", answer, StringComparison.Ordinal);
    }

    [Fact]
    public void Says_what_is_left_on_the_players_clock()
    {
        var now = Utc(12, 15, 12);
        var tasks = new OpenTasks
        {
            Roulettes = [new("Expert", true), new("Leveling", false)],
            AlliedQuests = 0,
            Leves = 100,
            NextMap = now.AddHours(2),
            Tomestones = (450, 450),
            CustomDeliveries = 6,
            HasJournal = true,
            Journal = new(9, 0, 2, now.AddDays(7)),
            Bills = [new("Small Bills", false, 2, 5), new("Big Bill", true, null, 1)],
            Challenges = ["Moon Log"],
            Retainers = [new("Pebble", now.AddMinutes(-1)), new("Thimble", null)],
        };
        Assert.Equal("Left today: 1 duty roulettes, 1 retainers to send out again. This week: 6 custom deliveries.", tasks.Summarize(now));
        var answer = tasks.Describe(Clock(60), now, withChallenges: true);
        foreach (var line in new[]
        {
            "until the daily reset today 16:00, in 3 h", "bonus left for Leveling.", "gathered today 15:00, in 2 h", "all 450 earned", "Small Bills taken, 2 of 5 marks done",
            "Big Bill not taken", "1 entries open: Moon Log", "100 of 100 allowances, full", "Pebble is back; Thimble isn't away", "Allied Society quests: 0 of 12 left",
        })
            Assert.Contains(line, answer.WithoutTimeLinks(), StringComparison.Ordinal);
        Assert.DoesNotContain("UTC", answer, StringComparison.Ordinal);
    }

    [Fact]
    public void Says_what_waits_to_be_collected_and_how_old_that_is()
    {
        var now = Utc(12, 15, 12);
        var tasks = new OpenTasks
        {
            Squadron = new(now.AddHours(-1), now.AddHours(1)),
            HasCarnivale = true,
            Carnivale = (true, false, false),
            Voyages = [new("submersible 1", now.AddHours(-1)), new("submersible 2", now.AddHours(3))],
            Lottery = new("plot 5, ward 2, Moon Harbor", 12, HasResults: true),
        };
        Assert.Equal("Left today: the squadron is back from its mission.", tasks.Summarize(now));
        var answer = tasks.Describe(Clock(0), now, withChallenges: false).WithoutTimeLinks();
        foreach (var line in new[]
        {
            "mission complete, so there are results to collect; training until today 13:00", "weekly targets left: moderate, advanced",
            "submersible 1 is back; submersible 2 is back today 15:00, in 3 h, unless somebody sent them out again since they last opened Timers",
            "entered for plot 5, ward 2, Moon Harbor, with number 12. The results are out",
        })
            Assert.Contains(line, answer, StringComparison.Ordinal);

        Assert.Contains("earn more: Moon Gem 1,400 of 1,500", new OpenTasks { NearlyFull = ["Moon Gem 1,400 of 1,500"] }.Describe(Clock(0), now, withChallenges: false), StringComparison.Ordinal);

        // Without a squadron or an entry, there is nothing to say about them, and nothing to look up.
        var none = new OpenTasks().Describe(Clock(0), now, withChallenges: false);
        foreach (var name in new[] { "squadron", "Carnivale", "lottery" })
            Assert.DoesNotContain(name, none, StringComparison.Ordinal);
        Assert.Contains("Masked Carnivale: open Timers once", new OpenTasks { HasCarnivale = true }.Describe(Clock(0), now, withChallenges: false), StringComparison.Ordinal);
    }

    [Fact]
    public void The_note_has_Eorzea_and_only_forecasts_when_the_weather_is_the_expected_one()
    {
        var state = new JsonObject
        {
            ["session"] = new JsonObject { ["territory"] = "Moon Harbor", ["territoryId"] = 1 },
            ["environment"] = new JsonObject { ["weather"] = Harbor.FindWeather(Midnight)!.Name },
        };
        var moment = new Moment(Clock(0), Files, null);
        var note = moment.Describe(state, new OpenTasks { AlliedQuests = 3 }, Midnight);
        Assert.Contains($"Eorzea time: 00:00. Weather here: {Harbor.FindWeather(Midnight)!.Name}, and from ", note, StringComparison.Ordinal);
        Assert.Contains("Left today: 3 Allied Society quests.", note, StringComparison.Ordinal);
        state["environment"]!["weather"] = "Tension";
        Assert.Contains("Weather here: Tension.\n", moment.Describe(state, null, Midnight) + "\n", StringComparison.Ordinal);
    }
}
