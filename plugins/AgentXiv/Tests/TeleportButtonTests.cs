using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.Looks;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>The player presses the button. Nothing else may start a teleport, set the flag or open the fitting window.</summary>
public sealed class TeleportButtonTests : IDisposable
{
    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly CountingGame game = new();
    private readonly App app;
    private readonly HttpClient http;

    public TeleportButtonTests()
    {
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
    public async Task Showing_the_button_only_asks_for_the_price()
    {
        Assert.Equal(400, (int)JsonNode.Parse(await http.GetStringAsync("/api/teleport/4"))!["gil"]!);
        Assert.Equal([(4u, false)], game.Asked);
    }

    [Fact]
    public async Task Pressing_it_on_our_page_teleports()
    {
        using var answer = await PostAsync("/api/teleport/4", app.Address.TrimEnd('/'));
        Assert.Equal(HttpStatusCode.OK, answer.StatusCode);
        Assert.Equal([(4u, true)], game.Asked);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("https://example.com")]
    [InlineData("http://127.0.0.1:3000")]
    public async Task Nobody_else_can_press_it(string? origin)
    {
        using var answer = await PostAsync("/api/teleport/4", origin);
        Assert.Equal(HttpStatusCode.Forbidden, answer.StatusCode);
        Assert.Empty(game.Asked);
    }

    [Fact]
    public async Task The_page_knows_every_zone_a_flag_can_be_in()
    {
        using var zones = await http.GetAsync("/api/zones");
        Assert.Equal("""["Moon Harbor"]""", await zones.Content.ReadAsStringAsync());
    }

    [Fact]
    public async Task Only_our_page_can_set_the_flag()
    {
        const string spot = """{"zone":"Moon Harbor","x":10.2,"y":11.3}""";
        using (var refused = await PostAsync("/api/flag", "https://example.com", spot))
            Assert.Equal(HttpStatusCode.Forbidden, refused.StatusCode);
        Assert.Empty(game.Asked);

        using var set = await PostAsync("/api/flag", app.Address.TrimEnd('/'), spot);
        Assert.Equal("""{"set":true}""", await set.Content.ReadAsStringAsync());
        using var nowhere = await PostAsync("/api/flag", app.Address.TrimEnd('/'), """{"zone":"Moon Harbor","x":"here"}""");
        Assert.Contains("problem", await nowhere.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        Assert.Single(game.Asked);
    }

    [Fact]
    public async Task Only_the_button_on_our_page_shows_an_outfit_on_the_character()
    {
        using (var refused = await PostAsync("/api/outfit/100", "https://example.com"))
            Assert.Equal(HttpStatusCode.Forbidden, refused.StatusCode);
        // Looking at the card, and clothes and dyes that the game doesn't have.
        Assert.Contains("Moon Chair", await http.GetStringAsync("/api/outfit/100"), StringComparison.Ordinal);
        foreach (var unknown in new[] { "101", "100-9", "999", "100.x", "100/100" })
        {
            using var answer = await PostAsync($"/api/outfit/{unknown}", app.Address.TrimEnd('/'));
            Assert.DoesNotContain("shown", await answer.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        Assert.Empty(game.TriedOn);
        using var shown = await PostAsync("/api/outfit/100-1", app.Address.TrimEnd('/'));
        Assert.Equal("""{"shown":true}""", await shown.Content.ReadAsStringAsync());
        Assert.Equal([new OutfitPiece(100, 1)], Assert.Single(game.TriedOn));
    }

    [Fact]
    public async Task Only_the_button_on_our_page_puts_an_outfit_on_a_plate()
    {
        using (var refused = await PostAsync("/api/outfit/100/plate", "https://example.com"))
            Assert.Equal(HttpStatusCode.Forbidden, refused.StatusCode);
        using (var looked = await http.GetAsync("/api/outfit/100/plate"))
            Assert.False(looked.IsSuccessStatusCode);
        foreach (var unknown in new[] { "101/plate", "100-9/plate", "999/plate", "100/save", "100/plate/1" })
        {
            using var answer = await PostAsync($"/api/outfit/{unknown}", app.Address.TrimEnd('/'));
            Assert.DoesNotContain("filled", await answer.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        Assert.Empty(game.OnThePlate);
        using var filled = await PostAsync("/api/outfit/100-1/plate", app.Address.TrimEnd('/'));
        Assert.Equal("""{"filled":true,"notes":["Moon Chair keeps the dye it has."]}""", await filled.Content.ReadAsStringAsync());
        Assert.Equal((100u, "Moon Chair", 1u), Assert.Single(game.OnThePlate) is var piece ? (piece.Item, piece.Name, piece.Dyes[0]!.Id) : default);
        Assert.Empty(game.TriedOn);
    }

    [Theory]
    [InlineData("/teleport/4")]
    [InlineData("/api/teleport/Limsa")]
    [InlineData("/api/teleport/4/4")]
    public async Task Other_addresses_do_nothing(string path)
    {
        using var answer = await PostAsync(path, app.Address.TrimEnd('/'));
        Assert.Empty(game.Asked);
    }

    private async Task<HttpResponseMessage> PostAsync(string path, string? origin, string? body = null)
    {
        using var request = new HttpRequestMessage(HttpMethod.Post, path) { Content = body is null ? null : new StringContent(body) };
        if (origin is not null)
            request.Headers.Add("Origin", origin);
        return await http.SendAsync(request);
    }

    private sealed class NoProtector : IProtector
    {
        public byte[] Protect(byte[] data) => data;

        public byte[] Unprotect(byte[] data) => data;
    }

    private sealed class CountingGame : QuietGame
    {
        public List<(uint Aetheryte, bool Go)> Asked { get; } = [];

        public List<IReadOnlyList<OutfitPiece>> TriedOn { get; } = [];

        public override Task<JsonObject?> TeleportAsync(uint aetheryte, bool go, CancellationToken ct)
        {
            Asked.Add((aetheryte, go));
            return Task.FromResult<JsonObject?>(new JsonObject { ["name"] = "Harbor Gate", ["gil"] = 400 });
        }

        public override Task<string?> SetFlagAsync(string zone, float x, float y, CancellationToken ct)
        {
            Asked.Add((0, true));
            return Task.FromResult<string?>(zone == "Moon Harbor" ? null : "No such zone.");
        }

        public List<PlatePiece> OnThePlate { get; } = [];

        public override Task<PlateResult> FillPlateAsync(IReadOnlyList<PlatePiece> pieces, CancellationToken ct)
        {
            OnThePlate.AddRange(pieces);
            return Task.FromResult(new PlateResult(null, ["Moon Chair keeps the dye it has."]));
        }

        public override Task<string?> TryOnAsync(IReadOnlyList<OutfitPiece> pieces, CancellationToken ct)
        {
            TriedOn.Add(pieces);
            return Task.FromResult<string?>(null);
        }
    }
}
