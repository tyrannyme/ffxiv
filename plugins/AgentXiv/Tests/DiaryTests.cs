using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using AgentXiv.Game.Diary;
using Xunit;

namespace AgentXiv.Tests;

public sealed class DiaryTests : IDisposable
{
    private const uint Raid = 50;
    private const uint Match = 51;
    private const uint Knight = 200;
    private static readonly DateTimeOffset Start = new(2026, 12, 15, 20, 0, 0, TimeSpan.Zero);

    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agent-xiv-diary-");
    private readonly DiaryStore store;
    private readonly DiaryBook book;
    private DiaryWriter writer;
    private DateTimeOffset now = Start;
    private int level = 90;
    private long gil = 1000;

    public DiaryTests()
    {
        store = new DiaryStore(folder.FullName);
        writer = new DiaryWriter(store);
        var clock = new PlayerClock();
        clock.Read(JsonNode.Parse("""{ "zone": "UTC", "offset": 0 }"""));
        book = new DiaryBook(new GameFiles(null!, new GameNames([], new Dictionary<uint, string>(), [], [new JobMatch(Knight, "MKN", "Moon Knight", "tank")], Diary: new Names())), store, clock);
    }

    public void Dispose() => folder.Delete(recursive: true);

    private void Play(int minutes, uint duty = 0, string? enemy = null, uint health = 100, string character = "1")
    {
        for (var second = 0; second < minutes * 60; second++, now += TimeSpan.FromSeconds(1))
            writer.Look(new Glance(character, "Mossy Quill", new Dictionary<int, (uint, int)> { [1] = (Knight, level), [2] = (9, 5) }, Knight, gil, 7, duty, enemy is not null, enemy, health), now);
    }

    private Session Only => Assert.Single(store.List(DateTimeOffset.UnixEpoch, DateTimeOffset.MaxValue));
    private Entry[] Entries => [.. store.ListEntries(Only)];
    private string[] Did => [.. book.Read(null, null, null, now)["sessions"]![0]!["did"]!.AsArray().Select(line => (string)line!)];

    [Fact]
    public void Writes_down_a_duty_with_its_wipes()
    {
        Play(10);
        Play(5, Raid, "Moon Cat", 900);
        // A small one that joins the fight isn't who they wiped on.
        Play(1, Raid, "Kitten", 5);
        Play(1, Raid);
        writer.Wipe();
        Play(8, Raid, "Moon Cat", 900);
        writer.Clear(Raid);
        Play(1, Raid);
        Play(3);
        writer.Close();

        var raid = Assert.Single(Entries);
        Assert.Equal((Raid, Knight, true, "Moon Cat"), (raid.What, raid.Job, raid.IsCleared, Assert.Single(raid.Wipes)));
        Assert.Equal(["20:10 The Moon as Moon Knight, cleared, 1 wipes (1 on Moon Cat), 16 min"], Did);
        Assert.Equal((Start, 29), (Only.Start, (int)Math.Round((Only.End - Only.Start).TotalMinutes)));
    }

    [Fact]
    public void Forgets_a_duty_that_they_only_looked_into()
    {
        Play(5);
        Play(0, Raid);
        writer.Look(new Glance("1", "Mossy Quill", new Dictionary<int, (uint, int)>(), Knight, gil, 7, Raid), now);
        Play(1);
        writer.Close();

        Assert.Empty(Entries);
    }

    [Fact]
    public void A_moment_without_a_duty_is_the_game_loading()
    {
        Play(5, Raid);
        writer.Look(new Glance("1", "Mossy Quill", new Dictionary<int, (uint, int)>(), Knight, gil, 7), now);
        Play(5, Raid);
        writer.Close();

        Assert.Single(Entries);
    }

    [Fact]
    public void Goes_on_after_a_lost_connection()
    {
        Play(10);
        Play(5, Raid);
        // The plugin starts again too.
        writer.Close();
        writer = new DiaryWriter(store);
        now += TimeSpan.FromMinutes(3);
        Play(5, Raid);
        writer.Clear(Raid);
        writer.Close();

        Assert.True(Assert.Single(Entries).IsCleared);
    }

    [Fact]
    public void A_long_break_starts_a_new_page()
    {
        Play(10);
        writer.Look(null, now);
        now += TimeSpan.FromMinutes(31);
        Play(10);
        Play(10, character: "2");
        writer.Close();

        Assert.Equal(3, store.List(DateTimeOffset.UnixEpoch, DateTimeOffset.MaxValue).Count);
        Assert.Equal("Mossy Quill", (string?)book.Read(null, null, null, now)["sessions"]![0]!["character"]);
    }

