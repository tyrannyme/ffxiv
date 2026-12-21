using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Reminders;
using AgentXiv.Game.Unlocks;
using Xunit;
using static AgentXiv.Tests.MomentTests;

namespace AgentXiv.Tests;

/// <summary>What the player waits for. They are told once, at the right moment, and in our words.</summary>
public sealed class ReminderTests : IDisposable
{
    private static readonly DateTimeOffset Now = Utc(12, 16, 19, 0);

    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly Sleeper game = new();
    private readonly List<string> told = [];
    private readonly ReminderBook book;

    public ReminderTests() => book = Open();

    public void Dispose() => folder.Delete(recursive: true);

    [Fact]
    public async Task Says_it_once_at_the_time_and_forgets_it_an_hour_later()
    {
        await AddAsync("""{"about":"time","name":"Raid night","at":"20:00","minutesBefore":10}""");
        await book.CheckAsync(Utc(12, 16, 19, 49), default);
        Assert.Empty(told);
        await book.CheckAsync(Utc(12, 16, 19, 50), default);
        await book.CheckAsync(Utc(12, 16, 20, 0), default);
        Assert.Equal(["Raid night (in 10 min)"], told);
        Assert.True((bool?)Assert.Single(await ReadAsync())!["isOver"]);
        Assert.Null(book.Summarize(Now));

        await book.CheckAsync(Utc(12, 16, 20, 51), default);
        Assert.Empty(await ReadAsync());
    }

    [Fact]
    public async Task Every_time_goes_on_after_a_restart()
    {
        await AddAsync("""{"about":"time","name":"Drink something","at":"20:00","everyTime":true}""");
        await book.CheckAsync(Utc(12, 16, 20, 0), default);
        await Open().CheckAsync(Utc(12, 17, 20, 0), default);
        Assert.Equal(["Drink something", "Drink something"], told);
        Assert.Contains("Drink something, every time", Open().Summarize(Utc(12, 17, 20, 1)), StringComparison.Ordinal);
    }

    [Fact]
    public async Task Says_when_it_was_if_the_game_was_off()
    {
        await AddAsync("""{"about":"time","name":"Raid night","at":"20:00"}""");
        await book.CheckAsync(Utc(12, 16, 22, 0), default);
        Assert.Equal(["Raid night. That was at 20:00."], told);
    }

    [Fact]
    public async Task Works_out_when_a_fish_bites()
    {
        var midnight = TimeToolTests.Midnight;
        await AddAsync("""{"about":"catch","name":"moon eel","minutesBefore":5}""", midnight);
        var eel = Assert.Single(await ReadAsync())!;
        var bites = DateTimeOffset.FromUnixTimeSeconds((long)eel["at"]!);
        Assert.Equal("Long Pier", (string?)eel["spot"]);
        await book.CheckAsync(bites.AddMinutes(-6), default);
        Assert.Empty(told);
        await book.CheckAsync(bites.AddMinutes(-5), default);
        Assert.StartsWith("Moon Eel bites in 5 min at Long Pier in Moon Harbor, until ", Assert.Single(told), StringComparison.Ordinal);
    }

    [Fact]
    public async Task Waits_for_the_last_retainer_and_the_last_coin()
    {
        game.Back = [Now.AddMinutes(5), Now.AddMinutes(30)];
        await AddAsync("""{"about":"retainers"}""");
        await AddAsync("""{"about":"items","name":"moon nut","amount":300}""");
        await AddAsync("""{"about":"level","name":"mkn","amount":90}""");
        game.Nuts = 299;
        game.Level = 89;
        await book.CheckAsync(Now.AddMinutes(10), default);
        Assert.Empty(told);

        // Somebody else is in the world, and it isn't about them.
        (game.Character, game.Nuts, game.Level) = (2, 300, 90);
        await book.CheckAsync(Now.AddMinutes(20), default);
        Assert.Empty(told);
        Assert.Empty(await ReadAsync());

        game.Character = 1;
        await book.CheckAsync(Now.AddMinutes(31), default);
        await book.CheckAsync(Now.AddMinutes(32), default);
        Assert.Equal(["All your retainers are back.", "You have 300 Moon Nut now.", "Your Moon Knight is level 90 now."], told.Order());
    }

