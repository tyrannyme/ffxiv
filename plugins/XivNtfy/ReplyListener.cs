using System;
using System.IO;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace XivNtfy;

/// <summary>Streams the reply topic and hands each button press to <see cref="Alerts"/> on the framework thread.</summary>
public sealed class ReplyListener : IDisposable
{
    /// <summary>ntfy sends a keepalive every 45 seconds, so a longer silence means a dead connection.</summary>
    private static readonly TimeSpan Silence = TimeSpan.FromMinutes(2);

    private readonly HttpClient http = new() { Timeout = Timeout.InfiniteTimeSpan };
    private readonly Configuration config;
    private readonly Notifier notifier;
    private readonly Alerts alerts;
    private readonly CancellationTokenSource stop = new();
    private CancellationTokenSource connection = new();

    public ReplyListener(Configuration config, Notifier notifier, Alerts alerts)
    {
        this.config = config;
        this.notifier = notifier;
        this.alerts = alerts;
        _ = Task.Run(RunAsync);
    }

    public string Status { get; private set; } = "Starting…";

    /// <summary>Reconnect with the current settings.</summary>
    public void Restart()
    {
        var old = connection;
        connection = new CancellationTokenSource();
        old.Cancel(); // Not disposed: the background loop may still be linking to it.
    }

    private async Task RunAsync()
    {
        // Only presses after startup matter; older ones belong to buttons that no longer exist.
        var since = DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString();
        var delay = TimeSpan.FromSeconds(2);

        while (!stop.IsCancellationRequested)
        {
            // Read before the settings, so a change in between cancels this connection.
            var settings = connection.Token;
            var endpoint = notifier.Current;
            if (!config.EnableButtons || endpoint.Topic.Length == 0)
            {
                Status = "Phone buttons are off.";
                await Wait(TimeSpan.FromSeconds(2));
                continue;
            }

            using var linked = CancellationTokenSource.CreateLinkedTokenSource(stop.Token, settings);
            linked.CancelAfter(Silence);
            try
            {
                using var request = new HttpRequestMessage(HttpMethod.Get, $"{endpoint.Server}/{endpoint.ReplyTopic}/json?since={since}");
                if (endpoint.Authorization is { } auth)
                    request.Headers.Authorization = AuthenticationHeaderValue.Parse(auth);

                using var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, linked.Token);
                response.EnsureSuccessStatusCode();
                Status = "Listening for button presses.";
                delay = TimeSpan.FromSeconds(2);

                using var reader = new StreamReader(await response.Content.ReadAsStreamAsync(linked.Token));
                while (await reader.ReadLineAsync(linked.Token) is { } line)
                {
                    // Any line, keepalives included, proves the connection is alive.
                    linked.CancelAfter(Silence);
                    using var json = JsonDocument.Parse(line);
                    var root = json.RootElement;
                    if (root.GetProperty("event").GetString() != "message")
                        continue;

                    since = root.GetProperty("id").GetString() ?? since;
                    if (root.TryGetProperty("message", out var body) && body.GetString() is { } text)
                        await Plugin.Framework.RunOnFrameworkThread(() => alerts.OnPress(text));
                }

                Status = "Connection closed, reconnecting…";
            }
            catch (OperationCanceledException) when (!stop.IsCancellationRequested)
            {
                // Settings changed, or the connection went silent: reconnect right away.
                Status = "Reconnecting…";
                continue;
            }
            catch (OperationCanceledException)
            {
                break;
            }
            catch (Exception ex)
            {
                Status = $"Reply topic unavailable: {ex.Message}";
                Plugin.Log.Warning(ex, "Reply listener failed");
            }

            await Wait(delay);
            delay = TimeSpan.FromSeconds(Math.Min(delay.TotalSeconds * 2, 60));
        }
    }

    private async Task Wait(TimeSpan time)
    {
        try
        {
            using var linked = CancellationTokenSource.CreateLinkedTokenSource(stop.Token, connection.Token);
            await Task.Delay(time, linked.Token);
        }
        catch (OperationCanceledException)
        {
        }
    }

    public void Dispose()
    {
        stop.Cancel();
        connection.Cancel();
        http.Dispose();
    }
}
