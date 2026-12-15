using System;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class RaidGuideTests
{
    private static readonly RaidGuides Guides = new();

    [Fact]
    public void Every_guide_has_advice_and_sources_it_names()
    {
        Assert.NotEmpty(Guides.Ids);
        foreach (var id in Guides.Ids)
        {
            var guide = Guides.Find(id)!;
            var sources = guide["sources"]!.AsArray().Select(source => (string)source!["id"]!).ToHashSet();
            Assert.Equal($"cfc:{id}", (string?)guide["dutyId"]);
            Assert.All(guide["sources"]!.AsArray(), source => Assert.StartsWith("https://", (string?)source!["url"]));
            Assert.True(guide["checkedOn"] is not { } date || DateOnly.TryParseExact((string)date!, "yyyy-MM-dd", out _), $"{id} has no date in checkedOn.");
            Assert.All(guide["sections"]!.AsArray(), section =>
            {
                Assert.NotEmpty(section!["cards"]!.AsArray());
                Assert.All(section["cards"]!.AsArray(), card =>
                    Assert.All(card!["trust"]!["sourceIds"]!.AsArray(), source => Assert.Contains((string)source!, sources)));
            });
        }
    }

    [Theory]
    [InlineData("The Navel", "The Navel")]
    [InlineData("the praetorium", "The Praetorium")]
    [InlineData("Toto-Rak", "The Thousand Maws of Toto–Rak")]
    public async Task Finds_a_guide_by_name(string asked, string expected)
    {
        var answer = await AskAsync(asked);
        Assert.Equal(expected, (string?)answer["duty"]);
        Assert.StartsWith("/?mode=raid&duty=", (string?)answer["raidMode"]);
        var isChecked = Guides.Find(uint.Parse(((string)answer["raidMode"]!).Split('=')[^1], CultureInfo.InvariantCulture))!["checkedOn"] is not null;
        Assert.StartsWith(isChecked ? "Yes" : "No", (string?)answer["checked"]);
    }

    [Theory]
    [InlineData("The Moon Harbor")]
    [InlineData("../chats")]
    public async Task Says_so_when_there_is_no_such_guide(string asked) => Assert.NotNull((await AskAsync(asked))["problem"]);

    private static async Task<JsonNode> AskAsync(string duty)
    {
        var tool = Guides.CreateTools().Single(tool => tool.Name == "get_raid_guide");
        var result = await tool.Run(new JsonObject { ["duty"] = duty }, CancellationToken.None);
        return JsonNode.Parse(result.Text)!;
    }
}
