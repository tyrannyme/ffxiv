using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.ChatGpt;

/// <summary>OpenAI's addresses. Only tests use others.</summary>
public sealed record OpenAiEndpoints
{
    public string Issuer { get; init; } = "https://auth.openai.com";
    public string Authorize { get; init; } = "https://auth.openai.com/api/accounts/authorize";
    public string Token { get; init; } = "https://auth.openai.com/api/accounts/oauth/token";
    public string Revoke { get; init; } = "https://auth.openai.com/api/accounts/oauth/revoke";
    public string Keys { get; init; } = "https://auth.openai.com/.well-known/jwks.json";
    public string Api { get; init; } = "https://api.openai.com/v1";
}

/// <summary>
/// Signs in with ChatGPT as an open-source app on the player's PC.
/// https://developers.openai.com/siwc/token-sharing-open-source/sign-in
/// </summary>
public sealed class SignIn(HttpClient http, CredentialStore store, OpenAiEndpoints endpoints)
{
    public const string PlanScope = "chatgpt.tokens.use.direct";
    private const string Scopes = $"openid profile email offline_access resource.invoke {PlanScope}";
    private const string Resource = "https://api.openai.com/v1";
    private const string NewClient = "dynamic_agent_client";
    private static readonly TimeSpan RefreshBefore = TimeSpan.FromMinutes(5);
    private static readonly TimeSpan ClockSkew = TimeSpan.FromMinutes(5);

    private static readonly string[] EndedSession =
    [
        "invalid_grant", "invalid_refresh_token", "token_expired", "refresh_token_expired",
        "refresh_token_invalidated", "refresh_token_reused",
    ];

    private sealed record Attempt(string State, string Nonce, string Verifier, string RedirectUri, Account? Returning);

    private Attempt? pending;

    /// <summary>Returns the OpenAI page to send the player to. A new attempt replaces an unfinished one.</summary>
    /// <param name="clientId">The saved account to sign in to again, or null to add one.</param>
    public async Task<string> StartAsync(string redirectUri, string? clientId, CancellationToken ct)
    {
        var credentials = await store.ReadAsync(ct).ConfigureAwait(false);
        var returning = clientId is null ? null : credentials.Accounts.Find(account => account.ClientId == clientId)
            ?? throw new SignInException("That account isn't saved here any more. Sign in again.");
        var attempt = new Attempt(Random(), Random(), Random(), redirectUri, returning);
        pending = attempt;

        var query = new Dictionary<string, string?>
        {
            ["client_id"] = returning?.ClientId ?? NewClient,
            // Only for a new registration, and the same on every installation.
            ["agent_name_hint"] = returning is null ? Variant.Name : null,
            // id_token_hint would skip the account page, but it puts a token in a URL.
            ["login_hint"] = returning?.Email,
            ["ext_agent_host_id"] = credentials.HostId,
            ["response_type"] = "code",
            ["redirect_uri"] = redirectUri,
            ["scope"] = Scopes,
            ["resource"] = Resource,
            ["state"] = attempt.State,
            ["nonce"] = attempt.Nonce,
            ["code_challenge_method"] = "S256",
            ["code_challenge"] = Base64Url(SHA256.HashData(Encoding.ASCII.GetBytes(attempt.Verifier))),
        };
        return endpoints.Authorize + "?" + string.Join('&', query
            .Where(pair => !string.IsNullOrEmpty(pair.Value))
            .Select(pair => $"{pair.Key}={Uri.EscapeDataString(pair.Value!)}"));
    }

