using System;
using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game;
using AgentXiv.Game.Parties;
using AgentXiv.Game.State;
using Dalamud.Plugin.Services;
using Xunit;

namespace AgentXiv.Tests;

public sealed class PartyFinderTests
{
    private static readonly DateTimeOffset Now = new(2026, 12, 16, 15, 0, 0, TimeSpan.Zero);

    private static PartyListing List(ulong id, string duty, string text, int minutesAgo = 0, int minutesLeft = 50, params string[][] open) => new(
        id, Now.AddMinutes(-minutesAgo), Now.AddMinutes(minutesLeft), "Mossy Quill", "Exampleworld", duty, text, 780, 8 - open.Length, 8, ["PLD", "WHM"],
        open.Select(place => (IReadOnlyList<string>)place).ToArray(), ["Practice"]);

    private static readonly PartySeeker Seeker = new("WAR", 780, new HashSet<uint>());

    private static PartyListing Party(ulong id, string[] joined, string[][] open, int itemLevel = 0, params string[] notes) => new(
        id, Now, Now.AddMinutes(30), "Pebble", "Exampleworld", "Moonlit Tower (Savage)", "", itemLevel, joined.Length, joined.Length + open.Length, joined, open, notes, 7);

    private static PartyFinder Keep(params PartyListing[] listings)
    {
        var finder = new PartyFinder(new NoListings(), null!, null!, () => { });
        foreach (var one in listings)
            finder.Keep(one);
        return finder;
    }

    [Fact]
    public void A_listing_sent_again_replaces_itself_and_old_ones_are_forgotten()
    {
        using var finder = Keep(List(1, "Duty A", "first"), List(1, "Duty A", "second"), List(2, "Duty B", "closed", minutesLeft: 0), List(3, "Duty C", "old", minutesAgo: 15));
        Assert.Equal("second", Assert.Single(finder.Read(Now)).Description);
    }

    [Fact]
    public void Only_parties_with_a_free_place_for_the_job_match()
    {
        PartyListing[] open =
        [
            List(1, "Moonlit Tower (Savage)", "a2c, bring food", open: [["WAR", "DRK"], ["BRD"], ["BRD"]]),
            List(2, "Moonlit Tower (Savage)", "fresh prog", open: [["SGE"]]),
            List(3, "Sunken Garden", "maps", open: [["WAR"]]),
        ];
        var (text, _) = PartyFinder.Describe(open, "moonlit", "war", 15, Seeker);
        Assert.StartsWith("1 of the 3 listings", text, StringComparison.Ordinal);
        Assert.Contains("Moonlit Tower (Savage), Mossy Quill of Exampleworld: 5/8, takes them, item level 780 or more. In it: PLD WHM. Free: WAR/DRK; 2× BRD. Set: Practice. \"a2c, bring food\"", text, StringComparison.Ordinal);
        Assert.DoesNotContain("fresh prog", text, StringComparison.Ordinal);
    }

    [Fact]
    public void Without_listings_it_says_what_opens_them() =>
        Assert.Contains("while the player looks at Party Finder", PartyFinder.Describe([], null, null, 15, Seeker).Text, StringComparison.Ordinal);

    [Theory]
    [InlineData(Obstacle.None, "PLD", "WAR DRK", 780)]
    [InlineData(Obstacle.NoPlace, "PLD", "SGE", 0)]
    [InlineData(Obstacle.ItemLevel, "PLD", "WAR", 781)]
    [InlineData(Obstacle.None, "WAR", "WAR", 0)]
    [InlineData(Obstacle.JobTaken, "WAR", "WAR", 0, "OnePlayerPerJob")]
    [InlineData(Obstacle.NotCleared, "PLD", "WAR", 0, "DutyComplete")]
    [InlineData(Obstacle.None, "PLD", "WAR", 0, "DutyIncomplete")]
    [InlineData(Obstacle.Password, "PLD", "WAR", 0, "Private")]
    public void Knows_why_a_party_does_not_take_them(Obstacle why, string joined, string open, int itemLevel, params string[] notes) =>
        Assert.Equal(why, Seeker.FindObstacle(Party(1, [joined], [open.Split(' ')], itemLevel, notes)));

    [Fact]
    public void Who_has_cleared_it_can_only_join_those_that_want_that()
    {
        var veteran = Seeker with { Cleared = new HashSet<uint> { 7 } };
        Assert.Equal(Obstacle.None, veteran.FindObstacle(Party(1, ["PLD"], [["WAR"]], 0, "DutyComplete")));
        Assert.Equal(Obstacle.AlreadyCleared, veteran.FindObstacle(Party(1, ["PLD"], [["WAR"]], 0, "DutyIncomplete")));
    }

    [Fact]
    public void The_best_party_comes_first()
    {
        PartyListing[] parties =
        [
            Party(1, ["PLD", "WHM", "SCH"], [["SGE"]]),
            Party(2, ["PLD", "WHM"], [["WAR"]], 0, "Loot"),
            Party(3, ["PLD"], [["WAR"], ["BRD"], ["NIN"]], 0, "Practice"),
            Party(4, ["PLD"], [["WAR"], ["BRD"]], 0, "Practice"),
        ];
        Assert.Equal([4ul, 3ul, 2ul, 1ul], Seeker.Sort(parties).Select(party => party.Id));
        Assert.Equal([2ul, 4ul, 3ul, 1ul], (Seeker with { Cleared = new HashSet<uint> { 7 } }).Sort(parties).Select(party => party.Id));
    }

    [Fact]
    public void Counts_the_others_by_their_reason() => Assert.Equal(
        ["Two have no place for an Astrologian", "One asks for item level 785"],
        PartySeeker.DescribeObstacles([(Party(1, [], [], 785), Obstacle.ItemLevel), (Party(2, [], []), Obstacle.NoPlace), (Party(3, [], []), Obstacle.NoPlace)], "Astrologian"));

    [Fact]
    public void Links_the_card_of_the_duty_for_the_job_they_are_on()
    {
        PartyListing[] parties = [Party(1, ["PLD"], [["WAR", "SGE"]])];
        Assert.Contains("/parties/7", System.Text.Json.JsonSerializer.Serialize(PartyFinder.Describe(parties, null, null, 15, Seeker).Facts), StringComparison.Ordinal);
        Assert.DoesNotContain("/parties/7", System.Text.Json.JsonSerializer.Serialize(PartyFinder.Describe(parties, null, "SGE", 15, Seeker).Facts), StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("P2 prog, know P1, chill", "P2 prog: practicing phase 2|know P1: you should know phase 1")]
    [InlineData("Farm 1 chest, BYO food", "Farm: clearing it many times, so everybody knows the fight|1 chest: somebody has cleared it this week, so less loot drops|BYO food: bring your own food")]
    [InlineData("phase 3 progression", "phase 3 progression: practicing phase 3")]
    [InlineData("a2c MT pls", "a2c: they know the fight and want to clear it now|MT: main tank")]
    [InlineData("the most program farmers, mt st bis wt mine", "")]
    [InlineData("", "")]
    public void Explains_what_everybody_means_by_the_short_words(string words, string expected) =>
        Assert.Equal(expected, string.Join('|', PartyWords.Explain(words).Select(one => $"{one.Term}: {one.Meaning}")));

    private sealed class NoListings : IPartyFinderGui
    {
        public event IPartyFinderGui.PartyFinderListingEventDelegate ReceiveListing
        {
            add { }
            remove { }
        }
    }
}
