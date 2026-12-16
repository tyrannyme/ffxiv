using System;
using System.Globalization;
using System.Linq;
using System.Threading.Channels;
using System.Threading.Tasks;
using AgentXiv.Game.Events;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Game.ClientState.Objects.Enums;
using Dalamud.Game.ClientState.Objects.Types;
using Dalamud.Game.DutyState;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using Lumina.Excel;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Diary;

/// <summary>Shows the running game to the <see cref="DiaryWriter"/>. The game never waits for the disk: that happens on another thread, one thing after the other.</summary>
internal sealed class DiaryKeeper : IDisposable
{
    private static readonly TimeSpan Every = TimeSpan.FromSeconds(1);

    /// <summary>The game fills in levels and unlocks over the first seconds after a login.</summary>
    private static readonly TimeSpan LoginTime = TimeSpan.FromSeconds(10);

    private readonly DiaryWriter writer;
    private readonly State.GameStateService state;
    private readonly GameEventWatcher events;
    private readonly IClientState client;
    private readonly IPlayerState player;
    private readonly ICondition condition;
    private readonly ITargetManager targets;
    private readonly IDutyState duties;
    private readonly IUnlockState unlocks;
    private readonly IFramework framework;
    private readonly IPluginLog log;
    private readonly Lazy<ClassJob[]> jobs;
    private readonly Channel<System.Action> waiting = Channel.CreateUnbounded<System.Action>();
    private readonly Task writing;
    private DateTimeOffset next;
    private DateTimeOffset settled = DateTimeOffset.MaxValue;

    public DiaryKeeper(
        DiaryStore store, State.GameStateService state, GameEventWatcher events, IClientState client, IPlayerState player, IDataManager data, ICondition condition, ITargetManager targets,
        IDutyState duties, IUnlockState unlocks, IFramework framework, IPluginLog log)
    {
        writer = new DiaryWriter(store);
        (this.state, this.events, this.client, this.player, this.condition, this.targets) = (state, events, client, player, condition, targets);
        (this.duties, this.unlocks, this.framework, this.log) = (duties, unlocks, framework, log);
        jobs = new(() => [.. data.GetExcelSheet<ClassJob>().Where(job => job.RowId > 0 && job.ExpArrayIndex >= 0)]);
        writing = Task.Run(WriteAsync);
        duties.DutyWiped += OnWiped;
        duties.DutyCompleted += OnCompleted;
        events.QuestCompleted += OnQuest;
        unlocks.Unlock += OnUnlock;
        framework.Update += OnUpdate;
    }

    public void Dispose()
    {
        framework.Update -= OnUpdate;
        unlocks.Unlock -= OnUnlock;
        events.QuestCompleted -= OnQuest;
        duties.DutyCompleted -= OnCompleted;
        duties.DutyWiped -= OnWiped;
        Do(writer.Close);
        waiting.Writer.Complete();
        writing.Wait(TimeSpan.FromSeconds(5));
    }

    private void OnUpdate(IFramework _)
    {
        var now = DateTimeOffset.UtcNow;
        if (now < next)
            return;
        next = now + Every;
        if (!client.IsLoggedIn || !player.IsLoaded)
            settled = DateTimeOffset.MaxValue;
        else if (settled == DateTimeOffset.MaxValue)
            settled = now + LoginTime;
        // Between two zones the character is gone for a moment, and it is still the same evening.
        if (!client.IsLoggedIn)
            Do(() => writer.Look(null, now));
        else if (now >= settled)
            Look(now);
    }

    private void Look(DateTimeOffset now)
    {
        try
        {
            var glance = Read();
            Do(() => writer.Look(glance, now));
        }
        catch (Exception error)
        {
            log.Debug(error, "The diary missed a moment");
        }
    }

    private Glance Read()
    {
        var enemy = targets.Target as IBattleNpc;
        return new Glance(
            player.ContentId.ToString(CultureInfo.InvariantCulture),
            player.CharacterName,
            // A class and its job share a level. The one they play is the one they know it by, and otherwise it is the job.
            jobs.Value.GroupBy(job => (int)job.ExpArrayIndex).ToDictionary(same => same.Key, same =>
            {
                var job = same.OrderBy(one => one.RowId == player.ClassJob.RowId ? 0 : 1).ThenBy(one => one.JobIndex > 0 ? 0 : 1).First();
                return (job.RowId, (int)player.GetClassJobLevel(job));
            }),
            player.ClassJob.RowId,
            ReadGil(),
            client.TerritoryType,
            state.GetDuty().ContentFinderConditionId,
            condition[ConditionFlag.InCombat],
            enemy is { BattleNpcKind: BattleNpcSubKind.Combatant } ? enemy.Name.TextValue : null,
            enemy?.MaxHp ?? 0);
    }

    private static unsafe long ReadGil() => InventoryManager.Instance()->GetGil();

    private void OnWiped(IDutyStateEventArgs _) => Do(writer.Wipe);

    private void OnCompleted(IDutyStateEventArgs args)
    {
        var duty = args.ContentFinderCondition.RowId;
        Do(() => writer.Clear(duty));
    }

    private void OnQuest(uint quest) => Note(EntryKind.Quest, quest);

    private void OnUnlock(RowRef thing)
    {
        EntryKind? kind = thing.Is<Mount>() ? EntryKind.Mount : thing.Is<Companion>() ? EntryKind.Minion : thing.Is<Ornament>() ? EntryKind.Accessory : thing.Is<Emote>() ? EntryKind.Emote : null;
        if (kind is { } known)
            Note(known, thing.RowId);
    }

    private void Note(EntryKind kind, uint what)
    {
        var now = DateTimeOffset.UtcNow;
        if (now >= settled)
            Do(() => writer.Note(kind, what, now));
    }

    private void Do(System.Action write) => waiting.Writer.TryWrite(write);

    private async Task WriteAsync()
    {
        await foreach (var write in waiting.Reader.ReadAllAsync().ConfigureAwait(false))
        {
            try
            {
                write();
            }
            catch (Exception error)
            {
                log.Warning(error, "The diary could not be written");
            }
        }
    }
}
