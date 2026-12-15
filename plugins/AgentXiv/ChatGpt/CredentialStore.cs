using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.ChatGpt;

/// <summary>Encrypts what is written to disk.</summary>
public interface IProtector
{
    byte[] Protect(byte[] data);
    byte[] Unprotect(byte[] data);
}

/// <summary>Uses the Windows account to encrypt, so another account on the PC can't read the file.</summary>
public sealed class WindowsProtector : IProtector
{
    public byte[] Protect(byte[] data) => ProtectedData.Protect(data, null, DataProtectionScope.CurrentUser);
    public byte[] Unprotect(byte[] data) => ProtectedData.Unprotect(data, null, DataProtectionScope.CurrentUser);
}

/// <summary>One registration of Agent XIV with a ChatGPT account. Tokens are null after signing out.</summary>
public sealed record Account
{
    public required string ClientId { get; init; }
    public required string Subject { get; init; }
    public string? Email { get; init; }
    public string[] Scopes { get; init; } = [];
    public string? AccessToken { get; init; }
    public string? RefreshToken { get; init; }
    public DateTimeOffset ExpiresAt { get; init; }

    public bool CanUsePlan => Scopes.Contains(SignIn.PlanScope);

    // A record prints every property, and these must never reach a log.
    public override string ToString() => $"Account {ClientId}";
}

public sealed record Credentials
{
    /// <summary>Identifies this installation to OpenAI. Created once and kept.</summary>
    public required string HostId { get; init; }
    public string? ActiveClientId { get; init; }
    public List<Account> Accounts { get; init; } = [];

    public Account? Active => Accounts.Find(account => account.ClientId == ActiveClientId);

    public Credentials With(Account account) =>
        this with { Accounts = [.. Accounts.Where(other => other.ClientId != account.ClientId), account] };

    public override string ToString() => $"Credentials {HostId}";
}

/// <summary>
/// Keeps the sign-in encrypted in one file. Two copies of the game share that file, so a change holds a
/// lock across processes and always starts from what is on disk.
/// </summary>
public sealed class CredentialStore(string folder, IProtector protector) : IDisposable
{
    private readonly string path = Path.Combine(folder, "sign-in.dat");
    private readonly SemaphoreSlim gate = new(1, 1);

    public void Dispose() => gate.Dispose();

    public async Task<Credentials> ReadAsync(CancellationToken ct)
    {
        var current = Load();
        // The first read creates the host ID.
        return current ?? await UpdateAsync(credentials => Task.FromResult(credentials), ct).ConfigureAwait(false);
    }

    public async Task<Credentials> UpdateAsync(Func<Credentials, Task<Credentials>> change, CancellationToken ct)
    {
        await gate.WaitAsync(ct).ConfigureAwait(false);
        try
        {
            Directory.CreateDirectory(folder);
            await using var processLock = await LockAsync(ct).ConfigureAwait(false);
            var before = Load();
            var after = await change(before ?? new Credentials { HostId = $"urn:uuid:{Guid.NewGuid()}" }).ConfigureAwait(false);
            if (!ReferenceEquals(before, after))
                Save(after);
            return after;
        }
        finally
        {
            gate.Release();
        }
    }

    private async Task<FileStream> LockAsync(CancellationToken ct)
    {
        while (true)
        {
            try
            {
                return new FileStream(path + ".lock", FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None);
            }
            catch (IOException) when (!ct.IsCancellationRequested)
            {
                await Task.Delay(50, ct).ConfigureAwait(false);
            }
        }
    }

    private Credentials? Load()
    {
        byte[] data;
        try
        {
            data = File.ReadAllBytes(path);
        }
        catch (Exception error) when (error is FileNotFoundException or DirectoryNotFoundException)
        {
            return null;
        }

        try
        {
            return JsonSerializer.Deserialize<Credentials>(protector.Unprotect(data));
        }
        catch (Exception error) when (error is CryptographicException or JsonException)
        {
            // Encrypted by another Windows account, or damaged. It can't be recovered, so sign in again.
            return null;
        }
    }

    private void Save(Credentials credentials)
    {
        var temporary = path + ".tmp";
        var options = new FileStreamOptions { Mode = FileMode.Create, Access = FileAccess.Write };
        if (!OperatingSystem.IsWindows())
            options.UnixCreateMode = UnixFileMode.UserRead | UnixFileMode.UserWrite;
        using (var file = new FileStream(temporary, options))
        {
            file.Write(protector.Protect(JsonSerializer.SerializeToUtf8Bytes(credentials)));
            file.Flush(flushToDisk: true);
        }

        File.Move(temporary, path, overwrite: true);
    }
}
