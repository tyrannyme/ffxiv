using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class UpgradeToolTests
{
    private static readonly JobMatch Knight = new(200, "MKN", "Moon Knight", "tank");
    private static readonly WornItem Blade = new(0, "Moon Blade", 795, "Critical Hit 447, Determination 447, Tenacity 108");
    private static readonly JsonArray Best = new(new JsonObject { ["item"] = "Moon Blade, Critical Hit 447, Determination 447, Tenacity 108" });

    private static JsonObject Card(uint id, int level, string ways) =>
        new() { ["id"] = id, ["name"] = $"Blade {id}", ["itemLevel"] = level, ["ways"] = JsonNode.Parse(ways) };

    private static string[] Names(JsonNode? list) => [.. (list as JsonArray ?? []).Select(one => (string)one!["item"]!)];

    [Fact]
    public void Says_that_nothing_is_better()
    {
        var answer = UpgradeTool.Describe(Knight, 100, "weapon", [Blade], [], null, new Dictionary<uint, (double?, double?)>(), Best, "https://example.com/", MadeUpGame.Files.Zones);

        Assert.NotNull(answer["nothingBetter"]);
        Assert.Equal(Blade.Stats, (string?)answer["wears"]![0]!["stats"]);
        Assert.Contains(Blade.Stats!, (string?)answer["bestInSlot"]![0]!["item"], System.StringComparison.Ordinal);
        Assert.Null(answer["later"]);
        Assert.Null(answer["canPayForNow"]);
    }

    [Fact]
    public void Puts_what_they_can_pay_for_before_what_comes_later()
    {
        var mine = new Belongings(200, [Blade], new Dictionary<uint, long> { [1] = 1000, [15] = 1 });
        var answer = UpgradeTool.Describe(Knight, 90, "weapon", [Blade],
        [
            Card(11, 900, """[{ "how": "duty", "by": "The Moon" }]"""),
            Card(12, 890, """[{ "how": "duty", "by": "The Sun" }]"""),
            Card(13, 880, """[{ "how": "exchange", "costs": [{ "name": "Moon Nut", "amount": 700, "have": 600 }] }]"""),
            Card(14, 870, """[{ "how": "craft" }, { "how": "market" }]"""),
            Card(15, 865, """[{ "how": "duty", "by": "The Moon" }]"""),
            Card(16, 860, """[{ "how": "exchange", "by": "Mona", "costs": [{ "name": "Moon Nut", "amount": 600, "have": 600 }], "place": { "zone": "Moon Harbor", "x": 13.9, "y": 13.5 } }]"""),
            Card(17, 850, """[{ "how": "market" }]"""),
        ], mine, new Dictionary<uint, (double?, double?)> { [14] = (5000, 900), [17] = (5000, 4000) }, null, null, MadeUpGame.Files.Zones);

        Assert.Equal(["Blade 14", "Blade 16"], Names(answer["canPayForNow"]));
        Assert.Equal(["Blade 15"], Names(answer["hasButDoesNotWear"]));
        // One of each kind.
        Assert.Equal(["Blade 11", "Blade 13", "Blade 17"], Names(answer["later"]));
        Assert.Equal("""{"how":"market","cheapestOnTheirWorld":5000,"cheapestOnTheirDataCenter":900}""", answer["canPayForNow"]![0]!["ways"]![0]!.ToJsonString());
        var shop = answer["canPayForNow"]![1]!["ways"]![0]!;
        Assert.Equal("600 Moon Nut (has 600)", (string?)shop["costs"]);
        Assert.Equal("Moon Harbor (13.9, 13.5)", (string?)shop["where"]);
        Assert.Equal("/flag/Moon-Harbor/13.9/13.5", (string?)shop["flag"]);
        Assert.Equal("/item/16", (string?)answer["canPayForNow"]![1]!["card"]);
    }
}
