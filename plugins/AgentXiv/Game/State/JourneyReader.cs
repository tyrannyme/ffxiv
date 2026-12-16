using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.Unlocks;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.UI;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.State;

/// <summary>Reads how far the player is. Use it on the framework thread.</summary>
internal sealed unsafe class JourneyReader(IClientState client, IPlayerState player, IDataManager data)
{
    /// <summary>The game counts quests in 16 bits, and its files start at this number.</summary>
    private const uint FirstQuest = 0x10000;

    public Journey Read(IReadOnlyList<uint> quests, IReadOnlyList<DutyUnlockSnapshot> duties, PlayerSnapshot me, int itemLevel)
    {
        var accepted = new Dictionary<uint, byte>();
        foreach (ref var quest in QuestManager.Instance()->NormalQuests)
        {
            if (quest.QuestId != 0)
                accepted[quest.QuestId | FirstQuest] = quest.Sequence;
        }

        return new(
            quests.Where(quest => QuestManager.IsQuestComplete((ushort)(quest & 0xFFFF))).ToHashSet(),
            accepted,
            data.GetExcelSheet<ClassJob>().Where(job => job.RowId > 0).ToDictionary(job => job.RowId, job => (int)player.GetClassJobLevel(job)),
            me.ClassJob.Id,
            itemLevel,
            PlayerState.Instance()->GrandCompany,
            duties.Where(duty => duty.Unlocked is true).Select(duty => duty.ContentFinderConditionId).ToHashSet(),
            duties.Where(duty => duty.Completed is true).Select(duty => duty.ContentFinderConditionId).ToHashSet(),
            me.Position is { } at ? new Standing(client.TerritoryType, client.MapId, at.X, at.Z) : null);
    }
}
