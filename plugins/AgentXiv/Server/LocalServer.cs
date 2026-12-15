using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Server;

/// <summary>
/// A small HTTP/1.1 server for 127.0.0.1. HttpListener isn't used because Wine's version of it can't
/// cancel a request, which is what happens every time a browser leaves a streamed answer.
/// </summary>
public sealed class LocalServer : IDisposable
{
    private const int MaxHeaderBytes = 32 * 1024;
    /// <summary>Five attachments of 10 MB, as text.</summary>
    private const int MaxBodyBytes = 72 * 1024 * 1024;

    private readonly TcpListener listener;
    private readonly Func<Request, Response, CancellationToken, Task> handle;
    private readonly Action<string, Exception> onError;
    private readonly CancellationTokenSource stop = new();

    /// <param name="port">0 takes any free port.</param>
    public LocalServer(int port, Func<Request, Response, CancellationToken, Task> handle, Action<string, Exception> onError)
    {
        this.handle = handle;
        this.onError = onError;
        listener = new TcpListener(IPAddress.Loopback, port);
        // Without this, Windows lets another program listen on the same port.
        if (OperatingSystem.IsWindows())
            listener.ExclusiveAddressUse = true;
        listener.Start();
        Port = ((IPEndPoint)listener.LocalEndpoint).Port;
        _ = Task.Run(AcceptAsync);
    }

    public int Port { get; }

    public void Dispose()
    {
        stop.Cancel();
        listener.Stop();
    }

    private async Task AcceptAsync()
    {
        while (!stop.IsCancellationRequested)
        {
            try
            {
                var client = await listener.AcceptTcpClientAsync(stop.Token).ConfigureAwait(false);
                _ = Task.Run(() => ServeAsync(client));
            }
            catch (Exception) when (stop.IsCancellationRequested)
            {
                return;
            }
            catch (Exception error)
            {
                onError("Could not accept a connection", error);
                await Task.Delay(250).ConfigureAwait(false);
            }
        }
    }

    private async Task ServeAsync(TcpClient client)
    {
        using var connection = client;
        client.NoDelay = true;
        var stream = client.GetStream();
        var response = new Response(stream);
        var path = "";
        try
        {
            var request = await ReadAsync(stream, stop.Token).ConfigureAwait(false);
            if (request is null)
                return;
            path = request.Path;
            response.HeadersOnly = request.Method == "HEAD";
            await handle(request, response, stop.Token).ConfigureAwait(false);
            if (!response.Started)
                await response.TextAsync(404, "Not found").ConfigureAwait(false);
            await response.EndAsync().ConfigureAwait(false);
        }
        catch (BadRequestException error)
        {
            await TryRespondAsync(response, error.Status, error.Message).ConfigureAwait(false);
        }
        catch (Exception error) when (error is OperationCanceledException || IsDisconnect(error))
        {
            // The browser left, or the plugin is unloading.
        }
        catch (Exception error)
        {
            // The path only: a query string can hold a sign-in code.
            onError($"Request failed: {path}", error);
            await TryRespondAsync(response, 500, "Something went wrong. /xllog in the game has the details.").ConfigureAwait(false);
        }
    }

    private static bool IsDisconnect(Exception error) => error is IOException { InnerException: SocketException } or SocketException;

    private static async Task TryRespondAsync(Response response, int status, string message)
    {
        if (response.Started)
            return;
        try
        {
            await response.TextAsync(status, message).ConfigureAwait(false);
        }
        catch (Exception)
        {
            // The connection is gone.
        }
    }

    private static async Task<Request?> ReadAsync(NetworkStream stream, CancellationToken ct)
    {
        // Browsers open spare connections and may never use them.
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(ct);
        timeout.CancelAfter(TimeSpan.FromSeconds(60));

        var buffer = new byte[MaxHeaderBytes];
        var length = 0;
        int end;
        while ((end = buffer.AsSpan(0, length).IndexOf("\r\n\r\n"u8)) < 0)
        {
            if (length == buffer.Length)
                throw new BadRequestException(431, "The request headers are too long.");
            var read = await stream.ReadAsync(buffer.AsMemory(length), timeout.Token).ConfigureAwait(false);
            if (read == 0)
                return null;
            length += read;
        }

        var lines = Encoding.Latin1.GetString(buffer, 0, end).Split("\r\n");
        var start = lines[0].Split(' ');
        if (start.Length != 3 || !start[1].StartsWith('/'))
            throw new BadRequestException(400, "Bad request line.");

        var headers = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var line in lines.AsSpan(1))
        {
            var colon = line.IndexOf(':');
            if (colon <= 0 || !headers.TryAdd(line[..colon], line[(colon + 1)..].Trim()))
                throw new BadRequestException(400, "Bad request header.");
        }

        if (headers.ContainsKey("Transfer-Encoding"))
            throw new BadRequestException(411, "Send a Content-Length.");

