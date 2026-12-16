using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using AgentXiv.Game.State;

namespace AgentXiv.Game.Parties;

/// <summary>Why the player can't join.</summary>
public enum Obstacle
{
    None,
    NoPlace,

    /// <summary>One player per job, and theirs is there already.</summary>
    JobTaken,
    ItemLevel,
    NotCleared,
    AlreadyCleared,
    Password,
}

/// <summary>Who looks for a party.</summary>
/// <param name="Job">Its three letters.</param>
/// <param name="Cleared">The duties they have cleared.</param>
public sealed record PartySeeker(string Job, int ItemLevel, IReadOnlySet<uint> Cleared)
{
    public Obstacle FindObstacle(PartyListing party) =>
        party.Has("Private") ? Obstacle.Password
        : !party.Takes(Job) ? Obstacle.NoPlace
        : party.Has("OnePlayerPerJob") && party.Joined.Contains(Job, StringComparer.OrdinalIgnoreCase) ? Obstacle.JobTaken
        : party.ItemLevel > ItemLevel ? Obstacle.ItemLevel
        : party.DutyId > 0 && !Cleared.Contains(party.DutyId) && (party.Has("DutyComplete") || party.Has("DutyCompleteWeeklyUnclaimed")) ? Obstacle.NotCleared
        : party.DutyId > 0 && Cleared.Contains(party.DutyId) && party.Has("DutyIncomplete") ? Obstacle.AlreadyCleared
        : Obstacle.None;

    /// <summary>The best one first: what they're there for, and then the one that starts the soonest.</summary>
    public IReadOnlyList<PartyListing> Sort(IEnumerable<PartyListing> parties) =>
    [
        .. parties.OrderBy(party => FindObstacle(party) == Obstacle.None ? 0 : 1)
            .ThenBy(party => Cleared.Contains(party.DutyId) == party.Has("Practice") ? 1 : 0)
            .ThenBy(party => party.Size - party.Members).ThenByDescending(party => party.SeenAt).ThenBy(party => party.Id),
    ];

    /// <summary>For each reason how many parties it keeps them out of, in a sentence without its dot.</summary>
    public static IReadOnlyList<string> DescribeObstacles(IReadOnlyList<(PartyListing Party, Obstacle Why)> parties, string job) =>
    [
        .. parties.GroupBy(one => one.Why).OrderByDescending(same => same.Count()).ThenBy(same => same.Key).Select(same =>
        {
            var isOne = same.Count() == 1;
            var count = same.Count() is > 0 and < 10 and var few ? Numbers[few - 1] : same.Count().ToString(CultureInfo.InvariantCulture);
            var named = $"{("AEIOU".Contains(job[0], StringComparison.Ordinal) ? "an" : "a")} {job}";
            return count + same.Key switch
            {
                Obstacle.NoPlace => isOne ? $" has no place for {named}" : $" have no place for {named}",
                Obstacle.JobTaken => isOne ? $" has {named} already" : $" have {named} already",
                Obstacle.ItemLevel => $"{(isOne ? " asks" : " ask")} for item level {same.Min(one => one.Party.ItemLevel)}{(isOne ? "" : " or more")}",
                Obstacle.NotCleared => isOne ? " is only for people who have cleared it" : " are only for people who have cleared it",
                Obstacle.AlreadyCleared => isOne ? " is only for people who haven’t cleared it" : " are only for people who haven’t cleared it",
                _ => isOne ? " has a password" : " have a password",
            };
        }),
    ];

    private static readonly string[] Numbers = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
}

/// <summary>The parties for one duty that the player has seen, and who they are.</summary>
public sealed record PartySearch(IReadOnlyList<PartyListing> Parties, PartySeeker Seeker);
