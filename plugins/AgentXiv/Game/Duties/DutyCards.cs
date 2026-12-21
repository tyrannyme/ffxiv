using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.State;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game.Duties;

/// <summary>
/// The card of something to queue for. The AI chooses what, and the game says whether the player can go. Its buttons join or leave the queue and open the
/// game's window, and only the player presses them. The tool here only looks.
/// </summary>
public sealed class DutyCards(GameFiles files, ILiveGame? game)
{
    private const int MostFound = 8;
    private const int MostToLevel = 3;
    private const string NoGame = "Your game is still busy loading. Try again in a moment.";
    private const string NoDuty = "The Duty Finder doesn’t have this one.";

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "ingame_find_duties",
            "What the player can queue for in the Duty Finder: duties by name, the best dungeons to level a job in, and every roulette with whether today’s bonus is still there. Says what’s in the way of each. "
                + "When the answer is something to queue for, end with a link to its `card` on a line of its own. The card has a button that joins the queue and one that opens the Duty Finder, and only the player can press them.",
            Schema.Object(
                Schema.List("names", $"The names of up to {QueuePick.MostDuties} duties or roulettes, as the game writes them.", new JsonObject { ["type"] = "string" }),
                Schema.Text("job", "The job they want to go as or level, such as PCT. The one they are now when left out.")),
            async (arguments, ct) => (await FindAsync(ItemTools.List(arguments["names"]).Select(name => name?.ToString().Trim() ?? "").Where(name => name.Length > 0).ToArray(), arguments.Text("job"), ct).ConfigureAwait(false)).ToJsonString()),
    ];

    /// <summary>For the card.</summary>
    public async Task<JsonObject> DescribeAsync(string code, CancellationToken ct)
    {
        if (Check(code) is not { } pick)
            return Problem(NoDuty);
        if (await LookAsync(pick.Duties, ct).ConfigureAwait(false) is not var (me, finder))
            return Problem(NoGame);

        var job = files.FindJob(me.Job);
        var roulette = FindRoulette(pick.Roulette);
        var duties = FindDuties(pick);
        return ItemTools.Tidy(new JsonObject
        {
            ["roulette"] = roulette is null ? null : ItemTools.Tidy(new JsonObject
            {
                ["name"] = roulette.Name,
                ["picture"] = $"/game/icon/{roulette.Picture}.png",
                ["level"] = roulette.Level > 1 ? roulette.Level : null,
                ["itemLevel"] = roulette.ItemLevel > 0 ? roulette.ItemLevel : null,
                ["hasBonus"] = roulette.HasBonus ? !finder.Taken.Contains(roulette.Id) : null,
            }),
            ["duties"] = duties.Count == 0 ? null : new JsonArray([.. duties.Select(duty => ItemTools.Tidy(new JsonObject
            {
                ["name"] = duty.Name,
                ["kind"] = duty.Kind,
                ["picture"] = $"/game/duty/{duty.Id}.png",
                ["icon"] = duty.Icon > 0 ? $"/game/icon/{duty.Icon}.png" : null,
                ["level"] = duty.Level,
                ["itemLevel"] = duty.ItemLevel > 0 ? duty.ItemLevel : null,
                ["isNew"] = me.Cleared.Contains(duty.Id) || !me.Open.Contains(duty.Id) ? null : true,
            }))]),
            ["job"] = job is null ? null : new JsonObject { ["name"] = job.Name, ["level"] = me.Levels.GetValueOrDefault(job.Id) },
            ["settings"] = finder.FindSettings(pick) is { Count: > 0 } settings ? new JsonArray([.. settings.Select(setting => JsonValue.Create(setting))]) : null,
            // Who is in a queue already has been let in.
            ["problem"] = finder.Queue is null ? FindProblem(pick, me, finder) : null,
            ["queue"] = finder.Queue is { } queue ? Describe(queue, pick) : null,
        });
    }

    /// <summary>The player pressed the button. Answers with the card as it is then, and with what went wrong.</summary>
    public async Task<JsonObject> JoinAsync(string code, CancellationToken ct)
    {
        if (Check(code) is not { } pick)
            return Problem(NoDuty);
        if (await LookAsync(pick.Duties, ct).ConfigureAwait(false) is not var (me, finder))
            return Problem(NoGame);
        // The game's window doesn't let them choose what they can't enter, so this doesn't ask for it either.
        var problem = finder.Queue is not null ? "You’re already in a queue." : FindProblem(pick, me, finder) ?? await game!.JoinQueueAsync(pick, ct).ConfigureAwait(false);
        return problem is null ? new JsonObject { ["done"] = true } : Problem(problem);
    }

    /// <summary>The player pressed the button.</summary>
    public async Task<JsonObject> LeaveAsync(CancellationToken ct) => Answer(game is null ? NoGame : await game.LeaveQueueAsync(ct).ConfigureAwait(false));

    /// <summary>The player pressed the button. A duty they can't enter yet is in the window too, and it says there what's missing.</summary>
    public async Task<JsonObject> OpenAsync(string code, CancellationToken ct) =>
        Answer(Check(code) is not { } pick ? NoDuty : game is null ? NoGame : await game.OpenDutyFinderAsync(pick, ct).ConfigureAwait(false));

    internal async Task<JsonObject> FindAsync(IReadOnlyList<string> names, string? asked, CancellationToken ct)
    {
        var wanted = asked is null ? null : files.FindJob(asked);
        if (asked is not null && wanted is null)
            return Problem($"There is no job called {asked}.");
        var all = files.Unlocks.All.Where(one => one.Kind == UnlockKind.Duty && files.Unlocks.FindDuty(one.Id) is { IsInFinder: true }).ToArray();
        var asks = names.Take(QueuePick.MostDuties).Select(name => (Name: name, Roulette: files.Roulettes.FirstOrDefault(roulette => IsNamed(roulette, name)), Duties: UnlockTools.Find(all, name))).ToArray();
        var toLevel = names.Count == 0 && wanted is not null ? all.Where(one => files.Unlocks.FindDuty(one.Id)!.IsForLeveling).ToArray() : [];
        var ids = asks.Where(ask => ask is { Roulette: null, Duties.Count: 1 }).Select(ask => ask.Duties[0].Id).Distinct().ToArray();
        if (await LookAsync([.. ids, .. toLevel.Select(one => one.Id)], ct).ConfigureAwait(false) is not var (me, finder))
            return Problem("No character is in the world, so what they can enter can’t be seen.");

        var job = wanted ?? files.FindJob(me.Job);
        var level = job is null ? 0 : me.Levels.GetValueOrDefault(job.Id);
        // They get the most experience from the highest dungeon that they can enter.
        var best = toLevel.Select(one => files.Unlocks.FindDuty(one.Id)!).Where(duty => duty.Level <= level && me.Open.Contains(duty.Id)).OrderByDescending(duty => duty.Level).Take(MostToLevel).ToArray();
        var several = asks.Length > 1 && ids.Length == asks.Length ? new QueuePick(0, ids, wanted?.Short) : null;
        return ItemTools.Tidy(new JsonObject
        {
            ["job"] = job is null ? null : new JsonObject { ["name"] = job.Name, ["level"] = level },
            ["found"] = asks.Length == 0 ? null : new JsonArray([.. asks.Select(ask => ask switch
            {
                { Roulette: { } roulette } => Describe(roulette),
                { Duties: [var one] } => Describe(files.Unlocks.FindDuty(one.Id)!),
                { Duties.Count: 0 } => new JsonObject { ["name"] = ask.Name, ["problem"] = $"{NoDuty} Savage fights of the latest tier, ultimates and deep dungeons are entered another way." },
                _ => new JsonObject { ["name"] = ask.Name, ["problem"] = "Several duties match.", ["closest"] = new JsonArray([.. ask.Duties.Take(MostFound).Select(one => JsonValue.Create(one.Name))]) },
            })]),
            ["cardForAll"] = several?.Address,
            ["dungeonsToLevelIn"] = toLevel.Length == 0 || level >= files.HighestLevel ? null : new JsonArray([.. best.Select(Describe)]),
            ["roulettes"] = names.Count > 0 ? null : new JsonArray([.. files.Roulettes.Where(roulette => roulette.Level <= level && roulette.Id != DutyRoulette.Mentor).Select(Describe)]),
            ["settingsThatAreOn"] = finder.Settings.Count > 0 ? new JsonArray([.. finder.Settings.Select(setting => JsonValue.Create(setting))]) : null,
            ["note"] = toLevel.Length > 0 && level >= files.HighestLevel ? $"{job!.Name} is at the highest level already."
                : job?.Id != me.Job ? $"They are {files.FindJob(me.Job)?.Name} now, and the card lets them join once they have switched. Offer to switch for them." : null,
        });

        JsonNode Describe(object what)
        {
            var (pick, name, needs, itemLevel, kind) = what is DutyRoulette roulette
                ? (new QueuePick(roulette.Id, [], wanted?.Short), roulette.Name, roulette.Level, roulette.ItemLevel, "Roulette")
                : what is DutyNode duty ? (new QueuePick(0, [duty.Id], wanted?.Short), duty.Name, duty.Level, duty.ItemLevel, duty.Kind) : throw new ArgumentException("Neither a roulette nor a duty.", nameof(what));
            return ItemTools.Tidy(new JsonObject
            {
                ["name"] = name,
                ["kind"] = kind,
                ["card"] = pick.Address,
                ["level"] = needs,
                ["itemLevel"] = itemLevel > 0 ? itemLevel : null,
                ["bonusLeftToday"] = what is DutyRoulette { HasBonus: true } daily ? !finder.Taken.Contains(daily.Id) : null,
                ["cleared"] = what is DutyNode ? me.Cleared.Contains(pick.Duties[0]) : null,
                // The model can switch the job, so that isn't in the way yet.
                ["problem"] = FindProblem(pick with { Job = null }, me with { Job = job?.Id ?? me.Job, ItemLevel = job?.Id == me.Job ? me.ItemLevel : int.MaxValue }, finder),
            });
        }
    }

    /// <summary>What goes to the game are numbers of roulettes and duties from its own files. Null for anything else.</summary>
    private QueuePick? Check(string code) =>
        QueuePick.Read(code) is { } pick && (pick.Roulette > 0 ? FindRoulette(pick.Roulette) is not null : FindDuties(pick).Count == pick.Duties.Count) && (pick.Job is null || files.FindJob(pick.Job) is not null) ? pick : null;

    private DutyRoulette? FindRoulette(byte id) => id == 0 ? null : files.Roulettes.FirstOrDefault(roulette => roulette.Id == id);

    private IReadOnlyList<DutyNode> FindDuties(QueuePick pick) => [.. pick.Duties.Select(files.Unlocks.FindDuty).OfType<DutyNode>().Where(duty => duty.IsInFinder)];

    private async Task<(Journey Me, FinderState Finder)?> LookAsync(IReadOnlyList<uint> duties, CancellationToken ct) =>
        game is not null && await game.GetJourneyAsync([], duties, ct).ConfigureAwait(false) is { } me && await game.GetDutyFinderAsync(ct).ConfigureAwait(false) is { } finder ? (me, finder) : null;

    /// <summary>Why the player can't join, or null. The server knows a few more reasons, such as what a party is missing.</summary>
    private string? FindProblem(QueuePick pick, Journey me, FinderState finder)
    {
        var duties = FindDuties(pick);
        // Guildhests are the only ones here that the game doesn't keep this for.
        if (duties.FirstOrDefault(duty => duty.Kind is not "Guildhest" && !me.Open.Contains(duty.Id)) is { } closed)
            return $"You haven’t unlocked {closed.Name} yet.";
        var job = files.FindJob(me.Job);
        if (pick.Job is { } wanted && wanted != job?.Short)
            return $"Switch to {files.FindJob(wanted)?.Name} first, or you’d go as {job?.Name ?? "something else"}.";
        if (job is null || job.Role is "crafter" or "gatherer" || duties.Any(duty => duty.Jobs is { } group && !group.Jobs.Contains(job.Id)))
            return $"You can’t go in as {job?.Name}. Switch to another job first.";

        var roulette = FindRoulette(pick.Roulette);
        var (level, itemLevel) = roulette is not null ? (roulette.Level, roulette.ItemLevel) : (duties.Max(duty => duty.Level), duties.Max(duty => duty.ItemLevel));
        if (me.Levels.GetValueOrDefault(job.Id) is var mine && mine < level)
            return $"You need to be level {level} for this, and your {job.Name} is level {mine}.";
        if (me.ItemLevel < itemLevel && !finder.Settings.Contains(FinderState.UnrestrictedParty))
            return $"You need item level {itemLevel} for this, and yours is {me.ItemLevel}.";
        return finder.Trouble;
    }

    private static JsonObject Describe(QueueSnapshot queue, QueuePick pick) => ItemTools.Tidy(new JsonObject
    {
        // They may be waiting for something else than this card.
        ["isThis"] = queue.Pick?.IsSame(pick) is true,
        ["names"] = new JsonArray([.. queue.Duties.Select(name => JsonValue.Create(name))]),
        ["step"] = queue.Step.ToString().ToLowerInvariant(),
        ["job"] = queue.Job,
        ["waitedSeconds"] = queue.Waited is { } waited ? (int)waited.TotalSeconds : null,
        ["position"] = AgentFormat.DescribePosition(queue),
        ["average"] = AgentFormat.DescribeAverage(queue),
        ["found"] = queue.Found is { } found ? new JsonArray([.. found.Select(role => JsonValue.Create(role))]) : null,
    });

    /// <summary>Somebody writes "Leveling", "leveling roulette" or its whole name.</summary>
    private static bool IsNamed(DutyRoulette roulette, string name)
    {
        var asked = name.Replace("Duty Roulette", "", StringComparison.OrdinalIgnoreCase).Replace("Daily Challenge", "", StringComparison.OrdinalIgnoreCase).Replace("roulette", "", StringComparison.OrdinalIgnoreCase).Trim(' ', ':');
        return roulette.Name.Equals(asked, StringComparison.OrdinalIgnoreCase);
    }

    private static JsonObject Answer(string? problem) => problem is null ? new JsonObject { ["done"] = true } : Problem(problem);

    private static JsonObject Problem(string text) => new() { ["problem"] = text };
}
