using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class GearToolTests
{
    private const string Sheet = """
        {
          "name": "Moon sets", "timestamp": 1769328689000, "ilvlSync": 1,
          "customItems": [{ "fakeId": 10000000155874, "name": "Head - CRIT + DET", "ilvl": 500 }],
          "sets": [
            { "name": "Relic", "isSeparator": true, "items": {} },
            { "name": "2.50", "food": 101, "items": {
              "Weapon": { "id": 100, "relicStats": { "crit": 447, "dhit": 0, "tenacity": 108 } },
              "Head": { "id": 10000000155874 }, "Body": { "id": 10000000999999 }, "RingLeft": { "id": 102, "materia": [] } } },
            { "name": "---", "isSeparator": true },
            { "name": "No Relic", "description": "Moon Weapon? Add 1 DH.", "items": {} },
            { "name": "2.50", "items": {
              "Weapon": { "id": 101, "materia": [{ "id": 102 }, { "id": 102 }, { "id": -1 }] }, "RingLeft": { "id": 102 } } }]
        }
        """;

    private static readonly JobMatch Knight = MadeUpGame.Files.FindJob("mkn")!;

    private static GearSheet Read(string sheet) => BestInSlotSheets.Parse(JsonNode.Parse(sheet)!.AsObject(), "https://example.com/", MadeUpGame.Files);

    [Fact]
    public void Reads_every_set_with_its_heading()
    {
        var sheet = Read(Sheet);

        Assert.Equal("2026-01-25", sheet.Updated);
        Assert.Equal(["Relic", "No Relic: Moon Weapon? Add 1 DH."], sheet.Sets.Select(set => set.Heading));
        Assert.Equal("Moon Nut", sheet.Sets[0].Food);
        Assert.Equal(new SheetItem(100, "Moon Chair", 1, null, "Critical Hit 447, Tenacity 108"), sheet.Sets[0].Gear["weapon"]);
        Assert.Equal("Moon Plank ×2", sheet.Sets[1].Gear["weapon"].Materia);
    }

    [Fact]
    public void Items_that_the_game_does_not_have_break_nothing()
    {
        var gear = Read(Sheet).Sets[0].Gear;
        Assert.Equal(new SheetItem(null, "Head - CRIT + DET", 500, null, null), gear["head"]);
        Assert.False(gear.ContainsKey("body"));
    }

    [Fact]
    public void A_sheet_can_be_one_set()
    {
        var set = Assert.Single(Read("""{ "name": "Moon", "description": "Any piece will do.", "items": { "Weapon": { "id": 100 } } }""").Sets);
        Assert.Equal("Moon Chair", set.Gear["weapon"].Name);
    }

    [Fact]
    public void Says_what_differs_and_what_the_player_has()
    {
        var mine = new Belongings(200, [new(0, "Moon Chair", 1, "Critical Hit 400")], new Dictionary<uint, long> { [100] = 0, [101] = 1, [102] = 0 });
        var answer = GearTool.Describe(Read(Sheet), Knight, Ultimate.Find("uwu"), 1, mine);

        Assert.Equal("""{"left ring":"Moon Plank (i1)"}""", answer["inEverySet"]!.ToJsonString());
        Assert.Null(answer["sets"]![0]!["gear"]!["left ring"]);
        Assert.Equal("Moon Chair (i1), stats: Critical Hit 447, Tenacity 108", (string?)answer["sets"]![0]!["gear"]!["weapon"]);
        Assert.Equal("""{"Moon Chair":"wears it with Critical Hit 400","Moon Nut":"in the bags or armoury chest"}""", answer["playerHas"]!["items"]!.ToJsonString());
        Assert.Equal(1, (int)answer["itemLevelSync"]!);
    }

    [Theory]
    // The first lowers gear, so the current sets are wrong there. The second doesn't.
    [InlineData("uwu", 100, false)]
    [InlineData("dmu", 100, true)]
    public async Task Shows_the_current_sets_only_where_they_are_right(string ultimate, int item, bool shown)
    {
        using var http = new HttpClient(new Site($$"""{ "sets": [{ "name": "2.50", "items": { "Weapon": { "id": {{item}} }, "Head": { "id": 1000000015 } } }], "customItems": [{ "fakeId": 1000000015, "name": "Hat", "ilvl": 795 }] }"""));
        var tool = new GearTool(MadeUpGame.Files, http, null).Create().Single();

        var answer = JsonNode.Parse((await tool.Run(new JsonObject { ["job"] = "mkn", ["ultimate"] = ultimate }, CancellationToken.None)).Text)!;

        Assert.Equal(shown, answer["sets"] is not null);
        Assert.Contains("no set for Moon Knight", (string?)answer[shown ? "note" : "problem"], StringComparison.Ordinal);
    }

    /// <summary>Has a current sheet and no others.</summary>
    private sealed class Site(string current) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) => Task.FromResult(
            request.RequestUri!.AbsolutePath.EndsWith("/current.json", StringComparison.Ordinal)
                ? new HttpResponseMessage(HttpStatusCode.OK) { Content = new StringContent(current) } : new HttpResponseMessage(HttpStatusCode.NotFound));
    }
}
