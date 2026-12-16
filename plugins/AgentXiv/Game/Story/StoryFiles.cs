using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using AgentXiv.Game.Unlocks;
using Lumina;
using Lumina.Excel;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Story;

/// <param name="Who">In capitals and without spaces, as the files write it: "YSHTOLA".</param>
public sealed record StoryTalk(string Who, string Text);

/// <summary>What the game's files say about the main story.</summary>
public interface IStoryFiles
{
    /// <summary>The number of every quest of it.</summary>
    IReadOnlyList<uint> Quests { get; }

    /// <summary>
    /// What the journal says about a quest, which tells the story to the player. The first text is there before they take the quest,
    /// each step adds one, and the last one is there when it's done. Since Stormblood the files of many quests only have the first.
    /// </summary>
    IReadOnlyList<string> ReadJournal(uint quest);

    /// <summary>What people say in a quest, from its start to its end. It doesn't say which step a line belongs to.</summary>
    IReadOnlyList<StoryTalk> ReadTalk(uint quest);

    /// <summary>The part of the game that it came with, such as Heavensward.</summary>
    string? FindExpansion(uint quest);
}

public sealed partial class StoryFiles(GameData data, IUnlockFiles unlocks) : IStoryFiles
{
    private readonly Lazy<IReadOnlyList<uint>> quests = new(() => [.. data.GetExcelSheet<ScenarioTree>()!.Select(row => row.RowId).Where(quest => unlocks.FindQuest(quest)?.IsStory is true)]);

    public IReadOnlyList<uint> Quests => quests.Value;

    public IReadOnlyList<string> ReadJournal(uint quest) =>
        [.. ReadTexts(quest).Where(row => row.Key is [_, _, _, "SEQ", ..]).Select(row => row.Text)];

    public IReadOnlyList<StoryTalk> ReadTalk(uint quest) =>
        [.. ReadTexts(quest).Where(row => row.Key is [_, _, _, not ("SEQ" or "TODO" or "SYSTEM"), _, _, ..]).Select(row => new StoryTalk(row.Key[3], row.Text))];

    /// <summary>The keys are like TEXT_MANFST503_00524_SEQ_00 and TEXT_MANFST503_00524_RAUBAHN_000_030.</summary>
    private IEnumerable<(string[] Key, string Text)> ReadTexts(uint quest)
    {
        // "ManFst503_00524" has its texts in the folder 005.
        if (data.GetExcelSheet<Quest>()!.GetRowOrDefault(quest)?.Id.ExtractText() is not { } name || name.Split('_') is not [_, { Length: >= 3 } number])
            return [];
        return data.Excel.GetSheet<RawRow>(name: $"quest/{number[..3]}/{name}")
            .Select(row => (row.ReadStringColumn(0).ExtractText().Split('_'), TidyText(row.ReadStringColumn(1).ExtractText()))).Where(row => row.Item2.Length > 0);
    }

    public string? FindExpansion(uint quest) => data.GetExcelSheet<Quest>()!.GetRowOrDefault(quest)?.Expansion.ValueNullable?.Name.ExtractText();

    /// <summary>The lines after this sign are about buttons and windows, and some start with how the speaker is called: "(-Sky Blue Crystal-)".</summary>
    private static string TidyText(string text) =>
        string.Join(' ', Speaker().Replace(text, "").Split('※')[0].Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries));

    [GeneratedRegex(@"^\(-.*?-\)")]
    private static partial Regex Speaker();
}
