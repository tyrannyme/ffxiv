using System.Linq;
using System.Text.Json.Nodes;
using Dalamud.Game.ClientState.Aetherytes;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.UI;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Actions;

/// <summary>
/// The game's own Teleport to one aetheryte, with its normal cast and cost. Only a button that the player presses on our
/// page gets here. No tool does, and nothing happens after arriving.
/// </summary>
public sealed class TeleportService(IAetheryteList aetherytes, ICondition condition, IDataManager data)
{
    /// <summary>Teleport, in the Action sheet.</summary>
    private const uint TeleportAction = 5;

    /// <summary>Housing wards and the houses in them, by TerritoryIntendedUse.</summary>
    private static readonly uint[] Housing = [13, 14];

    /// <summary>Where the button would go and what it costs, and why it can't when it can't. Null when there is no such aetheryte.</summary>
    public JsonObject? Describe(uint id)
    {
        if (data.GetExcelSheet<Aetheryte>().GetRowOrDefault(id) is not { IsAetheryte: true } aetheryte
            || Housing.Contains(aetheryte.Territory.ValueNullable?.TerritoryIntendedUse.RowId ?? 0)
            || aetheryte.PlaceName.ValueNullable?.Name.ExtractText() is not { Length: > 0 } name)
            return null;
        var entry = Find(id);
        return ItemTools.Tidy(new JsonObject { ["id"] = id, ["name"] = name, ["gil"] = entry?.GilCost, ["problem"] = FindProblem(entry) });
    }

    /// <summary>Starts the cast.</summary>
    public unsafe JsonObject? Teleport(uint id)
    {
        if (Describe(id) is not { } place || place["problem"] is not null)
            return Describe(id);
        // The number that goes to the game is from its own list of what this character has unlocked.
        place["started"] = Telepo.Instance()->Teleport(Find(id)!.AetheryteId, 0);
        if (!(bool)place["started"]!)
            place["problem"] = "The game isn't having it right now. Stand still for a second and try again.";
        return place;
    }

    private IAetheryteEntry? Find(uint id) => aetherytes.FirstOrDefault(entry => entry.AetheryteId == id && entry is { SubIndex: 0, Ward: 0, Plot: 0 });

    private unsafe string? FindProblem(IAetheryteEntry? entry)
    {
        if (entry is null)
            return "You haven't been to this aetheryte yet. Touch it once and it's yours.";
        // The game decides. The conditions only give its reason in plain words.
        var status = ActionManager.Instance()->GetActionStatus(ActionType.Action, TeleportAction);
        if (status == 0)
            return InventoryManager.Instance()->GetGil() < entry.GilCost ? "You're a bit short on gil for this one." : null;
        if (condition[ConditionFlag.InCombat])
            return "You're in the middle of a fight. Finish it and you're off.";
        if (condition[ConditionFlag.BoundByDuty] || condition[ConditionFlag.BoundByDuty56] || condition[ConditionFlag.BoundByDuty95])
            return "You're still in a duty. Once you're out, this works.";
        return data.GetExcelSheet<LogMessage>().GetRowOrDefault(status)?.Text.ExtractText() is { Length: > 0 } reason ? reason
            : "The game isn't having it right now. Stand still for a second and try again.";
    }
}