    /// <summary>Finishes the sign-in with what OpenAI added to the callback address.</summary>
    public async Task<Account> FinishAsync(IReadOnlyDictionary<string, string> callback, CancellationToken ct)
    {
        var attempt = pending;
        if (attempt is null || !SameText(attempt.State, callback.GetValueOrDefault("state")))
            throw new SignInException("That sign-in has expired. Start again.");
        // Each attempt counts once, even when two callbacks race.
        if (Interlocked.CompareExchange(ref pending, null, attempt) != attempt)
            throw new SignInException("That sign-in has expired. Start again.");

        if (callback.GetValueOrDefault("error") is { } error)
        {
            throw new SignInException(error == "access_denied"
                ? "Sign-in was cancelled. You can try again any time."
                : "ChatGPT couldn't sign you in. Try again.");
        }

        var issued = callback.GetValueOrDefault("client_id");
        if (attempt.Returning is { } returning && issued is not null && issued != returning.ClientId)
            throw new SignInException("ChatGPT answered for another account. Start again.");
        var clientId = attempt.Returning?.ClientId ?? issued;
        if (string.IsNullOrEmpty(clientId) || clientId == NewClient || callback.GetValueOrDefault("code") is not { Length: > 0 } code)
            throw new SignInException("ChatGPT didn't finish the sign-in. Start again.");

        var (status, tokens) = await PostAsync(endpoints.Token, new()
        {
            ["grant_type"] = "authorization_code",
            ["client_id"] = clientId,
            ["code"] = code,
            ["code_verifier"] = attempt.Verifier,
            ["redirect_uri"] = attempt.RedirectUri,
            ["resource"] = Resource,
        }, ct).ConfigureAwait(false);
        if (status != HttpStatusCode.OK)
            throw new SignInException("ChatGPT didn't accept the sign-in. Start again.");

        var claims = await ValidateAsync(Text(tokens, "id_token"), clientId, attempt.Nonce, ct).ConfigureAwait(false);
        var subject = Text(claims, "sub") ?? throw new SignInException("ChatGPT didn't say who signed in. Start again.");
        if (attempt.Returning is { } expected && expected.Subject != subject)
            throw new SignInException("That's a different ChatGPT account. Add it as a new account instead.");

        var account = WithTokens(new Account { ClientId = clientId, Subject = subject, Email = Text(claims, "email") }, tokens);
        await store.UpdateAsync(
            credentials => Task.FromResult(credentials.With(account) with { ActiveClientId = clientId }), ct).ConfigureAwait(false);
        return account;
    }

    /// <summary>Returns a token that is good for a while, renewing it when it is close to its end.</summary>
    /// <param name="rejected">A token OpenAI just refused, so that it is renewed even if it looks valid.</param>
    public async Task<string> GetAccessTokenAsync(CancellationToken ct, string? rejected = null)
    {
        var active = (await store.ReadAsync(ct).ConfigureAwait(false)).Active;
        if (IsFresh(active, rejected))
            return active!.AccessToken!;

        var ended = false;
        var updated = await store.UpdateAsync(async credentials =>
        {
            // Another request or another copy of the game may have renewed it while this one waited.
            if (credentials.Active is not { RefreshToken: { } refreshToken } account || IsFresh(account, rejected))
                return credentials;

            var (status, answer) = await PostAsync(endpoints.Token, new()
            {
                ["grant_type"] = "refresh_token",
                ["client_id"] = account.ClientId,
                ["refresh_token"] = refreshToken,
                ["resource"] = Resource,
                // Once sent, the old refresh token may be used up, so a cancelled chat must not lose the new one.
            }, CancellationToken.None).ConfigureAwait(false);
            if (status == HttpStatusCode.OK)
                return credentials.With(WithTokens(account, answer));
            if (!EndedSession.Contains(ErrorCode(answer)))
                throw new PlanException(PlanProblem.Unavailable, ErrorCode(answer));

            ended = true;
            return credentials.With(account with { AccessToken = null, RefreshToken = null });
        }, ct).ConfigureAwait(false);

        if (ended || updated.Active?.AccessToken is not { } token)
            throw new PlanException(PlanProblem.SignedOut);
        return token;
    }

    /// <summary>Signs out here and at OpenAI. Returns false when OpenAI couldn't be told.</summary>
    public async Task<bool> SignOutAsync(CancellationToken ct)
    {
        var revoked = true;
        await store.UpdateAsync(async credentials =>
        {
            if (credentials.Active is not { } account)
                return credentials;
            if (account.RefreshToken is { } token)
                revoked = await RevokeAsync(account.ClientId, token, ct).ConfigureAwait(false);
            // The registration stays, so that signing in again doesn't create another one.
            return credentials.With(account with { AccessToken = null, RefreshToken = null });
        }, ct).ConfigureAwait(false);
        return revoked;
    }

    private async Task<bool> RevokeAsync(string clientId, string refreshToken, CancellationToken ct)
    {
        for (var attempt = 0; attempt < 3; attempt++)
        {
            try
            {
                await Task.Delay(TimeSpan.FromSeconds(attempt), ct).ConfigureAwait(false);
                var (status, _) = await PostAsync(endpoints.Revoke, new()
                {
                    ["token"] = refreshToken,
                    ["token_type_hint"] = "refresh_token",
                    ["client_id"] = clientId,
                }, ct).ConfigureAwait(false);
                if ((int)status < 500)
                    return status == HttpStatusCode.OK;
            }
            catch (PlanException)
            {
                // No connection. Try again.
            }
        }

        return false;
    }

    private static bool IsFresh(Account? account, string? rejected) =>
        account?.AccessToken is { } token && token != rejected && account.ExpiresAt - DateTimeOffset.UtcNow > RefreshBefore;

