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

        Assert.Equal("tomorrow 08:00, in 19 h", (string?)Assert.Single(maintenance["The game"]!.AsArray())!["starts"]);
        Assert.Equal("it has started", (string?)maintenance["Online store and Mog Station"]![0]!["starts"]);
        Assert.Equal("nothing announced", (string?)maintenance["The Lodestone"]);
        Assert.Equal("unknown", (string?)maintenance["Companion app"]);
    }

    [Fact]
    public void Names_the_gear_and_materia_of_a_set()
    {
        var page = JsonNode.Parse("""
            {
              "name": "7.55 sets", "timestamp": 1769328689000,
              "sets": [
                { "name": "Heading", "isSeparator": true, "items": {} },
                { "name": "2.45", "food": 101, "items": {
                  "Weapon": { "id": 100, "materia": [{ "id": 102 }, { "id": 102 }, { "id": -1 }], "relicStats": { "crit": 447, "dhit": 0 } },
                  "RingLeft": { "id": 101, "materia": [] }, "Head": { "id": 9999 } } }]
            }
            """)!.AsObject();

        var answer = GearTool.Describe(page, MadeUpGame.Files.FindJob("mkn")!, MadeUpGame.Files);

        Assert.Equal("2026-01-25", (string?)answer["updated"]);
        var set = Assert.Single(answer["sets"]!.AsArray())!;
        Assert.Equal("Moon Nut", (string?)set["food"]);
        Assert.Equal("Moon Plank, Moon Plank", (string?)set["gear"]!["weapon"]!["materia"]);
        Assert.Equal("Critical Hit 447", (string?)set["gear"]!["weapon"]!["relicStats"]);
        Assert.Null(set["gear"]!["left ring"]!["materia"]);
        Assert.Null(set["gear"]!["head"]);
    }
}
