using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Plugin.Services;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Navigation;

/// <summary>
/// Turns what the model asked for into the game's own name for it. Lifestream takes names as text, and may only
/// ever get one of these: never the model's words.
/// </summary>
internal sealed class TravelNames(IDataManager data)
{
    private static readonly string[] HousingCities = ["Goblet", "Mist", "Lavender Beds", "Empyreum", "Shirogane"];

    private readonly Lazy<string[]> places = new(() => [.. data.GetExcelSheet<Aetheryte>()
        .SelectMany(row => new[] { row.PlaceName.ValueNullable?.Name.ExtractText(), row.AethernetName.ValueNullable?.Name.ExtractText() })
        .OfType<string>()
        .Where(name => name.Length > 0)
        .Distinct()]);

    private readonly Lazy<string[]> worlds = new(() => [.. data.GetExcelSheet<World>()
        .Where(row => row.IsPublic)
        .Select(row => row.Name.ExtractText())
        .Where(name => name.Length > 0)]);

    /// <summary>An aetheryte, or a stop of a city's aethernet.</summary>
    public string? Place(string asked) => Find(places.Value, asked);

    public string? World(string asked) => Find(worlds.Value, asked);

    public static string? HousingCity(string asked) => Find(HousingCities, asked);

    /// <summary>The known name that was asked for, or else the shortest one with those words in it.</summary>
    internal static string? Find(IEnumerable<string> known, string asked)
    {
        asked = asked.Trim();
        if (asked.Length < 3)
            return null;
        return known
            .Where(name => name.Contains(asked, StringComparison.OrdinalIgnoreCase))
            .OrderBy(name => name.Length)
            .FirstOrDefault();
    }
}
