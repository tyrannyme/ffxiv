using System.Collections.Generic;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;

namespace AgentXiv.Game.Looks;

/// <summary>
/// The game's own fitting window, where the player sees clothes on their character without wearing them. Only a button that they
/// press on our page gets here. Nothing is worn, dyed or glamoured by it. Use it on the framework thread.
/// </summary>
internal sealed unsafe class FittingRoom(ICondition condition)
{
    /// <summary>Shows them in the game's window. Answers with a problem, or null when they are there.</summary>
    public string? Show(IReadOnlyList<OutfitPiece> pieces)
    {
        if (condition[ConditionFlag.InCombat])
            return "You're in the middle of a fight. Finish it and the mirror is yours.";
        if (condition[ConditionFlag.OccupiedInCutSceneEvent] || condition[ConditionFlag.WatchingCutscene] || condition[ConditionFlag.BetweenAreas])
            return "The game is busy showing you something. Try again in a moment.";
        var room = AgentTryon.Instance();
        if (room is null)
            return "The game isn't having it right now. Try again in a moment.";

        // The window's own Save/Delete Outfit: without it, each piece takes the place of everything that was tried on before.
        room->SaveDeleteOutfit = false;
        var shown = 0;
        foreach (var piece in pieces)
        {
            if (!AgentTryon.TryOn(0, piece.Item, (byte)piece.First, (byte)piece.Second))
                continue;
            shown++;
            room->SaveDeleteOutfit = true;
        }

        return shown == pieces.Count ? null : shown == 0 ? "The game isn't having it right now. Try again in a moment." : $"{pieces.Count - shown} of the pieces wouldn't go on.";
    }
}
