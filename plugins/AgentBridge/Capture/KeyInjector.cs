using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Dalamud.Game.ClientState.Keys;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.System.Input;
using FFXIVClientStructs.FFXIV.Client.UI;

namespace AgentBridge.Capture;

/// <summary>
/// Presses keys by writing the game's own key state, through Dalamud's <see cref="IKeyState"/> and the
/// UI's copy of the keyboard. Key events sent through Windows do not reach the game reliably under Wine.
/// </summary>
public sealed class KeyInjector : IDisposable
{
    /// <summary>Last index of the game's key state array.</summary>
    private const int MaxKeyIndex = 158;

    private readonly IKeyState keyState;
    private readonly IFramework framework;
    private readonly IPluginLog log;

    private readonly object gate = new();
    private readonly Queue<PulseJob> queue = new();
    private PulseJob? active;
    private bool disposed;

    public KeyInjector(IKeyState keyState, IFramework framework, IPluginLog log)
    {
        this.keyState = keyState;
        this.framework = framework;
        this.log = log;
        framework.Update += OnUpdate;
    }

    public void Dispose()
    {
        framework.Update -= OnUpdate;
        lock (gate)
        {
            if (disposed)
                return;
            disposed = true;

            if (active is not null)
            {
                ReleaseKeys(active.Keys);
                active.Tcs.TrySetCanceled();
                active = null;
            }

            while (queue.TryDequeue(out var job))
                job.Tcs.TrySetCanceled();
        }
    }

    /// <summary>Presses Print Screen, the default key for a screenshot.</summary>
    public Task PulseScreenshotAsync(CancellationToken ct) =>
        PulseAsync([VirtualKey.SNAPSHOT], holdFrames: 4, ct);

    /// <summary>
    /// Hold <paramref name="keys"/> for <paramref name="holdFrames"/> game frames, then release.
    /// Completes after release.
    /// </summary>
    private async Task PulseAsync(IReadOnlyList<VirtualKey> keys, int holdFrames, CancellationToken ct)
    {
        var tcs = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        lock (gate)
        {
            if (disposed)
                throw new OperationCanceledException();
            queue.Enqueue(new PulseJob(keys, Math.Max(1, holdFrames), tcs, ct));
        }

        await using var registration = ct.Register(() => tcs.TrySetCanceled(ct)).ConfigureAwait(false);
        await tcs.Task.ConfigureAwait(false);
    }

    private void OnUpdate(IFramework fw)
    {
        lock (gate)
        {
            if (active is null)
            {
                if (queue.Count == 0)
                    return;
                active = queue.Dequeue();
                if (active.Ct.IsCancellationRequested)
                {
                    active.Tcs.TrySetCanceled(active.Ct);
                    active = null;
                    return;
                }

                // First frame: Pressed + Down so one-shot binds (screenshot) fire.
                PressKeys(active.Keys, firstFrame: true);
                active.FramesHeld = 1;
                return;
            }

            if (active.FramesHeld < active.HoldFrames)
            {
                PressKeys(active.Keys, firstFrame: false);
                active.FramesHeld++;
                return;
            }

            ReleaseKeys(active.Keys);
            active.Tcs.TrySetResult();
            active = null;
        }
    }

    private void PressKeys(IReadOnlyList<VirtualKey> keys, bool firstFrame)
    {
        var flags = firstFrame
            ? KeyStateFlags.Down | KeyStateFlags.Pressed
            : KeyStateFlags.Down | KeyStateFlags.Held;

        foreach (var vk in keys)
        {
            try
            {
                if (keyState.IsVirtualKeyValid(vk))
                    keyState[vk] = true;
            }
            catch (Exception ex)
            {
                log.Debug(ex, "IKeyState set failed for {Vk}", vk);
            }

            TrySetUiKey(vk, flags);
        }
    }

    private void ReleaseKeys(IReadOnlyList<VirtualKey> keys)
    {
        for (var i = keys.Count - 1; i >= 0; i--)
        {
            var vk = keys[i];
            try
            {
                if (keyState.IsVirtualKeyValid(vk))
                    keyState[vk] = false;
            }
            catch (Exception ex)
            {
                log.Debug(ex, "IKeyState clear failed for {Vk}", vk);
            }

            TrySetUiKey(vk, KeyStateFlags.Released);
            TrySetUiKey(vk, KeyStateFlags.None);
        }
    }

    private unsafe void TrySetUiKey(VirtualKey vk, KeyStateFlags flags)
    {
        try
        {
            var ui = UIModule.Instance();
            if (ui is null)
                return;
            var input = ui->GetUIInputData();
            if (input is null)
                return;

            var idx = (int)vk;
            if (idx is < 0 or > MaxKeyIndex)
                return;

            input->KeyboardInputs.KeyState[idx] = flags;
            input->KeyboardInputsChanged = true;
        }
        catch (Exception ex)
        {
            log.Debug(ex, "UI KeyState set failed for {Vk}", vk);
        }
    }

    private sealed class PulseJob(
        IReadOnlyList<VirtualKey> keys,
        int holdFrames,
        TaskCompletionSource tcs,
        CancellationToken ct)
    {
        public IReadOnlyList<VirtualKey> Keys { get; } = keys;
        public int HoldFrames { get; } = holdFrames;
        public TaskCompletionSource Tcs { get; } = tcs;
        public CancellationToken Ct { get; } = ct;
        public int FramesHeld;
    }
}

