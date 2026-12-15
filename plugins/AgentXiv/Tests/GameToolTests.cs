using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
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
}
