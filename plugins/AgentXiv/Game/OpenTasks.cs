using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using AgentXiv.Game.Duties;

namespace AgentXiv.Game;

/// <summary>
/// What the running game says the player has done and has left, today and this week. Null is what it doesn't know (yet).
/// The limits in the texts are the game's own: HowToPage 1441 for 12 quests and 501 for 100 allowances, DescriptionString
/// 1643 for 12 deliveries, Addon 5610 for 9 seals.
/// </summary>
public sealed record OpenTasks
{
    /// <param name="Id">Its number, for a card that can join it.</param>
    public sealed record Roulette(string Name, bool IsDone, byte Id = 0);

    /// <param name="ClaimableSeals">Duties they did and have no seal for yet.</param>
    public sealed record WondrousTails(int Seals, int ClaimableSeals, int SecondChances, DateTimeOffset Deadline);

    /// <param name="Killed">How many of its marks are done, or null when they haven't taken the bill.</param>
    public sealed record HuntBill(string Name, bool IsWeekly, int? Killed, int Marks);

    /// <param name="Back">When it is back, or null when it isn't away.</param>
    public sealed record Errand(string Name, DateTimeOffset? Back);

    /// <param name="Mission">When the mission ends or ended, until they collect it. Null without one.</param>
    /// <param name="Training">The same for the training.</param>
    public sealed record Squad(DateTimeOffset? Mission, DateTimeOffset? Training);

    public sealed record LotteryEntry(string Plot, uint Number, bool HasResults);

    public IReadOnlyList<Roulette>? Roulettes { get; init; }
    public int? AlliedQuests { get; init; }
    public int? Leves { get; init; }
    public DateTimeOffset? NextMap { get; init; }
    public int? CustomDeliveries { get; init; }
    public (int Have, int Cap)? Tomestones { get; init; }

    public bool? HasJournal { get; init; }
    public WondrousTails? Journal { get; init; }

    public IReadOnlyList<HuntBill>? Bills { get; init; }
    public (int Donated, int Allowance)? Enclave { get; init; }

    /// <summary>The entries of the Challenge Log that aren't complete.</summary>
    public IReadOnlyList<string>? Challenges { get; init; }

    public IReadOnlyList<Errand>? Retainers { get; init; }

    /// <summary>Airships and submersibles.</summary>
    public IReadOnlyList<Errand>? Voyages { get; init; }

    /// <summary>Outside the workshop, the voyages are as they were when the player last opened Timers.</summary>
    public bool IsInWorkshop { get; init; }

    /// <summary>Null when they have no squadron.</summary>
    public Squad? Squadron { get; init; }

    public bool HasCarnivale { get; init; }
    public (bool Novice, bool Moderate, bool Advanced)? Carnivale { get; init; }

    /// <summary>Null when they didn't enter, or when that isn't known.</summary>
    public LotteryEntry? Lottery { get; init; }

    /// <summary>Currencies close to their cap: "Moon Coin 1,900 of 2,000".</summary>
    public IReadOnlyList<string> NearlyFull { get; init; } = [];

    private IEnumerable<Roulette>? OpenRoulettes => Roulettes?.Where(roulette => !roulette.IsDone);
    private int? TomestonesLeft => Tomestones is { } stones ? stones.Cap - stones.Have : null;

    public const string AlliedQuestsSource = "allied_quests";

    /// <summary>The daily and weekly things that can bring a goal closer.</summary>
    public static readonly IReadOnlyList<string> Sources =
        ["roulettes", AlliedQuestsSource, "hunt_bills", "treasure_map", "weekly_tomestones", "custom_deliveries", "wondrous_tails", "carnivale"];

