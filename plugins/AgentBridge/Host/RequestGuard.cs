using System;
using System.Globalization;
using System.Security.Cryptography;
using System.Text;

namespace AgentBridge.Host;

/// <summary>
/// Keeps web pages out of the API. Any site open in a browser on this machine can send requests to
/// 127.0.0.1, so a request must address a loopback host and must not come from another site.
/// </summary>
internal static class RequestGuard
{
    /// <summary>Longest accepted request target. Every argument travels in the query string.</summary>
    public const int MaxUrlLength = 8192;

    /// <summary>Returns why a request is refused, or null when it may proceed.</summary>
    public static string? GetRefusal(string? host, string? origin, string? secFetchSite)
    {
        // A rebound DNS name reaches this server with the attacker's name in the Host header.
        if (!IsLoopbackHost(host))
            return "The Host header must be 127.0.0.1, localhost or [::1].";

        if (origin is not null && !IsLoopbackOrigin(origin))
            return "Requests from web pages are not allowed.";

        // Browsers omit Origin on simple GETs (images, links) but still send this header.
        if (secFetchSite is not null && secFetchSite.Trim().Equals("cross-site", StringComparison.OrdinalIgnoreCase))
            return "Requests from other sites are not allowed.";

        return null;
    }

    /// <summary>True for 127.0.0.1, localhost and [::1], with or without a port.</summary>
    public static bool IsLoopbackHost(string? host)
    {
        if (string.IsNullOrEmpty(host))
            return false;

        // The colons inside an IPv6 literal are not port separators.
        var colon = host.IndexOf(':', Math.Max(host.IndexOf(']'), 0));
        var name = colon < 0 ? host : host[..colon];
        if (colon >= 0 && !ushort.TryParse(host.AsSpan(colon + 1), NumberStyles.None, CultureInfo.InvariantCulture, out _))
            return false;

        return name is "127.0.0.1" or "[::1]" || name.Equals("localhost", StringComparison.OrdinalIgnoreCase);
    }

    public static bool IsLoopbackOrigin(string origin)
    {
        foreach (var scheme in (ReadOnlySpan<string>)["http://", "https://"])
        {
            if (origin.StartsWith(scheme, StringComparison.OrdinalIgnoreCase))
                return IsLoopbackHost(origin[scheme.Length..]);
        }

        return false;
    }

    /// <summary>Compares tokens without leaking through timing how much of a guess was right.</summary>
    public static bool TokenMatches(string expected, string? given) =>
        given is not null
        && CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(expected), Encoding.UTF8.GetBytes(given.Trim()));
}
