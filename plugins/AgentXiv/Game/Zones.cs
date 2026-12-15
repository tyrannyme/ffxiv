using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

/// <summary>An aetheryte, where the player sees it on the map. X and Y are null when it is in the zone next door.</summary>
public sealed record ZoneAetheryte(uint Id, string Name, double? X = null, double? Y = null)
{
    /// <summary>As a link in an answer this becomes a button that only the player can press.</summary>
    public string Button => $"/teleport/{Id}";
}

/// <summary>A zone and its map. Offsets and scale are how the game turns a place in the world into map coordinates.</summary>
public sealed record Zone(uint Id, uint MapId, string Name, int OffsetX, int OffsetY, uint Scale, IReadOnlyList<ZoneAetheryte> Aetherytes)
{
    /// <summary>The highest coordinate on the map.</summary>
    public double Size => 1 + 4100.0 / Scale;

    public (double X, double Y) ToMap(double worldX, double worldZ) => (ToMap(worldX, OffsetX), ToMap(worldZ, OffsetY));

    public (float X, float Z) ToWorld(double mapX, double mapY) => (ToWorld(mapX, OffsetX), ToWorld(mapY, OffsetY));

    /// <summary>As a link in an answer this becomes words that put the flag there when the player presses them.</summary>
    public string Flag(double x, double y) => string.Create(CultureInfo.InvariantCulture, $"/flag/{Zones.Shorten(Name, "-")}/{x:0.0}/{y:0.0}");

    /// <summary>The aetheryte closest to these map coordinates.</summary>
    public ZoneAetheryte? FindAetheryte(double x, double y) =>
        Aetherytes.MinBy(one => one is { X: { } left, Y: { } top } ? Math.Pow(left - x, 2) + Math.Pow(top - y, 2) : double.MaxValue);

    private double ToMap(double world, int offset) => 0.02 * (world + offset) + 2048.0 / Scale + 1;

    private float ToWorld(double map, int offset) => (float)((map - 1 - 2048.0 / Scale) / 0.02 - offset);
}

/// <summary>The game's zones by name, to say how to get somewhere and to put a flag there.</summary>
public sealed class Zones(Func<GameData> data, IReadOnlyList<Zone>? madeUp = null)
{
    /// <summary>What a marker on the map stands for, when it is an aetheryte.</summary>
    private const byte AetheryteMarker = 3;

    private readonly Lazy<IReadOnlyList<Zone>> zones = new(() => madeUp ?? Read(data()));

    /// <summary>The zones for which the game says which aetheryte leads there, each once. That is every city, field and housing ward.</summary>
    public IReadOnlyList<string> Names => [.. zones.Value.Where(zone => zone.Aetherytes.Count > 0).Select(zone => zone.Name).Distinct()];

    /// <summary>The zone with this name. When there is none, only letters and digits count, because a link has no spaces: Uldah-Steps-of-Nald.</summary>
    public Zone? Find(string name) => zones.Value.FirstOrDefault(zone => zone.Name.Equals(name.Trim(), StringComparison.OrdinalIgnoreCase))
        ?? (Shorten(name, "") is { Length: > 0 } letters
            ? zones.Value.FirstOrDefault(zone => Shorten(zone.Name, "").Equals(letters, StringComparison.OrdinalIgnoreCase)) : null);

    /// <summary>A name with nothing but its letters and digits, and something between the words.</summary>
    internal static string Shorten(string name, string between) => string.Join(between, name
        .Split([' ', '-', '–', '—', '/'], StringSplitOptions.RemoveEmptyEntries)
        .Select(word => string.Concat(word.Where(char.IsLetterOrDigit))).Where(word => word.Length > 0));

    public Zone? Find(uint id, uint mapId) => zones.Value.FirstOrDefault(zone => zone.Id == id && zone.MapId == mapId);

    public ZoneAetheryte? FindAetheryte(uint id) => zones.Value.SelectMany(zone => zone.Aetherytes).FirstOrDefault(aetheryte => aetheryte.Id == id);

    private static Zone[] Read(GameData data)
    {
        var markers = data.GetSubrowExcelSheet<MapMarker>()!;
        var aetherytes = data.GetExcelSheet<Aetheryte>()!;
        // Some duties have the name of a city or a field, so those come first.
        return [.. data.GetExcelSheet<TerritoryType>()!
            .OrderBy(territory => territory.TerritoryIntendedUse.RowId is 0 or 1 ? 0 : 1)
            .Select(Create).OfType<Zone>()];

        Zone? Create(TerritoryType territory)
        {
            var name = territory.PlaceName.ValueNullable?.Name.ExtractText();
            if (string.IsNullOrEmpty(name) || territory.Map.ValueNullable is not { RowId: > 0, SizeFactor: > 0 } map)
                return null;
            var here = new List<ZoneAetheryte>();
            if (map.MapMarkerRange > 0 && markers.GetRowOrDefault(map.MapMarkerRange) is { } row)
            {
                foreach (var marker in row)
                {
                    // Markers are on the map's picture of 2048 pixels.
                    if (marker.DataType == AetheryteMarker && FindName(marker.DataKey.RowId) is { } aetheryte)
                        here.Add(new ZoneAetheryte(marker.DataKey.RowId, aetheryte, 1 + marker.X * 2.0 / map.SizeFactor, 1 + marker.Y * 2.0 / map.SizeFactor));
                }
            }

            if (here.Count == 0 && FindName(territory.Aetheryte.RowId) is { } next)
                here.Add(new ZoneAetheryte(territory.Aetheryte.RowId, next));
            return new Zone(territory.RowId, map.RowId, name, map.OffsetX, map.OffsetY, map.SizeFactor, here);
        }

        string? FindName(uint id) => aetherytes.GetRowOrDefault(id) is { IsAetheryte: true } aetheryte
            && aetheryte.PlaceName.ValueNullable?.Name.ExtractText() is { Length: > 0 } name ? name : null;
    }
}
