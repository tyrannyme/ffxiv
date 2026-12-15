using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game;

/// <summary>The player's portrait from the Lodestone, kept on this computer. The page never waits for the Lodestone.</summary>
/// <param name="folder">Where the pictures are kept, with a small file about each.</param>
public sealed partial class Portraits(HttpClient http, string folder)
{
    private const string Lodestone = "https://na.finalfantasyxiv.com/lodestone/character/";
    private const int MaxPictureBytes = 5 * 1024 * 1024;

    /// <summary>The portrait changes when the player takes a new one.</summary>
    private static readonly TimeSpan CheckAgain = TimeSpan.FromHours(12);
    private static readonly TimeSpan TryAgain = TimeSpan.FromMinutes(10);
    private static readonly TimeSpan RequestTime = TimeSpan.FromSeconds(20);

    private readonly Lock gate = new();
    private readonly Dictionary<string, DateTimeOffset> tried = [];

    /// <param name="Source">The address of the saved picture, which changes with the portrait.</param>
    private sealed record Saved(string CharacterId, string Source, DateTimeOffset CheckedAt);

    /// <param name="Picture">Where the page finds it, or null when there is none.</param>
    /// <param name="Looking">It is on its way.</param>
    public sealed record Portrait(string? Picture, string? Page, bool Looking);

    /// <summary>What is saved now. Looks for something newer in the background when it is time.</summary>
    public Portrait Find(string name, string homeWorld)
    {
        var key = Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes($"{name}|{homeWorld}".ToLowerInvariant())))[..32];
        var saved = Read(key);
        var now = DateTimeOffset.UtcNow;
        lock (gate)
        {
            if ((saved is null || now - saved.CheckedAt > CheckAgain) && now - tried.GetValueOrDefault(key) > TryAgain)
            {
                tried[key] = now;
                Refreshing = Task.Run(() => RefreshAsync(key, name, homeWorld, saved));
            }

            return saved is null
                ? new Portrait(null, null, !Refreshing.IsCompleted)
                : new Portrait($"/portraits/{key}.jpg?v={Uri.EscapeDataString(Version(saved))}", $"{Lodestone}{saved.CharacterId}/", false);
        }
    }

    /// <summary>For tests.</summary>
    internal Task Refreshing { get; private set; } = Task.CompletedTask;

    /// <summary>The saved picture at an address that <see cref="Find"/> gave.</summary>
    public string? FindFile(string address) =>
        Address().Match(address) is { Success: true } match && Path.Combine(folder, match.Groups[1].Value + ".jpg") is var file && File.Exists(file) ? file : null;

    private async Task RefreshAsync(string key, string name, string homeWorld, Saved? saved)
    {
        try
        {
            using var limit = new CancellationTokenSource(RequestTime * 3);
            var id = saved?.CharacterId ?? FindCharacter(
                await http.GetStringAsync($"{Lodestone}?q={Uri.EscapeDataString(name)}&worldname={Uri.EscapeDataString(homeWorld)}", limit.Token).ConfigureAwait(false), name);
            if (id is null || FindPicture(await http.GetStringAsync($"{Lodestone}{id}/", limit.Token).ConfigureAwait(false)) is not { } source)
                return;
            var picture = Path.Combine(folder, key + ".jpg");
            if (source != saved?.Source || !File.Exists(picture))
            {
                using var response = await http.GetAsync(source, HttpCompletionOption.ResponseHeadersRead, limit.Token).ConfigureAwait(false);
                response.EnsureSuccessStatusCode();
                if (response.Content.Headers.ContentLength > MaxPictureBytes)
                    return;
                var data = await response.Content.ReadAsByteArrayAsync(limit.Token).ConfigureAwait(false);
                if (data.Length > MaxPictureBytes || !data.AsSpan().StartsWith<byte>([0xFF, 0xD8, 0xFF]))
                    return;
                Directory.CreateDirectory(folder);
                await File.WriteAllBytesAsync(picture + ".new", data, limit.Token).ConfigureAwait(false);
                File.Move(picture + ".new", picture, overwrite: true);
            }

            await File.WriteAllTextAsync(
                Path.Combine(folder, key + ".json"), JsonSerializer.Serialize(new Saved(id, source, DateTimeOffset.UtcNow)), limit.Token).ConfigureAwait(false);
        }
        catch (Exception error) when (error is HttpRequestException or OperationCanceledException or IOException or UnauthorizedAccessException)
        {
            // The card does without it, and this tries again later.
        }
    }

    private Saved? Read(string key)
    {
        try
        {
            return File.Exists(Path.Combine(folder, key + ".jpg"))
                ? JsonSerializer.Deserialize<Saved>(File.ReadAllText(Path.Combine(folder, key + ".json")))
                : null;
        }
        catch (Exception error) when (error is IOException or JsonException or UnauthorizedAccessException)
        {
            return null;
        }
    }

    private static string Version(Saved saved) => saved.Source[(saved.Source.LastIndexOf('/') + 1)..];

    /// <summary>The search also lists names that are only similar, and those are other people.</summary>
    internal static string? FindCharacter(string page, string name) => Entry().Matches(page)
        .FirstOrDefault(entry => WebUtility.HtmlDecode(entry.Groups[2].Value).Trim().Equals(name, StringComparison.OrdinalIgnoreCase))?.Groups[1].Value;

    /// <summary>The whole figure. The page has the face too, which is too tight for the card.</summary>
    internal static string? FindPicture(string page) => Picture().Match(page) is { Success: true } match ? WebUtility.HtmlDecode(match.Value) : null;

    [GeneratedRegex("""href="/lodestone/character/(\d+)/"(?:(?!href=)[\s\S]){0,1200}?class="entry__name"[^>]*>([^<]+)""")]
    private static partial Regex Entry();

    [GeneratedRegex("""https://img2\.finalfantasyxiv\.com/f/[a-f0-9]{32}_[a-f0-9]{32}fl0\.jpg\?\w+""")]
    private static partial Regex Picture();

    [GeneratedRegex("""^/portraits/([a-f0-9]{32})\.jpg$""")]
    private static partial Regex Address();
}