    [Theory]
    [InlineData("""{"about":"time","name":"Raid","at":"soonish"}""", "isn't a time")]
    [InlineData("""{"about":"time","name":"Raid","at":"2026-12-16 18:00"}""", "That is over")]
    [InlineData("""{"about":"weather","name":"Snow","place":"Moon Harbor"}""", "Moon Harbor never has \"Snow\". It has: Clear Skies, Rain")]
    [InlineData("""{"about":"catch","name":"Moon Whale"}""", "only caught from the ocean fishing boats, at Moon Bay")]
    [InlineData("""{"about":"catch","name":"Moon Squid"}""", "No time is known for Moon Squid")]
    [InlineData("""{"about":"retainers"}""", "back already")]
    [InlineData("""{"about":"retainers","name":"Pebble"}""", "no retainer called Pebble. Theirs: Button")]
    [InlineData("""{"about":"items","name":"Moon Nut","amount":5}""", "they have 7")]
    [InlineData("""{"about":"items","name":"Sun Nut"}""", "no item called Sun Nut")]
    public async Task Says_why_it_cannot_wait_for_that(string arguments, string reason)
    {
        (game.Nuts, game.Back) = (7, [Now.AddMinutes(-1)]);
        Assert.Contains(reason, (await Assert.ThrowsAsync<InvalidOperationException>(() => AddAsync(arguments))).Message, StringComparison.Ordinal);
        Assert.Empty(await ReadAsync());
    }

    [Fact]
    public async Task There_is_room_for_ten_and_the_same_again_is_a_change()
    {
        for (var hour = 1; hour <= ReminderBook.Most; hour++)
            await AddAsync($$"""{"about":"time","name":"Tea {{hour}}","at":"{{hour:00}}:00"}""");
        await AddAsync("""{"about":"time","name":"tea 1","at":"23:00"}""");
        Assert.Contains("room for 10", (await Assert.ThrowsAsync<InvalidOperationException>(() => AddAsync("""{"about":"time","name":"Cake","at":"20:00"}"""))).Message, StringComparison.Ordinal);
        Assert.Contains("won't hear about Tea 2", (await RunAsync("""{"action":"drop","name":"tea 2"}""")), StringComparison.Ordinal);
        Assert.Equal(9, (await ReadAsync()).Count);
    }

    private ReminderBook Open()
    {
        var all = new ReminderBook(TimeToolTests.Files, new ReminderStore(folder.FullName), Clock(0), game);
        all.Due += reminder => told.Add(reminder.Told!);
        return all;
    }

    private Task<string> AddAsync(string arguments, DateTimeOffset? now = null) => book.AddAsync(JsonNode.Parse(arguments)!.AsObject(), now ?? Now, default);

    private async Task<string> RunAsync(string arguments) => (await book.Create().Single().Run(JsonNode.Parse(arguments)!.AsObject(), default)).Text;

    private async Task<JsonArray> ReadAsync() => (await book.DescribeAsync(default))["reminders"]!.AsArray();

    private sealed class Sleeper : QuietGame
    {
        public ulong Character { get; set; } = 1;
        public long Nuts { get; set; }
        public int Level { get; set; }
        public DateTimeOffset[] Back { get; set; } = [];

        public override Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct) => Task.FromResult<OpenTasks?>(new() { Retainers = [.. Back.Select(back => new OpenTasks.Errand("Button", back))] });

        public override Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct) => Task.FromResult<Belongings?>(new(200, [], items.ToDictionary(item => item, _ => Nuts)));

        public override Task<Journey?> GetJourneyAsync(IReadOnlyList<uint> quests, IReadOnlyList<uint> duties, CancellationToken ct) =>
            Task.FromResult<Journey?>(new(new HashSet<uint>(), new Dictionary<uint, byte>(), new Dictionary<uint, int> { [200] = Level }, 200, 1, 1, new HashSet<uint>(), new HashSet<uint>(), null));

        public override Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct) =>
            Task.FromResult<Standings?>(new Standings(Character, new Dictionary<uint, (int, int)>(), new HashSet<GameThing>()));
    }
}
