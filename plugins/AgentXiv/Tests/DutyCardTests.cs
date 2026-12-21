using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.Duties;
using AgentXiv.Game.State;
using AgentXiv.Game.Unlocks;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>What the player can queue for. Only their press on our page joins or leaves a queue, or opens the Duty Finder.</summary>
public sealed class DutyCardTests : IDisposable
{
    private const uint Knight = 1;
    private const uint Painter = 2;
    private const uint Weaver = 3;
    private static readonly JobGroup Fighters = new(null, new HashSet<uint> { Knight, Painter });

    private static readonly GameFiles Files = new(null!, new GameNames(
        [new ItemMatch(100, "Moon Hat", 1, "Head", 1, 50, true)], new Dictionary<uint, string>(), [],
        [new JobMatch(Knight, "MKN", "Moon Knight", "tank"), new JobMatch(Painter, "MPT", "Moon Painter", "caster"), new JobMatch(Weaver, "MWV", "Moon Weaver", "crafter")],
        Unlocks: new Duties(
            Dungeon(4, "Moon Cellar", 15, 0, isForLeveling: true), Dungeon(5, "Moon Vault", 25, 30, isForLeveling: true), Dungeon(6, "Moon Vault (Hard)", 50, 80),
            Dungeon(7, "Moon Attic", 30, 40, isForLeveling: true), new DutyNode(8, "Moon Harbor (Savage)") { Kind = "Raid", Level = 50, Jobs = Fighters }, Dungeon(9, "Moon Loft", 26, 30, isForLeveling: true)),
        Roulettes: [new(1, "Leveling", 7, 16, 0, true), new(9, "Mentor", 7, 50, 0, true), new(8, "Level Cap Dungeons", 7, 50, 60, true), new(40, "Moon Conflict (Casual Match)", 7, 30, 0, false)]));

    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly QueueGame game = new();
    private readonly DutyCards cards;

    public DutyCardTests() => cards = new DutyCards(Files, game);

    public void Dispose() => folder.Delete(recursive: true);

    private static DutyNode Dungeon(uint id, string name, int level, int itemLevel, bool isForLeveling = false) =>
        new(id, name) { Kind = "Dungeon", Level = level, ItemLevel = itemLevel, Jobs = Fighters, IsInFinder = true, IsForLeveling = isForLeveling, Icon = 3 };

    [Theory]
    [InlineData("4", "4")]
    [InlineData("4.5.4-MKN", "4.5-MKN")]
    [InlineData("r1-MPT", "r1-MPT")]
    [InlineData("r0", null)]
    [InlineData("r256", null)]
    [InlineData("0", null)]
    [InlineData("1.2.3.4.5.6", null)]
    [InlineData("4-mkn", null)]
    [InlineData("4\n", null)]
    [InlineData("", null)]
    public void Reads_an_address(string code, string? same) => Assert.Equal(same, QueuePick.Read(code)?.ToString());

    [Fact]
    public async Task The_card_says_what_it_is_and_whether_they_can_go()
    {
        game.Settings = [FinderState.UnrestrictedParty, FinderState.LimitedLeveling];
        var card = await cards.DescribeAsync("5", default);
        Assert.Equal("""{"duties":[{"name":"Moon Vault","kind":"Dungeon","picture":"/game/duty/5.png","icon":"/game/icon/3.png","level":25,"itemLevel":30,"isNew":true}],"job":{"name":"Moon Knight","level":28},"settings":["Unrestricted Party"]}""", card.ToJsonString());

        var roulette = await cards.DescribeAsync("r1", default);
        Assert.Equal("""{"name":"Leveling","picture":"/game/icon/7.png","level":16,"hasBonus":true}""", roulette["roulette"]!.ToJsonString());
        Assert.Equal(2, roulette["settings"]!.AsArray().Count);
        game.Taken = [1];
        Assert.False((bool)(await cards.DescribeAsync("r1", default))["roulette"]!["hasBonus"]!);
        // This one never has a bonus.
        Assert.Null((await cards.DescribeAsync("r40", default))["roulette"]!["hasBonus"]);
    }

