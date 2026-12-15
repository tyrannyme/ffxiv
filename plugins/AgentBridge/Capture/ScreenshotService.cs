using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;
using Dalamud.Game.Config;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.System.Photo;
using FFXIVClientStructs.FFXIV.Client.UI;

namespace AgentBridge.Capture;

/// <summary>
/// Takes pictures of the game with its own screenshot function. When that fails it copies the game
/// window from the screen, which can come out black in full-screen mode.
/// </summary>
public sealed class ScreenshotService : IDisposable
{
    /// <summary>How long the game thread may take to answer, for example during a loading screen.</summary>
    private static readonly TimeSpan GameThreadTimeout = TimeSpan.FromSeconds(5);

    private readonly IDalamudPluginInterface pluginInterface;
    private readonly KeyInjector keys;
    private readonly IFramework framework;
    private readonly IGameConfig gameConfig;
    private readonly IPluginLog log;
    private readonly SemaphoreSlim captureLock = new(1, 1);

    /// <summary>True while this service keeps the HUD hidden. Used on the framework thread only.</summary>
    private bool hidHud;

    public ScreenshotService(
        IDalamudPluginInterface pluginInterface,
        KeyInjector keys,
        IFramework framework,
        IGameConfig gameConfig,
        IPluginLog log)
    {
        this.pluginInterface = pluginInterface;
        this.keys = keys;
        this.framework = framework;
        this.gameConfig = gameConfig;
        this.log = log;
    }

    /// <summary>Must run on the framework thread.</summary>
    public void Dispose() => RestoreHud();

    public async Task<ScreenshotResult> CaptureAsync(bool hideHud, CancellationToken ct)
    {
        await captureLock.WaitAsync(ct).ConfigureAwait(false);
        try
        {
            if (hideHud && await OnGameThread(HideHud, ct).ConfigureAwait(false))
                await Task.Delay(400, ct).ConfigureAwait(false);

            var native = await CaptureNativeAsync(ct).ConfigureAwait(false);
            if (native.Ok)
                return native;

            log.Warning("The game's screenshot failed ({Reason}). Copying the window instead.", native.Text);
            var gdi = CaptureGdi();
            return gdi.Ok ? gdi : ScreenshotResult.Fail($"{native.Text} Copying the window failed too: {gdi.Text}");
        }
        catch (TimeoutException)
        {
            return ScreenshotResult.Fail("The game did not answer in time. It may be loading.");
        }
        finally
        {
            if (hideHud)
                _ = framework.RunOnFrameworkThread(RestoreHud);
            captureLock.Release();
        }
    }

    private Task<T> OnGameThread<T>(Func<T> read, CancellationToken ct) =>
        framework.RunOnFrameworkThread(read).WaitAsync(GameThreadTimeout, ct);

