using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.Channels;
using System.Threading.Tasks;

namespace XivNtfy;

/// <summary>A phone button that posts <see cref="Body"/> to the reply topic.</summary>
public sealed record PhoneButton(string Label, string Body);

/// <summary>
/// Where and how to reach ntfy, captured once so a request never mixes old and new settings,
/// and so later updates to a notification go where the notification went.
/// </summary>
public sealed record Endpoint(string Server, string Topic, string? Authorization, string? ButtonAuthorization)
{
    public string ReplyTopic => Topic + "-reply";
}

/// <summary>
/// Talks to the ntfy server: publish (or replace by sequence id) and dismiss. Requests go out one at a
/// time in the order they were made, so a dismiss can't overtake the notification it dismisses.
/// Mirrors each notification to the desktop when that is turned on.
/// </summary>
public sealed class Notifier : IDisposable
{
    private static readonly JsonSerializerOptions Json = new() { DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull };

    private readonly HttpClient http = new() { Timeout = TimeSpan.FromSeconds(10) };
    private readonly Channel<Func<Task>> queue = Channel.CreateUnbounded<Func<Task>>();
    private readonly Configuration config;
    private readonly Icons icons;
    private readonly Desktop desktop = new();

    public Notifier(Configuration config, Icons icons)
    {
        this.config = config;
        this.icons = icons;
        _ = Task.Run(RunQueueAsync);
    }

    /// <summary>Last delivery result, shown in the settings window.</summary>
    public string Status { get; private set; } = "Nothing sent yet.";

    /// <summary>The settings as they are now.</summary>
    public Endpoint Current => new(
        config.Server.Trim().TrimEnd('/'),
        config.Topic.Trim(),
        Bearer(config.Token),
        Bearer(config.ButtonToken) ?? Bearer(config.Token));

    /// <summary>
    /// Publishes a notification. Reusing a <paramref name="sequenceId"/> replaces the one on the phone.
    /// <paramref name="icon"/> is an <see cref="Icons"/> setting; <paramref name="image"/> a picture URL.
    /// </summary>
    public void Send(
        string title,
        string message,
        int priority = 3,
        string? sequenceId = null,
        IReadOnlyList<PhoneButton>? buttons = null,
        Endpoint? endpoint = null,
        string? icon = null,
        string? image = null)
    {
        if (config.DesktopNotifications)
            desktop.Show(title, string.IsNullOrWhiteSpace(message) ? title : message, priority, sequenceId, icon);

        endpoint ??= Current;
        if (endpoint.Topic.Length == 0)
        {
            Status = "No topic set.";
            return;
        }

        List<Dictionary<string, object>>? actions = null;
        if (buttons is { Count: > 0 })
        {
            actions = [];
            foreach (var button in buttons)
            {
                var action = new Dictionary<string, object>
                {
                    ["action"] = "http",
                    ["label"] = button.Label,
                    ["url"] = $"{endpoint.Server}/{endpoint.ReplyTopic}",
                    ["method"] = "POST",
                    ["body"] = button.Body,
                    ["clear"] = true,
                };
                // This header is stored with the notification, so it uses the button token when one is set.
                if (endpoint.ButtonAuthorization != null)
                    action["headers"] = new Dictionary<string, string> { ["Authorization"] = endpoint.ButtonAuthorization };
                actions.Add(action);
            }
        }

        var payload = new Dictionary<string, object?>
        {
            ["topic"] = endpoint.Topic,
            ["title"] = title,
            ["message"] = string.IsNullOrWhiteSpace(message) ? title : message,
            ["priority"] = Math.Clamp(priority, 1, 5),
        };
        if (sequenceId != null)
            payload["sequence_id"] = sequenceId;
        if (actions != null)
            payload["actions"] = actions;
        if (config.ShowImages && image != null)
            payload["attach"] = image;

        var iconSetting = config.ShowImages ? icon : null;
        Enqueue(async () =>
        {
            string? iconProblem = null;
            if (iconSetting != null)
            {
                try
                {
                    if (await icons.ResolveAsync(iconSetting, endpoint, http) is { } iconUrl)
                        payload["icon"] = iconUrl;
                }
                catch (Exception ex)
                {
                    // An icon is decoration: send without it, but say why.
                    Plugin.Log.Warning(ex, "Icon {Icon} unavailable", iconSetting);
                    iconProblem = $"icon \"{iconSetting}\" failed: {ex.Message}";
                }
            }

            using var request = new HttpRequestMessage(HttpMethod.Post, endpoint.Server) { Content = JsonContent.Create(payload, options: Json) };
            await SendAsync(request, endpoint, title);
            if (iconProblem != null)
                Status += $" Sent without an icon: {iconProblem}.";
        });
    }

    /// <summary>Last problem showing a desktop notification, or null.</summary>
    public string? DesktopProblem => desktop.Problem;

    /// <summary>Dismisses a notification on the phone (ntfy 2.16+) and on the desktop.</summary>
    public void Clear(Endpoint endpoint, string sequenceId)
    {
        desktop.Close(sequenceId);
        Enqueue(async () =>
        {
            using var request = new HttpRequestMessage(HttpMethod.Put, $"{endpoint.Server}/{endpoint.Topic}/{sequenceId}/clear");
            await SendAsync(request, endpoint, null);
        });
    }

    private void Enqueue(Func<Task> job) => queue.Writer.TryWrite(job);

    private async Task RunQueueAsync()
    {
        await foreach (var job in queue.Reader.ReadAllAsync())
        {
            try
            {
                await job();
            }
            catch (Exception ex)
            {
                Status = $"{DateTime.Now:HH:mm:ss} request failed: {ex.Message}";
                Plugin.Log.Warning(Status);
            }
        }
    }

    private async Task SendAsync(HttpRequestMessage request, Endpoint endpoint, string? title)
    {
        if (endpoint.Authorization != null)
            request.Headers.Authorization = AuthenticationHeaderValue.Parse(endpoint.Authorization);

        using var response = await http.SendAsync(request);
        if (response.IsSuccessStatusCode)
        {
            if (title != null)
                Status = $"{DateTime.Now:HH:mm:ss} sent \"{title}\".";
            return;
        }

        Status = $"{DateTime.Now:HH:mm:ss} ntfy returned {(int)response.StatusCode}: {await response.Content.ReadAsStringAsync()}";
        Plugin.Log.Warning(Status);
    }

    private static string? Bearer(string token) => token.Trim() is { Length: > 0 } t ? $"Bearer {t}" : null;

    public void Dispose()
    {
        // Let already-queued requests (such as final dismissals) finish; the client goes with the process.
        queue.Writer.TryComplete();
        desktop.Dispose();
    }
}