    /// <summary>What is left of one of these, in a few words. Null when the game doesn't know, or when the player hasn't unlocked it.</summary>
    public (string Text, bool IsDone)? Find(string source, DateTimeOffset now) => source switch
    {
        "roulettes" when OpenRoulettes?.Count() is { } left => Left(left, "roulette", "today"),
        AlliedQuestsSource when AlliedQuests is { } left => Left(left, "society quest", "today"),
        "hunt_bills" when Bills?.Where(bill => !bill.IsWeekly).ToArray() is { Length: > 0 } bills => Left(bills.Count(bill => bill.Killed is not { } killed || killed < bill.Marks), "hunt bill", "today"),
        "treasure_map" when NextMap is { } map => map > now ? ("Map gathered for today", true) : ("A treasure map to gather", false),
        "weekly_tomestones" when TomestonesLeft is { } left => Left(left, "tomestone", "this week"),
        "custom_deliveries" when CustomDeliveries is { } left => Left(left, "custom delivery", "this week", "custom deliveries"),
        "wondrous_tails" when Journal is { } journal => journal.Seals >= 9 ? ("Wondrous Tails is full", true) : ($"{9 - journal.Seals} seals left in Wondrous Tails", false),
        "carnivale" when Carnivale is var (novice, moderate, advanced) => Left(new[] { novice, moderate, advanced }.Count(isDone => !isDone), "carnivale target", "this week"),
        _ => null,
    };

    private static (string, bool) Left(int left, string one, string when, string? many = null) =>
        left <= 0 ? ($"All {many ?? $"{one}s"} done {(when == "today" ? "for today" : when)}", true) : ($"{left:N0} {(left == 1 ? one : many ?? $"{one}s")} left {when}", false);

    /// <summary>One line for the note that comes with every message, or null when there is nothing to say.</summary>
    public string? Summarize(DateTimeOffset now)
    {
        string[] today =
        [
            .. Count(OpenRoulettes?.Count(), "duty roulettes"),
            .. Count(AlliedQuests, "Allied Society quests"),
            .. Count(Retainers?.Count(retainer => retainer.Back <= now), "retainers to send out again"),
            .. Squadron?.Mission <= now ? ["the squadron is back from its mission"] : Array.Empty<string>(),
        ];
        string[] week = [.. Count(TomestonesLeft, "weekly tomestones"), .. Count(CustomDeliveries, "custom deliveries")];
        return (today.Length, week.Length) switch
        {
            (0, 0) => null,
            (_, 0) => $"Left today: {string.Join(", ", today)}.",
            (0, _) => $"Left this week: {string.Join(", ", week)}.",
            _ => $"Left today: {string.Join(", ", today)}. This week: {string.Join(", ", week)}.",
        };

        static IEnumerable<string> Count(int? count, string name) => count is > 0 ? [$"{count} {name}"] : [];
    }

