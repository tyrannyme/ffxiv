using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class PortraitTests : IDisposable
{
    private const string Picture = "https://img2.finalfantasyxiv.com/f/0123456789abcdef0123456789abcdef_0123456789abcdef0123456789abcdeffl0.jpg?1700000000";

    private readonly string folder = Directory.CreateTempSubdirectory("agentxiv-").FullName;
    private readonly Lodestone lodestone = new();

    public void Dispose()
    {
        lodestone.Dispose();
        Directory.Delete(folder, recursive: true);
    }

    private Portraits Create() => new(new HttpClient(lodestone, disposeHandler: false), folder);

    [Fact]
    public async Task Finds_the_portrait_and_keeps_it()
    {
        var portraits = Create();
        var first = portraits.Find("Mossy Quill", "Exampleworld");
        Assert.Null(first.Picture);
        Assert.True(first.Looking);
        await portraits.Refreshing;

        var found = portraits.Find("Mossy Quill", "Exampleworld");
        Assert.Equal("https://na.finalfantasyxiv.com/lodestone/character/222/", found.Page);
        Assert.Equal([0xFF, 0xD8, 0xFF, 1], File.ReadAllBytes(portraits.FindFile(found.Picture!.Split('?')[0])!));

        // After a restart it is there at once, also without the Lodestone.
        lodestone.Pages.Clear();
        Assert.Equal(found.Picture, Create().Find("mossy quill", "Exampleworld").Picture);
    }

    [Fact]
    public async Task Nobody_else_gets_shown()
    {
        var portraits = Create();
        portraits.Find("Mossy", "Exampleworld");
        await portraits.Refreshing;
        var answer = portraits.Find("Mossy", "Exampleworld");
        Assert.Null(answer.Picture);
        Assert.False(answer.Looking);
    }

    [Fact]
    public async Task Does_without_the_Lodestone()
    {
        lodestone.Pages.Clear();
        var portraits = Create();
        portraits.Find("Mossy Quill", "Exampleworld");
        await portraits.Refreshing;
        Assert.Equal(new Portraits.Portrait(null, null, false), portraits.Find("Mossy Quill", "Exampleworld"));
    }

    [Theory]
    [InlineData("/portraits/../sign-in.dat")]
    [InlineData("/portraits/0123456789abcdef0123456789abcdef.json")]
    [InlineData("/portraits/0123456789abcdef0123456789abcdef.jpg")]
    public void Serves_only_portraits(string address) => Assert.Null(Create().FindFile(address));

    /// <summary>The parts of the real pages that matter, about made-up people.</summary>
    private sealed class Lodestone : HttpMessageHandler
    {
        public Dictionary<string, byte[]> Pages { get; } = new()
        {
            ["https://na.finalfantasyxiv.com/lodestone/character/?q=Mossy%20Quill&worldname=Exampleworld"] = Search,
            ["https://na.finalfantasyxiv.com/lodestone/character/?q=Mossy&worldname=Exampleworld"] = Search,
            ["https://na.finalfantasyxiv.com/lodestone/character/222/"] = System.Text.Encoding.UTF8.GetBytes(
                $"""<a href="{Picture}" class="js__image_popup"><img src="{Picture}" width="640"></a>"""),
            [Picture] = [0xFF, 0xD8, 0xFF, 1],
        };

        private static byte[] Search => """
            <div class="entry"><a href="/lodestone/character/111/" class="entry__link"><div class="entry__box"><p class="entry__name">Mossy Quillon</p></div></a></div>
            <div class="entry"><a href="/lodestone/character/222/" class="entry__link"><div class="entry__box"><p class="entry__name">Mossy Quill</p></div></a></div>
            """u8.ToArray();

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            Task.FromResult(Pages.TryGetValue(request.RequestUri!.AbsoluteUri, out var page)
                ? new HttpResponseMessage(HttpStatusCode.OK) { Content = new ByteArrayContent(page) }
                : new HttpResponseMessage(HttpStatusCode.ServiceUnavailable));
    }
}
