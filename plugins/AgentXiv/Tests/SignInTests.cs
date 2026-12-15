using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Server;
using Xunit;

namespace AgentXiv.Tests;

public sealed class SignInTests : IDisposable
{
    private const string Callback = "http://127.0.0.1:7414/auth/callback";

    private readonly string folder = Directory.CreateTempSubdirectory("agentxiv-").FullName;
    private readonly FakeOpenAi openAi = new();
    private readonly HttpClient http = new(new HttpClientHandler { AllowAutoRedirect = false });
    private readonly CredentialStore store;
    private readonly SignIn signIn;

    public SignInTests()
    {
        store = new CredentialStore(folder, new TestProtector());
        signIn = new SignIn(http, store, openAi.Endpoints);
    }

    private static CancellationToken Ct => CancellationToken.None;

    public void Dispose()
    {
        store.Dispose();
        http.Dispose();
        openAi.Dispose();
        Directory.Delete(folder, recursive: true);
    }

    /// <summary>Does what the browser does: opens OpenAI's page and follows it back.</summary>
    private async Task<Dictionary<string, string>> VisitAsync(string? clientId = null)
    {
        using var response = await http.GetAsync(await signIn.StartAsync(Callback, clientId, Ct));
        return LocalServer.ParseForm(response.Headers.Location!.Query.TrimStart('?'));
    }

    private async Task<Account> SignInAsync(string? clientId = null) => await signIn.FinishAsync(await VisitAsync(clientId), Ct);

