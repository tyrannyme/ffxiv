using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Diary;

/// <param name="Icon">The number of its icon in the game's files.</param>
/// <param name="IsStory">For a quest, whether it is part of the main scenario.</param>
/// <param name="IsWon">For a duty, whether finishing it is clearing it. A PvP match is finished when it's lost, too.</param>
public sealed record Named(string Name, uint Icon, bool IsStory = false, bool IsWon = true);

/// <summary>What the numbers in the diary stand for.</summary>
public interface IDiaryNames
{
    Named? Find(EntryKind kind, uint id);

    string? FindZone(uint id);
}

public sealed class DiaryNames(GameData data) : IDiaryNames
{
    private const uint StoryIcon = 61412;
    private const uint Pvp = 6;

    public Named? Find(EntryKind kind, uint id) => kind switch
    {
        EntryKind.Duty => data.GetExcelSheet<ContentFinderCondition>()!.GetRowOrDefault(id) is { } duty
            ? Create(duty.Name.ExtractText(), duty.ContentType.ValueNullable?.Icon ?? 0) is { } named ? named with { IsWon = duty.ContentType.RowId != Pvp } : null : null,
        EntryKind.Quest => data.GetExcelSheet<Quest>()!.GetRowOrDefault(id) is { } quest
            ? Create(quest.Name.ExtractText(), quest.JournalGenre.ValueNullable?.Icon is > 0 and var icon ? (uint)icon : 0) is { } named ? named with { IsStory = named.Icon == StoryIcon } : null : null,
        EntryKind.Mount => data.GetExcelSheet<Mount>()!.GetRowOrDefault(id) is { } mount ? Create(mount.Singular.ExtractText(), mount.Icon) : null,
        EntryKind.Minion => data.GetExcelSheet<Companion>()!.GetRowOrDefault(id) is { } minion ? Create(minion.Singular.ExtractText(), minion.Icon) : null,
        EntryKind.Accessory => data.GetExcelSheet<Ornament>()!.GetRowOrDefault(id) is { } accessory ? Create(accessory.Singular.ExtractText(), accessory.Icon) : null,
        EntryKind.Emote => data.GetExcelSheet<Emote>()!.GetRowOrDefault(id) is { } emote ? Create(emote.Name.ExtractText(), emote.Icon) : null,
        // The jobs come from GameFiles.
        _ => null,
    };

    public string? FindZone(uint id) => data.GetExcelSheet<TerritoryType>()!.GetRowOrDefault(id)?.PlaceName.ValueNullable?.Name.ExtractText() is { Length: > 0 } name ? name : null;

    /// <summary>Many names are written as in the middle of a sentence: "the Skydeep Cenote".</summary>
    private static Named? Create(string name, uint icon) => name.Trim() is { Length: > 0 } text ? new(char.ToUpperInvariant(text[0]) + text[1..], icon) : null;
}