    [Theory]
    [InlineData("7", "haven’t unlocked Moon Attic")]
    [InlineData("4.7", "haven’t unlocked Moon Attic")]
    [InlineData("6", "level 50 for this, and your Moon Knight is level 28")]
    [InlineData("4-MPT", "Switch to Moon Painter first, or you’d go as Moon Knight")]
    [InlineData("9", "item level 30 for this, and yours is 29")]
    [InlineData("r8", "level 50")]
    [InlineData("8", "doesn’t have this one")]
    [InlineData("4.8", "doesn’t have this one")]
    [InlineData("999", "doesn’t have this one")]
    [InlineData("r3", "doesn’t have this one")]
    [InlineData("4-XXX", "doesn’t have this one")]
    public async Task What_they_cannot_enter_is_never_asked_for(string code, string reason)
    {
        game.ItemLevel = code == "9" ? 29 : 50;
        Assert.Contains(reason, (string?)(await cards.DescribeAsync(code, default))["problem"], StringComparison.Ordinal);
        Assert.Contains(reason, (string?)(await cards.JoinAsync(code, default))["problem"], StringComparison.Ordinal);
        Assert.Empty(game.Did);
    }

    [Fact]
    public async Task A_crafter_has_to_switch_and_an_unrestricted_party_needs_no_gear()
    {
        game.Job = Weaver;
        Assert.Contains("can’t go in as Moon Weaver", (string?)(await cards.JoinAsync("r1", default))["problem"], StringComparison.Ordinal);
        game.Job = Knight;
        game.ItemLevel = 1;
        game.Settings = [FinderState.UnrestrictedParty];
        Assert.Null((await cards.DescribeAsync("5", default))["problem"]);
        game.Trouble = "You left a duty early.";
        Assert.Equal(game.Trouble, (string?)(await cards.JoinAsync("5", default))["problem"]);
        Assert.Empty(game.Did);
    }

    [Fact]
    public async Task In_a_queue_it_says_how_that_is_going()
    {
        game.Queue = new(QueueStep.Waiting, ["Moon Vault", "Moon Cellar"], "MKN", TimeSpan.FromSeconds(75), null, 12, ["tanks 1/1"], new(0, [5, 4]));
        var card = await cards.DescribeAsync("4.5-MKN", default);
        Assert.Equal("""{"isThis":true,"names":["Moon Vault","Moon Cellar"],"step":"waiting","job":"MKN","waitedSeconds":75,"average":"12 minutes","found":["tanks 1/1"]}""", card["queue"]!.ToJsonString());
        var other = await cards.DescribeAsync("7", default);
        Assert.False((bool)other["queue"]!["isThis"]!);
        Assert.Null(other["problem"]);
        Assert.Contains("already in a queue", (string?)(await cards.JoinAsync("4", default))["problem"], StringComparison.Ordinal);
        Assert.Empty(game.Did);
    }

    [Fact]
    public async Task Finds_the_best_dungeons_to_level_a_job_in()
    {
        var found = await cards.FindAsync([], "MPT", default);
        // The Attic is locked, and the Loft and the Vault are above this job.
        Assert.Equal("""[{"name":"Moon Cellar","kind":"Dungeon","card":"/duty/4-MPT","level":15,"cleared":true}]""", found["dungeonsToLevelIn"]!.ToJsonString());
        Assert.Equal("""["/duty/r1-MPT"]""", new JsonArray([.. found["roulettes"]!.AsArray().Select(one => one!["card"]!.DeepClone())]).ToJsonString());
        Assert.Contains("Moon Knight now", (string?)found["note"], StringComparison.Ordinal);
        Assert.Equal(["Moon Loft", "Moon Vault", "Moon Cellar"], (await cards.FindAsync([], "Moon Knight", default))["dungeonsToLevelIn"]!.AsArray().Select(one => (string)one!["name"]!));
        Assert.Contains("no job", (string?)(await cards.FindAsync([], "ABC", default))["problem"], StringComparison.Ordinal);
    }

    [Fact]
    public async Task Finds_duties_and_roulettes_by_name()
    {
        var found = await cards.FindAsync(["moon vault", "Moon Cellar"], null, default);
        Assert.Equal("/duty/5.4", (string?)found["cardForAll"]);
        Assert.Null(found["roulettes"]);
        var mixed = (await cards.FindAsync(["Duty Roulette: Leveling", "leveling roulette", "Hard", "Moon", "Moon Harbor (Savage)"], null, default))["found"]!.AsArray();
        Assert.Equal(["/duty/r1", "/duty/r1", "/duty/6", null, null], mixed.Select(one => (string?)one!["card"]));
        Assert.Equal(5, mixed[3]!["closest"]!.AsArray().Count);
        Assert.Contains("another way", (string?)mixed[4]!["problem"], StringComparison.Ordinal);
        Assert.Empty(game.Did);
    }

