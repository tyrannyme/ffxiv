using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.Game.UI;
using Lumina.Excel.Sheets;
using InstanceContent = FFXIVClientStructs.FFXIV.Client.Game.UI.InstanceContent;
using NativeChallengeLog = FFXIVClientStructs.FFXIV.Client.Game.UI.ContentsNote;

namespace AgentXiv.Game.State;

/// <summary>
/// Reads what the player has left today and this week. It only looks: the game asks the server for some of this when
/// the player opens a window, and nothing here does that for them. Must be used on the framework thread.
/// </summary>
internal sealed unsafe class OpenTasksReader(IPlayerState player, IDataManager data, TimersReader timers, IPluginLog log)
{
    public OpenTasks Read() => new()
    {
        Roulettes = Try(ReadRoulettes),
        AlliedQuests = Try<int?>(() => QuestManager.Instance() is var quests && HasAlliedSociety(quests) ? (int)quests->GetBeastTribeAllowance() : null),
        Leves = Try(() => (int?)QuestManager.Instance()->NumLeveAllowances),
        NextMap = Try(() => ToTime(UIState.Instance()->NextMapAllowanceTimestamp)),
        CustomDeliveries = Try<int?>(() => SatisfactionSupplyManager.Instance() is var supply && supply->SatisfactionRanks.ContainsAnyExcept((byte)0) ? supply->GetRemainingAllowances() : null),
        Tomestones = Try<(int, int)?>(() => InventoryManager.GetLimitedTomestoneWeeklyLimit() is > 0 and var cap ? (InventoryManager.Instance()->GetWeeklyAcquiredTomestoneCount(), cap) : null),
        HasJournal = Try(() => (bool?)PlayerState.Instance()->HasWeeklyBingoJournal),
        Journal = Try(ReadJournal),
        Bills = Try(ReadBills),
        Enclave = Try<(int, int)?>(() => DomanEnclaveManager.Instance() is var enclave && enclave->IsLoaded && enclave->State.Allowance > 0 ? (enclave->State.Donated, enclave->State.Allowance) : null),
        Challenges = Try(ReadChallenges),
        Retainers = Try(ReadRetainers),
        Voyages = Try(() => (IReadOnlyList<OpenTasks.Errand>?)ReadVoyages() ?? timers.ReadVoyages()),
        IsInWorkshop = Try(() => HousingManager.Instance()->WorkshopTerritory is not null),
        Squadron = Try(ReadSquadron),
        HasCarnivale = Try(() => QuestManager.IsQuestComplete(CarnivaleQuest)),
        Carnivale = Try(timers.ReadCarnivale),
        Lottery = Try(timers.ReadLottery),
    };

    // What the Timers window asks before it shows the line. One quest for each Grand Company.
    private static readonly ushort[] SquadronQuests = [2389, 2390, 2391];
    private const ushort CarnivaleQuest = 3198;

    private static OpenTasks.Squad? ReadSquadron()
    {
        if (!SquadronQuests.Any(quest => QuestManager.IsQuestComplete(quest)))
            return null;
        var state = PlayerState.Instance();
        return new(
            state->ActiveGcArmyExpedition == 0 ? null : ToTime(state->SquadronMissionCompletionTimestamp),
            state->ActiveGcArmyTraining == 0 ? null : ToTime(state->SquadronTrainingCompletionTimestamp));
    }

    private static bool HasAlliedSociety(QuestManager* quests)
    {
        foreach (var society in quests->BeastReputation)
        {
            if (society.Rank > 0)
                return true;
        }

        return false;
    }

    private OpenTasks.Roulette[] ReadRoulettes()
    {
        var level = data.GetExcelSheet<ClassJob>().Max(job => player.GetClassJobLevel(job));
        // Chocobo races and Crystalline Conflict are in the same list, but have no daily bonus.
        return [.. data.GetExcelSheet<Lumina.Excel.Sheets.ContentRoulette>()
            .Where(roulette => roulette is { IsInDutyFinder: true, CompletionArrayIndex: >= 0 } && roulette.RequiredLevel <= level)
            // Mentor.
            .Where(roulette => roulette.RowId != 9 || player.IsBattleMentor)
            .OrderBy(roulette => roulette.SortKey)
            .Select(roulette => new OpenTasks.Roulette(
                roulette.Category.ExtractText(), InstanceContent.Instance()->IsRouletteComplete((byte)roulette.RowId)))];
    }

