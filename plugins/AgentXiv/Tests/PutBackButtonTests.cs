using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Game.Inventory;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>Looking at what moved changes nothing, and only the player's button puts it back.</summary>
public sealed class PutBackButtonTests : IDisposable
{
    private static readonly Spot Start = new(Place.Bags, 0);

    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly MadeUpBags bags;
    private readonly Organizer organizer;
    private readonly App app;
    private readonly HttpClient http;

    public PutBackButtonTests()
    {
        var ore = new ItemKind { Id = 2, Name = "Moon Ore", StackSize = 99, IsTradable = true };
        bags = new MadeUpBags(new BagsNow
        {
            Stacks = new Dictionary<Spot, Stack> { [Start] = new(ore, false, 12) },
            Sizes = new Dictionary<Place, int> { [Place.Bags] = 140, [Place.Worn] = 14 },
            Sets = [],
            Wearer = new Wearer(new Job(1, "GLA", "Gladiator", true, [1], 1), 100, null, _ => 100, _ => null),
            Layout = BagLayout.AllAtOnce,
        });
        var game = new FakeGame(MadeUpGame.Files, bags: bags);
        organizer = game.Organizer!;
        app = new App(new AppOptions { WebRoot = folder.FullName, DataFolder = folder.FullName, Protector = new NoProtector(), Files = MadeUpGame.Files, Game = game, Port = 0, OnError = (_, _) => { } });
        http = new HttpClient { BaseAddress = new Uri(app.Address) };
    }

    public void Dispose()
    {
        http.Dispose();
        app.Dispose();
        folder.Delete(recursive: true);
    }

    [Fact]
    public async Task Looking_at_a_change_moves_nothing()
    {
        var address = await MoveAsync();
        var sent = bags.Sent.Count;
        var card = JsonNode.Parse(await http.GetStringAsync(address))!;
        Assert.Equal("Moon Ore", (string?)card["items"]![0]!["name"]);
        Assert.Equal(1, (int)card["putBack"]!["count"]!);
        Assert.Equal(sent, bags.Sent.Count);
    }

    [Fact]
    public async Task The_card_knows_what_only_made_room()
    {
        var ore = bags.Now[Start]!;
        var corner = new Spot(Place.Bags, 139);
        bags.Replace(new Dictionary<Spot, Stack> { [Start] = ore, [corner] = new(new ItemKind { Id = 3, Name = "Moon Tea" }, false, 1) });
        var items = JsonNode.Parse(await http.GetStringAsync(await MoveAsync()))!["items"]!.AsArray();
        Assert.Equal([("Moon Ore", false), ("Moon Tea", true)], items.Select(item => ((string)item!["name"]!, (bool?)item["madeRoom"] == true)));
    }

    [Fact]
    public async Task Pressing_the_button_on_our_page_puts_it_back()
    {
        using var answer = await PostAsync(await MoveAsync() + "/back", app.Address.TrimEnd('/'));
        Assert.Equal(1, (int)JsonNode.Parse(await answer.Content.ReadAsStringAsync())!["returned"]!);
        Assert.Equal(Start, bags.Now.Stacks.Single().Key);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("https://example.com")]
    [InlineData("http://127.0.0.1:3000")]
    public async Task Nobody_else_can_press_it(string? origin)
    {
        using var answer = await PostAsync(await MoveAsync() + "/back", origin);
        Assert.Equal(HttpStatusCode.Forbidden, answer.StatusCode);
        Assert.NotEqual(Start, bags.Now.Stacks.Single().Key);
    }

    [Fact]
    public async Task Opening_its_address_does_not_press_it()
    {
        using var answer = await http.GetAsync(await MoveAsync() + "/back");
        Assert.NotEqual(Start, bags.Now.Stacks.Single().Key);
    }

    private async Task<string> MoveAsync()
    {
        var name = (await organizer.LookAsync(default))!.Value.NameOf(Start);
        var done = (await organizer.OrganizeAsync([([name], new Group([], Place.Bags, Corner.BottomRight, null))], false, false, new Said(""), default))!;
        return $"/api/inventory/changes/{done.Change!.Id}";
    }

    private async Task<HttpResponseMessage> PostAsync(string path, string? origin)
    {
        using var request = new HttpRequestMessage(HttpMethod.Post, path);
        if (origin is not null)
            request.Headers.Add("Origin", origin);
        return await http.SendAsync(request);
    }

    private sealed class NoProtector : IProtector
    {
        public byte[] Protect(byte[] data) => data;

        public byte[] Unprotect(byte[] data) => data;
    }
}
