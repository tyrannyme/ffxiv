using System;
using System.Collections.Generic;
using System.Linq;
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
        var (text, _) = PartyFinder.Describe(open, "moonlit", "war", 15);
        Assert.StartsWith("1 of the 3 listings", text, StringComparison.Ordinal);
        Assert.Contains("Moonlit Tower (Savage), Mossy Quill of Exampleworld: 5/8, item level 780 or more. In it: PLD WHM. Free: WAR/DRK; 2× BRD. Set: Practice. \"a2c, bring food\"", text, StringComparison.Ordinal);
        Assert.DoesNotContain("fresh prog", text, StringComparison.Ordinal);
    }

    [Fact]
    public void Without_listings_it_says_what_opens_them() =>
        Assert.Contains("while the player looks at Party Finder", PartyFinder.Describe([], null, null, 15).Text, StringComparison.Ordinal);

    private sealed class NoListings : IPartyFinderGui
    {
        public event IPartyFinderGui.PartyFinderListingEventDelegate ReceiveListing
        {
            add { }
            remove { }
        }
    }
}