    /// <summary>Returns false when the HUD was hidden already, so that it stays hidden afterwards.</summary>
    private unsafe bool HideHud()
    {
        var atk = GetAtkModule();
        if (atk is null || !atk->IsUiVisible)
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

    private async Task<ScreenshotResult> CaptureNativeAsync(CancellationToken ct)
    {
        var dir = await OnGameThread(GetGameScreenshotDirectory, ct).ConfigureAwait(false);
        if (dir is null)
            return ScreenshotResult.Fail("Could not find out where the game saves screenshots.");

        var existing = ListGameScreenshots(dir).ToHashSet(StringComparer.OrdinalIgnoreCase);

        var (scheduled, isPng) = await OnGameThread(ScheduleScreenShot, ct).ConfigureAwait(false);
        if (scheduled && !isPng)
            return ScreenshotResult.Fail("The game does not save screenshots as PNG. Change the format in System Configuration.");

        if (!scheduled)
        {
            log.Debug("The game refused a screenshot; pressing Print Screen instead");
            await keys.PulseScreenshotAsync(ct).ConfigureAwait(false);
        }

        string? file = null;
        for (var i = 0; i < 80 && file is null; i++)
        {
            await Task.Delay(100, ct).ConfigureAwait(false);
            file = ListGameScreenshots(dir).FirstOrDefault(f => !existing.Contains(f));
        }

        if (file is null)
        {
            return ScreenshotResult.Fail(
                scheduled
                    ? $"The game took a screenshot but no new PNG appeared in {dir}."
                    : $"No new PNG appeared in {dir}. Is Print Screen bound to Screenshot in the keybinds?");
        }

        // The file appears before the game has finished writing it.
        long size = -1;
        for (var i = 0; i < 20; i++)
        {
            await Task.Delay(100, ct).ConfigureAwait(false);
            var length = new FileInfo(file).Length;
            if (length > 1000 && length == size)
                break;
            size = length;
        }

        byte[] bytes;
        try
        {
            bytes = await File.ReadAllBytesAsync(file, ct).ConfigureAwait(false);
        }
        catch (IOException ex)
        {
            return ScreenshotResult.Fail($"Could not read the screenshot file: {ex.Message}");
        }

        var (w, h) = ReadPngSize(bytes);
        if (w == 0 || h == 0)
            return ScreenshotResult.Fail($"{file} is not a PNG file.");

        log.Debug("Screenshot {Path} ({Bytes} bytes, {W}x{H})", file, bytes.Length, w, h);
        return ScreenshotResult.Succeed(file, w, h, bytes);
    }

    private ScreenshotResult CaptureGdi()
    {
        var hwnd = pluginInterface.UiBuilder.WindowHandlePtr;
        if (hwnd == IntPtr.Zero)
            return ScreenshotResult.Fail("Could not find the game window.");

        // This copies a part of the screen, so anything in front of the game would be in the picture.
        if (GetForegroundWindow() != hwnd)
            return ScreenshotResult.Fail("The game is not the active window.");

        if (!GetClientRect(hwnd, out var client) || client.Right <= 0 || client.Bottom <= 0)
            return ScreenshotResult.Fail("Game window has empty client area.");

        var width = client.Right - client.Left;
        var height = client.Bottom - client.Top;
        if (width < 16 || height < 16)
            return ScreenshotResult.Fail($"Client area too small ({width}x{height}).");

        var pt = new POINT { X = 0, Y = 0 };
        if (!ClientToScreen(hwnd, ref pt))
            return ScreenshotResult.Fail("ClientToScreen failed.");

        IntPtr hdcScreen = IntPtr.Zero;
        IntPtr hdcMem = IntPtr.Zero;
        IntPtr hBitmap = IntPtr.Zero;
        IntPtr hOld = IntPtr.Zero;

        try
        {
            hdcScreen = GetDC(IntPtr.Zero);
            if (hdcScreen == IntPtr.Zero)
                return ScreenshotResult.Fail("GetDC failed.");

            hdcMem = CreateCompatibleDC(hdcScreen);
            hBitmap = CreateCompatibleBitmap(hdcScreen, width, height);
            if (hdcMem == IntPtr.Zero || hBitmap == IntPtr.Zero)
                return ScreenshotResult.Fail("CreateCompatibleDC/Bitmap failed.");

            hOld = SelectObject(hdcMem, hBitmap);
            if (!BitBlt(hdcMem, 0, 0, width, height, hdcScreen, pt.X, pt.Y, TernaryRasterOperations.SRCCOPY | TernaryRasterOperations.CAPTUREBLT)
                && !BitBlt(hdcMem, 0, 0, width, height, hdcScreen, pt.X, pt.Y, TernaryRasterOperations.SRCCOPY))
                return ScreenshotResult.Fail("BitBlt failed.");

            var bgr = BitmapToBgr24(hBitmap, width, height);
            if (bgr is null)
                return ScreenshotResult.Fail("Failed to lock bitmap bits.");

            // A full-screen game often copies as a black picture.
            long sum = 0;
            for (var i = 0; i < bgr.Length; i += 12)
                sum += bgr[i];
            if (sum < bgr.Length / 12)
                return ScreenshotResult.Fail("The copy was black.");

            var png = Bgr24ToPng(bgr, width, height);
            var stamp = DateTime.UtcNow.ToString("yyyyMMdd-HHmmss-fff", CultureInfo.InvariantCulture);
            var fileName = $"agentbridge-gdi-{stamp}.png";
            var dir = Path.Combine(pluginInterface.ConfigDirectory.FullName, "screenshots");
            Directory.CreateDirectory(dir);
            var path = Path.Combine(dir, fileName);
            File.WriteAllBytes(path, png);
            return ScreenshotResult.Succeed(path, width, height, png);
        }
        catch (Exception ex)
        {
            log.Warning(ex, "GDI screenshot failed");
            return ScreenshotResult.Fail(ex.Message);
        }
        finally
        {
            if (hOld != IntPtr.Zero && hdcMem != IntPtr.Zero) SelectObject(hdcMem, hOld);
            if (hBitmap != IntPtr.Zero) DeleteObject(hBitmap);
            if (hdcMem != IntPtr.Zero) DeleteDC(hdcMem);
            if (hdcScreen != IntPtr.Zero) ReleaseDC(IntPtr.Zero, hdcScreen);
        }
    }

    private unsafe string? GetGameScreenshotDirectory()
    {
        if (gameConfig.TryGet(SystemConfigOption.ScreenShotDir, out string configured) && !string.IsNullOrWhiteSpace(configured))
            return configured;

        var game = FFXIVClientStructs.FFXIV.Client.System.Framework.Framework.Instance();
        var userPath = game is null ? null : game->UserPathString;
        return string.IsNullOrWhiteSpace(userPath) ? null : Path.Combine(userPath, "screenshots");
    }

    private static IEnumerable<string> ListGameScreenshots(string dir) =>
        Directory.Exists(dir) ? Directory.EnumerateFiles(dir, "ffxiv_*.png") : [];

    private static unsafe (bool Scheduled, bool IsPng) ScheduleScreenShot()
    {
        var shot = ScreenShot.Instance();
        if (shot is null || !shot->ScheduleScreenShot(null, null))
            return (false, false);

        // The game updates the format from its settings when it accepts the request.
        return (true, shot->ScreenShotFileFormat == ScreenShot.TargetFileFormat.Png);
    }

    private static (int W, int H) ReadPngSize(byte[] bytes)
    {
        // The size follows the signature and the header of the first chunk.
        if (bytes.Length < 24) return (0, 0);
        if (bytes[0] != 0x89 || bytes[1] != 0x50) return (0, 0);
        int w = (bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19];
        int h = (bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23];
        return (w, h);
    }

    private static byte[]? BitmapToBgr24(IntPtr hBitmap, int width, int height)
    {
        var bmi = new BITMAPINFO
        {
            bmiHeader = new BITMAPINFOHEADER
            {
                biSize = (uint)Marshal.SizeOf<BITMAPINFOHEADER>(),
                biWidth = width,
                biHeight = -height,
                biPlanes = 1,
                biBitCount = 24,
                biCompression = 0,
            },
        };
        var stride = ((width * 3 + 3) / 4) * 4;
        var buffer = new byte[stride * height];
        var hdc = CreateCompatibleDC(IntPtr.Zero);
        try
        {
            var old = SelectObject(hdc, hBitmap);
            var got = GetDIBits(hdc, hBitmap, 0, (uint)height, buffer, ref bmi, 0);
            SelectObject(hdc, old);
            if (got == 0) return null;
            var tight = new byte[width * height * 3];
            for (var y = 0; y < height; y++)
                Buffer.BlockCopy(buffer, y * stride, tight, y * width * 3, width * 3);
            return tight;
        }
        finally { DeleteDC(hdc); }
    }

    private static byte[] Bgr24ToPng(byte[] bgr, int width, int height)
    {
        var raw = new byte[(1 + width * 3) * height];
        for (var y = 0; y < height; y++)
        {
            var row = y * (1 + width * 3);
            raw[row] = 0;
            for (var x = 0; x < width; x++)
            {
                var si = (y * width + x) * 3;
                var di = row + 1 + x * 3;
                raw[di] = bgr[si + 2];
                raw[di + 1] = bgr[si + 1];
                raw[di + 2] = bgr[si];
            }
        }

        var compressed = ZlibCompress(raw);
        using var ms = new MemoryStream();
        void Chunk(string type, byte[] data)
        {
            WriteInt(ms, data.Length);
            var typeBytes = System.Text.Encoding.ASCII.GetBytes(type);
            ms.Write(typeBytes, 0, 4);
            ms.Write(data, 0, data.Length);
            WriteUint(ms, Crc32(typeBytes, data));
        }

        ms.Write([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], 0, 8);
        var ihdr = new byte[13];
        WriteIntTo(ihdr, 0, width);
        WriteIntTo(ihdr, 4, height);
        ihdr[8] = 8; ihdr[9] = 2;
        Chunk("IHDR", ihdr);
        Chunk("IDAT", compressed);
        Chunk("IEND", []);
        return ms.ToArray();
    }

    private static byte[] ZlibCompress(byte[] data)
    {
        using var ms = new MemoryStream();
        ms.WriteByte(0x78); ms.WriteByte(0x9C);
        using (var deflate = new System.IO.Compression.DeflateStream(ms, System.IO.Compression.CompressionLevel.Fastest, leaveOpen: true))
            deflate.Write(data, 0, data.Length);
        WriteUint(ms, Adler32(data));
        return ms.ToArray();
    }

    private static uint Adler32(byte[] data)
    {
        uint a = 1, b = 0;
        foreach (var c in data) { a = (a + c) % 65521; b = (b + a) % 65521; }
        return (b << 16) | a;
    }

    private static uint Crc32(byte[] type, byte[] data)
    {
        uint crc = 0xFFFFFFFF;
        foreach (var x in type) crc = Crc32Update(crc, x);
        foreach (var x in data) crc = Crc32Update(crc, x);
        return crc ^ 0xFFFFFFFF;
    }

    private static uint Crc32Update(uint crc, byte b)
    {
        crc ^= b;
        for (var i = 0; i < 8; i++)
            crc = (crc & 1) != 0 ? (crc >> 1) ^ 0xEDB88320u : crc >> 1;
        return crc;
    }

    private static void WriteInt(Stream s, int v)
    {
        s.WriteByte((byte)(v >> 24)); s.WriteByte((byte)(v >> 16));
        s.WriteByte((byte)(v >> 8)); s.WriteByte((byte)v);
    }

    private static void WriteUint(Stream s, uint v)
    {
        s.WriteByte((byte)(v >> 24)); s.WriteByte((byte)(v >> 16));
        s.WriteByte((byte)(v >> 8)); s.WriteByte((byte)v);
    }

    private static void WriteIntTo(byte[] buf, int offset, int v)
    {
        buf[offset] = (byte)(v >> 24); buf[offset + 1] = (byte)(v >> 16);
        buf[offset + 2] = (byte)(v >> 8); buf[offset + 3] = (byte)v;
    }

    [DllImport("user32.dll")] private static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] private static extern bool GetClientRect(IntPtr hWnd, out RECT lpRect);
    [DllImport("user32.dll")] private static extern bool ClientToScreen(IntPtr hWnd, ref POINT lpPoint);
    [DllImport("user32.dll")] private static extern IntPtr GetDC(IntPtr hWnd);
    [DllImport("user32.dll")] private static extern int ReleaseDC(IntPtr hWnd, IntPtr hDC);

