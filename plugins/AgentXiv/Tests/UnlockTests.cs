using System;
using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game;
using AgentXiv.Game.Unlocks;
using Xunit;

namespace AgentXiv.Tests;

public sealed class UnlockTests
{
    private const uint Knight = 1;
    private const uint Weaver = 2;
    private static readonly JobGroup Fighters = new(null, new HashSet<uint> { Knight });

    private static readonly QuestPlace Pier = new("Pebble", "Moon Harbor", 12, 12, "/flag/Moon-Harbor/12.0/12.0", null, false);

    /// <summary>The story is 1, 2, 3 and 4. Quest 10 comes after 3 and opens the harbor, whose hard version a person opens.</summary>
    private static readonly MadeUp Files = new(
        [
            new(1, "Land Ahead") { IsStory = true, Level = 1, Jobs = Fighters },
            new(2, "A Quiet Sea") { IsStory = true, Previous = [1], Level = 10, Jobs = Fighters },
            new(3, "Rough Waters") { IsStory = true, Previous = [2], Level = 20, Jobs = Fighters },
            new(4, "The Last Wave") { IsStory = true, Previous = [3, 12], Level = 30, Jobs = Fighters },
            new(10, "Harbor Lights") { Previous = [3], Level = 25, Jobs = Fighters },
            new(11, "Harbor Nights") { Previous = [10], Level = 25, Jobs = Fighters },
            new(12, "The Key") { Previous = [1], Level = 5, Jobs = Fighters },
            new(20, "From the North") { Level = 1, Locks = [21] },
            new(21, "From the South") { Level = 1, Locks = [20] },
            new(22, "Both Roads Meet") { Previous = [20, 23], IsAnyPreviousEnough = true, Level = 2 },
            new(23, "Further South") { Previous = [21], Level = 1, Locks = [20] },
            new(30, "Fine Thread") { Level = 50, Jobs = new("Weaver", new HashSet<uint> { Weaver }) },
            new(31, "For the Sun Company") { Company = 1 },
            new(32, "For the Moon Company") { Company = 2 },
            new(40, "After the Harbor") { Duties = [100, 101], IsAnyDutyEnough = true },
        ],
        [
            new(100, "The Harbor") { Level = 25, ItemLevel = 30, Jobs = Fighters, Quests = [10] },
            new(101, "The Harbor (Savage)") { Level = 30, ItemLevel = 60, Jobs = Fighters, Person = Pier, After = 100, AfterQuest = 11 },
            new(102, "The Harbor, Again (Savage)") { Level = 30, ItemLevel = 65, Jobs = Fighters, After = 101 },
        ]);

    private static Journey Player(uint[]? finished = null, int level = 30, int weaver = 0, uint[]? cleared = null, uint[]? open = null, Dictionary<uint, byte>? accepted = null, uint company = 1) => new(
        (finished ?? []).ToHashSet(), accepted ?? [], new Dictionary<uint, int> { [Knight] = level, [Weaver] = weaver }, Knight, 50, company,
        (open ?? []).ToHashSet(), (cleared ?? []).ToHashSet(), null);

    private static UnlockPlanner Planner(Journey player) => new(Files, job => job == Knight ? "Moon Knight" : "Weaver", player);

    private static string[] Show(UnlockPlan plan) => [.. plan.Steps.Select(step => $"{step.Kind} {step.Name}{(step.Count > 1 ? $" x{step.Count}" : "")}")];

    private static string[] ShowDuty(uint duty, Journey player) => Show(Planner(player).PlanDuty(Files.FindDuty(duty)!));

    [Fact]
    public void Puts_the_quests_in_order_and_the_story_in_one_step()
    {
        Assert.Equal(["Story Land Ahead x3", "Quest Harbor Lights"], ShowDuty(100, Player()));
        Assert.Equal(["Story Rough Waters", "Quest Harbor Lights"], ShowDuty(100, Player([1, 2])));
    }

    [Fact]
    public void Puts_another_quest_where_the_story_needs_it() =>
        Assert.Equal(["Story Land Ahead x3", "Quest The Key", "Story The Last Wave"], Show(Planner(Player()).PlanQuest(4)));

    [Fact]
    public void Knows_what_they_have_already()
    {
        Assert.True(Planner(Player(open: [100])).PlanDuty(Files.FindDuty(100)!).IsOpen);
        Assert.True(Planner(Player([4])).PlanQuest(4).IsOpen);
        // Somebody who skipped the story has the duty without its quests.
        Assert.Empty(ShowDuty(101, Player(open: [101])));
    }

    [Fact]
    public void Follows_a_raid_back_to_its_first_quest()
    {
        Assert.Equal(
            ["Quest Harbor Lights", "Duty The Harbor", "Quest Harbor Nights", "Person Pebble", "Duty The Harbor (Savage)"],
            ShowDuty(102, Player([1, 2, 3])));
        Assert.Equal(["Person Pebble"], ShowDuty(101, Player([1, 2, 3, 10, 11], cleared: [100], open: [100])));
        Assert.Equal(["Duty The Harbor (Savage)"], ShowDuty(102, Player([1, 2, 3, 10, 11], cleared: [100], open: [100, 101])));
    }

