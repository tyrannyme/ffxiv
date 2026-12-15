using System;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class GuideWriterTests : IDisposable
{
    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly JsonArray conversation = JsonNode.Parse("""
        [
          { "type": "web_search_call", "action": { "type": "search", "sources": [
            { "type": "url", "url": "https://one.example/moon?utm_source=openai" }, { "type": "url", "url": "https://one.example/other" } ] } },
          { "type": "web_search_call", "action": { "type": "open_page", "url": "https://two.example/moon/#hop" } },
          { "type": "message", "content": [{ "annotations": [{ "type": "url_citation", "url": "https://one.example/moon", "title": "The Moon" }] }] }
        ]
        """)!.AsArray();

    private RaidGuides Guides => new(MadeUpGame.Files.FightNames, folder.FullName);

    public void Dispose() => folder.Delete(recursive: true);

    [Fact]
    public async Task Saves_a_guide_with_what_could_be_confirmed()
    {
        var answer = await SaveAsync("Moon Harbor (Savage)", """
            [{ "name": "Moon Rabbit", "kind": "boss", "enemies": ["Moon Rabbit", "Sun Rabbit"], "advice": [
              { "mechanic": "Hop", "do": "Spread.", "cast": "big hop", "pages": ["https://one.example/moon", "https://two.example/moon"] },
              { "mechanic": "Skip", "do": "Stack.", "cast": "Small Hop", "role": "healer", "pages": ["https://one.example/other", "https://one.example/moon", "https://made-up.example/"] },
              { "mechanic": "Jump", "do": "Run.", "pages": ["https://made-up.example/"] }] }]
            """);

        Assert.Equal(2, (int)answer["advice"]!);
        Assert.Equal(1, (int)answer["onTwoSitesOrMore"]!);
        var problems = answer["problems"]!.AsArray().Select(problem => (string)problem!).ToArray();
        Assert.Equal(3, problems.Length);
        Assert.Contains(problems, problem => problem.Contains("Sun Rabbit", StringComparison.Ordinal));
        Assert.Contains(problems, problem => problem.Contains("Small Hop", StringComparison.Ordinal));
        Assert.Contains(problems, problem => problem.Contains("Jump", StringComparison.Ordinal));

        // Another start of the plugin finds it too.
        var guide = Guides.Find(99999)!;
        var section = Assert.Single(guide["sections"]!.AsArray())!;
        Assert.Equal("[7,8]", section["watch"]!["enterWhen"]![0]!["nameIds"]!.ToJsonString());
        Assert.Equal("Big Hop", (string?)section["cards"]![0]!["castBar"]!["abilityName"]);
        Assert.Equal("corroborated", (string?)section["cards"]![0]!["trust"]!["facts"]);
        Assert.Null(section["cards"]![1]!["castBar"]);
        // Two pages of one site are one opinion.
        Assert.Equal("unverified", (string?)section["cards"]![1]!["trust"]!["facts"]);
        Assert.Equal(["https://one.example/moon", "https://two.example/moon", "https://one.example/other"], guide["sources"]!.AsArray().Select(source => (string)source!["url"]!));
        Assert.Equal("The Moon", (string?)guide["sources"]![0]!["title"]);
        Assert.Contains(99999u, Guides.Ids);
    }

    [Theory]
    [InlineData("Nowhere")]
    [InlineData(@"..\..\credentials")]
    [InlineData("The Navel")]
    public async Task Writes_nothing_for_another_name(string duty)
    {
        await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync(duty, "[]"));
        Assert.Empty(folder.EnumerateFileSystemInfos());
    }

    [Fact]
    public async Task Needs_pages_that_were_really_read()
    {
        await Assert.ThrowsAsync<InvalidOperationException>(() => SaveAsync("Moon Harbor (Savage)", """
            [{ "name": "Moon Rabbit", "kind": "boss", "advice": [{ "mechanic": "Hop", "do": "Spread.", "pages": ["https://made-up.example/"] }] }]
            """));
        Assert.Empty(folder.EnumerateFileSystemInfos());
    }

    [Fact]
    public async Task Deletes_only_written_guides()
    {
        await SaveAsync("Moon Harbor (Savage)", """[{ "name": "A", "kind": "boss", "advice": [{ "mechanic": "Hop", "do": "Spread.", "pages": ["https://one.example/moon"] }] }]""");
        var guides = Guides;
        var others = guides.Ids.Where(id => id != 99999).ToArray();
        guides.Delete(99999);
        guides.Delete(others[0]);
        Assert.Equal(others, guides.Ids);
        Assert.Empty(folder.EnumerateFileSystemInfos());
    }

    private async Task<JsonNode> SaveAsync(string duty, string sections)
    {
        var tool = Guides.CreateTools().Single(tool => tool.Name == "save_raid_guide");
        var result = await tool.RunInConversation!(new JsonObject { ["duty"] = duty, ["sections"] = JsonNode.Parse(sections) }, conversation, CancellationToken.None);
        return JsonNode.Parse(result.Text)!;
    }
}
