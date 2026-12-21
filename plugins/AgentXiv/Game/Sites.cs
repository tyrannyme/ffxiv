using System;
using System.Net;
using System.Net.Http;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game;

/// <summary>Reads the sites that the tools know. The tools write the addresses, never the model.</summary>
internal static class Sites
{
    /// <summary>The site's answer, or null when it has nothing there.</summary>
    public static Task<JsonNode?> ReadAsync(HttpClient http, string address, CancellationToken ct) => ReadAsync(http, address, text => JsonNode.Parse(text), ct);

    /// <summary>A page as it is, or null when the site has nothing there.</summary>
    public static Task<string?> ReadTextAsync(HttpClient http, string address, CancellationToken ct) => ReadAsync(http, address, text => text, ct);

    private static async Task<T?> ReadAsync<T>(HttpClient http, string address, Func<string, T?> read, CancellationToken ct) where T : class
    {
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(ct);
        limit.CancelAfter(TimeSpan.FromSeconds(15));
        try
        {
            using var response = await http.GetAsync(address, limit.Token).ConfigureAwait(false);
            if (response.StatusCode == HttpStatusCode.NotFound)
                return null;
            response.EnsureSuccessStatusCode();
            return read(await response.Content.ReadAsStringAsync(limit.Token).ConfigureAwait(false));
        }
        catch (Exception error) when (error is HttpRequestException or JsonException || (error is OperationCanceledException && !ct.IsCancellationRequested))
        {
            throw new InvalidOperationException($"{new Uri(address).Host} can't be reached right now.", error);
        }
    }
}