    [Fact]
    public async Task Only_the_buttons_on_our_page_reach_the_queue()
    {
        using var app = new App(new AppOptions { WebRoot = folder.FullName, DataFolder = folder.FullName, Protector = new NoProtector(), Files = Files, Game = game, Port = 0, OnError = (_, _) => { } });
        using var http = new HttpClient { BaseAddress = new Uri(app.Address) };
        var ours = app.Address.TrimEnd('/');
        foreach (var button in new[] { "join", "leave", "open" })
        {
            foreach (var origin in new[] { null, "https://example.com", "http://127.0.0.1:3000" })
                Assert.Equal(HttpStatusCode.Forbidden, (await PostAsync($"/api/duty/4/{button}", origin)).Status);
            using var looked = await http.GetAsync($"/api/duty/4/{button}");
            Assert.False(looked.IsSuccessStatusCode);
        }

        Assert.Contains("Moon Cellar", await http.GetStringAsync("/api/duty/4"), StringComparison.Ordinal);
        foreach (var unknown in new[] { "/api/duty/4", "/api/duty/4/accept", "/api/duty/4/commence", "/api/duty/8/open", "/api/duty/999/join", "/api/duty/4/join/1", "/duty/4/join" })
            Assert.DoesNotContain("done", (await PostAsync(unknown, ours)).Text, StringComparison.Ordinal);
        Assert.Empty(game.Did);

        foreach (var button in new[] { "4.5-MKN/join", "r1/open", "4/leave" })
            Assert.Equal("""{"done":true}""", (await PostAsync($"/api/duty/{button}", ours)).Text);
        Assert.Equal(["join 4.5-MKN", "open r1", "leave"], game.Did);

        async Task<(HttpStatusCode Status, string Text)> PostAsync(string path, string? origin)
        {
            using var request = new HttpRequestMessage(HttpMethod.Post, path);
            if (origin is not null)
                request.Headers.Add("Origin", origin);
            using var answer = await http.SendAsync(request);
            return (answer.StatusCode, await answer.Content.ReadAsStringAsync());
        }
    }

    private sealed class NoProtector : IProtector
    {
        public byte[] Protect(byte[] data) => data;

        public byte[] Unprotect(byte[] data) => data;
    }

    /// <summary>A level 28 Moon Knight who hasn't unlocked the Attic.</summary>
    private sealed class QueueGame : QuietGame
    {
        public uint Job { get; set; } = Knight;
        public int ItemLevel { get; set; } = 50;
        public string? Trouble { get; set; }
        public QueueSnapshot? Queue { get; set; }
        public IReadOnlyList<string> Settings { get; set; } = [];
        public HashSet<uint> Taken { get; set; } = [];
        public List<string> Did { get; } = [];

        public override Task<Journey?> GetJourneyAsync(IReadOnlyList<uint> quests, IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<Journey?>(new(
            new HashSet<uint>(), new Dictionary<uint, byte>(), new Dictionary<uint, int> { [Knight] = 28, [Painter] = 20, [Weaver] = 50 }, Job, ItemLevel, 1,
            duties.Where(duty => duty != 7).ToHashSet(), duties.Where(duty => duty == 4).ToHashSet(), null));

        public override Task<FinderState?> GetDutyFinderAsync(CancellationToken ct) => Task.FromResult<FinderState?>(new(Queue, Settings, Trouble, Taken));

        public override Task<string?> JoinQueueAsync(QueuePick pick, CancellationToken ct) => Note($"join {pick}");

        public override Task<string?> LeaveQueueAsync(CancellationToken ct) => Note("leave");

        public override Task<string?> OpenDutyFinderAsync(QueuePick pick, CancellationToken ct) => Note($"open {pick}");

        private Task<string?> Note(string what)
        {
            Did.Add(what);
            return Task.FromResult<string?>(null);
        }
    }

    private sealed class Duties(params DutyNode[] duties) : IUnlockFiles
    {
        public IReadOnlyList<Unlockable> All { get; } = [.. duties.Select(duty => new Unlockable(UnlockKind.Duty, duty.Id, duty.Name, []))];

        public QuestNode? FindQuest(uint id) => null;

        public DutyNode? FindDuty(uint id) => Array.Find(duties, duty => duty.Id == id);

        public uint? FindJobQuest(uint job) => null;

        public QuestPlace? FindStart(uint quest) => null;

        public QuestPlace? FindStep(uint quest, byte step) => null;

        public string? FindCompany(uint id) => null;
    }
}
