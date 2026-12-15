using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text.Json;
using System.Threading.Tasks;

namespace XivNtfy;

/// <summary>
/// Turns a rule's icon setting into a URL the phone can load. A setting is one of:
/// a bundled icon name ("duty-finder"), a game icon number (60408), or an http(s) URL.
/// Bundled icons are uploaded to the ntfy server as attachments and reused until they expire.
/// </summary>
public sealed class Icons
{
    private const string XivApiAsset = "https://v2.xivapi.com/api/asset";

    /// <summary>Re-upload a little before the server would expire the file.</summary>
    private static readonly TimeSpan ExpiryMargin = TimeSpan.FromHours(1);

    private readonly ConcurrentDictionary<string, (string Url, DateTimeOffset Expires)> hosted = new();
    private readonly Lazy<string[]> bundled;

    public Icons() => bundled = new Lazy<string[]>(() =>
        Directory.Exists(BundledDirectory)
            ? Directory.GetFiles(BundledDirectory, "*.png").Select(Path.GetFileNameWithoutExtension).OfType<string>().Order().ToArray()
            : []);

    public static string BundledDirectory =>
        Path.Combine(Plugin.PluginInterface.AssemblyLocation.Directory!.FullName, "images", "notify");

    /// <summary>Names of the icons shipped with the plugin.</summary>
    public IReadOnlyList<string> Bundled => bundled.Value;

    public static string BundledPath(string name) => Path.Combine(BundledDirectory, name + ".png");

    /// <summary>XIVAPI converts game textures to PNG on the fly.</summary>
    public static string GameIconUrl(uint id) => $"{XivApiAsset}?path=ui/icon/{id / 1000 * 1000:000000}/{id:000000}_hr1.tex&format=png";

    /// <summary>Resolves a setting to a URL, uploading a bundled icon first when needed. Null means no icon.</summary>
    public async Task<string?> ResolveAsync(string setting, Endpoint endpoint, HttpClient http)
    {
        setting = setting.Trim();
        if (setting.Length == 0)
            return null;
        if (setting.StartsWith("https://", StringComparison.OrdinalIgnoreCase) || setting.StartsWith("http://", StringComparison.OrdinalIgnoreCase))
            return setting;
        if (uint.TryParse(setting, out var gameIcon))
            return gameIcon > 0 ? GameIconUrl(gameIcon) : null;
        if (!Bundled.Contains(setting))
            return null;

        var key = $"{endpoint.Server}|{endpoint.Topic}|{setting}";
        if (hosted.TryGetValue(key, out var cached) && cached.Expires - ExpiryMargin > DateTimeOffset.UtcNow)
            return cached.Url;

        // A side topic, so the upload itself doesn't notify the phone.
        using var request = new HttpRequestMessage(HttpMethod.Put, $"{endpoint.Server}/{endpoint.Topic}-icons")
        {
            Content = new ByteArrayContent(await File.ReadAllBytesAsync(BundledPath(setting))),
        };
        request.Content.Headers.ContentType = new MediaTypeHeaderValue("image/png");
        request.Headers.Add("Filename", setting + ".png");
        if (endpoint.Authorization != null)
            request.Headers.Authorization = AuthenticationHeaderValue.Parse(endpoint.Authorization);

        using var response = await http.SendAsync(request);
        response.EnsureSuccessStatusCode();
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        var attachment = json.RootElement.GetProperty("attachment");
        var url = attachment.GetProperty("url").GetString() ?? throw new InvalidDataException("Upload returned no URL.");
        var expires = attachment.TryGetProperty("expires", out var e) && e.TryGetInt64(out var unix)
            ? DateTimeOffset.FromUnixTimeSeconds(unix)
            : DateTimeOffset.UtcNow.AddHours(3);

        hosted[key] = (url, expires);
        return url;
    }
}
