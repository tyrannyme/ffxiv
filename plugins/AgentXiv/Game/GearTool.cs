using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>Tells the AI what a best-in-slot sheet says, and what of it the player has.</summary>
public sealed class GearTool(GameFiles files, HttpClient http, ILiveGame? game)
{
    private const int MostSets = 12;

    private readonly BestInSlotSheets sheets = new(files, http);

    public IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "get_best_in_slot",
            "The best-in-slot gear of a job, with materia, relic stats and food, as its mentors publish it, and which of it the player has. Use it instead of the web for " +
            "\"what's BiS?\". Without an ultimate it is the gear for the current savage tier: a goal for raiders, not the next upgrade for everybody. " +
            "For more than one ultimate, call it once for each, at the same time.",
            Schema.Object(
                Schema.Text("job", "Its name or its three letters, such as Warrior or WAR.").Required(),
                Schema.Choice("ultimate", $"The one they ask about, or none. {string.Join(", ", Ultimate.All.Select(one => $"{one.Short}: {one.Name}"))}.", ["none", .. Ultimate.All.Select(one => one.Short)])),
            async (arguments, ct) =>
            {
                if (files.FindJob(arguments.Need("job")) is not { } job)
                    throw new InvalidOperationException("There is no job with that name.");
                var asked = arguments.Text("ultimate");
                var fight = asked is null or "none" ? null : Ultimate.Find(asked) ?? throw new InvalidOperationException("There is no ultimate with that name.");
                return (await FindAsync(job, fight, ct).ConfigureAwait(false)).ToJsonString();
            }),
    ];

    private async Task<JsonObject> FindAsync(JobMatch job, Ultimate? fight, CancellationToken ct)
    {
        var sync = fight is null ? null : files.FindItemLevelSync(fight.Duty);
        var sheet = await sheets.ReadAsync(job, fight, ct).ConfigureAwait(false);
        string? note = null;
        if (sheet is null && fight is not null)
        {
            // The current sets are only right where the fight doesn't lower their item level.
            var current = await sheets.ReadAsync(job, null, ct).ConfigureAwait(false);
            if (current is null || sync is null || (sync > 0 && current.Sets.SelectMany(set => set.Gear.Values).Any(item => item.ItemLevel > sync)))
            {
                return Problem($"xivgear.app has no set for {job.Name} in {fight.Name}. " + (sync > 0
                    ? $"That fight lowers gear to item level {sync}, so the current best-in-slot set isn't the best there. Say that, and look on the web."
                    : "Look on the web."));
            }

            sheet = current;
            note = $"There is no set for {job.Name} made for {fight.Name}. These are the job's current savage sets. The fight doesn't lower their item level, so they are right there too. Say that.";
        }

        if (sheet is null)
            return Problem($"xivgear.app has no current best-in-slot set for {job.Name}. Look on the web, and tell the player where the set is from and which patch it is for.");

        Belongings? mine = null;
        try
        {
            if (game is not null)
                mine = await game.GetBelongingsAsync([.. sheet.Sets.SelectMany(set => set.Gear.Values).Select(item => item.Id).OfType<uint>().Distinct()], ct).ConfigureAwait(false);
        }
        catch (TimeoutException)
        {
            // The sets are still right without what the player has.
        }

        return Describe(sheet, job, fight, sync, mine, note);

        static JsonObject Problem(string text) => new() { ["problem"] = text };
    }

    /// <param name="sync">The item level that the fight lowers gear to, 0 when it doesn't.</param>
    public static JsonObject Describe(GearSheet sheet, JobMatch job, Ultimate? fight, int? sync, Belongings? mine, string? note = null)
    {
        var sets = sheet.Sets.Take(MostSets).ToArray();
        // Most sets of a sheet differ in a few places only.
        var same = sets.Length < 2 ? [] : sets[0].Gear.Where(slot => sets.All(set => set.Gear.GetValueOrDefault(slot.Key) == slot.Value)).Select(slot => slot.Key).ToHashSet();
        return ItemTools.Tidy(new JsonObject
        {
            ["job"] = job.Name,
            ["ultimate"] = fight?.Name,
            ["note"] = note,
            ["level"] = fight?.Level,
            ["itemLevelSync"] = fight is null ? null : sync is 0 ? "none" : sync,
            ["madeForItemLevelSync"] = fight is not null && note is null && sync > 0 && sheet.MadeFor != sync ? sheet.MadeFor : null,
            ["list"] = sheet.Name,
            ["updated"] = sheet.Updated,
            ["inEverySet"] = same.Count > 0 ? Gear(sets[0], slot => same.Contains(slot)) : null,
            ["sets"] = new JsonArray([.. sets.Select(set => ItemTools.Tidy(new JsonObject
            {
                ["name"] = set.Name,
                ["heading"] = set.Heading,
                ["note"] = set.Note,
                ["gear"] = Gear(set, slot => !same.Contains(slot)),
                ["food"] = set.Food,
            }))]),
            ["moreSets"] = sheet.Sets.Count > sets.Length ? sheet.Sets.Count - sets.Length : null,
            ["playerHas"] = mine is null ? null : DescribeOwned(sets, mine),
            ["source"] = sheet.Source,
        });

        static JsonObject Gear(SheetSet set, Func<string, bool> wanted) =>
            new(set.Gear.Where(slot => wanted(slot.Key)).Select(slot => KeyValuePair.Create<string, JsonNode?>(slot.Key, slot.Value.ToString())));
    }

    private static JsonObject DescribeOwned(IEnumerable<SheetSet> sets, Belongings mine)
    {
        var owned = new JsonObject();
        foreach (var item in sets.SelectMany(set => set.Gear.Values).Where(item => item.Id is not null).DistinctBy(item => item.Id))
        {
            if (mine.Worn.FirstOrDefault(worn => worn.Name == item.Name) is { } worn)
                owned[item.Name] = $"wears it{((worn.Stats ?? worn.Materia) is { } put ? $" with {put}" : "")}";
            else if (mine.Have.GetValueOrDefault(item.Id!.Value) > 0)
                owned[item.Name] = item.RelicStats is null ? "in the bags or armoury chest" : "in the bags or armoury chest, with stats that aren't known here";
        }

        return new JsonObject
        {
            ["items"] = owned,
            ["about"] = "This looked at what they wear, their bags and their armoury chest. It did not look in the saddlebag, at retainers or in the glamour dresser. So never say that they don't have an item: say that it isn't in those three, and that you didn't look in the saddlebag.",
        };
    }
}
