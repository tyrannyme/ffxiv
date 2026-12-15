using System;
using System.Numerics;
using AgentXiv.Game.State;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Game.ClientState.Objects.Types;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game.Control;
using FFXIVClientStructs.FFXIV.Client.Game.Object;
using FFXIVClientStructs.FFXIV.Client.UI;
using FFXIVClientStructs.FFXIV.Component.GUI;

namespace AgentXiv.Game.Actions;

/// <summary>Talks to people and uses objects that the player already stands next to. It never moves the player.</summary>
public sealed class InteractService(
    GameStateService gameState, IObjectTable objectTable, ITargetManager targetManager, IGameGui gameGui, ICondition condition, IPluginLog log)
{
    /// <summary>The game's number for "no entity".</summary>
    private const uint NoEntityId = 0xE0000000;

    /// <summary>How long a question can still belong to what we interacted with.</summary>
    private static readonly TimeSpan QuestionTime = TimeSpan.FromMinutes(1);

    /// <summary>When we last interacted with something whose question isn't answered yet.</summary>
    private DateTime? interactedAt;

    public ActionResult Interact(uint entityId)
    {
        var obj = objectTable.SearchByEntityId(entityId);
        if (obj is null)
            return ActionResult.Fail(NotFound(entityId));
        if (!obj.IsTargetable)
            return ActionResult.Fail($"{obj.Name.TextValue} is not targetable.");

        return InteractObject(obj);
    }

    public ActionResult InteractByName(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return ActionResult.Fail("name required.");

        var best = FindNearestByName(name.Trim());
        if (best is null)
            return ActionResult.Fail($"No targetable “{name.Trim()}” nearby.");

        var player = gameState.GetPlayer();
        var dist = player.Position is { } p
            ? Vector3.Distance(new Vector3(p.X, p.Y, p.Z), best.Position)
            : -1f;

        var result = InteractObject(best);
        return result.Ok && dist >= 0
            ? ActionResult.Success($"{result.Text} ({dist:F1} yalms).")
            : result;
    }

    /// <summary>
    /// Answers the question of what we just interacted with. The game asks about throwing items away and about gear sets
    /// in the same window, and those are the player's to answer.
    /// </summary>
    public unsafe ActionResult ConfirmYes()
    {
        var dialog = FindYesNoDialog();
        if (dialog is null)
            return ActionResult.Fail("No ready SelectYesno dialog.");
        var isTalking = condition.Any(ConditionFlag.OccupiedInEvent, ConditionFlag.OccupiedInQuestEvent);
        if (!isTalking || interactedAt is not { } at || DateTime.UtcNow - at > QuestionTime)
            return ActionResult.Fail("This question isn't from something you just interacted with. The player has to answer it.");

        interactedAt = null;
        var question = ((AddonSelectYesno*)dialog)->PromptText;
        var text = question is null ? "" : question->NodeText.ToString();
        dialog->FireCallbackInt(0);
        return ActionResult.Success($"Answered Yes to: {text}");
    }

    /// <summary>Returns the open yes/no dialog whose Yes button can be pressed, or null.</summary>
    private unsafe AtkUnitBase* FindYesNoDialog()
    {
        for (var i = 1; i <= 4; i++)
        {
            var addon = (AtkUnitBase*)gameGui.GetAddonByName("SelectYesno", i).Address;
            if (addon is null || !addon->IsVisible || !addon->IsReady)
                continue;

            var yes = ((AddonSelectYesno*)addon)->YesButton;
            if (yes is not null && yes->IsEnabled)
                return addon;
        }

        return null;
    }

    private static string NotFound(uint entityId) =>
        entityId == NoEntityId
            ? "This object has no id of its own. Use its name instead."
            : $"No object with entity id {entityId}.";

    private IGameObject? FindNearestByName(string name)
    {
        var player = gameState.GetPlayer();
        if (player.Position is not { } p)
            return null;

        var origin = new Vector3(p.X, p.Y, p.Z);
        IGameObject? best = null;
        var bestDist = float.MaxValue;

        foreach (var obj in objectTable)
        {
            if (obj is null || !obj.IsValid() || !obj.IsTargetable)
                continue;
            if (!obj.Name.TextValue.Equals(name, StringComparison.OrdinalIgnoreCase))
                continue;

            var d = Vector3.Distance(origin, obj.Position);
            if (d < bestDist)
            {
                bestDist = d;
                best = obj;
            }
        }

        return best;
    }

    private ActionResult InteractObject(IGameObject obj)
    {
        try
        {
            targetManager.Target = obj;
            unsafe
            {
                var ts = TargetSystem.Instance();
                if (ts is null)
                    return ActionResult.Fail("TargetSystem unavailable.");

                var go = (GameObject*)obj.Address;
                if (go is null)
                    return ActionResult.Fail("Object address null.");

                // A question that was open before isn't the object's.
                interactedAt = FindYesNoDialog() is null ? DateTime.UtcNow : null;
                ts->InteractWithObject(go, false);
            }

            return ActionResult.Success($"Interacted with {obj.Name.TextValue} [id {obj.EntityId}].");
        }
        catch (Exception ex)
        {
            log.Warning(ex, "Interact failed for {Name} ({Id})", obj.Name.TextValue, obj.EntityId);
            return ActionResult.Fail($"Interact failed: {ex.Message}");
        }
    }
}

public sealed record ActionResult(bool Ok, string Text)
{
    public static ActionResult Success(string text) => new(true, text);
    public static ActionResult Fail(string text) => new(false, text);
}
