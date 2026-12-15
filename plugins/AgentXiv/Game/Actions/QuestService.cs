using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Actions;

/// <summary>
/// Quest journal, main scenario progress and quest requirements. All members must be used on the
/// framework thread. Quest sheet rows are the game's 16-bit quest id plus 0x10000.
/// </summary>
public sealed class QuestService
{
    /// <summary>Icon of the main scenario genres in the journal.</summary>
    private const int MsqIcon = 61412;

    private readonly IDataManager dataManager;
    private readonly Zones zones;
    private readonly IPluginLog log;

    public QuestService(IDataManager dataManager, Zones zones, IPluginLog log)
    {
        this.dataManager = dataManager;
        this.zones = zones;
        this.log = log;
    }

    /// <summary>Accepted normal journal quests (not leves/dailies).</summary>
    public QuestJournalSnapshot GetJournal()
    {
        var list = new List<QuestStatusDto>();
        unsafe
        {
            var qm = QuestManager.Instance();
            if (qm is null)
                return new QuestJournalSnapshot(list, 0);

            foreach (ref var work in qm->NormalQuests)
            {
                if (work.QuestId == 0)
                    continue;
                list.Add(BuildStatus(work.QuestId, work.Sequence));
            }
        }

        return new QuestJournalSnapshot(list, list.Count);
    }

    public QuestSearchSnapshot Search(string? query, int limit = 25, bool acceptedOnly = false)
    {
        limit = Math.Clamp(limit, 1, 80);
        var needle = query?.Trim() ?? "";
        var hits = new List<QuestStatusDto>();

        if (acceptedOnly)
        {
            foreach (var q in GetJournal().Quests)
            {
                if (needle.Length > 0
                    && q.Name.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0)
                    continue;
                hits.Add(q);
                if (hits.Count >= limit)
                    break;
            }

            return new QuestSearchSnapshot(needle, acceptedOnly, hits);
        }

        var sheet = dataManager.GetExcelSheet<Quest>();
        foreach (var row in sheet)
        {
            if (row.RowId == 0)
                continue;
            var name = row.Name.ToString();
            if (string.IsNullOrWhiteSpace(name))
                continue;
            if (needle.Length > 0 && name.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0)
                continue;

            var shortId = ToShortId(row.RowId);
            var dto = BuildStatusFromRow(row, shortId, sequence: QuestManager.GetQuestSequence(shortId));
            hits.Add(dto);
            if (hits.Count >= limit)
                break;
        }

        return new QuestSearchSnapshot(needle, acceptedOnly, hits);
    }

    public QuestDetailSnapshot? GetQuest(uint idOrRow)
    {
        if (!TryResolveQuest(idOrRow, out var row, out var shortId))
            return null;

        var seq = QuestManager.GetQuestSequence(shortId);
        var status = BuildStatusFromRow(row, shortId, seq);

        var previous = new List<QuestRefDto>();
        try
        {
            for (var i = 0; i < 3; i++)
            {
                var prev = row.PreviousQuest[i];
                if (prev.RowId == 0)
                    continue;
                if (!dataManager.GetExcelSheet<Quest>().TryGetRow(prev.RowId, out var prevRow))
                    continue;
                var prevShort = ToShortId(prev.RowId);
                var complete = QuestManager.IsQuestComplete(prevShort);
                previous.Add(new QuestRefDto(
                    prev.RowId,
                    prevShort,
                    prevRow.Name.ToString(),
                    complete));
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "PreviousQuest walk failed for {Id}", idOrRow);
        }

        string? genre = null;
        try
        {
            if (row.JournalGenre.RowId != 0 && row.JournalGenre.IsValid)
                genre = row.JournalGenre.Value.Name.ToString();
        }
        catch { /* sheet variance */ }

        return new QuestDetailSnapshot(status, previous, genre, status.IsMsq, row.PreviousQuestJoin == 2);
    }

    public MsqSnapshot GetMsq()
    {
        QuestStatusDto? current = null;
        QuestStatusDto? lastCompletedHint = null;
        string? expansion = null;
        int completed = 0;
        int total = 0;

        unsafe
        {
            var agent = AgentScenarioTree.Instance();
            if (agent is not null && agent->Data is not null)
            {
                var data = agent->Data;
                var pathIndex = Math.Clamp((int)data->MSQPathIndex, 0, 2);
                var currentId = data->MainScenarioQuestIds[pathIndex];
                if (currentId == 0)
                {
                    for (var i = 0; i < 3; i++)
                    {
                        if (data->MainScenarioQuestIds[i] != 0)
                        {
                            currentId = data->MainScenarioQuestIds[i];
                            break;
                        }
                    }
                }

                if (currentId != 0 && TryResolveQuest(currentId, out var row, out var shortId))
                {
                    var seq = QuestManager.GetQuestSequence(shortId);
                    current = BuildStatusFromRow(row, shortId, seq);
                    try
                    {
                        if (row.Expansion.IsValid)
                            expansion = row.Expansion.Value.Name.ToString();
                    }
                    catch { /* ignore */ }
                }

                var lastId = data->MainScenarioQuestIds[3];
                if (lastId != 0 && TryResolveQuest(lastId, out var lastRow, out var lastShort))
                {
                    lastCompletedHint = BuildStatusFromRow(
                        lastRow,
                        lastShort,
                        QuestManager.GetQuestSequence(lastShort));
                }
            }
        }

        // Progress within the expansion of the current quest.
        try
        {
            var treeSheet = dataManager.GetExcelSheet<ScenarioTree>();
            var questSheet = dataManager.GetExcelSheet<Quest>();
            uint? filterEx = null;
            if (current is not null
                && TryResolveQuest(current.RowId, out var curRow, out _)
                && curRow.Expansion.IsValid)
            {
                filterEx = curRow.Expansion.RowId;
            }

            foreach (var st in treeSheet)
            {
                if (!questSheet.TryGetRow(st.RowId, out var q))
                    continue;
                if (filterEx is not null && q.Expansion.RowId != filterEx.Value)
                    continue;
                total++;
                if (QuestManager.IsQuestComplete(ToShortId(q.RowId)))
                    completed++;
            }
        }
        catch (Exception ex)
        {
            log.Debug(ex, "MSQ ScenarioTree progress failed");
        }

        return new MsqSnapshot(current, lastCompletedHint, expansion, completed, total);
    }

