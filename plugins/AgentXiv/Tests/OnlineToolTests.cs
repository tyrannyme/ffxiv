using System;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class OnlineToolTests
{
    private static readonly DateTimeOffset Now = new(2026, 12, 15, 12, 0, 0, TimeSpan.Zero);

    [Fact]
    public void Says_when_the_game_is_down_on_the_players_clock()
    {
        var clock = new PlayerClock();
        clock.Read(new JsonObject { ["zone"] = "Europe/Paris", ["offset"] = 60 });
        var page = JsonNode.Parse("""
            {
              "game": [
                { "title": "Over", "start": "2026-12-15T01:00:00Z", "end": "2026-12-15T02:00:00Z" },
                { "title": "Planned", "start": "2026-12-16T07:00:00Z", "end": "2026-12-16T10:00:00Z", "url": "https://example.com/" }],
              "mog": [{ "title": "Running", "start": "2026-12-15T11:00:00Z", "end": "2026-12-15T13:00:00Z" }],
              "lodestone": []
            }
            """)!.AsObject();

        var maintenance = NewsTool.DescribeMaintenance(page, clock, Now);

        Assert.Equal("tomorrow 08:00, in 19 h", ((string)Assert.Single(maintenance["The game"]!.AsArray())!["starts"]!).WithoutTimeLinks());
        Assert.Equal("it has started", (string?)maintenance["Online store and Mog Station"]![0]!["starts"]);
        Assert.Equal("nothing announced", (string?)maintenance["The Lodestone"]);
        Assert.Equal("unknown", (string?)maintenance["Companion app"]);
    }
}
