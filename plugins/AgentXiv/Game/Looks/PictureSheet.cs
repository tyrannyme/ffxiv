using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game.Looks;

/// <summary>A picture as Lumina decodes it: four bytes per pixel, blue first.</summary>
public sealed record Pixels(byte[] Bgra, int Width, int Height);

/// <summary>
/// Many icons as one picture with a number on each, for the AI to look at. The name of a coat says little about how it looks,
/// and its icon says a lot.
/// </summary>
public static class PictureSheet
{
    public const int Columns = 12;
    public const int Rows = 10;
    public const int Most = Columns * Rows;

    private const int Icon = 80;
    private const int Gap = 4;
    private const int Cell = Icon + Gap;
    private const int DigitScale = 3;
    private const byte Background = 0x30;

    /// <summary>Colors in steps this large look the same and make the picture half as large.</summary>
    private const int Step = 8;

    /// <summary>0 to 9, three wide and five high, from the top left.</summary>
    private static readonly int[] Digits = [0b111_101_101_101_111, 0b010_110_010_010_111, 0b111_001_111_100_111, 0b111_001_111_001_111, 0b101_101_111_001_001, 0b111_100_111_001_111, 0b111_100_111_101_111, 0b111_001_010_010_010, 0b111_101_111_101_111, 0b111_101_111_001_111];

    /// <param name="icons">In order. One that is null stays an empty place.</param>
    public static byte[] Draw(IReadOnlyList<Pixels?> icons)
    {
        var columns = Math.Min(Columns, Math.Max(1, icons.Count));
        var width = columns * Cell;
        var height = Math.Max(1, (icons.Count + columns - 1) / columns) * Cell;
        var sheet = new byte[width * height * 4];
        for (var at = 0; at < sheet.Length; at++)
            sheet[at] = at % 4 == 3 ? (byte)0xFF : Background;

        foreach (var (index, icon) in icons.Index())
        {
            var (left, top) = (index % columns * Cell, index / columns * Cell);
            if (icon is not null)
                DrawIcon(sheet, width, left, top, icon);
            DrawNumber(sheet, width, left, top, index + 1);
        }

        return Png.Encode(sheet, width, height, small: true);
    }

    private static void DrawIcon(byte[] sheet, int width, int left, int top, Pixels icon)
    {
        for (var y = 0; y < Icon; y++)
        {
            for (var x = 0; x < Icon; x++)
            {
                var from = ((y * icon.Height / Icon * icon.Width) + (x * icon.Width / Icon)) * 4;
                var to = (((top + y) * width) + left + x) * 4;
                var alpha = icon.Bgra[from + 3];
                for (var channel = 0; channel < 3; channel++)
                    sheet[to + channel] = (byte)(((icon.Bgra[from + channel] * alpha) + (Background * (255 - alpha))) / 255 / Step * Step);
            }
        }
    }

    /// <summary>White on black, in the corner.</summary>
    private static void DrawNumber(byte[] sheet, int width, int left, int top, int number)
    {
        var text = number.ToString(System.Globalization.CultureInfo.InvariantCulture);
        for (var y = 0; y < 7 * DigitScale; y++)
        {
            for (var x = 0; x < ((text.Length * 4) + 1) * DigitScale; x++)
            {
                var (column, row) = ((x / DigitScale) - 1, (y / DigitScale) - 1);
                var isLit = column >= 0 && column % 4 < 3 && row is >= 0 and < 5 && (Digits[text[column / 4] - '0'] >> (14 - (row * 3) - (column % 4)) & 1) == 1;
                sheet.AsSpan((((top + y) * width) + left + x) * 4, 3).Fill(isLit ? (byte)0xFF : (byte)0);
            }
        }
    }
}