        var size = 0;
        if (headers.TryGetValue("Content-Length", out var declared)
            && !int.TryParse(declared, NumberStyles.None, CultureInfo.InvariantCulture, out size))
            throw new BadRequestException(400, "Bad Content-Length.");
        if (size > MaxBodyBytes)
            throw new BadRequestException(413, "The request is too large.");

        var body = new byte[size];
        var have = Math.Min(size, length - end - 4);
        buffer.AsSpan(end + 4, have).CopyTo(body);
        await stream.ReadExactlyAsync(body.AsMemory(have), timeout.Token).ConfigureAwait(false);

        var target = start[1].Split('?', 2);
        return new Request(start[0], Uri.UnescapeDataString(target[0]), ParseForm(target.Length > 1 ? target[1] : ""), headers, body);
    }

    /// <summary>Reads a query string or a form body. The first of two equal names wins.</summary>
    public static Dictionary<string, string> ParseForm(string text)
    {
        var values = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var pair in text.Split('&', StringSplitOptions.RemoveEmptyEntries))
        {
            var parts = pair.Split('=', 2);
            values.TryAdd(WebUtility.UrlDecode(parts[0]), parts.Length > 1 ? WebUtility.UrlDecode(parts[1]) : "");
        }

        return values;
    }
}

public sealed class BadRequestException(int status, string message) : Exception(message)
{
    public int Status { get; } = status;
}

public sealed record Request(
    string Method,
    string Path,
    IReadOnlyDictionary<string, string> Query,
    IReadOnlyDictionary<string, string> Headers,
    byte[] Body)
{
    public string? Header(string name) => Headers.GetValueOrDefault(name);

    public JsonObject Json()
    {
        try
        {
            return JsonNode.Parse(Body) as JsonObject ?? throw new BadRequestException(400, "Send a JSON object.");
        }
        catch (System.Text.Json.JsonException)
        {
            throw new BadRequestException(400, "Send a JSON object.");
        }
    }
}

public sealed class Response(Stream stream)
{
    private bool chunked;

    public bool Started { get; private set; }
    public bool HeadersOnly { get; set; }
    public Dictionary<string, string> Headers { get; } = new(StringComparer.OrdinalIgnoreCase);

    public Task TextAsync(int status, string text) =>
        BytesAsync(status, "text/plain; charset=utf-8", Encoding.UTF8.GetBytes(text));

    public Task JsonAsync(int status, JsonNode value) =>
        BytesAsync(status, "application/json", Encoding.UTF8.GetBytes(value.ToJsonString()));

    public Task RedirectAsync(string location)
    {
        Headers["Location"] = location;
        return BytesAsync(303, "text/plain", default);
    }

    public async Task BytesAsync(int status, string contentType, ReadOnlyMemory<byte> body)
    {
        Headers["Content-Length"] = body.Length.ToString(CultureInfo.InvariantCulture);
        await StartAsync(status, contentType).ConfigureAwait(false);
        if (!HeadersOnly)
            await stream.WriteAsync(body).ConfigureAwait(false);
    }

    /// <summary>Starts a stream of server-sent events. Write them with <see cref="EventAsync"/>.</summary>
    public Task StartEventsAsync()
    {
        chunked = true;
        Headers["Transfer-Encoding"] = "chunked";
        return StartAsync(200, "text/event-stream");
    }

    public Task EventAsync(JsonNode data, CancellationToken ct = default) =>
        WriteChunkAsync(Encoding.UTF8.GetBytes($"data: {data.ToJsonString()}\n\n"), ct);

    public async Task EndAsync()
    {
        if (chunked)
            await stream.WriteAsync("0\r\n\r\n"u8.ToArray()).ConfigureAwait(false);
    }

    private async Task WriteChunkAsync(byte[] data, CancellationToken ct)
    {
        var chunk = new byte[data.Length + 16];
        var size = Encoding.ASCII.GetBytes($"{data.Length:x}\r\n", chunk);
        data.CopyTo(chunk, size);
        "\r\n"u8.CopyTo(chunk.AsSpan(size + data.Length));
        await stream.WriteAsync(chunk.AsMemory(0, size + data.Length + 2), ct).ConfigureAwait(false);
    }

    private async Task StartAsync(int status, string contentType)
    {
        Started = true;
        Headers["Content-Type"] = contentType;
        Headers["Connection"] = "close";
        Headers.TryAdd("Cache-Control", "no-store");
        var head = new StringBuilder($"HTTP/1.1 {status} {(HttpStatusCode)status}\r\n");
        foreach (var (name, value) in Headers)
        {
            if (value.AsSpan().IndexOfAny('\r', '\n') >= 0)
                throw new InvalidOperationException($"The {name} header has a line break.");
            head.Append(name).Append(": ").Append(value).Append("\r\n");
        }

        head.Append("\r\n");
        await stream.WriteAsync(Encoding.Latin1.GetBytes(head.ToString())).ConfigureAwait(false);
    }
}
