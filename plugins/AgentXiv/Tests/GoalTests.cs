using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Unlocks;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>What the player wants. The AI says what to count, and the game does the counting.</summary>
public sealed class GoalTests : IDisposable
{
    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly HttpClient web = new();
    private readonly Wanderer game = new();
    private readonly GoalBook book;

    public GoalTests() => book = Open();

    public void Dispose()
    {
        web.Dispose();
        folder.Delete(recursive: true);
    }

    [Fact]
    public async Task Counts_what_it_takes_and_what_today_brings()
    {
        await RunAsync("""{"action":"pin","name":"Moon Chair","parts":[{"kind":"item","name":"moon nut","amount":300},{"kind":"society","name":"rabbits"}],"today":["roulettes","magic"],"how":"Nuts first."}""");
        game.Have[101] = 150;
        game.Society = (2, 50);

        var goal = await ReadAsync();
        // Half of the nuts, and 150 of the 300 to the highest rank.
        Assert.Equal(50, (int)goal["percent"]!);
        Assert.Equal(["150 of 300", "Recognized, 50 of 200 to Friendly"], goal["parts"]!.AsArray().Select(part => (string?)part!["text"]));
        // The rabbits' own quests come by themselves, and nothing is made up for "magic". What is done stands last.
        Assert.Equal("""[{"text":"3 society quests left today"},{"text":"All roulettes done for today","isDone":true}]""", goal["today"]!.ToJsonString());
        Assert.Equal("Goals they pinned: Moon Chair (50%).", await book.SummarizeAsync(default));
    }

    [Fact]
    public async Task Is_done_when_they_have_it_and_not_when_they_could_get_it()
    {
        await RunAsync("""{"action":"pin","name":"Moon Chair","parts":[{"kind":"item","name":"Moon Nut","amount":3}]}""");
        game.Have[101] = 9;
        var ready = await ReadAsync();
        Assert.True((bool?)ready["isReady"]);
        Assert.Null(ready["isDone"]);
        Assert.Null(ready["today"]);

        game.Owned.Add(100);
        Assert.True((bool?)(await ReadAsync())["isDone"]);
        Assert.Contains("already have Moon Chair", (await Assert.ThrowsAsync<InvalidOperationException>(() => RunAsync("""{"action":"pin","name":"Moon Chair","parts":[{"kind":"item","name":"Moon Nut"}]}"""))).Message, StringComparison.Ordinal);

        // Several of an item, or a job at its level, are done when the parts are there.
        await RunAsync("""{"action":"pin","name":"Moon Plank","parts":[{"kind":"item","name":"Moon Plank","amount":2}]}""");
        game.Have[102] = 1;
        Assert.Equal(50, (int)(await ReadAsync(1))["percent"]!);
        game.Have[102] = 2;
        Assert.True((bool?)(await ReadAsync(1))["isDone"]);
    }

    [Fact]
    public async Task Counts_an_achievement_as_the_game_does()
    {
        game.Hops = 120;
        // Its title is as good as its name.
        await RunAsync("""{"action":"pin","name":"Hop to It","parts":[{"kind":"achievement","name":"The hopper"}]}""");
        await book.PinAsync(null, null, 40, default);
        var goal = Assert.Single((await book.DescribeAsync(default))["goals"]!.AsArray())!;
        Assert.Equal(40, (int)goal["percent"]!);
        Assert.Equal("120 of 300", (string?)goal["parts"]![0]!["text"]);
        Assert.Equal("Hop 300 times.", (string?)goal["how"]);

        game.Hops = 300;
        Assert.True((bool?)(await ReadAsync())["isDone"]);
        Assert.Contains("already have Hop to It", (await Assert.ThrowsAsync<InvalidOperationException>(() => book.PinAsync(null, null, 40, default))).Message, StringComparison.Ordinal);
        await Assert.ThrowsAsync<InvalidOperationException>(() => book.PinAsync(null, null, 41, default));
    }

