using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Story;
using AgentXiv.Game.Unlocks;
using Xunit;

namespace AgentXiv.Tests;

public sealed class StoryTests
{
    private static readonly MadeUp Files = new(
    [
        // Two cities, and then one road.
        new(1, "From the North") { Level = 1 },
        new(2, "From the South") { Level = 1 },
        new(3, "Both Roads Meet") { Previous = [1, 2], IsAnyPreviousEnough = true, Level = 4 },
        // One for each company.
        new(4, "For the Sun") { Previous = [3], Level = 20 },
        new(5, "For the Moon") { Previous = [3], Level = 20 },
        new(6, "A Quiet Sea") { Previous = [4, 5], IsAnyPreviousEnough = true, Level = 21 },
        // Two ways at once.
        new(7, "To the Harbor") { Previous = [6], Level = 22 },
        new(8, "To the Tower") { Previous = [6], Level = 23 },
        new(9, "The Last Wave") { Previous = [7, 8], Level = 24 },
    ]);

    private static StoryLine Line(uint[] finished, params (uint Quest, byte Step)[] accepted) => StoryLine.Create(Files, Files, new(
        finished.ToHashSet(), accepted.ToDictionary(one => one.Quest, one => one.Step), new Dictionary<uint, int>(), 1, 1, 1, new HashSet<uint>(), new HashSet<uint>(), null));

    [Theory]
    [InlineData(3u, 1u)]
    [InlineData(6u, 1u, 3u, 5u)]
    [InlineData(7u, 1u, 3u, 5u, 6u)]
    [InlineData(8u, 1u, 3u, 5u, 6u, 7u)]
    [InlineData(9u, 1u, 3u, 5u, 6u, 7u, 8u)]
    public void Finds_where_the_story_goes_on(uint now, params uint[] finished)
    {
        var line = Line(finished);
        Assert.Equal(now, line.Now?.Id);
        Assert.Equal(finished, line.Past.Select(quest => quest.Id));
    }

    [Fact]
    public void The_quest_they_have_taken_comes_first() => Assert.Equal((8u, (byte)2), Line([1, 3, 4, 6], (8, 2)) is var line ? (line.Now!.Id, line.Step) : default);

    [Fact]
    public void Nothing_comes_after_the_end() => Assert.Null(Line([2, 3, 4, 6, 8, 7, 9]).Now);

    [Theory]
    [InlineData(0, "offer")]
    [InlineData(1, "offer", "one")]
    [InlineData(2, "offer", "one", "two")]
    [InlineData(255, "offer", "one", "two", "Thimble is here")]
    public void The_journal_stops_where_they_are(byte step, params string[] told) => Assert.Equal(told, Line([1], (3, step)).ReadNow(Files));

    [Fact]
    public void Without_the_rest_of_the_journal_only_its_start_is_safe() => Assert.Equal(["offer"], Line([1, 3, 4, 6, 7, 8], (9, 255)).ReadNow(Files));

    [Fact]
    public void A_quest_ends_with_its_journal_or_with_what_was_said_last()
    {
        Assert.Equal("Thimble is here end", StoryTools.ReadEnd(Files, 1, 100));
        Assert.Equal("THIMBLE: \"I am.\" PEBBLE: \"Then it's over.\"", StoryTools.ReadEnd(Files, 9, 25));
    }

    [Fact]
    public void Finds_somebody_in_the_journal_or_in_what_was_said()
    {
        Assert.Equal("Thimble is here", StoryTools.ReadAbout(Files, 1, "thimble"));
        Assert.Equal("MOSSYQUILL: \"Is Thimble here?\" THIMBLE: \"I am.\"", StoryTools.ReadAbout(Files, 9, "Thimble"));
        Assert.Equal("", StoryTools.ReadAbout(Files, 1, "Button"));
    }

    private sealed class MadeUp(QuestNode[] quests) : IStoryFiles, IUnlockFiles
    {
        public IReadOnlyList<uint> Quests => [.. quests.Select(quest => quest.Id)];

        public IReadOnlyList<Unlockable> All => [];

        public IReadOnlyList<string> ReadJournal(uint quest) => quest == 9 ? ["offer"] : ["offer", "one", "two", "Thimble is here", "end"];

        public IReadOnlyList<StoryTalk> ReadTalk(uint quest) => [new("PEBBLE", "We start."), new("MOSSYQUILL", "Is Thimble here?"), new("THIMBLE", "I am."), new("PEBBLE", "Then it's over.")];

        public string? FindExpansion(uint quest) => null;

        public QuestNode? FindQuest(uint id) => quests.FirstOrDefault(quest => quest.Id == id) is { } quest ? quest with { IsStory = true } : null;

        public DutyNode? FindDuty(uint id) => null;

        public uint? FindJobQuest(uint job) => null;

        public Game.QuestPlace? FindStart(uint quest) => null;

        public Game.QuestPlace? FindStep(uint quest, byte step) => null;

        public string? FindCompany(uint id) => null;
    }
}
