using System;
using System.Collections.Concurrent;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading.Channels;
using System.Threading.Tasks;
using Dalamud.Utility;

namespace XivNtfy;

/// <summary>
/// Desktop notifications on the PC running the game, mirroring the phone ones. Each host OS has its own
/// way in: Linux and macOS run the game in Wine, which can start native programs (Desktop.Wine.cs);
/// Windows gets tray notifications (Desktop.Windows.cs). Work runs on one background queue, in order,
/// so the game never waits on the desktop.
/// </summary>
public sealed partial class Desktop : IDisposable
{
    public enum Host
    {
        None,

        /// <summary>notify-send. Replaces and dismisses notifications. Tested.</summary>
        Linux,

        /// <summary>osascript. Can't replace or dismiss, so only the first alert shows. Untested.</summary>
        MacOS,

        /// <summary>Tray notification. One at a time; dismissable. Untested.</summary>
        Windows,
    }

    public static Host Platform { get; } = DetectHost();

    public static bool Supported => Platform != Host.None;

    /// <summary>Written blind: nobody has run it on this OS yet.</summary>
    public static bool Untested => Platform is Host.MacOS or Host.Windows;

    private readonly Channel<Action> queue = Channel.CreateUnbounded<Action>();

    /// <summary>Sequence ids with a notification on the desktop, so dismissals only do work when needed.</summary>
    private readonly ConcurrentDictionary<string, bool> shown = new();

    public Desktop()
    {
        if (!Supported)
            return;
        if (Platform == Host.Linux)
            Guard(ResetIdFiles);
        _ = Task.Run(RunQueueAsync);
    }

    /// <summary>Last problem showing a desktop notification, or null.</summary>
    public string? Problem { get; private set; }

    /// <summary>
    /// Shows a notification. Showing again with the same <paramref name="sequenceId"/> replaces it where
    /// the OS allows. <paramref name="icon"/> is a rule's icon setting. Never throws.
    /// </summary>
    public void Show(string title, string message, int priority, string? sequenceId, string? icon)
    {
        if (Supported)
            Guard(() => ShowCore(title, message, priority, sequenceId, icon));
    }

    private void ShowCore(string title, string message, int priority, string? sequenceId, string? icon)
    {
        var first = sequenceId == null || shown.TryAdd(sequenceId, true);
        var iconFile = IconFile(icon);
        switch (Platform)
        {
            case Host.Linux:
                ShowLinux(title, message, priority, sequenceId, iconFile);
                break;
            case Host.MacOS when first:
                ShowMac(title, message, priority);
                break;
            case Host.Windows:
                Enqueue(() => ShowWindows(title, message, priority, sequenceId, iconFile));
                break;
        }
    }

    /// <summary>Dismisses the notification shown for <paramref name="sequenceId"/>, if any. Never throws.</summary>
    public void Close(string sequenceId)
    {
        if (!shown.TryRemove(sequenceId, out _))
            return;
        Guard(() =>
        {
            switch (Platform)
            {
                case Host.Linux:
                    CloseLinux(sequenceId);
                    break;
                case Host.Windows:
                    Enqueue(() => CloseWindows(sequenceId));
                    break;
            }
        });
    }

    /// <summary>
    /// Every desktop call ends here or on the queue: a desktop problem is reported in the settings and
    /// the log, never thrown at the game or the phone notification.
    /// </summary>
    private void Guard(Action work)
    {
        try
        {
            work();
        }
        catch (Exception ex)
        {
            Problem = $"{DateTime.Now:HH:mm:ss} desktop notification failed: {ex.Message}";
            Plugin.Log.Warning(ex, "Desktop notification failed");
        }
    }

    private static Host DetectHost()
    {
        try
        {
            var platform = Util.GetHostPlatform();
            if (platform == OSPlatform.Linux)
                return Host.Linux;
            if (platform == OSPlatform.OSX)
                return Host.MacOS;
            return platform == OSPlatform.Windows ? Host.Windows : Host.None;
        }
        catch (Exception ex)
        {
            Plugin.Log.Warning(ex, "Couldn't tell the host OS; desktop notifications are off");
            return Host.None;
        }
    }

    private void Enqueue(Action job) => queue.Writer.TryWrite(job);

    /// <summary>The rule's bundled icon, or the plugin icon for anything that would need a download.</summary>
    private static string IconFile(string? icon)
    {
        if (icon?.Trim() is { Length: > 0 } name && name.IndexOfAny(Path.GetInvalidFileNameChars()) < 0 && File.Exists(Icons.BundledPath(name)))
            return Icons.BundledPath(name);
        return PluginIconFile;
    }

    private static string PluginIconFile => Path.Combine(Plugin.PluginInterface.AssemblyLocation.Directory!.FullName, "images", "icon.png");

    private async Task RunQueueAsync()
    {
        await foreach (var job in queue.Reader.ReadAllAsync())
        {
            Problem = null;
            Guard(job);
        }

        if (Platform == Host.Windows)
            Guard(RemoveTrayIcon);
    }

    /// <summary>Lets queued work finish; on Windows the tray icon goes once it has.</summary>
    public void Dispose() => queue.Writer.TryComplete();
}
