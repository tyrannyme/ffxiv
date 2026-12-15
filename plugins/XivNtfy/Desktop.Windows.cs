using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;

namespace XivNtfy;

/// <summary>
/// Windows, untested. A tray icon's balloon, which Windows 10 and 11 show as a regular notification from
/// the game, needs no package or app registration. One shows at a time, so a new one replaces the
/// current one, and it can be dismissed. The tray icon appears with the first notification and goes when
/// the plugin unloads. Runs on the background queue only.
/// </summary>
public sealed partial class Desktop
{
    private const uint TrayId = 0x5854; // "XT"

    private const uint NimAdd = 0, NimModify = 1, NimDelete = 2, NimSetVersion = 4;
    private const uint NifIcon = 0x2, NifTip = 0x4, NifInfo = 0x10, NifShowTip = 0x80;
    private const uint NiifUser = 0x4, NiifNoSound = 0x10, NiifLargeIcon = 0x20;
    private const uint NotifyIconVersion4 = 4;
    private const int SmCxIcon = 11, SmCxSmIcon = 49;

    private readonly Dictionary<(string File, int Size), IntPtr> trayIcons = new();
    private IntPtr trayWindow;
    private bool trayAdded;

    /// <summary>The sequence id of the balloon on screen, which is the only one that can be dismissed.</summary>
    private string? traySequence;

    private unsafe void ShowWindows(string title, string message, int priority, string? sequenceId, string iconFile)
    {
        if (!trayAdded)
        {
            trayWindow = Process.GetCurrentProcess().MainWindowHandle;
            if (trayWindow == IntPtr.Zero)
                throw new InvalidOperationException("The game window isn't available yet.");

            var add = NewTrayData();
            add.Flags = NifIcon | NifTip | NifShowTip;
            add.Icon = TrayIcon(PluginIconFile, GetSystemMetrics(SmCxSmIcon));
            Copy("XIV ntfy", add.Tip, 128);
            if (ShellNotifyIcon(NimAdd, &add) == 0)
                throw new Win32Exception("Couldn't add the tray icon.");

            add.TimeoutOrVersion = NotifyIconVersion4;
            ShellNotifyIcon(NimSetVersion, &add);
            trayAdded = true;
        }

        var data = NewTrayData();
        data.Flags = NifInfo;
        Copy(title, data.InfoTitle, 64);
        Copy(message, data.Info, 256); // Never empty: an empty text dismisses instead.
        data.InfoFlags = NiifUser | NiifLargeIcon | (priority <= 2 ? NiifNoSound : 0);
        data.BalloonIcon = TrayIcon(iconFile, GetSystemMetrics(SmCxIcon));
        if (ShellNotifyIcon(NimModify, &data) == 0)
            throw new Win32Exception("Couldn't show the notification.");
        traySequence = sequenceId;
    }

    private unsafe void CloseWindows(string sequenceId)
    {
        if (!trayAdded || traySequence != sequenceId)
            return;

        // NIF_INFO with empty text removes the balloon.
        var data = NewTrayData();
        data.Flags = NifInfo;
        ShellNotifyIcon(NimModify, &data);
        traySequence = null;
    }

    private unsafe void RemoveTrayIcon()
    {
        if (trayAdded)
        {
            var data = NewTrayData();
            ShellNotifyIcon(NimDelete, &data);
            trayAdded = false;
        }

        foreach (var icon in trayIcons.Values)
            DestroyIcon(icon);
        trayIcons.Clear();
    }

    private unsafe NotifyIconData NewTrayData() => new()
    {
        Size = (uint)sizeof(NotifyIconData),
        Window = trayWindow,
        Id = TrayId,
    };

    /// <summary>Windows reads PNG icon data directly. Icons are kept until the tray icon goes.</summary>
    private unsafe IntPtr TrayIcon(string file, int size)
    {
        if (trayIcons.TryGetValue((file, size), out var cached))
            return cached;

        var png = File.ReadAllBytes(file);
        IntPtr icon;
        fixed (byte* bits = png)
            icon = CreateIconFromResourceEx(bits, (uint)png.Length, 1, 0x00030000, size, size, 0);
        if (icon == IntPtr.Zero)
            throw new Win32Exception($"Couldn't load icon {Path.GetFileName(file)}.");
        return trayIcons[(file, size)] = icon;
    }

    private static unsafe void Copy(string text, char* target, int capacity)
    {
        var span = new Span<char>(target, capacity);
        span.Clear();
        text.AsSpan(0, Math.Min(text.Length, capacity - 1)).CopyTo(span);
    }

    /// <summary>NOTIFYICONDATAW.</summary>
    [StructLayout(LayoutKind.Sequential)]
    private unsafe struct NotifyIconData
    {
        public uint Size;
        public IntPtr Window;
        public uint Id;
        public uint Flags;
        public uint CallbackMessage;
        public IntPtr Icon;
        public fixed char Tip[128];
        public uint State;
        public uint StateMask;
        public fixed char Info[256];
        public uint TimeoutOrVersion;
        public fixed char InfoTitle[64];
        public uint InfoFlags;
        public Guid Item;
        public IntPtr BalloonIcon;
    }

    [LibraryImport("shell32", EntryPoint = "Shell_NotifyIconW")]
    private static unsafe partial int ShellNotifyIcon(uint message, NotifyIconData* data);

    [LibraryImport("user32")]
    private static unsafe partial IntPtr CreateIconFromResourceEx(byte* bits, uint size, int icon, uint version, int width, int height, uint flags);

    [LibraryImport("user32")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool DestroyIcon(IntPtr icon);

    [LibraryImport("user32")]
    private static partial int GetSystemMetrics(int index);
}
