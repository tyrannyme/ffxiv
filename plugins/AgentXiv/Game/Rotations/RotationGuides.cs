using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game.Rotations;

/// <param name="Name">What the site calls it, for the model to choose by.</param>
public sealed record GuidePictureLink(string Name, Uri Address);

/// <param name="Patch">The game's version that the authors wrote it for.</param>
/// <param name="Text">In it, [Picture 2: …] stands where the second picture is.</param>
public sealed record RotationGuide(string Source, string? Patch, string Text, IReadOnlyList<GuidePictureLink> Pictures);

/// <summary>
/// The job guides of The Balance, where each job's mentors write how to play it. The order of an opener is only in their
/// pictures, so the model gets to see those.
/// </summary>
public sealed partial class RotationGuides(HttpClient http)
{
    private const string Site = "https://www.thebalanceffxiv.com";
    private const int LongestText = 24_000;
    private const int LargestPicture = 12_000_000;

    public static readonly IReadOnlyList<string> Pages = ["openers", "basic-guide", "leveling-guide", "advanced-guide"];

    /// <summary>Where the site's authors keep their pictures. One from anywhere else is left out.</summary>
    private static readonly HashSet<string> Hosts = ["www.thebalanceffxiv.com", "github.com", "raw.githubusercontent.com", "u.cubeupload.com", "shyshys.github.io", "xiv.sleepyshiba.com"];

    private static readonly Dictionary<string, string> Roles = new() { ["tank"] = "tanks", ["healer"] = "healers", ["melee"] = "melee", ["ranged"] = "ranged", ["caster"] = "casters" };

    /// <summary>The page that was read last for each job, so that a rotation can say where it is from.</summary>
    private readonly ConcurrentDictionary<uint, RotationGuide> latest = new();

    public RotationGuide? FindLatest(uint job) => latest.GetValueOrDefault(job);

    /// <summary>Null when the site has no such page for the job.</summary>
    public async Task<RotationGuide?> ReadAsync(JobMatch job, string page, CancellationToken ct)
    {
        if (!Roles.TryGetValue(job.Role, out var role) || !Pages.Contains(page))
            return null;
        var address = $"{Site}/jobs/{role}/{job.Name.ToLowerInvariant().Replace(' ', '-')}/{page}/";
        if (await Sites.ReadTextAsync(http, address, ct).ConfigureAwait(false) is not { } html)
            return null;
        return latest[job.Id] = Parse(html, address);
    }

    /// <summary>Null when it isn't there, is too large, or isn't a picture.</summary>
    public async Task<ToolPicture?> ReadPictureAsync(GuidePictureLink link, CancellationToken ct)
    {
        try
        {
            using var limit = CancellationTokenSource.CreateLinkedTokenSource(ct);
            limit.CancelAfter(TimeSpan.FromSeconds(20));
            using var response = await http.GetAsync(link.Address, HttpCompletionOption.ResponseHeadersRead, limit.Token).ConfigureAwait(false);
            // GitHub sends on to where it keeps its files, which is on the list as well.
            if (!response.IsSuccessStatusCode || !Hosts.Contains(response.RequestMessage?.RequestUri?.Host ?? "") || response.Content.Headers.ContentLength > LargestPicture)
                return null;
            await response.Content.LoadIntoBufferAsync(LargestPicture, limit.Token).ConfigureAwait(false);
            var picture = await response.Content.ReadAsByteArrayAsync(limit.Token).ConfigureAwait(false);
            if (await Task.Run(() => GuidePicture.Prepare(picture), limit.Token).ConfigureAwait(false) is { } small)
                return new(small, "image/png");
            return picture is [0xFF, 0xD8, 0xFF, ..] ? new(picture, "image/jpeg") : null;
        }
        catch (Exception error) when (error is HttpRequestException or IOException || (error is OperationCanceledException && !ct.IsCancellationRequested))
        {
            // The words of the guide are still worth something.
            return null;
        }
    }

    internal static RotationGuide Parse(string html, string source)
    {
        var patch = PatchPattern().Match(html) is { Success: true } version ? version.Groups[1].Value : null;
        var start = html.IndexOf("job-guides-container", StringComparison.Ordinal);
        start = start < 0 ? 0 : html.IndexOf('>', start) + 1;
        var end = html.IndexOf("class=\"tabbed", start, StringComparison.Ordinal);
        var body = html[start..(end < 0 ? html.Length : html.LastIndexOf('<', end))];

        var pictures = new List<GuidePictureLink>();
        body = HiddenPattern().Replace(body, "");
        body = ImagePattern().Replace(body, tag =>
        {
            if (Attribute(tag.Value, "src") is not { } where || !Uri.TryCreate(new Uri(source), where, out var address) || address.Scheme != "https" || !Hosts.Contains(address.Host))
                return "";
            var known = pictures.FindIndex(one => one.Address == address);
            if (known < 0)
            {
                known = pictures.Count;
                var file = Path.GetFileNameWithoutExtension(Uri.UnescapeDataString(address.AbsolutePath));
                pictures.Add(new(Attribute(tag.Value, "alt") is { } alt ? $"{alt} ({file})" : file, address));
            }

            return $"\n[Picture {known + 1}: {pictures[known].Name}]\n";
        });
        body = HeadingPattern().Replace(body, "\n\n# ");
        body = BulletPattern().Replace(body, "\n- ");
        body = BlockPattern().Replace(body, "\n");
        var text = WebUtility.HtmlDecode(TagPattern().Replace(body, "")).Replace("\r", "", StringComparison.Ordinal);
        text = EmptyLinesPattern().Replace(text, "\n").Replace("\n-\n", "\n- ", StringComparison.Ordinal).Trim();
        return new(source, patch, text.Length > LongestText ? $"{text[..LongestText]}… The rest of the page is left out." : text, pictures);

        // The site leaves out the quotes where it can.
        static string? Attribute(string tag, string name) =>
            Regex.Match(tag, $"""\s{name}=(?:"([^"]*)"|([^\s>]+))""") is { Success: true } found && WebUtility.HtmlDecode(found.Groups[1].Success ? found.Groups[1].Value : found.Groups[2].Value).Trim() is { Length: > 0 } value ? value : null;
    }

    [GeneratedRegex(@"Patch Applicable:\s*(\d+\.\d+)")]
    private static partial Regex PatchPattern();

    [GeneratedRegex(@"<(script|style|svg)\b.*?</\1>", RegexOptions.Singleline)]
    private static partial Regex HiddenPattern();

    [GeneratedRegex(@"<img\b(?:""[^""]*""|[^>])*>")]
    private static partial Regex ImagePattern();

    [GeneratedRegex(@"<h\d\b[^>]*>")]
    private static partial Regex HeadingPattern();

    [GeneratedRegex(@"<li\b[^>]*>")]
    private static partial Regex BulletPattern();

    [GeneratedRegex(@"</?(?:p|div|ul|ol|tr|br|h\d|table|details|summary|blockquote)\b[^>]*>")]
    private static partial Regex BlockPattern();

    [GeneratedRegex(@"<[^>]*>")]
    private static partial Regex TagPattern();

    [GeneratedRegex(@"\s*\n\s*")]
    private static partial Regex EmptyLinesPattern();
}