    public string Describe(PlayerClock clock, DateTimeOffset now, bool withChallenges)
    {
        var text = new StringBuilder();
        List<string> unknown = [];

        text.AppendLine($"Today, until the daily reset {clock.Describe(FixedTimes.DailyReset.NextAfter(now), now)}:");
        Add("Duty roulettes", OpenRoulettes?.ToArray() is not { } open ? null : open.Length == 0 ? "all bonuses taken"
            : $"bonus left for {string.Join(", ", open.Select(roulette => roulette.Id > 0 ? $"{roulette.Name} (card {new QueuePick(roulette.Id, []).Address})" : roulette.Name))}. The character has the level for these, but may not have unlocked each", "can't be read right now");
        Add("Allied Society quests", AlliedQuests is { } quests ? $"{quests} of 12 left" : null, "none unlocked, or not loaded");
        Add("Hunt bills", DescribeBills(weekly: false), "none unlocked, or not loaded");
        Add("Treasure map", NextMap is not { } map ? null : map > now ? $"the next can be gathered {clock.Describe(map, now)}"
            : "can be gathered, unless they gathered one since they last opened Timers", "open Timers once and I'll know");

        text.AppendLine($"This week, until the weekly reset {clock.Describe(FixedTimes.WeeklyReset.NextAfter(now), now)}:");
        Add("Weekly tomestones", Tomestones is not var (have, cap) ? null : have >= cap ? $"all {cap} earned" : $"{have} of {cap} earned", "can't be read right now");
        Add("Custom deliveries", CustomDeliveries is { } deliveries ? $"{deliveries} of 12 left" : null, "no customer unlocked, or not loaded");
        Add("Wondrous Tails", HasJournal is not { } has ? null
            : !has ? "no journal, so they can ask Khloe Aliapoh in Idyllshire for one if they haven't had this week's"
            : Journal is not { } journal ? "a journal that has expired"
            : $"{journal.Seals} of 9 seals{(journal.ClaimableSeals > 0 ? $", {journal.ClaimableSeals} more to place now" : "")}, {journal.SecondChances} second chance points, to hand in before {clock.Describe(journal.Deadline, now)}",
            "can't be read right now");
        if (HasCarnivale)
        {
            Add("Masked Carnivale", Carnivale is not var (novice, moderate, advanced) ? null : (novice, moderate, advanced) is (true, true, true) ? "all three weekly targets done"
                : $"weekly targets left: {string.Join(", ", new[] { novice ? null : "novice", moderate ? null : "moderate", advanced ? null : "advanced" }.OfType<string>())}",
                "open Timers once and I'll know");
        }

        Add("Elite hunt bills", DescribeBills(weekly: true), "none unlocked, or not loaded");
        Add("Doman Enclave", Enclave is var (donated, allowance) ? $"{donated} of {allowance} gil donated" : null, "not unlocked, or visit the enclave once and I'll know");
        Add("Challenge Log", Challenges is { } entries ? $"{entries.Count} entries open{(withChallenges && entries.Count > 0 ? $": {string.Join(", ", entries)}" : "")}" : null, "open the Challenge Log once and I'll know");

        text.AppendLine("Any time:");
        Add("Levequests", Leves is { } leves ? $"{leves} of 100 allowances, {(leves >= 100 ? "full" : $"3 more {clock.Describe(FixedTimes.Leves.NextAfter(now), now)}")}" : null, "can't be read right now");
        Add("Retainer ventures", DescribeErrands(Retainers), "use a summoning bell once and I'll know");
        Add("Company voyages", DescribeErrands(Voyages) is { } voyages ? $"{voyages}{(IsInWorkshop || Voyages!.Count == 0 ? "" : ", unless somebody sent them out again since they last opened Timers")}" : null,
            "open the Estate side of Timers once and I'll know");
        if (Squadron is { } squad)
            Add("Adventurer squadron", $"{DescribeWork("mission", squad.Mission)}; {DescribeWork("training", squad.Training)}", "");
        if (Lottery is { } entry)
        {
            Add("Housing lottery", $"entered for {entry.Plot}, with number {entry.Number}. {(entry.HasResults
                ? "The results are out, so they can look at the placard there" : "No results yet")}, as of when they last opened Timers", "");
        }

        if (NearlyFull.Count > 0)
            Add("Nearly full, so they should spend some before they earn more", string.Join(", ", NearlyFull), "");

        unknown.Add("weekly raid loot, Mini and Jumbo Cactpot tickets, Grand Company supply missions and Fashion Report tries: no reliable reading, so ask them or let them look in the game");
        text.AppendLine("Not known, so never guess these:");
        foreach (var line in unknown)
            text.AppendLine($"- {line}");
        return text.ToString().TrimEnd();

        void Add(string name, string? known, string otherwise)
        {
            if (known is not null)
                text.AppendLine($"- {name}: {known}");
            else
                unknown.Add($"{name}: {otherwise}");
        }

        string DescribeWork(string work, DateTimeOffset? end) =>
            end is not { } done ? $"no {work} under way" : done <= now ? $"{work} complete, so there are results to collect" : $"{work} until {clock.Describe(done, now)}";

        string? DescribeErrands(IReadOnlyList<Errand>? errands) => errands is null ? null : errands.Count == 0 ? "none" : string.Join("; ", errands.Select(errand =>
            $"{errand.Name} {(errand.Back is not { } back ? "isn't away" : back <= now ? "is back" : $"is back {clock.Describe(back, now)}")}"));
    }

    private string? DescribeBills(bool weekly) => Bills?.Where(bill => bill.IsWeekly == weekly).ToArray() is { Length: > 0 } bills
        ? string.Join("; ", bills.Select(bill =>
            $"{bill.Name} {(bill.Killed is not { } killed ? "not taken" : killed >= bill.Marks ? "done" : $"taken, {killed} of {bill.Marks} marks done")}"))
        : null;
}