    private static OpenTasks.WondrousTails? ReadJournal()
    {
        var state = PlayerState.Instance();
        if (!state->HasWeeklyBingoJournal || state->IsWeeklyBingoExpired() || ToTime(state->GetWeeklyBingoExpireUnixTimestamp()) is not { } deadline)
            return null;
        var claimable = 0;
        for (var index = 0; index < 16; index++)
        {
            if (state->GetWeeklyBingoTaskStatus(index) == PlayerState.WeeklyBingoTaskStatus.Claimable)
                claimable++;
        }

        return new(state->WeeklyBingoNumPlacedStickers, claimable, (int)state->WeeklyBingoNumSecondChancePoints, deadline);
    }

    /// <summary>
    /// The game keeps the kills of a finished bill, and has the number of the bill on the board next to that of the last
    /// one taken. So it is today's bill when the two are the same.
    /// </summary>
    private OpenTasks.HuntBill[]? ReadBills()
    {
        var hunt = MobHunt.Instance();
        var orders = data.GetSubrowExcelSheet<MobHuntOrder>();
        List<OpenTasks.HuntBill> bills = [];
        foreach (var type in data.GetExcelSheet<MobHuntOrderType>())
        {
            var index = (byte)type.RowId;
            if (index >= MobHunt.MaxMarkIndex || !hunt->IsMarkBillUnlocked(index) || hunt->AvailableMarkId[index] == 0)
                continue;
            var row = orders.GetRowOrDefault(type.OrderStart.RowId + hunt->AvailableMarkId[index] - 1);
            if (row is not { Count: > 0 } marks)
                continue;
            var done = marks.Count(mark => hunt->CurrentKills[index][mark.SubrowId] >= mark.NeededKills);
            var isThisBill = hunt->ObtainedMarkId[index] == hunt->AvailableMarkId[index] && (hunt->IsMarkBillObtained(index) || done == marks.Count);
            bills.Add(new(type.EventItem.Value.Name.ExtractText(), type.Type == 2, isThisBill ? done : null, marks.Count));
        }

        return bills.Count > 0 ? [.. bills] : null;
    }

    private string[]? ReadChallenges()
    {
        var notes = NativeChallengeLog.Instance();
        return notes->State != NativeChallengeLog.ContentsNoteState.Loaded ? null : [.. data.GetExcelSheet<Lumina.Excel.Sheets.ContentsNote>()
            .Where(note => note.RowId > 0 && !note.Name.IsEmpty && !notes->IsContentNoteComplete((int)note.RowId))
            .Select(note => note.Name.ExtractText())];
    }

    private static List<OpenTasks.Errand>? ReadRetainers()
    {
        var manager = RetainerManager.Instance();
        if (!manager->IsReady)
            return null;
        List<OpenTasks.Errand> retainers = [];
        foreach (ref readonly var retainer in manager->Retainers)
        {
            if (retainer.RetainerId != 0 && retainer.Available)
                retainers.Add(new(retainer.NameString, retainer.VentureId == 0 ? null : ToTime(retainer.VentureComplete)));
        }

        return retainers;
    }

    private static List<OpenTasks.Errand>? ReadVoyages()
    {
        var housing = HousingManager.Instance();
        if (housing is null || housing->WorkshopTerritory is null)
            return null;
        List<OpenTasks.Errand> vessels = [];
        foreach (ref readonly var airship in housing->WorkshopTerritory->Airship.Data)
            Add(airship.NameString, airship.ReturnTime);
        foreach (ref readonly var submersible in housing->WorkshopTerritory->Submersible.Data)
            Add(submersible.NameString, submersible.ReturnTime);
        return vessels;

        void Add(string name, uint back)
        {
            if (name.Length > 0)
                vessels.Add(new(name, ToTime(back)));
        }
    }

    private static DateTimeOffset? ToTime(long seconds) => seconds > 0 ? DateTimeOffset.FromUnixTimeSeconds(seconds) : null;

    /// <summary>A patch can move one of these in the game's memory without the rest, and then only that one is unknown.</summary>
    private T? Try<T>(Func<T?> read)
    {
        try
        {
            return read();
        }
        catch (Exception error)
        {
            log.Debug(error, "Reading what is left failed");
            return default;
        }
    }
}
