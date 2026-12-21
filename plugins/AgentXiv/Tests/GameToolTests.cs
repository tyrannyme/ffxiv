using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.State;
using Xunit;

namespace AgentXiv.Tests;

public sealed class GameToolTests
{
    [Fact]
    public void Every_tool_has_a_name_a_description_and_fields_that_exist()
    {
        var tools = new GameTools(null!).Create();
        Assert.Equal(tools.Count, tools.Select(tool => tool.Name).Distinct().Count());
        Assert.All(tools, tool =>
        {
            Assert.StartsWith("ingame_", tool.Name);
            Assert.InRange(tool.Description.Length, 20, 1024);
            Assert.Equal("object", (string?)tool.Parameters["type"]);
            var names = tool.Parameters["properties"]!.AsObject().Select(property => property.Key).ToArray();
            Assert.All(tool.Parameters["required"]!.AsArray(), name => Assert.Contains((string)name!, names));
        });
    }

    [Fact]
    public void Arguments_are_read_kindly()
    {
        var arguments = JsonNode.Parse("""{"n":"12","big":900,"text":"  Limsa  ","empty":" ","yes":"true","id":-1,"x":1.5}""")!.AsObject();
        Assert.Equal(12, arguments.Integer("n", 5, 1, 80));
        Assert.Equal(80, arguments.Integer("big", 5, 1, 80));
        Assert.Equal(5, arguments.Integer("missing", 5, 1, 80));
        Assert.Equal("Limsa", arguments.Text("text"));
        Assert.Null(arguments.Text("empty"));
        Assert.True(arguments.Flag("yes"));
        Assert.Null(arguments.Id("id"));
        Assert.Equal(1.5f, arguments.NeedNumber("x"));
        Assert.Throws<System.ArgumentException>(() => arguments.Need("empty"));
    }

    [Fact]
    public void The_queue_says_what_the_duty_finder_says()
    {
        Assert.Equal("Not in a Duty Finder queue.", AgentFormat.Queue(null).Text);
        Assert.Equal(
            "In the Duty Finder queue for Duty Roulette: Normal Raids as PCT: waiting for a match. In it for 6:01 (minutes:seconds). Role waiting list: #1. Average wait: 5 minutes or less.",
            AgentFormat.Queue(new(QueueStep.Waiting, ["Duty Roulette: Normal Raids"], "PCT", new(0, 6, 1), 1, 5)).Text);
        Assert.Equal(
            "In the Duty Finder queue for The Moon Vault, The Toad Keep as WHM: waiting for a match. In it for 75:09 (minutes:seconds). Found: tanks 1/1, healers 0/1, DPS 2/2. Average wait: 12 minutes.",
            AgentFormat.Queue(new(QueueStep.Waiting, ["The Moon Vault", "The Toad Keep"], "WHM", new(1, 15, 9), null, 12, ["tanks 1/1", "healers 0/1", "DPS 2/2"])).Text);
        Assert.Contains("after #50. Average wait: 30 minutes or more", AgentFormat.Queue(new(QueueStep.Waiting, [], null, null, 51, 30)).Text, System.StringComparison.Ordinal);
        Assert.Contains("has to accept it in the game now", AgentFormat.Queue(new(QueueStep.Ready, ["The Moon Vault"], "WHM", null)).Text, System.StringComparison.Ordinal);
    }

    [Fact]
    public void Currencies_say_what_is_nearly_full_and_what_there_is_none_of()
    {
        CurrencyBalanceSnapshot Have(uint id, string name, int quantity, int? cap, string container = "Other") => new(id, name, quantity, cap, null, null, container);
        var currency = new CurrencySnapshot(
            [Have(1, "Gil", 999_000_000, 999_999_999), Have(2, "Moon Shard", 9_999, 9_999, "Crystals"), Have(50, "Moon Gem", 1_350, 1_500), Have(51, "Moon Scrip", 1_349, 1_500), Have(52, "Moon Seal", 0, 4_000)],
            null, null, null, null);

        Assert.Equal(["Moon Gem 1,350 of 1,500"], currency.NearlyFull.Select(AgentFormat.DescribeFull));
        var (text, _) = AgentFormat.Currency(currency);
        Assert.Contains("goes to waste: Moon Gem 1,350 of 1,500.", text, System.StringComparison.Ordinal);
        Assert.Contains("They have none of these: Moon Seal.", text, System.StringComparison.Ordinal);
        Assert.Contains("can't be read", text, System.StringComparison.Ordinal);
    }

    [Fact]
    public void Equipment_has_the_stats_that_the_player_chose_and_the_materia()
    {
        EquippedSlotSnapshot Wear(int slot, string name, params EquippedMateriaSnapshot[] materia) =>
            new(slot, name, 1, 1, name, 795, false, 0, null, 0, 0, null, null, 100, 0, materia);

        var (text, _) = AgentFormat.Equipment(new EquipmentSnapshot(true, 795, 2,
        [
            Wear(0, "Moon Blade", new(1410, 7, 0, null, "Critical Hit", 447), new(1412, 7, 0, null, "Determination", 447), new(1415, 2, 0, null, "Tenacity", 108)),
            Wear(2, "Moon Hat", new(7, 11, 9, "Round Materia XII"), new(7, 11, 9, "Round Materia XII")),
        ], []));

        Assert.Contains("Moon Blade (i795) · stats the player chose: Critical Hit 447, Determination 447, Tenacity 108", text, System.StringComparison.Ordinal);
        Assert.Contains("Moon Hat (i795) · melds: Round Materia XII ×2", text, System.StringComparison.Ordinal);
        Assert.DoesNotContain("materia #", text, System.StringComparison.Ordinal);
    }
}
