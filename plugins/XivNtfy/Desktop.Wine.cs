using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;

namespace XivNtfy;

/// <summary>
/// Linux and macOS: the game runs in Wine, and Wine can start the host's own programs. It hands back no
/// process handle or output for them, so launches are fire-and-forget, and anything that must come back
/// (the Linux notification id) goes through a file written by a tiny shell script.
/// </summary>
public sealed partial class Desktop
{
    // $0 is the id file, the rest are notify-send arguments. Id 0 asks for a new notification.
    private const string ShowScript =
        """id=$(cat "$0" 2>/dev/null || echo 0); notify-send -p -r "$id" "$@" > "$0.tmp" && mv "$0.tmp" "$0" """;

    private const string CloseScript =
        """[ -f "$0" ] && gdbus call --session --dest org.freedesktop.Notifications --object-path /org/freedesktop/Notifications --method org.freedesktop.Notifications.CloseNotification "$(cat "$0")" > /dev/null; rm -f "$0" """;

    private static readonly string IdDirectory = Path.Combine(Path.GetTempPath(), "XivNtfy-desktop");

    /// <summary>Ids from an earlier session point at notifications that are gone or no longer ours.</summary>
    private static void ResetIdFiles()
    {
        if (Directory.Exists(IdDirectory))
            Directory.Delete(IdDirectory, true);
        Directory.CreateDirectory(IdDirectory);
    }

    private void ShowLinux(string title, string message, int priority, string? sequenceId, string iconFile)
    {
        List<string> notify =
        [
            "-a", "XIV ntfy",
            "-u", priority switch { <= 2 => "low", >= 5 => "critical", _ => "normal" },
        ];
        if (UnixPath(iconFile) is { } iconPath)
            notify.AddRange(["-i", iconPath]);
        notify.AddRange([title, message]);

        if (sequenceId != null && IdFile(sequenceId) is { } idFile)
            StartNative(["sh", "-c", ShowScript, idFile, .. notify]);
        else
            StartNative(["notify-send", .. notify]);
    }

    private void CloseLinux(string sequenceId)
    {
        if (IdFile(sequenceId) is { } idFile)
            StartNative(["sh", "-c", CloseScript, idFile]);
    }

    private static string? IdFile(string sequenceId) => UnixPath(Path.Combine(IdDirectory, sequenceId));

    /// <summary>
    /// Untested. AppleScript notifications can't be replaced or dismissed and show Script Editor's icon;
    /// macOS asks for permission the first time. Important ones play a sound.
    /// </summary>
    private void ShowMac(string title, string message, int priority)
    {
        var sound = priority >= 4 ? " sound name \"Glass\"" : string.Empty;
        StartNative(
        [
            "osascript",
            "-e", "on run argv",
            "-e", $"display notification (item 2 of argv) with title (item 1 of argv){sound}",
            "-e", "end run",
            title, message,
        ]);
    }

    /// <summary>Queues a native program to start. Arguments arrive intact through Wine's command-line quoting.</summary>
    private void StartNative(List<string> args) => Enqueue(() =>
    {
        // An inherited library path (from Wine or the launcher) can load the wrong libnotify.
        var env = DosPath("/usr/bin/env") ?? throw new FileNotFoundException("/usr/bin/env is not reachable from Wine.");
        var start = new ProcessStartInfo(env) { UseShellExecute = false, CreateNoWindow = true };
        foreach (var arg in (string[])["-u", "LD_LIBRARY_PATH", .. args])
            start.ArgumentList.Add(arg);
        Process.Start(start)?.Dispose();
    });

    private static string? UnixPath(string path)
    {
        var result = WineGetUnixFileName(path);
        if (result == IntPtr.Zero)
            return null;
        try
        {
            return Marshal.PtrToStringUTF8(result);
        }
        finally
        {
            HeapFree(GetProcessHeap(), 0, result);
        }
    }

    private static string? DosPath(string path)
    {
        var result = WineGetDosFileName(path);
        if (result == IntPtr.Zero)
            return null;
        try
        {
            return Marshal.PtrToStringUni(result);
        }
        finally
        {
            HeapFree(GetProcessHeap(), 0, result);
        }
    }

    // Wine's path conversions. Both return memory from the process heap.
    [LibraryImport("kernel32", EntryPoint = "wine_get_unix_file_name", StringMarshalling = StringMarshalling.Utf16)]
    private static partial IntPtr WineGetUnixFileName(string dosPath);

    [LibraryImport("kernel32", EntryPoint = "wine_get_dos_file_name", StringMarshalling = StringMarshalling.Utf8)]
    private static partial IntPtr WineGetDosFileName(string unixPath);

    [LibraryImport("kernel32")]
    private static partial IntPtr GetProcessHeap();

    [LibraryImport("kernel32")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool HeapFree(IntPtr heap, uint flags, IntPtr memory);
}