    [DllImport("gdi32.dll")] private static extern IntPtr CreateCompatibleDC(IntPtr hdc);
    [DllImport("gdi32.dll")] private static extern IntPtr CreateCompatibleBitmap(IntPtr hdc, int nWidth, int nHeight);
    [DllImport("gdi32.dll")] private static extern IntPtr SelectObject(IntPtr hdc, IntPtr hgdiobj);
    [DllImport("gdi32.dll")] private static extern bool BitBlt(IntPtr hdcDest, int x, int y, int cx, int cy, IntPtr hdcSrc, int x1, int y1, TernaryRasterOperations rop);
    [DllImport("gdi32.dll")] private static extern bool DeleteObject(IntPtr hObject);
    [DllImport("gdi32.dll")] private static extern bool DeleteDC(IntPtr hdc);
    [DllImport("gdi32.dll")] private static extern int GetDIBits(IntPtr hdc, IntPtr hbm, uint start, uint cLines, byte[] lpvBits, ref BITMAPINFO lpbmi, uint usage);

    [StructLayout(LayoutKind.Sequential)] private struct RECT { public int Left, Top, Right, Bottom; }
    [StructLayout(LayoutKind.Sequential)] private struct POINT { public int X, Y; }
    [StructLayout(LayoutKind.Sequential)]
    private struct BITMAPINFOHEADER
    {
        public uint biSize; public int biWidth; public int biHeight;
        public ushort biPlanes; public ushort biBitCount; public uint biCompression;
        public uint biSizeImage; public int biXPelsPerMeter; public int biYPelsPerMeter;
        public uint biClrUsed; public uint biClrImportant;
    }
    [StructLayout(LayoutKind.Sequential)] private struct BITMAPINFO { public BITMAPINFOHEADER bmiHeader; public uint bmiColors; }
    [Flags] private enum TernaryRasterOperations : uint { SRCCOPY = 0x00CC0020, CAPTUREBLT = 0x40000000 }
}

public sealed record ScreenshotResult(bool Ok, string Text, string? Path, int Width, int Height, byte[]? PngBytes)
{
    public static ScreenshotResult Fail(string text) => new(false, text, null, 0, 0, null);
    public static ScreenshotResult Succeed(string path, int w, int h, byte[] png) =>
        new(true, $"Screenshot {w}x{h} saved to {path}.", path, w, h, png);
}