    [Fact]
    public async Task Registers_and_keeps_the_issued_client()
    {
        var account = await SignInAsync();

        Assert.StartsWith("oaiapp_", account.ClientId);
        Assert.Equal("player-one@example.com", account.Email);
        Assert.True(account.CanUsePlan);
        Assert.Equal(account.AccessToken, await signIn.GetAccessTokenAsync(Ct));
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task Signing_in_again_reuses_the_client_and_the_host()
    {
        var first = await SignInAsync();
        var host = (await store.ReadAsync(Ct)).HostId;
        var second = await SignInAsync(first.ClientId);

        var saved = await store.ReadAsync(Ct);
        Assert.Equal(first.ClientId, second.ClientId);
        Assert.Equal(host, saved.HostId);
        Assert.Single(saved.Accounts);
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task Works_when_a_returning_callback_has_no_client_id()
    {
        var first = await SignInAsync();
        openAi.OmitClientId = true;
        Assert.Equal(first.ClientId, (await SignInAsync(first.ClientId)).ClientId);
    }

    [Fact]
    public async Task Refuses_a_registration_without_a_client_id()
    {
        openAi.OmitClientId = true;
        await Assert.ThrowsAsync<SignInException>(() => SignInAsync());
        Assert.Empty((await store.ReadAsync(Ct)).Accounts);
    }

    [Fact]
    public async Task Another_player_cannot_replace_a_saved_account()
    {
        var first = await SignInAsync();
        openAi.Subject = "player-two";
        await Assert.ThrowsAsync<SignInException>(() => SignInAsync(first.ClientId));
        Assert.Equal("player-one", (await store.ReadAsync(Ct)).Active!.Subject);
    }

    [Fact]
    public async Task A_second_account_is_kept_apart()
    {
        await SignInAsync();
        openAi.Subject = "player-two";
        await SignInAsync();

        var saved = await store.ReadAsync(Ct);
        Assert.Equal(2, saved.Accounts.Count);
        Assert.Equal("player-two", saved.Active!.Subject);
    }

    [Fact]
    public async Task Refuses_a_wrong_state_and_a_repeated_callback()
    {
        var callback = await VisitAsync();
        await Assert.ThrowsAsync<SignInException>(() => signIn.FinishAsync(new Dictionary<string, string>(callback) { ["state"] = "guess" }, Ct));
        await signIn.FinishAsync(callback, Ct);
        await Assert.ThrowsAsync<SignInException>(() => signIn.FinishAsync(callback, Ct));
    }

    [Fact]
    public async Task Cancelling_saves_nothing()
    {
        openAi.Decline = true;
        var error = await Assert.ThrowsAsync<SignInException>(() => SignInAsync());
        Assert.Contains("cancelled", error.Message);
        Assert.Empty((await store.ReadAsync(Ct)).Accounts);
    }

    [Theory]
    [InlineData("nonce")]
    [InlineData("audience")]
    [InlineData("signature")]
    public async Task Refuses_an_identity_that_does_not_check_out(string wrong)
    {
        openAi.WrongNonce = wrong == "nonce" ? "other" : null;
        openAi.WrongAudience = wrong == "audience" ? "oaiapp_other" : null;
        openAi.WrongSignature = wrong == "signature";
        await Assert.ThrowsAsync<SignInException>(() => SignInAsync());
        Assert.Empty((await store.ReadAsync(Ct)).Accounts);
    }

    [Fact]
    public async Task Notices_when_the_plan_was_not_allowed()
    {
        openAi.GrantedScopes = "openid profile email offline_access";
        Assert.False((await SignInAsync()).CanUsePlan);
    }

    [Fact]
    public async Task Renews_once_for_many_requests_at_the_same_time()
    {
        openAi.ExpiresIn = 60;
        await SignInAsync();
        openAi.ExpiresIn = 3600;
        // The second store is another copy of the game, which shares the file.
        using var otherStore = new CredentialStore(folder, new TestProtector());
        var other = new SignIn(http, otherStore, openAi.Endpoints);

        var tokens = await Task.WhenAll(Enumerable.Range(0, 10).Select(i => (i % 2 == 0 ? signIn : other).GetAccessTokenAsync(Ct)));

        Assert.Single(tokens.Distinct());
        Assert.Equal(1, openAi.Refreshes);
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task An_ended_session_asks_to_sign_in_and_keeps_the_client()
    {
        openAi.ExpiresIn = 60;
        var account = await SignInAsync();
        openAi.RefreshError = "refresh_token_invalidated";

        var error = await Assert.ThrowsAsync<PlanException>(() => signIn.GetAccessTokenAsync(Ct));
        Assert.Equal(PlanProblem.SignedOut, error.Problem);
        var saved = (await store.ReadAsync(Ct)).Active!;
        Assert.Equal(account.ClientId, saved.ClientId);
        Assert.Null(saved.RefreshToken);
    }

    [Fact]
    public async Task An_outage_does_not_sign_the_player_out()
    {
        openAi.ExpiresIn = 60;
        await SignInAsync();
        openAi.RefreshError = "temporarily_unavailable";

        var error = await Assert.ThrowsAsync<PlanException>(() => signIn.GetAccessTokenAsync(Ct));
        Assert.Equal(PlanProblem.Unavailable, error.Problem);
        Assert.NotNull((await store.ReadAsync(Ct)).Active!.RefreshToken);
    }

    [Fact]
    public async Task Signing_out_ends_the_session_at_OpenAI()
    {
        var account = await SignInAsync();
        Assert.True(await signIn.SignOutAsync(Ct));
        Assert.Equal(account.RefreshToken, Assert.Single(openAi.Revoked));
        await Assert.ThrowsAsync<PlanException>(() => signIn.GetAccessTokenAsync(Ct));
        Assert.Empty(openAi.Problems);
    }

    [Fact]
    public async Task Tokens_never_show_in_files_or_text()
    {
        var account = await SignInAsync();
        var file = Path.Combine(folder, "sign-in.dat");
        Assert.DoesNotContain(account.AccessToken!, Encoding.UTF8.GetString(File.ReadAllBytes(file)));
        Assert.DoesNotContain(account.AccessToken!, $"{account} {await store.ReadAsync(Ct)}");
        if (!OperatingSystem.IsWindows())
            Assert.Equal(UnixFileMode.UserRead | UnixFileMode.UserWrite, File.GetUnixFileMode(file));
    }

    [Fact]
    public async Task A_damaged_file_means_signing_in_again()
    {
        await SignInAsync();
        File.WriteAllText(Path.Combine(folder, "sign-in.dat"), "damaged");
        Assert.Null((await store.ReadAsync(Ct)).Active);
        await SignInAsync();
    }
}

/// <summary>Windows' protection isn't on Linux, where CI runs. This only makes the text unreadable.</summary>
internal sealed class TestProtector : IProtector
{
    public byte[] Protect(byte[] data) => Flip(data);
    public byte[] Unprotect(byte[] data) => Flip(data);
    private static byte[] Flip(byte[] data) => [.. data.Select(value => (byte)(value ^ 0xA5))];
}