    [Fact]
    public void Levels_of_one_evening_are_one_line()
    {
        Play(5);
        level = 91;
        Play(5);
        level = 92;
        Play(5);

        Assert.Equal(["20:10 Moon Knight from level 90 to 92"], Did);
        Assert.Equal("now", ((string)book.Read(null, null, null, now)["sessions"]![0]!["when"]!).Split(' ')[^1]);
    }

    [Fact]
    public void Doesn_t_mistake_loading_for_levels()
    {
        writer.Look(new Glance("1", "Mossy Quill", new Dictionary<int, (uint, int)> { [1] = (Knight, 0), [2] = (9, 0) }, Knight, gil, 7), now);
        Play(6);

        Assert.Empty(Entries);
    }

    [Fact]
    public void The_card_has_the_same_lines()
    {
        Play(5);
        writer.Note(EntryKind.Quest, 1, now);
        Play(5);
        writer.Note(EntryKind.Quest, 2, now);
        writer.Note(EntryKind.Quest, 3, now);
        Play(20, Raid);
        writer.Note(EntryKind.Mount, 4, now);
        // Not in the game's files anymore.
        writer.Note(EntryKind.Mount, 99, now);
        Play(30, Match);
        writer.Clear(Match);
        gil = 800;
        Play(5);
        writer.Close();
        var card = book.Describe(Only.Id, now + TimeSpan.FromHours(1));

        Assert.Equal(["quest", "quest", "duty", "mount", "duty"], card["lines"]!.AsArray().Select(line => (string)line!["kind"]!));
        // The main story doesn't disappear between the rest.
        Assert.True((bool)card["lines"]![0]!["story"]!);
        Assert.Equal(["Moon Tea", "Moon Cake"], card["lines"]![1]!["names"]!.AsArray().Select(name => (string)name!));
        // A match is over when it's lost, too.
        Assert.Null(card["lines"]![4]!["cleared"]);
        Assert.Equal(("/game/duty/51.png", "Moon Harbor", -200), ((string)card["picture"]!, (string)card["place"]!, (long)card["gil"]!));
        Assert.Null(card["isNow"]);
        Assert.NotNull(book.Describe(404, now)["problem"]);
    }

    [Fact]
    public void Finds_things_at_any_time()
    {
        Play(10);
        Play(10, Raid, "Moon Cat");
        writer.Wipe();
        Play(10);
        now += TimeSpan.FromDays(30);
        Play(10, Raid, "Moon Cat");
        writer.Clear(Raid);
        Play(10);
        writer.Close();
        var answer = book.Read(null, null, "moon cat", now + TimeSpan.FromDays(30));

        // The second run has no wipe, so only the duty's own name finds it.
        Assert.Single(answer["sessions"]!.AsArray());
        Assert.Equal((2, 1), ((int)book.Read(null, null, "the moon", now)["inAll"]!["duties"]!, (int)book.Read(null, null, "the moon", now)["inAll"]!["wipes"]!));
        Assert.StartsWith("Thursday, January 14, 2027", (string?)book.Read(null, null, "the moon", now)["firstClear"]);
        Assert.Empty(book.Read(null, null, "sun", now)["sessions"]!.AsArray());
    }

    [Fact]
    public void Reads_the_days_they_ask_for()
    {
        Assert.NotNull(book.Read(null, null, null, now)["problem"]);
        Play(10);
        writer.Close();

        Assert.Single(book.Read("2026-12-15", "2026-12-15", null, now)["sessions"]!.AsArray());
        Assert.Empty(book.Read("2026-12-16", null, null, now)["sessions"]!.AsArray());
        Assert.NotNull(book.Read("yesterday", null, null, now)["problem"]);
        // After a break it is the last time they played.
        Assert.Single(book.Read(null, null, null, now + TimeSpan.FromDays(90))["sessions"]!.AsArray());
    }

    private sealed class Names : IDiaryNames
    {
        public Named? Find(EntryKind kind, uint id) => (kind, id) switch
        {
            (EntryKind.Duty, Raid) => new("The Moon", 1),
            (EntryKind.Duty, Match) => new("Moon Match", 2, IsWon: false),
            (EntryKind.Quest, 1) => new("Moonrise", 3, IsStory: true),
            (EntryKind.Quest, 2) => new("Moon Tea", 4),
            (EntryKind.Quest, 3) => new("Moon Cake", 4),
            (EntryKind.Mount, 4) => new("Moon Rabbit", 5),
            _ => null,
        };

        public string? FindZone(uint id) => id == 7 ? "Moon Harbor" : null;
    }
}
