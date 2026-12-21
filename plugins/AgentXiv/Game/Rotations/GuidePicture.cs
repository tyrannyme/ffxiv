using System;
using System.Buffers.Binary;
using System.IO;
using System.IO.Compression;

namespace AgentXiv.Game.Rotations;

/// <summary>
/// Makes a guide's picture small enough to send and large enough to read. Openers are drawn as one long strip, up to 16,000
/// pixels wide, and a model that gets those as they are can't read the names. A strip is cut into two rows.
/// </summary>
public static class GuidePicture
{
    private const int Widest = 2048;

    /// <summary>What stands at the cut is whole in one of the rows.</summary>
    private const double Overlap = 0.1;
    private const int Gap = 16;
    private const byte Background = 0x12;
    private const byte Line = 0x80;

    /// <summary>More pixels than any guide has. A small file can claim to be huge.</summary>
    private const long MostPixels = 100_000_000;

    /// <param name="Colors">1 for a palette, else how many bytes a pixel has.</param>
    private readonly record struct Header(int Width, int Height, int Colors, bool HasPalette);

    /// <summary>A PNG that is ready to send, or null for a kind of picture that this can't read.</summary>
    public static byte[]? Prepare(byte[] png)
    {
        try
        {
            return Read(png);
        }
        catch (Exception error) when (error is InvalidDataException or EndOfStreamException or ArgumentException or IndexOutOfRangeException or OverflowException)
        {
            return null;
        }
    }

    private static byte[]? Read(byte[] png)
    {
        if (png.Length < 33 || png is not [0x89, (byte)'P', (byte)'N', (byte)'G', ..])
            return null;
        Header? found = null;
        byte[] palette = [], clear = [];
        using var packed = new MemoryStream();
        for (var at = 8; at + 12 <= png.Length;)
        {
            var length = BinaryPrimitives.ReadInt32BigEndian(png.AsSpan(at));
            if (length < 0 || length > png.Length - at - 12)
                return null;
            var body = png.AsSpan(at + 8, length);
            switch (System.Text.Encoding.ASCII.GetString(png, at + 4, 4))
            {
                case "IHDR":
                    // Eight bits a channel and not interlaced, as every program saves them.
                    if (body[8] != 8 || body[12] != 0 || body[9] is not (2 or 3 or 6))
                        return null;
                    found = new(BinaryPrimitives.ReadInt32BigEndian(body), BinaryPrimitives.ReadInt32BigEndian(body[4..]), body[9] switch { 2 => 3, 3 => 1, _ => 4 }, body[9] == 3);
                    break;
                case "PLTE":
                    palette = body.ToArray();
                    break;
                case "tRNS":
                    clear = body.ToArray();
                    break;
                case "IDAT":
                    packed.Write(body);
                    break;
            }

            at += length + 12;
        }

        if (found is not { Width: > 0, Height: > 0 } header || (long)header.Width * header.Height > MostPixels)
            return null;
        var isStrip = header.Width > header.Height * 3;
        if (!isStrip && header.Width <= Widest)
            return png;
        packed.Position = 0;
        var width = Math.Min(header.Width, isStrip ? (int)(Widest * (2 - Overlap)) : Widest);
        var height = Math.Max(1, (int)((long)header.Height * width / header.Width));
        var small = Shrink(packed, header, palette, clear, width, height);
        if (!isStrip)
            return Png.Encode(small, width, height, small: true);

        var row = Math.Min(width, (int)Math.Ceiling(width / (2 - Overlap)));
        var sheet = new byte[row * ((height * 2) + Gap) * 4];
        sheet.AsSpan().Fill(Line);
        for (var y = 0; y < height; y++)
        {
            small.AsSpan(y * width * 4, row * 4).CopyTo(sheet.AsSpan(y * row * 4));
            small.AsSpan(((y * width) + width - row) * 4, row * 4).CopyTo(sheet.AsSpan((height + Gap + y) * row * 4));
        }

        return Png.Encode(sheet, row, (height * 2) + Gap, small: true);
    }

    /// <summary>Reads line by line, because all of it would take more than a hundred megabytes. Each new pixel is the average of the old ones it covers.</summary>
    private static byte[] Shrink(Stream packed, Header header, byte[] palette, byte[] clear, int width, int height)
    {
        using var pixels = new ZLibStream(packed, CompressionMode.Decompress);
        var stride = header.Width * header.Colors;
        var (line, above) = (new byte[stride], new byte[stride]);
        var small = new byte[width * height * 4];
        var sums = new int[width * 4];
        var row = 0;
        for (var y = 0; y < header.Height; y++)
        {
            var filter = pixels.ReadByte();
            pixels.ReadExactly(line);
            Unfilter(filter, line, above, header.Colors);
            if ((int)((long)y * height / header.Height) is var next && next != row)
            {
                Flush();
                row = next;
            }

            for (var x = 0; x < header.Width; x++)
            {
                var to = (int)((long)x * width / header.Width) * 4;
                var from = x * header.Colors;
                int red, green, blue, alpha = 255;
                if (header.HasPalette)
                {
                    var color = line[from] * 3;
                    (red, green, blue) = (palette[color], palette[color + 1], palette[color + 2]);
                    alpha = line[from] < clear.Length ? clear[line[from]] : 255;
                }
                else
                {
                    (red, green, blue) = (line[from], line[from + 1], line[from + 2]);
                    alpha = header.Colors == 4 ? line[from + 3] : 255;
                }

                sums[to] += Mix(blue, alpha);
                sums[to + 1] += Mix(green, alpha);
                sums[to + 2] += Mix(red, alpha);
                sums[to + 3]++;
            }

            (line, above) = (above, line);
        }

        Flush();
        return small;

        void Flush()
        {
            for (var at = 0; at < sums.Length; at += 4)
            {
                var count = Math.Max(1, sums[at + 3]);
                var to = (row * width * 4) + at;
                (small[to], small[to + 1], small[to + 2], small[to + 3]) = ((byte)(sums[at] / count), (byte)(sums[at + 1] / count), (byte)(sums[at + 2] / count), 255);
            }

            Array.Clear(sums);
        }

        static int Mix(int color, int alpha) => ((color * alpha) + (Background * (255 - alpha))) / 255;
    }

    /// <summary>PNG saves the difference to the pixels before and above, in one of five ways for each line.</summary>
    private static void Unfilter(int filter, byte[] line, byte[] above, int step)
    {
        for (var x = 0; x < line.Length; x++)
        {
            var left = x >= step ? line[x - step] : 0;
            var up = above[x];
            line[x] += filter switch
            {
                0 => 0,
                1 => (byte)left,
                2 => up,
                3 => (byte)((left + up) / 2),
                4 => (byte)Nearest(left, up, x >= step ? above[x - step] : 0),
                _ => throw new InvalidDataException("There is no such filter."),
            };
        }

        static int Nearest(int left, int up, int corner)
        {
            var guess = left + up - corner;
            var (a, b, c) = (Math.Abs(guess - left), Math.Abs(guess - up), Math.Abs(guess - corner));
            return a <= b && a <= c ? left : b <= c ? up : corner;
        }
    }
}