    [Fact]
    public void Asks_for_nothing_from_before_a_quest_in_the_journal()
    {
        var plan = Planner(Player(accepted: new() { [10] = 2 })).PlanDuty(Files.FindDuty(100)!);

        var step = Assert.Single(plan.Steps);
        Assert.True(step.IsStarted);
        Assert.Equal("step 2", step.Place!.Person);
    }

    [Fact]
    public void Takes_the_road_the_player_is_on()
    {
        Assert.Equal(["Quest Further South", "Quest Both Roads Meet"], Show(Planner(Player([21])).PlanQuest(22)));
        Assert.Equal(["Quest Both Roads Meet"], Show(Planner(Player([20])).PlanQuest(22)));
        // Nothing is decided yet, so the shorter one.
        Assert.Equal(["Quest From the North", "Quest Both Roads Meet"], Show(Planner(Player()).PlanQuest(22)));
    }

    [Fact]
    public void Chooses_the_quest_of_their_own_company()
    {
        Assert.Equal(32u, Planner(Player(company: 2)).Choose([31, 32]));
        Assert.Equal(31u, Planner(Player([31], company: 2)).Choose([31, 32]));
        Assert.Equal("Be in the Sun Company", Planner(Player(company: 2)).PlanQuest(31).Steps[0].Needs);
    }

    [Fact]
    public void One_of_two_duties_can_be_enough()
    {
        Assert.Equal(["Quest After the Harbor"], Show(Planner(Player(cleared: [101])).PlanQuest(40)));
        Assert.Equal(["Quest Harbor Lights", "Duty The Harbor", "Quest After the Harbor"], Show(Planner(Player([1, 2, 3])).PlanQuest(40)));
    }

    [Fact]
    public void Says_which_levels_are_missing()
    {
        var plan = Planner(Player([1, 2, 3], level: 24)).PlanDuty(Files.FindDuty(101)!);

        Assert.Equal(
            [new("Level 30", "Your highest is Moon Knight, level 24", false), new UnlockNeed("Item level 60", "Yours is 50", false)], plan.Needs);
        Assert.Equal(new("Level 30", "You’re a level 31 Moon Knight", true), Planner(Player([1, 2, 3], level: 31)).PlanDuty(Files.FindDuty(101)!).Needs[0]);
    }

    [Fact]
    public void Only_the_job_that_a_quest_is_for_counts()
    {
        Assert.Equal("Level 50 Weaver", Planner(Player(level: 100)).PlanQuest(30).Steps[0].Needs);
        Assert.Null(Planner(Player(weaver: 50)).PlanQuest(30).Steps[0].Needs);
    }

    [Fact]
    public void Asks_the_game_about_everything_that_can_come_before()
    {
        var (quests, duties) = UnlockPlanner.FindAll(Files, [], 102);

        Assert.Equal([1u, 2u, 3u, 10u, 11u], quests.Order());
        Assert.Equal([100u, 101u, 102u], duties.Order());
    }

    [Theory]
    [InlineData("the harbor", "The Harbor")]
    [InlineData("Harbor", "The Harbor")]
    [InlineData("harbor again", "The Harbor, Again (Savage)")]
    [InlineData("wave", "The Last Wave")]
    [InlineData("glow", "Moon Glow")]
    [InlineData("savage", "The Harbor (Savage)|The Harbor, Again (Savage)")]
    [InlineData("flying", "")]
    [InlineData("'", "")]
    public void Finds_things_by_name(string asked, string names) =>
        Assert.Equal(names, string.Join('|', UnlockTools.Find(Files.All, asked).Select(one => one.Name)));

    /// <param name="duties">By their number.</param>
    private sealed class MadeUp(QuestNode[] quests, DutyNode[] duties) : IUnlockFiles
    {
        // Two actions of one quest, as glamour has.
        public IReadOnlyList<Unlockable> All { get; } =
        [
            .. duties.Select(duty => new Unlockable(UnlockKind.Duty, duty.Id, duty.Name, duty.Quests)),
            new(UnlockKind.Reward, 12, "Moon Glow", [12]), new(UnlockKind.Reward, 12, "Glow Plate", [12]),
            .. quests.Select(quest => new Unlockable(UnlockKind.Quest, quest.Id, quest.Name, [quest.Id])),
        ];

        public QuestNode? FindQuest(uint id) => Array.Find(quests, quest => quest.Id == id);

        public DutyNode? FindDuty(uint id) => Array.Find(duties, duty => duty.Id == id);

        public uint? FindJobQuest(uint job) => null;

        public QuestPlace? FindStart(uint quest) => Pier;

        public QuestPlace? FindStep(uint quest, byte step) => Pier with { Person = $"step {step}" };

        public string? FindCompany(uint id) => id == 1 ? "Sun Company" : "Moon Company";
    }
}
