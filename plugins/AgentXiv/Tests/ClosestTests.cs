using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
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

/// <summary>What the player nearly has: the prices are the game's, and so is what they have.</summary>
public sealed class ClosestTests : IDisposable
{
    private const uint Coin = 1, Nut = 2, Horn = 10, Whistle = 11, Pup = 12, Song = 13, OldBlade = 20, NewBlade = 21, LastBlade = 22;

    private static readonly GameFiles Files = new(null!, new GameNames(
        [
            Thing(Coin, "Moon Coin"), Thing(Nut, "Moon Nut"), Thing(Horn, "Moon Horn"), Thing(Whistle, "Moon Whistle"), Thing(Pup, "Moon Pup"),
            Thing(Song, "Moon Song"), Thing(OldBlade, "Moon Blade"), Thing(NewBlade, "Moon Blade II"), Thing(LastBlade, "Moon Blade III"),
        ],
        new Dictionary<uint, string>(), [], [],
        Offers:
        [
            new(Pup, Collectible.Minion, [new(Coin, 100)]), new(Horn, Collectible.Mount, [new(Coin, 200)]), new(Horn, Collectible.Mount, [new(Nut, 10)]),
            new(Whistle, Collectible.Mount, [new(Nut, 40)], Achievement: 7), new(Song, Collectible.Music, [new(Coin, 1)]),
            new(NewBlade, Collectible.Relic, [new(Nut, 5), new(Coin, 400)], From: OldBlade), new(LastBlade, Collectible.Relic, [new(Nut, 1)], From: NewBlade),
        ],
        Achievements: [new(7, "Hop to It", "Hop 300 times.", 9, 10, 0, "Hopper"), new(8, "Hop More", "Hop 900 times.", 9, 10, Pup, null)]));

    private readonly HttpClient web = new(new NoSites());
    private readonly Collector game = new();
    private readonly ClosestFinder finder;

    public ClosestTests() => finder = new(Files, new ItemCards(Files, web, game), game);

    public void Dispose() => web.Dispose();

    [Fact]
    public async Task What_they_can_get_now_comes_first_and_then_what_is_nearest()
    {
        (game.Have[Coin], game.Have[Nut], game.Have[OldBlade]) = (200, 5, 1);
        var answer = await finder.FindAsync("any", default);
        // The horn also costs ten nuts, but they have the coins. Music is only looked at when they ask for it.
        Assert.Equal("/closest/10.12.21", (string?)answer["card"]);
        Assert.Equal(2, (int)answer["canGetNowInAll"]!);
        var blade = answer["found"]![2]!;
        Assert.Equal((75, "Moon Blade"), ((int)blade["percent"]!, (string?)blade["from"]));
        // The model gets no pictures.
        Assert.DoesNotContain("picture", answer.ToJsonString(), StringComparison.Ordinal);
        Assert.Equal("/closest/13", (string?)(await finder.FindAsync("music", default))["card"]);
    }

    [Fact]
    public async Task What_they_own_or_cannot_get_yet_does_not_come_first()
    {
        (game.Have[Nut], game.Have[Coin]) = (40, 90);
        game.Owned.Add(Horn);
        var found = (await finder.FindAsync("any", default))["found"]!.AsArray();
        Assert.Equal(["Moon Pup", "Moon Whistle"], found.Select(one => (string?)one!["name"]));
        Assert.Equal("the achievement Hop to It", (string?)found[1]!["first"]);
        Assert.Null(found[1]!["isReady"]);

        game.Complete.Add(7);
        Assert.True((bool?)(await finder.FindAsync("mounts", default))["found"]![0]!["isReady"]);
    }

    [Fact]
    public async Task Nearly_complete_is_what_the_game_says()
    {
        Assert.NotNull((await finder.FindAsync("achievements", default))["notSeen"]);
        game.Near = [7, 8, 999];
        game.Hops = 270;
        var answer = await finder.FindAsync("achievements", default);
        // One that gives something is worth more than a title.
        Assert.Equal("/closest/a8.a7", (string?)answer["card"]);
        Assert.Equal((90, "the title Hopper"), ((int)answer["found"]![1]!["percent"]!, (string?)answer["found"]![1]!["gives"]));
        Assert.Null(answer["notSeen"]);
    }

    [Fact]
    public async Task The_card_keeps_its_order_and_sees_what_came_true()
    {
        (game.Have[Coin], game.Hops) = (50, 300);
        game.Owned.Add(Horn);
        var found = (await finder.DescribeAsync("a7.12.10.999.a5.x", default))["found"]!.AsArray();
        Assert.Equal(["a7", "12", "10"], found.Select(one => (string?)one!["id"]));
        Assert.Equal([true, null, true], found.Select(one => (bool?)one!["isDone"]));
        Assert.Equal(50, (int)found[1]!["percent"]!);

        game.Character = 0;
        Assert.NotNull((await finder.DescribeAsync("12", default))["problem"]);
        Assert.NotNull((await finder.FindAsync("any", default))["problem"]);
    }

    [Fact]
    public async Task Says_when_nothing_is_close() => Assert.NotNull((await finder.FindAsync("any", default))["nothing"]);

    private static ItemMatch Thing(uint id, string name) => new(id, name, id, "Other", 1, 0, true);

    private sealed class NoSites : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) => Task.FromResult(new HttpResponseMessage(HttpStatusCode.NotFound));
    }

    private sealed class Collector : QuietGame
    {
        public ulong Character { get; set; } = 1;
        public Dictionary<uint, long> Have { get; } = [];
        public HashSet<uint> Owned { get; } = [];
        public HashSet<uint> Complete { get; } = [];
        public uint[]? Near { get; set; }
        public long Hops { get; set; }

        public override Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct) => Task.FromResult<Belongings?>(new(0, [], Have));

        public override Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct) => Task.FromResult(
            Character == 0 ? null : new Standings(Character, new Dictionary<uint, (int, int)>(), things.Where(thing => Owned.Contains(thing.Id)).ToHashSet()));

        public override Task<AchievementsNow?> GetAchievementsAsync(IReadOnlyList<uint> asked, CancellationToken ct) => Task.FromResult<AchievementsNow?>(new(Near, asked.Where(Complete.Contains).ToHashSet()));

        public override Task<IReadOnlyDictionary<uint, (long Have, long Need)>> GetAchievementProgressAsync(IReadOnlyList<uint> asked, CancellationToken ct) =>
            Task.FromResult<IReadOnlyDictionary<uint, (long, long)>>(asked.ToDictionary(id => id, _ => (Hops, 300L)));
    }
}
