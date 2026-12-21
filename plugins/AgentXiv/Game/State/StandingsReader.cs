using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Goals;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.State;

/// <summary>Reads the standing with the Allied Societies and what the player has or has learned. Use it on the framework thread.</summary>
internal sealed unsafe class StandingsReader(IPlayerState player, IUnlockState unlocks, IDataManager data)
{
    /// <summary>The highest bit says that the rank went up today.</summary>
    private const byte Rank = 0x7F;

    public Standings Read(IReadOnlyList<GameThing> things)
    {
        var societies = new Dictionary<uint, (int, int)>();
        // The first one in the files is nobody.
        foreach (var (index, society) in QuestManager.Instance()->BeastReputation.ToArray().Index())
            societies[(uint)index + 1] = (society.Rank & Rank, society.Value);
        return new(player.ContentId, societies, things.Where(Has).ToHashSet());
    }

    private bool Has(GameThing thing) => thing.Kind switch
    {
        ThingKind.Item => data.GetExcelSheet<Item>().GetRowOrDefault(thing.Id) is { } item
            && (unlocks.IsItemUnlockable(item) ? unlocks.IsItemUnlocked(item) : InventoryManager.Instance() is var bags && bags->GetInventoryItemCount(thing.Id, false) + bags->GetInventoryItemCount(thing.Id, true) > 0),
        ThingKind.Mount => data.GetExcelSheet<Mount>().GetRowOrDefault(thing.Id) is { } mount && unlocks.IsMountUnlocked(mount),
        ThingKind.Minion => data.GetExcelSheet<Companion>().GetRowOrDefault(thing.Id) is { } minion && unlocks.IsCompanionUnlocked(minion),
        ThingKind.Emote => data.GetExcelSheet<Emote>().GetRowOrDefault(thing.Id) is { } emote && unlocks.IsEmoteUnlocked(emote),
        ThingKind.Action => data.GetExcelSheet<Lumina.Excel.Sheets.Action>().GetRowOrDefault(thing.Id) is { } action && unlocks.IsActionUnlocked(action),
        // A job is about its level.
        _ => false,
    };
}
