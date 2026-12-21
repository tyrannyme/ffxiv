using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Actions;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Diary;
using AgentXiv.Game.Duties;
using AgentXiv.Game.Events;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using AgentXiv.Game.Parties;
using AgentXiv.Game.State;
using AgentXiv.Game.Unlocks;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

/// <summary>Reads and drives the running game. Everything that touches the game runs on its framework thread.</summary>
public sealed class LiveGame : ILiveGame, IDisposable
{
    /// <summary>A loading screen can hold the game up for a long time, and an answer shouldn't wait for it.</summary>
    private static readonly TimeSpan GameTimeout = TimeSpan.FromSeconds(5);

    /// <summary>Between two zones there is no character for a moment.</summary>
    private static readonly TimeSpan ZoningTimeout = TimeSpan.FromSeconds(20);

    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.CamelCase) },
    };

    private readonly IFramework framework;
    private readonly IClientState clientState;
    private readonly IPlayerState playerState;
    private readonly IDataManager data;
    private readonly RunRecorder? recorder;
    private readonly DiaryKeeper diary;
    private readonly TimersReader timers;
    private readonly OpenTasksReader openTasks;
    private readonly WorkshopReader workshop;
    private readonly JourneyReader journey;
    private readonly TeleportService teleport;
    private readonly FittingRoom fittingRoom;
    private readonly DutyFinder dutyFinder;
    private readonly Lazy<DutyRoulette[]> roulettes;
    private readonly StandingsReader standings;
    private readonly AchievementReader achievements = new();
    private readonly SemaphoreSlim askingServer = new(1);
    private readonly LiveBags bags;
    private readonly ArmoireKeeper armoire;
    private volatile bool disposed;

    public LiveGame(
        IDalamudPluginInterface pluginInterface,
        IClientState clientState,
        IPlayerState playerState,
        IDataManager data,
        IObjectTable objects,
        ICondition condition,
        ITargetManager targets,
        IPartyList party,
        IBuddyList buddies,
        IDutyState duty,
        IFateTable fates,
        IGameInventory inventory,
        IAetheryteList aetherytes,
        IUnlockState unlocks,
        IChatGui chat,
        IToastGui toasts,
        IMarketBoard marketBoard,
        IGameGui gui,
        IPartyFinderGui partyFinder,
        IFramework framework,
        IAddonLifecycle addons,
        ITextureProvider textures,
        ITextureReadbackProvider readback,
        IGameConfig config,
        ISigScanner scanner,
        IPluginLog log)
    {
        this.framework = framework;
        this.clientState = clientState;
        this.playerState = playerState;
        this.data = data;
        teleport = new TeleportService(aetherytes, condition, data);
        fittingRoom = new FittingRoom(condition);
        dutyFinder = new DutyFinder(condition, party, playerState);
        roulettes = new(() => DutyRoulette.ReadAll(data.GameData));
        standings = new StandingsReader(playerState, unlocks, data);
        timers = new TimersReader(clientState, data, scanner, log);
        openTasks = new OpenTasksReader(playerState, data, roulettes, timers, log);
        workshop = new WorkshopReader(playerState, unlocks, data);
        journey = new JourneyReader(clientState, playerState, data);
        State = new GameStateService(
            clientState, playerState, data, objects, condition, targets, party, buddies, duty, fates, inventory, aetherytes, unlocks, chat, gui, addons, log);
        PartyFinder = new PartyFinder(partyFinder, data, log, () => State.Freshness.MarkRevalidated(FreshnessKeys.PartyFinder, "listing"));
        clientState.Logout += OnLogout;
        Events = new GameEventLog(
            pluginInterface.ConfigDirectory.FullName, log, onAppend: () => State.Freshness.MarkRevalidated(FreshnessKeys.Events, "game_event"));
        Watcher = new GameEventWatcher(
            Events, State, clientState, data, objects, condition, targets, buddies, duty, inventory, marketBoard, chat, toasts, framework, addons, log);
        diary = new DiaryKeeper(new DiaryStore(pluginInterface.ConfigDirectory.FullName), State, Watcher, clientState, playerState, data, condition, targets, duty, unlocks, framework, log);
        if (Variant.IsDev)
            recorder = new RunRecorder(System.IO.Path.Combine(pluginInterface.ConfigDirectory.FullName, "raid-runs"), State, framework, log);
        Zones = new Zones(() => data.GameData);
        Actions = new PlayerActionService(State, Zones, objects, targets, data, clientState, condition, unlocks, log, Watcher);
        Quests = new QuestService(data, Zones, log);
        Camera = new Camera(textures, readback, framework);
        var kinds = new ItemKinds(() => data.GameData);
        var armoires = new ArmoireStore(pluginInterface.ConfigDirectory.FullName, error => log.Warning(error, "The armoire couldn't be saved or read"));
        armoire = new ArmoireKeeper(armoires, playerState, data, framework);
        bags = new LiveBags(this, kinds, playerState, condition, config, data, armoires);
        Organizer = new Organizer(
            bags, new ItemNotes(pluginInterface.ConfigDirectory.FullName),
            new ChangeStore(pluginInterface.ConfigDirectory.FullName, kinds.Find, kinds.FindJob, error => log.Warning(error, "A change of the bags couldn't be saved or read")));
        Tools = new GameTools(this).Create();
    }

    public IReadOnlyList<Tool> Tools { get; }

    public Organizer? Organizer { get; }

    internal GameStateService State { get; }
    internal PartyFinder PartyFinder { get; }
    internal GameEventLog Events { get; }
    internal GameEventWatcher Watcher { get; }
    internal Zones Zones { get; }
    internal PlayerActionService Actions { get; }
    internal QuestService Quests { get; }
    internal Camera Camera { get; }

    /// <summary>Runs on the framework thread, as plugins are unloaded there.</summary>
    public void Dispose()
    {
        disposed = true;
        timers.Dispose();
        recorder?.Dispose();
        diary.Dispose();
        armoire.Dispose();
        Camera.Dispose();
        Watcher.Dispose();
        Events.Dispose();
        clientState.Logout -= OnLogout;
        PartyFinder.Dispose();
        askingServer.Dispose();
        State.Dispose();
    }

    /// <summary>The next character may be on another data center.</summary>
    private void OnLogout(int type, int code)
    {
        PartyFinder.Clear();
        achievements.Forget();
    }

    /// <summary>Answers a tool: the text for the model, and the IDs and numbers for what it does next.</summary>
    internal async Task<ToolResult> AnswerAsync<T>(string source, Func<T> read, Func<T, (string Text, object? Facts)> format, CancellationToken ct)
    {
        if (!await WaitForCharacterAsync(ct).ConfigureAwait(false))
            return NoCharacter;
        return await RunAsync(
            () =>
            {
                var snapshot = read();
                State.Freshness.TouchLiveRead(source);
                var (text, facts) = format(snapshot);
                return Write(text, source, AgentFormat.FormatFreshness(State.Freshness.GetMeta(source)), facts);
            },
            ct).ConfigureAwait(false);
    }

    internal static ToolResult NoCharacter { get; } =
        "No character is in the world. They're at the title screen, picking a character or still loading.";

    internal static string Write(string text, string source, string? freshness, object? facts) =>
        JsonSerializer.Serialize(new { text, source, freshness, facts }, Json);

    /// <summary>False at the title screen and at character selection.</summary>
    internal async Task<bool> WaitForCharacterAsync(CancellationToken ct)
    {
        var end = DateTime.UtcNow + ZoningTimeout;
        while (true)
        {
            var (loggedIn, loaded) = await RunAsync(() => (clientState.IsLoggedIn, playerState.IsLoaded), ct).ConfigureAwait(false);
            if (loaded || !loggedIn || DateTime.UtcNow > end)
                return loaded;
            await Task.Delay(500, ct).ConfigureAwait(false);
        }
    }

    /// <summary>
    /// Runs something on the framework thread. A call that was given up on never runs later, because the model
    /// was told that it didn't happen.
    /// </summary>
    internal async Task<T> RunAsync<T>(Func<T> read, CancellationToken ct)
    {
        var claimed = 0;
        var running = framework.RunOnFrameworkThread(() =>
        {
            if (Interlocked.Exchange(ref claimed, 1) != 0 || disposed)
                throw new OperationCanceledException();
            return read();
        });
        var finished = await Task.WhenAny(running, Task.Delay(GameTimeout, ct)).ConfigureAwait(false);
        if (finished != running && Interlocked.Exchange(ref claimed, 1) == 0)
        {
            _ = running.ContinueWith(static task => _ = task.Exception, TaskScheduler.Default);
            ct.ThrowIfCancellationRequested();
            throw new TimeoutException("The game didn't answer. It may be loading.");
        }

        return await running.ConfigureAwait(false);
    }

    public Task<JsonObject?> GetRaidModeAsync(CancellationToken ct) => RunAsync(
        () =>
        {
            if (!playerState.IsLoaded)
                return null;
            recorder?.PageAsked();
            return JsonSerializer.SerializeToNode(
                new
                {
                    session = AgentFormat.Session(State.GetSession()).Facts,
                    player = AgentFormat.Player(State.GetPlayer()).Facts,
                    duty = AgentFormat.Duty(State.GetDuty()).Facts,
                    targets = AgentFormat.Targets(State.GetTargets()).Facts,
                    casts = State.GetEnemyCasts(),
                    itemLevel = State.GetEquipment() is { AverageItemLevel: > 0 } equipment ? equipment.AverageItemLevel : (short?)null,
                    environment = AgentFormat.Environment(State.GetEnvironment()).Facts,
                },
                Json) as JsonObject;
        },
        ct);

    public Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct) => RunAsync(
        () => playerState.IsLoaded ? openTasks.Read() with { NearlyFull = [.. State.GetCurrency().NearlyFull.Select(AgentFormat.DescribeFull)] } : null, ct);

    public Task<JsonObject?> TeleportAsync(uint aetheryte, bool go, CancellationToken ct) =>
        RunAsync(() => !playerState.IsLoaded ? null : go ? teleport.Teleport(aetheryte) : teleport.Describe(aetheryte), ct);

    public async Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct)
    {
        if (await ReadBelongingsAsync(items, ct).ConfigureAwait(false) is not { } mine)
            return null;
        try
        {
            return mine with { Kept = Kept.From(await bags.ReadAsync(ct).ConfigureAwait(false), await bags.ReadStorageAsync(ct).ConfigureAwait(false)) };
        }
        catch (InvalidOperationException)
        {
            // The rest is still right without it.
            return mine;
        }
    }

    private Task<Belongings?> ReadBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct) => RunAsync(
        () =>
        {
            if (!playerState.IsLoaded)
                return null;
            var player = State.GetPlayer();
            return new Belongings(
                player.ClassJob.Id,
                [.. State.GetEquipment().Slots.Select(slot =>
                {
                    var (stats, materia) = AgentFormat.DescribeMateria(slot);
                    return new WornItem(slot.SlotIndex, slot.ItemName ?? "", slot.ItemLevel, stats, materia);
                })],
                items.ToDictionary(item => item, BelongingsReader.Count),
                player.Level,
                player.CurrentWorld.Name,
                player.Position is { } at ? new Standing(clientState.TerritoryType, clientState.MapId, at.X, at.Z) : null);
        },
        ct);

    public async Task<Workshop?> GetWorkshopAsync(CancellationToken ct) =>
        await RunAsync(() => playerState.IsLoaded ? workshop.Read(State.GetPlayer().CurrentWorld.Name) : null, ct).ConfigureAwait(false) is { } found
            ? found with { OnRetainers = (await bags.ReadStorageAsync(ct).ConfigureAwait(false))?.CountOnRetainers() } : null;

    public Task<Journey?> GetJourneyAsync(IReadOnlyList<uint> quests, IReadOnlyList<uint> duties, CancellationToken ct) =>
        RunAsync(() => playerState.IsLoaded ? journey.Read(quests, State.GetDutyUnlocks(duties), State.GetPlayer(), State.GetEquipment().AverageItemLevel) : null, ct);

    public Task<PartySearch?> GetPartiesAsync(uint duty, CancellationToken ct) => RunAsync(
        () => playerState.IsLoaded ? new PartySearch([.. PartyFinder.Read(DateTimeOffset.UtcNow).Where(party => party.DutyId == duty)], ReadSeeker()) : null, ct);

    /// <summary>On the framework thread.</summary>
    internal PartySeeker ReadSeeker() => new(
        data.GetExcelSheet<ClassJob>().GetRowOrDefault(State.GetPlayer().ClassJob.Id)?.Abbreviation.ToString() ?? "", State.GetEquipment().AverageItemLevel,
        State.GetDutyUnlocks(PartyFinder.Read(DateTimeOffset.UtcNow).Select(party => party.DutyId)).Where(duty => duty.Completed is true).Select(duty => duty.ContentFinderConditionId).ToHashSet());

    public async Task<string?> SetFlagAsync(string zone, float x, float y, CancellationToken ct)
    {
        var result = await RunAsync(() => Actions.SetMapFlagAt(zone, x, y, openMap: true), ct).ConfigureAwait(false);
        return result.Ok ? null : result.Text;
    }

    public Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct) =>
        RunAsync(() => playerState.IsLoaded ? standings.Read(things) : null, ct);

    public Task<AchievementsNow?> GetAchievementsAsync(IReadOnlyList<uint> asked, CancellationToken ct) =>
        RunAsync(() => playerState.IsLoaded ? achievements.Read(asked) : null, ct);

    public async Task<IReadOnlyDictionary<uint, (long Have, long Need)>> GetAchievementProgressAsync(IReadOnlyList<uint> asked, CancellationToken ct)
    {
        var found = new Dictionary<uint, (long, long)>();
        await askingServer.WaitAsync(ct).ConfigureAwait(false);
        try
        {
            foreach (var id in asked)
            {
                var progress = await RunAsync(() => playerState.IsLoaded ? achievements.Find(id) : null, ct).ConfigureAwait(false);
                if (progress is null && await RunAsync(() => playerState.IsLoaded, ct).ConfigureAwait(false))
                {
                    await RunAsync(() => { achievements.Ask(id); return true; }, ct).ConfigureAwait(false);
                    for (var tries = 0; tries < 15 && progress is null; tries++)
                    {
                        await Task.Delay(100, ct).ConfigureAwait(false);
                        progress = await RunAsync(() => achievements.Find(id), ct).ConfigureAwait(false);
                    }
                }

                if (progress is { } known)
                    found[id] = known;
            }
        }
        finally
        {
            askingServer.Release();
        }

        return found;
    }

    public Task<string?> TryOnAsync(IReadOnlyList<OutfitPiece> pieces, CancellationToken ct) =>
        RunAsync(() => playerState.IsLoaded ? fittingRoom.Show(pieces) : "Log in first, then you can see it on your character.", ct);

    public async Task<PlateResult> FillPlateAsync(IReadOnlyList<PlatePiece> pieces, CancellationToken ct)
    {
        var filler = new PlateFiller(pieces, data);
        if (await RunAsync(() => playerState.IsLoaded ? filler.Start() : "Log in first, then open a glamour plate.", ct).ConfigureAwait(false) is { } problem)
            return new(problem, []);
        for (var tries = 0; tries < 40 && !await RunAsync(filler.Continue, ct).ConfigureAwait(false); tries++)
            await Task.Delay(50, ct).ConfigureAwait(false);
        return await RunAsync(filler.Finish, ct).ConfigureAwait(false);
    }

    public Task<FinderState?> GetDutyFinderAsync(CancellationToken ct) =>
        RunAsync(() => playerState.IsLoaded ? dutyFinder.Look(State.GetQueue(), roulettes.Value.Select(roulette => (uint)roulette.Id)) : null, ct);

    public async Task<string?> JoinQueueAsync(QueuePick pick, CancellationToken ct)
    {
        if (await RunAsync(() => playerState.IsLoaded ? dutyFinder.Join(pick) : LoginFirst, ct).ConfigureAwait(false) is { } problem)
            return problem;
        // The server answers within a moment, and can say no. The game then writes the reason in its chat.
        for (var tries = 0; tries < 30; tries++)
        {
            await Task.Delay(100, ct).ConfigureAwait(false);
            if (await RunAsync(State.GetQueue, ct).ConfigureAwait(false) is not { } queue)
                return "The game said no. The reason is in its chat.";
            if (queue.Step != QueueStep.Joining)
                break;
        }

        return null;
    }

    public Task<string?> LeaveQueueAsync(CancellationToken ct) => RunAsync(() => playerState.IsLoaded ? dutyFinder.Leave() : LoginFirst, ct);

    public Task<string?> OpenDutyFinderAsync(QueuePick pick, CancellationToken ct) => RunAsync(() => playerState.IsLoaded ? dutyFinder.Open(pick) : LoginFirst, ct);

    private const string LoginFirst = "Log in first, then this works.";

    public Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct) => RunAsync(
        () => playerState.IsLoaded
            ? JsonSerializer.SerializeToNode(AgentFormat.DutyUnlocks(State.GetDutyUnlocks(duties)).Facts, Json) as JsonObject
            : null,
        ct);
}
