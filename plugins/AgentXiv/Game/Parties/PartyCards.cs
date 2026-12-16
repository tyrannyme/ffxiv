using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game.State;

namespace AgentXiv.Game.Parties;

/// <summary>The parties for one duty, for the card: those that take the player, the best one first, and why the others don't.</summary>
public sealed class PartyCards(GameFiles files, ILiveGame? game)
{
    private const int Most = 12;

    /// <summary>What the host set, in words. The rest is either usual or a reason that they can't join.</summary>
    private static readonly Dictionary<string, string> Settings = new()
    {
        ["DutyCompletion"] = "For the clear",
        ["Practice"] = "Practice",
        ["Loot"] = "For the loot",
        ["DutyCompleteWeeklyUnclaimed"] = "Only with this week’s reward still open",
        ["GreedOnly"] = "Greed only",
        ["Lootmaster"] = "The host gives out the loot",
        ["UnrestrictedParty"] = "Unrestricted party",
        ["MinimumIL"] = "Minimum item level",
        ["SilenceEcho"] = "No Echo",
        ["OnePlayerPerJob"] = "One player per job",
        ["World"] = "Only their own world",
        ["BeginnersWelcome"] = "Beginners welcome",
    };

    public async Task<JsonObject> DescribeAsync(uint duty, CancellationToken ct)
    {
        if (files.Unlocks.FindDuty(duty) is not { } named)
            return new() { ["problem"] = "There is no such duty." };
        if (game is null || await game.GetPartiesAsync(duty, ct).ConfigureAwait(false) is not { } search)
            return new() { ["problem"] = "Party Finder can’t be seen until you’re in the game." };

        var job = files.FindJob(search.Seeker.Job)?.Name ?? search.Seeker.Job;
        var parties = search.Seeker.Sort(search.Parties).Select(party => (Party: party, Why: search.Seeker.FindObstacle(party))).ToArray();
        var others = parties.Where(one => one.Why != Obstacle.None).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["name"] = named.Name,
            ["picture"] = $"/game/duty/{duty}.png",
            ["job"] = job,
            ["seenAt"] = parties.Length == 0 ? null : parties.Max(one => one.Party.SeenAt).ToUnixTimeMilliseconds(),
            ["fits"] = new JsonArray([.. parties.Where(one => one.Why == Obstacle.None).Take(Most).Select(one => (JsonNode?)Describe(one.Party))]),
            ["others"] = others.Length == 0 ? null : new JsonObject { ["count"] = others.Length, ["why"] = List(PartySeeker.DescribeObstacles(others, job)) },
        });
    }

    private JsonObject Describe(PartyListing party)
    {
        var terms = PartyWords.Explain(party.Description);
        var notes = party.Notes.Select(Settings.GetValueOrDefault).OfType<string>().ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            // As text, because it is longer than a number on the page can be.
            ["id"] = $"{party.Id}",
            ["words"] = party.Description,
            ["terms"] = terms.Count == 0 ? null : new JsonArray([.. terms.Select(one => (JsonNode?)new JsonObject { ["term"] = one.Term, ["meaning"] = one.Meaning })]),
            ["members"] = party.Members,
            ["size"] = party.Size,
            ["endsAt"] = party.EndsAt.ToUnixTimeMilliseconds(),
            ["joined"] = new JsonArray([.. party.Joined.Select(files.FindJob).OfType<JobMatch>().Select(job => (JsonNode?)new JsonObject { ["name"] = job.Name, ["picture"] = $"/game/icon/{62_100 + job.Id}.png" })]),
            ["itemLevel"] = party.ItemLevel > 0 ? party.ItemLevel : null,
            ["host"] = $"{party.Host} of {party.World}",
            ["notes"] = notes.Length == 0 ? null : List(notes),
        });
    }

    private static JsonArray List(IEnumerable<string> texts) => new([.. texts.Select(text => JsonValue.Create(text))]);
}
