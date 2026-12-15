using System;
using Dalamud.Game.ClientState.Conditions;
using FFXIVClientStructs.FFXIV.Client.System.String;
using FFXIVClientStructs.FFXIV.Client.UI;
using FFXIVClientStructs.FFXIV.Component.GUI;
using Lumina.Text.ReadOnly;
using FFXIVFramework = FFXIVClientStructs.FFXIV.Client.System.Framework.Framework;

namespace XivNtfy;

/// <summary>The few native game calls the plugin needs. Call from the framework thread.</summary>
public static unsafe class Game
{
    public static bool IsFocused()
    {
        var framework = FFXIVFramework.Instance();
        return framework != null && !framework->WindowInactive;
    }

    /// <summary>True inside an instance: a duty, raid, trial or dungeon.</summary>
    public static bool IsInDuty() =>
        Plugin.Condition.Any(ConditionFlag.BoundByDuty, ConditionFlag.BoundByDuty56, ConditionFlag.BoundByDuty95);

    /// <summary>Plain text of a Yes/No prompt.</summary>
    public static string ReadPrompt(AtkUnitBase* addon)
    {
        var yesno = (AddonSelectYesno*)addon;
        if (yesno == null || yesno->PromptText == null)
            return string.Empty;
        return new ReadOnlySeString(yesno->PromptText->NodeText.AsSpan()).ExtractText().Trim();
    }

    /// <summary>True while the named window is visible and, when given, still shows <paramref name="prompt"/>.</summary>
    public static bool IsWindowOpen(string name, string? prompt)
    {
        var ptr = Plugin.GameGui.GetAddonByName(name);
        if (ptr.IsNull || !ptr.IsVisible)
            return false;
        return prompt == null || ReadPrompt((AtkUnitBase*)ptr.Address) == prompt;
    }

    /// <summary>
    /// Answers the open Yes/No prompt, but only if it still shows <paramref name="expectedText"/>,
    /// so a stale button can never answer a different question.
    /// </summary>
    public static bool AnswerPrompt(string expectedText, bool yes)
    {
        var ptr = Plugin.GameGui.GetAddonByName("SelectYesno");
        if (ptr.IsNull || !ptr.IsVisible)
            return false;

        var addon = (AtkUnitBase*)ptr.Address;
        if (ReadPrompt(addon) != expectedText)
            return false;

        // Some prompts need a ticked checkbox or a held button first. Their plain Yes is hidden or
        // disabled until then, and the phone must not skip that safeguard.
        var yesButton = ((AddonSelectYesno*)addon)->YesButton;
        if (yes && (yesButton == null || !yesButton->IsEnabled || !yesButton->OwnerNode->IsVisible()))
            return false;

        addon->FireCallbackInt(yes ? 0 : 1);
        return true;
    }

    /// <summary>Runs a chat line exactly as if typed, e.g. "/p On my way!".</summary>
    public static void SendChat(string text)
    {
        var line = Utf8String.FromString(text);
        try
        {
            if (line->Length is 0 or > 500)
                throw new ArgumentException("Chat line must be 1–500 bytes.");

            var length = line->Length;
            line->SanitizeString(
                AllowedEntities.UppercaseLetters | AllowedEntities.LowercaseLetters | AllowedEntities.Numbers |
                AllowedEntities.SpecialCharacters | AllowedEntities.CharacterList | AllowedEntities.OtherCharacters |
                AllowedEntities.Payloads | AllowedEntities.Unknown9);
            if (line->Length != length)
                throw new ArgumentException("Chat line has characters the game would reject.");

            UIModule.Instance()->ProcessChatBoxEntry(line);
        }
        finally
        {
            line->Dtor(true);
        }
    }
}