    [Theory]
    [InlineData("""{"action":"pin","name":"Moon Chair","parts":[]}""", "one to four parts")]
    [InlineData("""{"action":"pin","name":"Moon Chair","parts":[{"kind":"item","name":"Star Nut"}]}""", "no item called Star Nut")]
    [InlineData("""{"action":"pin","name":"Moon Chair","parts":[{"kind":"society","name":"Foxes"}]}""", "These are: Moon Rabbits")]
    [InlineData("""{"action":"drop","name":"Moon Chair"}""", "no goal called Moon Chair")]
    public async Task Only_what_the_game_knows_can_be_counted(string arguments, string reason)
    {
        Assert.Contains(reason, (await Assert.ThrowsAsync<InvalidOperationException>(() => RunAsync(arguments))).Message, StringComparison.Ordinal);
        Assert.Empty((await book.DescribeAsync(default))["goals"]!.AsArray());
    }

    [Fact]
    public async Task Stays_after_a_restart_for_this_character_only()
    {
        for (var number = 1; number <= GoalBook.Most; number++)
            await RunAsync($$"""{"action":"pin","name":"Wish {{number}}","parts":[{"kind":"item","name":"Moon Nut","amount":{{number}}}]}""");
        await Assert.ThrowsAsync<InvalidOperationException>(() => RunAsync("""{"action":"pin","name":"One more","parts":[{"kind":"item","name":"Moon Nut"}]}"""));
        // The same name again is a change of mind, and not another goal.
        await RunAsync("""{"action":"pin","name":"wish 1","parts":[{"kind":"item","name":"Moon Nut","amount":77}]}""");
        await RunAsync("""{"action":"drop","name":"Wish 3"}""");

        var later = Open();
        Assert.Equal(["Wish 2", "Wish 4", "Wish 5", "wish 1"], (await later.DescribeAsync(default))["goals"]!.AsArray().Select(goal => (string?)goal!["name"]));
        game.Character = 2;
        Assert.Empty((await later.DescribeAsync(default))["goals"]!.AsArray());
        game.Character = 0;
        Assert.NotNull((await later.DescribeAsync(default))["problem"]);
        await Assert.ThrowsAsync<InvalidOperationException>(() => later.DropAsync("12345678", default));
    }

    private GoalBook Open() => new(MadeUpGame.Files, new GoalStore(folder.FullName), new UnlockTools(MadeUpGame.Files, game), new ItemCards(MadeUpGame.Files, web, game), game);

    private async Task<string> RunAsync(string arguments) => (await book.Create().Single().Run(JsonNode.Parse(arguments)!.AsObject(), default)).Text;

    private async Task<JsonObject> ReadAsync(int index = 0) => (await book.DescribeAsync(default))["goals"]![index]!.AsObject();

    private sealed class Wanderer : QuietGame
    {
        public ulong Character { get; set; } = 1;
        public Dictionary<uint, long> Have { get; } = [];
        public HashSet<uint> Owned { get; } = [];
        public long Hops { get; set; }
        public (int, int) Society { get; set; } = (1, 0);

        public override Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct) => Task.FromResult<OpenTasks?>(new() { Roulettes = [new("Moon", true)], AlliedQuests = 3 });

        public override Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct) => Task.FromResult<Belongings?>(new(200, [], Have));

        public override Task<AchievementsNow?> GetAchievementsAsync(IReadOnlyList<uint> asked, CancellationToken ct) =>
            Task.FromResult<AchievementsNow?>(new([], Hops >= 300 ? asked.ToHashSet() : new HashSet<uint>()));

        public override Task<IReadOnlyDictionary<uint, (long Have, long Need)>> GetAchievementProgressAsync(IReadOnlyList<uint> asked, CancellationToken ct) =>
            Task.FromResult<IReadOnlyDictionary<uint, (long, long)>>(asked.ToDictionary(id => id, _ => (Hops, 300L)));

        public override Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct) => Task.FromResult(
            Character == 0 ? null : new Standings(Character, new Dictionary<uint, (int, int)> { [5] = Society }, things.Where(thing => Owned.Contains(thing.Id)).ToHashSet()));
    }
}
