using System;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Dalamud.Bindings.ImGui;
using Dalamud.Interface.Textures;
using Dalamud.Interface.Textures.TextureWraps;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.UI;

namespace AgentXiv.Game;

/// <summary>Takes pictures of the game, without the windows of plugins. Nothing is saved in the screenshot folder.</summary>
internal sealed class Camera(ITextureProvider textures, ITextureReadbackProvider readback, IFramework framework) : IDisposable
{
    /// <summary>Enough to read the game's own text, and small enough to send.</summary>
    private const int MaxWidth = 1920;

    /// <summary>GUID_ContainerFormatJpeg.</summary>
    private static readonly Guid Jpeg = new("19e4a5aa-5662-4fc5-a0c0-1758028e1057");

    private readonly SemaphoreSlim gate = new(1, 1);

    // Both are only used on the framework thread.
    private bool hidHud;
    private bool disposed;

    /// <summary>Must run on the framework thread.</summary>
    public void Dispose()
    {
        disposed = true;
        RestoreHud();
    }

    /// <summary>Copies what the game drew. It doesn't matter which window is in front.</summary>
    public async Task<(byte[] Picture, int Width, int Height)> TakeAsync(bool hideHud, CancellationToken ct)
    {
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(ct);
        limit.CancelAfter(TimeSpan.FromSeconds(15));
        try
        {
            return await TakeCoreAsync(hideHud, limit.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (!ct.IsCancellationRequested)
        {
            throw new TimeoutException("The game didn't draw a picture in time. It may be loading.");
        }
    }

    private async Task<(byte[] Picture, int Width, int Height)> TakeCoreAsync(bool hideHud, CancellationToken ct)
    {
        await gate.WaitAsync(ct).ConfigureAwait(false);
        try
        {
            if (hideHud && await framework.RunOnFrameworkThread(HideHud).ConfigureAwait(false))
                await Task.Delay(300, ct).ConfigureAwait(false);

            var viewport = await framework.RunOnFrameworkThread(() => ImGui.GetMainViewport().ID).ConfigureAwait(false);
            using var full = await textures.CreateFromImGuiViewportAsync(
                new ImGuiViewportTextureArgs { ViewportId = viewport, TakeBeforeImGuiRender = true }, cancellationToken: ct).ConfigureAwait(false);
            var scale = Math.Min(1f, (float)MaxWidth / full.Width);
            using IDalamudTextureWrap small = await textures.CreateFromExistingTextureAsync(
                full,
                new TextureModificationArgs { NewWidth = (int)(full.Width * scale), NewHeight = (int)(full.Height * scale), MakeOpaque = true },
                leaveWrapOpen: true,
                cancellationToken: ct).ConfigureAwait(false);

            using var stream = new MemoryStream();
            await readback.SaveToStreamAsync(small, Jpeg, stream, leaveWrapOpen: true, leaveStreamOpen: true, cancellationToken: ct).ConfigureAwait(false);
            return (stream.ToArray(), small.Width, small.Height);
        }
        finally
        {
            // Also after an error or when the answer was stopped. Unloading the plugin restores it in Dispose.
            if (hideHud)
                _ = framework.RunOnFrameworkThread(RestoreHud);
            gate.Release();
        }
    }

    /// <summary>Returns false when the player had hidden it already, so that it stays hidden afterwards.</summary>
    private unsafe bool HideHud()
    {
        var atk = GetAtkModule();
        if (disposed || atk is null || !atk->IsUiVisible)
            return false;
        atk->IsUiVisible = false;
        hidHud = true;
        return true;
    }

    private unsafe void RestoreHud()
    {
        if (!hidHud)
            return;
        hidHud = false;
        var atk = GetAtkModule();
        if (atk is not null)
            atk->IsUiVisible = true;
    }

    private static unsafe RaptureAtkModule* GetAtkModule()
    {
        var ui = UIModule.Instance();
        return ui is null ? null : ui->GetRaptureAtkModule();
    }
}
