using System;
using System.Buffers.Binary;
using System.IO;
using System.IO.Compression;

namespace AgentXiv.Game;

/// <summary>Writes the game's textures as PNG. Windows' own encoder doesn't work reliably under Wine.</summary>
public static class Png
{
    private static readonly uint[] CrcTable = CreateCrcTable();

    /// <param name="bgra">Four bytes per pixel, as Lumina decodes a texture.</param>
    /// <param name="small">Takes a few times as long, for a picture that goes over the internet.</param>
    public static byte[] Encode(ReadOnlySpan<byte> bgra, int width, int height, bool small = false)
    {
        var stride = width * 4;
        if (width <= 0 || height <= 0 || bgra.Length < stride * height)
            throw new ArgumentException("The picture has fewer pixels than its size says.", nameof(bgra));

        using var pixels = new MemoryStream();
        using (var zip = new ZLibStream(pixels, small ? CompressionLevel.Optimal : CompressionLevel.Fastest, leaveOpen: true))
        {
            var line = new byte[stride + 1];
            var above = new byte[stride + 1];
            // "Sub": each byte is the difference from the pixel to its left, which compresses better.
            line[0] = 1;
            for (var y = 0; y < height; y++)
            {
                var row = bgra.Slice(y * stride, stride);
                for (var x = 0; x < stride; x++)
                {
                    var value = Channel(row, x);
                    line[x + 1] = (byte)(value - (x >= 4 ? Channel(row, x - 4) : 0));
                }

                if (small && y > 0)
                {
                    // "Up": the difference from the pixel above. Each line gets what leaves the smaller numbers.
                    above[0] = 2;
                    for (var x = 0; x < stride; x++)
                        above[x + 1] = (byte)(Channel(row, x) - Channel(bgra.Slice((y - 1) * stride, stride), x));
                    zip.Write(Weigh(above) < Weigh(line) ? above : line);
                    continue;
                }

                zip.Write(line);
            }
        }

        using var png = new MemoryStream();
        png.Write([0x89, (byte)'P', (byte)'N', (byte)'G', (byte)'\r', (byte)'\n', 0x1A, (byte)'\n']);
        Span<byte> header = stackalloc byte[13];
        BinaryPrimitives.WriteInt32BigEndian(header, width);
        BinaryPrimitives.WriteInt32BigEndian(header[4..], height);
        header[8] = 8; // Bits per channel.
        header[9] = 6; // Colour with alpha.
        header[10..].Clear();
        WriteChunk(png, "IHDR"u8, header);
        WriteChunk(png, "IDAT"u8, pixels.GetBuffer().AsSpan(0, (int)pixels.Length));
        WriteChunk(png, "IEND"u8, []);
        return png.ToArray();

        static int Weigh(byte[] line)
        {
            var sum = 0;
            foreach (var value in line.AsSpan(1))
                sum += Math.Abs((int)(sbyte)value);
            return sum;
        }

        // PNG wants red first and the game has blue first.
        static byte Channel(ReadOnlySpan<byte> row, int x) => (x & 3) switch
        {
            0 => row[x + 2],
            2 => row[x - 2],
            _ => row[x],
        };
    }

    private static void WriteChunk(MemoryStream png, ReadOnlySpan<byte> type, ReadOnlySpan<byte> data)
    {
        Span<byte> number = stackalloc byte[4];
        BinaryPrimitives.WriteInt32BigEndian(number, data.Length);
        png.Write(number);
        png.Write(type);
        png.Write(data);
        BinaryPrimitives.WriteUInt32BigEndian(number, ~Crc(Crc(uint.MaxValue, type), data));
        png.Write(number);
    }

    private static uint Crc(uint crc, ReadOnlySpan<byte> data)
    {
        foreach (var value in data)
            crc = CrcTable[(byte)(crc ^ value)] ^ (crc >> 8);
        return crc;
    }

    private static uint[] CreateCrcTable()
    {
        var table = new uint[256];
        for (var i = 0u; i < table.Length; i++)
        {
            var value = i;
            for (var bit = 0; bit < 8; bit++)
                value = (value & 1) != 0 ? 0xEDB88320 ^ (value >> 1) : value >> 1;
            table[i] = value;
        }

        return table;
    }
}
