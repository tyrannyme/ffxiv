using System;

namespace AgentXiv.Server;

/// <summary>
/// Keeps other web pages out. Any site open in a browser on this PC can send requests to 127.0.0.1, so
/// only Agent XIV's own page may use it. Other sites may open the page, as OpenAI does after sign-in.
/// </summary>
public static class RequestGuard
{
    /// <summary>Returns why a request is refused, or null when it may proceed.</summary>
    public static string? GetRefusal(Request request, int port)
    {
        // A rebound DNS name arrives with the attacker's name in the Host header.
        if (request.Header("Host") != $"127.0.0.1:{port}")
            return $"Open http://127.0.0.1:{port}/ instead.";

        var isRead = request.Method is "GET" or "HEAD";
        var origin = request.Header("Origin");
        if (origin is null ? !isRead : origin != $"http://127.0.0.1:{port}")
            return "Only Agent XIV's own page can do this.";

        // "same-site" includes every other program with a page on 127.0.0.1, so it isn't enough.
        if (request.Header("Sec-Fetch-Site") is null or "same-origin" or "none")
            return null;

        var opensPage = isRead
            && request.Header("Sec-Fetch-Mode") == "navigate"
            && request.Header("Sec-Fetch-Dest") == "document"
            && !request.Path.StartsWith("/api/", StringComparison.Ordinal);
        return opensPage ? null : "Only Agent XIV's own page can do this.";
    }
}
