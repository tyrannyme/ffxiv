using System.Collections.Generic;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Duties;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using AgentXiv.Game.Parties;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Tests;

/// <summary>A game in which no character is in the world. A test changes only what it is about.</summary>
internal class QuietGame : ILiveGame
{
    public IReadOnlyList<Tool> Tools => [];

    public Organizer? Organizer { get; init; }

    public virtual Task<JsonObject?> GetRaidModeAsync(CancellationToken ct) => Task.FromResult<JsonObject?>(null);

    public virtual Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct) => Task.FromResult<OpenTasks?>(null);

    public virtual Task<JsonObject?> TeleportAsync(uint aetheryte, bool go, CancellationToken ct) => Task.FromResult<JsonObject?>(null);

    public virtual Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct) => Task.FromResult<Belongings?>(null);

    public virtual Task<Workshop?> GetWorkshopAsync(CancellationToken ct) => Task.FromResult<Workshop?>(null);

    public virtual Task<Journey?> GetJourneyAsync(IReadOnlyList<uint> quests, IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<Journey?>(null);

    public virtual Task<PartySearch?> GetPartiesAsync(uint duty, CancellationToken ct) => Task.FromResult<PartySearch?>(null);

    public virtual Task<string?> SetFlagAsync(string zone, float x, float y, CancellationToken ct) => Task.FromResult<string?>("Not now.");

    public virtual Task<PlateResult> FillPlateAsync(IReadOnlyList<PlatePiece> pieces, CancellationToken ct) => Task.FromResult(new PlateResult("Not now.", []));

    public virtual Task<string?> TryOnAsync(IReadOnlyList<OutfitPiece> pieces, CancellationToken ct) => Task.FromResult<string?>("Not now.");

    public virtual Task<FinderState?> GetDutyFinderAsync(CancellationToken ct) => Task.FromResult<FinderState?>(null);

    public virtual Task<string?> JoinQueueAsync(QueuePick pick, CancellationToken ct) => Task.FromResult<string?>("Not now.");

    public virtual Task<string?> LeaveQueueAsync(CancellationToken ct) => Task.FromResult<string?>("Not now.");

    public virtual Task<string?> OpenDutyFinderAsync(QueuePick pick, CancellationToken ct) => Task.FromResult<string?>("Not now.");

    public virtual Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct) => Task.FromResult<Standings?>(null);

    public virtual Task<AchievementsNow?> GetAchievementsAsync(IReadOnlyList<uint> asked, CancellationToken ct) => Task.FromResult<AchievementsNow?>(null);

    public virtual Task<IReadOnlyDictionary<uint, (long Have, long Need)>> GetAchievementProgressAsync(IReadOnlyList<uint> asked, CancellationToken ct) =>
        Task.FromResult<IReadOnlyDictionary<uint, (long, long)>>(new Dictionary<uint, (long, long)>());

    public virtual Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<JsonObject?>(null);
}