    /// <summary>
    /// Says whether a quest is complete, accepted or waiting for earlier quests.
    /// </summary>
    public QuestGateSnapshot CheckGate(uint idOrRow)
    {
        var detail = GetQuest(idOrRow);
        if (detail is null)
            return new QuestGateSnapshot(null, "Quest not found.", []);

        var blockers = detail.Previous.Where(p => !p.Complete).ToList();
        if (detail.AnyPreviousIsEnough && blockers.Count < detail.Previous.Count)
            blockers.Clear();

        string advice;
        if (detail.Quest.Complete)
            advice = $"“{detail.Quest.Name}” is already complete.";
        else if (detail.Quest.Accepted)
            advice =
                $"“{detail.Quest.Name}” is on the journal (step {detail.Quest.Sequence}). Continue that quest.";
        else if (blockers.Count > 0)
        {
            var names = string.Join(detail.AnyPreviousIsEnough ? " or " : ", ", blockers.Select(b => b.Name));
            advice =
                $"“{detail.Quest.Name}” is not available yet. Finish prerequisite quest(s): {names}.";
        }
        else
            advice =
                $"“{detail.Quest.Name}” is not complete and not on the journal. " +
                "It may need level, job, GC, or a location unlock — check the wiki for pickup requirements.";

        return new QuestGateSnapshot(detail, advice, blockers);
    }

    // ── helpers ───────────────────────────────────────────────────────────

    /// <summary>For a quest in the journal, which the sheet may not know yet.</summary>
    private QuestStatusDto BuildStatus(ushort shortId, byte sequence)
    {
        if (!TryResolveQuest(shortId, out var row, out _))
        {
            return new QuestStatusDto(
                shortId | 0x10000u,
                shortId,
                $"Quest #{shortId}",
                QuestManager.IsQuestComplete(shortId),
                true,
                sequence,
                null,
                null,
                false);
        }

        return BuildStatusFromRow(row, shortId, sequence);
    }

    private QuestStatusDto BuildStatusFromRow(Quest row, ushort shortId, byte sequence)
    {
        var complete = QuestManager.IsQuestComplete(shortId);
        var accepted = false;
        unsafe
        {
            var qm = QuestManager.Instance();
            if (qm is not null)
                accepted = qm->IsQuestAccepted(shortId);
        }

        accepted |= sequence > 0;

        ushort level = 0;
        try
        {
            if (row.ClassJobLevel.Count > 0)
                level = row.ClassJobLevel[0];
        }
        catch { /* ignore */ }

        string? expansion = null;
        try
        {
            if (row.Expansion.IsValid)
                expansion = row.Expansion.Value.Name.ToString();
        }
        catch { /* ignore */ }

        var isMsq = false;
        try
        {
            if (row.JournalGenre.RowId != 0 && row.JournalGenre.IsValid)
                isMsq = row.JournalGenre.Value.Icon == MsqIcon;
        }
        catch { /* ignore */ }

        return new QuestStatusDto(
            row.RowId,
            shortId,
            row.Name.ToString(),
            complete,
            accepted,
            sequence,
            level == 0 ? null : level,
            expansion,
            isMsq,
            accepted && !complete ? QuestPlaces.Find(dataManager.GameData, zones, row.RowId, sequence) : null);
    }

    private bool TryResolveQuest(uint idOrRow, out Quest row, out ushort shortId)
    {
        row = default;
        shortId = ToShortId(idOrRow);
        var sheet = dataManager.GetExcelSheet<Quest>();

        return (idOrRow >= 0x10000 && sheet.TryGetRow(idOrRow, out row))
               || sheet.TryGetRow(shortId | 0x10000u, out row)
               || sheet.TryGetRow(idOrRow, out row)
               || sheet.TryGetRow(shortId, out row);
    }

    private static ushort ToShortId(uint idOrRow) => (ushort)(idOrRow & 0xFFFF);
}

// ── DTOs ──────────────────────────────────────────────────────────────────

public sealed record QuestStatusDto(
    uint RowId,
    ushort QuestId,
    string Name,
    bool Complete,
    bool Accepted,
    byte Sequence,
    ushort? Level,
    string? Expansion,
    bool IsMsq,
    QuestPlace? Next = null);

public sealed record QuestJournalSnapshot(IReadOnlyList<QuestStatusDto> Quests, int Count);

public sealed record QuestSearchSnapshot(
    string Query,
    bool AcceptedOnly,
    IReadOnlyList<QuestStatusDto> Quests);

public sealed record QuestRefDto(uint RowId, ushort QuestId, string Name, bool Complete);

public sealed record QuestDetailSnapshot(
    QuestStatusDto Quest,
    IReadOnlyList<QuestRefDto> Previous,
    string? JournalGenre,
    bool IsMsq,
    bool AnyPreviousIsEnough);

public sealed record MsqSnapshot(
    QuestStatusDto? Current,
    QuestStatusDto? LastCompletedHint,
    string? Expansion,
    int CompletedInExpansion,
    int TotalInExpansion);

public sealed record QuestGateSnapshot(
    QuestDetailSnapshot? Detail,
    string Advice,
    IReadOnlyList<QuestRefDto> Blockers);
