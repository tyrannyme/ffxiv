using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace AgentXiv.Game.Looks;

/// <summary>One piece of an outfit, by its number in the game's files, with the dyes for it.</summary>
/// <param name="First">0 is as it comes.</param>
public sealed record OutfitPiece(uint Item, uint First = 0, uint Second = 0)
{
    /// <summary>One for every slot, and nobody shows a soul crystal.</summary>
    public const int Most = 12;

    /// <summary>An outfit as the last part of an address: "3228-6-12.12035". Nothing has to be saved for it.</summary>
    public static string Write(IEnumerable<OutfitPiece> pieces) => string.Join('.', pieces.Select(piece =>
        piece.Item.ToString(CultureInfo.InvariantCulture) + (piece.Second > 0 ? $"-{piece.First}-{piece.Second}" : piece.First > 0 ? $"-{piece.First}" : "")));

    /// <summary>Null for anything else.</summary>
    public static IReadOnlyList<OutfitPiece>? Read(string code)
    {
        List<OutfitPiece> pieces = [];
        foreach (var part in code.Split('.'))
        {
            var numbers = part.Split('-').Select(number => uint.TryParse(number, NumberStyles.None, CultureInfo.InvariantCulture, out var value) ? value : (uint?)null).ToArray();
            if (numbers.Length > 3 || numbers.Contains(null) || numbers[0] == 0 || pieces.Count == Most)
                return null;
            pieces.Add(new(numbers[0]!.Value, numbers.ElementAtOrDefault(1) ?? 0, numbers.ElementAtOrDefault(2) ?? 0));
        }

        return pieces;
    }
}
