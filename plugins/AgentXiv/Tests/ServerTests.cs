using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

public sealed class ServerTests
{
    private static Request Request(string method, string path, params (string Name, string Value)[] headers) =>
        new(method, path, new Dictionary<string, string>(),
            headers.Append(("Host", "127.0.0.1:7414")).DistinctBy(header => header.Item1).ToDictionary(header => header.Item1, header => header.Item2), []);

    private static bool IsAllowed(Request request) => RequestGuard.GetRefusal(request, 7414) is null;

    [Fact]
    public void Own_page_may_do_everything()
    {
        Assert.True(IsAllowed(Request("GET", "/")));
        Assert.True(IsAllowed(Request("GET", "/api/account", ("Sec-Fetch-Site", "same-origin"))));
        Assert.True(IsAllowed(Request("POST", "/api/chat", ("Origin", "http://127.0.0.1:7414"), ("Sec-Fetch-Site", "same-origin"))));
    }

    [Fact]
    public void Other_sites_may_only_open_the_page()
    {
        (string, string)[] opens = [("Sec-Fetch-Site", "cross-site"), ("Sec-Fetch-Mode", "navigate"), ("Sec-Fetch-Dest", "document")];
        Assert.True(IsAllowed(Request("GET", "/auth/callback", opens)));
        Assert.False(IsAllowed(Request("GET", "/api/account", opens)));
        Assert.False(IsAllowed(Request("GET", "/", ("Sec-Fetch-Site", "cross-site"), ("Sec-Fetch-Mode", "navigate"), ("Sec-Fetch-Dest", "iframe"))));
        Assert.False(IsAllowed(Request("GET", "/game/icon/1.png", ("Sec-Fetch-Site", "cross-site"), ("Sec-Fetch-Mode", "no-cors"), ("Sec-Fetch-Dest", "image"))));
        Assert.False(IsAllowed(Request("POST", "/api/chat", ("Origin", "https://example.com"))));
    }

    [Fact]
    public void Another_program_on_this_PC_is_another_site()
    {
        Assert.False(IsAllowed(Request("POST", "/api/chat", ("Origin", "http://127.0.0.1:3000"), ("Sec-Fetch-Site", "same-site"))));
        Assert.False(IsAllowed(Request("GET", "/api/account", ("Sec-Fetch-Site", "same-site"))));
        Assert.False(IsAllowed(Request("POST", "/api/chat")));
    }

    [Fact]
    public void A_rebound_name_is_refused() => Assert.False(IsAllowed(Request("GET", "/", ("Host", "evil.example:7414"))));

    [Fact]
    public async Task Serves_bodies_queries_and_streams()
    {
        using var server = new LocalServer(0, async (request, response, _) =>
        {
            if (request.Path == "/stream")
            {
                await response.StartEventsAsync();
                for (var i = 0; i < 3; i++)
                    await response.EventAsync(i);
            }
            else if (request.Path == "/echo me")
            {
                await response.TextAsync(200, request.Query["q"] + Encoding.UTF8.GetString(request.Body));
            }
        }, (_, _) => { });
        using var http = new HttpClient { BaseAddress = new Uri($"http://127.0.0.1:{server.Port}") };

        var large = new string('x', 200_000);
        using var echo = await http.PostAsync("/echo%20me?q=a%26b+c", new StringContent(large));
        Assert.Equal("a&b c" + large, await echo.Content.ReadAsStringAsync());
        Assert.Equal("data: 0\n\ndata: 1\n\ndata: 2\n\n", await http.GetStringAsync("/stream"));
        Assert.Equal(HttpStatusCode.NotFound, (await http.GetAsync("/nothing")).StatusCode);
    }

    [Fact]
    public async Task Stops_work_when_the_browser_leaves()
    {
        var left = new TaskCompletionSource();
        var errors = new List<string>();
        using var server = new LocalServer(0, async (_, response, ct) =>
        {
            await response.StartEventsAsync();
            try
            {
                while (true)
                {
                    await response.EventAsync("tick", ct);
                    await Task.Delay(5, ct);
                }
            }
            finally
            {
                left.SetResult();
            }
        }, (message, _) => errors.Add(message));

        using (var client = new TcpClient())
        {
            await client.ConnectAsync(IPAddress.Loopback, server.Port);
            await client.GetStream().WriteAsync("GET / HTTP/1.1\r\nHost: x\r\n\r\n"u8.ToArray());
            await client.GetStream().ReadExactlyAsync(new byte[100]);
        }

        await left.Task.WaitAsync(TimeSpan.FromSeconds(10));
        Assert.Empty(errors);
    }

    [Theory]
    [InlineData("nonsense\r\n\r\n", 400)]
    [InlineData("POST / HTTP/1.1\r\nTransfer-Encoding: chunked\r\n\r\n", 411)]
    [InlineData("POST / HTTP/1.1\r\nContent-Length: -1\r\n\r\n", 400)]
    [InlineData("POST / HTTP/1.1\r\nContent-Length: 999999999\r\n\r\n", 413)]
    [InlineData("GET / HTTP/1.1\r\nHost: a\r\nHost: b\r\n\r\n", 400)]
    public async Task Refuses_bad_requests(string request, int status)
    {
        using var server = new LocalServer(0, (_, response, _) => response.TextAsync(200, "ok"), (_, _) => { });
        using var client = new TcpClient();
        await client.ConnectAsync(IPAddress.Loopback, server.Port);
        await client.GetStream().WriteAsync(Encoding.ASCII.GetBytes(request));
        using var reader = new StreamReader(client.GetStream());
        Assert.StartsWith($"HTTP/1.1 {status} ", await reader.ReadLineAsync());
    }

    [Fact]
    public void Writes_a_png()
    {
        // Blue, green, red, alpha for two pixels.
        var png = Png.Encode([1, 2, 3, 255, 10, 20, 30, 128], 2, 1);

        Assert.Equal([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], png[..8]);
        Assert.Equal("IEND\xAE\x42\x60\x82", Encoding.Latin1.GetString(png[^8..]));
        var data = 8 + 25;
        var length = (png[data] << 24) | (png[data + 1] << 16) | (png[data + 2] << 8) | png[data + 3];
        using var zip = new ZLibStream(new MemoryStream(png, data + 8, length), CompressionMode.Decompress);
        var line = new byte[9];
        zip.ReadExactly(line);
        Assert.Equal([1, 3, 2, 1, 255, 27, 18, 9, 129], line);
    }
}
