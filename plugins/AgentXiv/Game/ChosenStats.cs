using System.Collections.Generic;

namespace AgentXiv.Game;

/// <summary>
/// The stats that a player can put on some relic weapons. The game stores them in the weapon's materia slots, as materia
/// that is no item. They have the same names for what the player wears and for a published set, so the AI can compare them.
/// </summary>
public static class ChosenStats
{
    /// <param name="baseParam">The row of the stat in the game's BaseParam sheet.</param>
    /// <returns>Null for a stat that no player can choose on the relics of today.</returns>
    public static string? FindName(uint baseParam) => baseParam switch
    {
        6 => "Piety",
        19 => "Tenacity",
        22 => "Direct Hit",
        27 => "Critical Hit",
        44 => "Determination",
        45 => "Skill Speed",
        46 => "Spell Speed",
        _ => null,
    };

    /// <param name="key">What xivgear.app calls the stat.</param>
    public static string FindName(string key) => key switch
    {
        "piety" => FindName(6)!,
        "tenacity" => FindName(19)!,
        "dhit" => FindName(22)!,
        "crit" => FindName(27)!,
        "determination" => FindName(44)!,
        "skillspeed" => FindName(45)!,
        "spellspeed" => FindName(46)!,
        _ => key,
    };
}