    private static Account WithTokens(Account account, JsonObject tokens) => account with
    {
        AccessToken = Text(tokens, "access_token") ?? throw new SignInException("ChatGPT didn't finish the sign-in. Start again."),
        RefreshToken = Text(tokens, "refresh_token") ?? account.RefreshToken,
        ExpiresAt = DateTimeOffset.UtcNow.AddSeconds(tokens["expires_in"]?.GetValue<double>() ?? 3600),
        // A refresh keeps the granted scopes, and may not repeat them.
        Scopes = Text(tokens, "scope")?.Split(' ', StringSplitOptions.RemoveEmptyEntries) ?? account.Scopes,
    };

    private async Task<(HttpStatusCode Status, JsonObject Body)> PostAsync(string url, Dictionary<string, string> form, CancellationToken ct)
    {
        try
        {
            using var content = new FormUrlEncodedContent(form);
            using var response = await http.PostAsync(url, content, ct).ConfigureAwait(false);
            return (response.StatusCode, ParseObject(await response.Content.ReadAsStringAsync(ct).ConfigureAwait(false)));
        }
        catch (Exception error) when (PlanException.IsConnectionProblem(error, ct))
        {
            throw new PlanException(PlanProblem.NoConnection, null, error);
        }
    }

    private async Task<JsonObject> ValidateAsync(string? idToken, string clientId, string nonce, CancellationToken ct)
    {
        var parts = idToken?.Split('.') ?? [];
        if (parts.Length != 3)
            throw Invalid();
        try
        {
            var header = ParseObject(Encoding.UTF8.GetString(FromBase64Url(parts[0])));
            var keys = ParseObject(await http.GetStringAsync(endpoints.Keys, ct).ConfigureAwait(false))["keys"]!.AsArray();
            var key = keys.OfType<JsonObject>().FirstOrDefault(key => Text(key, "kid") == Text(header, "kid") && Text(key, "kty") == "RSA");
            if (Text(header, "alg") != "RS256" || key is null)
                throw Invalid();

            using var rsa = RSA.Create(new RSAParameters
            {
                Modulus = FromBase64Url(Text(key, "n")!),
                Exponent = FromBase64Url(Text(key, "e")!),
            });
            var signed = Encoding.ASCII.GetBytes($"{parts[0]}.{parts[1]}");
            if (!rsa.VerifyData(signed, FromBase64Url(parts[2]), HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1))
                throw Invalid();

            var claims = ParseObject(Encoding.UTF8.GetString(FromBase64Url(parts[1])));
            var audience = claims["aud"] is JsonArray many ? many.Select(value => value?.GetValue<string>()) : [Text(claims, "aud")];
            var expires = DateTimeOffset.FromUnixTimeSeconds(claims["exp"]?.GetValue<long>() ?? 0);
            if (Text(claims, "iss") != endpoints.Issuer
                || !audience.Contains(clientId)
                || expires + ClockSkew < DateTimeOffset.UtcNow
                || !SameText(nonce, Text(claims, "nonce")))
                throw Invalid();
            return claims;
        }
        catch (Exception error) when (PlanException.IsConnectionProblem(error, ct))
        {
            throw new PlanException(PlanProblem.NoConnection, null, error);
        }
        catch (Exception error) when (error is FormatException or CryptographicException or NullReferenceException or InvalidOperationException)
        {
            throw Invalid();
        }

        static SignInException Invalid() => new("ChatGPT's answer couldn't be verified. Check your PC's clock, then start again.");
    }

    /// <summary>OAuth errors are a plain string, and API errors an object with a code.</summary>
    private static string? ErrorCode(JsonObject body) =>
        body["error"] is JsonObject error ? Text(error, "code") : Text(body, "error");

    private static JsonObject ParseObject(string json)
    {
        try
        {
            return JsonNode.Parse(json) as JsonObject ?? [];
        }
        catch (JsonException)
        {
            return [];
        }
    }

    private static string? Text(JsonObject value, string name) =>
        value[name] is JsonValue text && text.TryGetValue<string>(out var result) ? result : null;

    private static string Random() => Base64Url(RandomNumberGenerator.GetBytes(32));

    private static bool SameText(string expected, string? given) =>
        given is not null && CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(expected), Encoding.UTF8.GetBytes(given));

    public static string Base64Url(ReadOnlySpan<byte> data) => System.Buffers.Text.Base64Url.EncodeToString(data);

    private static byte[] FromBase64Url(string text) => System.Buffers.Text.Base64Url.DecodeFromChars(text);
}

/// <summary>A sign-in that didn't work. The message is written for the player.</summary>
public sealed class SignInException(string message) : Exception(message);
