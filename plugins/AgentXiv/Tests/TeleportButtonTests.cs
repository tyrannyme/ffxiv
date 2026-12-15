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
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>The player presses the button. Nothing else may start a teleport.</summary>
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

    [Theory]
    [InlineData("/teleport/4")]
    [InlineData("/api/teleport/Limsa")]
    [InlineData("/api/teleport/4/4")]
    public async Task Other_addresses_do_nothing(string path)
    {
        using var answer = await PostAsync(path, app.Address.TrimEnd('/'));
        Assert.Empty(game.Asked);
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

    private sealed class CountingGame : ILiveGame
    {
        public List<(uint Aetheryte, bool Go)> Asked { get; } = [];

        public IReadOnlyList<Tool> Tools => [];

        public Task<JsonObject?> TeleportAsync(uint aetheryte, bool go, CancellationToken ct)
        {
            Asked.Add((aetheryte, go));
            return Task.FromResult<JsonObject?>(new JsonObject { ["name"] = "Harbor Gate", ["gil"] = 400 });
        }

        public Task<JsonObject?> GetRaidModeAsync(CancellationToken ct) => Task.FromResult<JsonObject?>(null);

        public Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct) => Task.FromResult<OpenTasks?>(null);

        public Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<JsonObject?>(null);
    }
}
