using System.Collections.Generic;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Duties;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using AgentXiv.Game.Parties;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game;

/// <summary>The running game, as the rest of Agent XIV sees it. The dev host has a made-up one.</summary>
public interface ILiveGame
{
    /// <summary>What the agent can read and do in the game.</summary>
    IReadOnlyList<Tool> Tools { get; }

    /// <summary>Moves what the character carries, and puts it back. Null when there are no bags.</summary>
    Organizer? Organizer { get; }

    /// <summary>The session, player, duty, targets and weather of one frame, or null when no character is in the world.</summary>
    Task<JsonObject?> GetRaidModeAsync(CancellationToken ct);

    /// <summary>What the player has left today and this week, or null when no character is in the world.</summary>
    Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct);

    /// <summary>
    /// For the teleport button in an answer: the name of an aetheryte, its cost in gil, and why the game doesn't allow it
    /// when it doesn't. With go, the player pressed it, and the cast starts. Null when no character is in the world or no aetheryte has this number.
    /// </summary>
    Task<JsonObject?> TeleportAsync(uint aetheryte, bool go, CancellationToken ct);

    /// <summary>The player's job and gear, and how many they have of these items. Null when no character is in the world.</summary>
    Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct);

    /// <summary>What the player can craft with, or null when no character is in the world.</summary>
    Task<Workshop?> GetWorkshopAsync(CancellationToken ct);

    /// <summary>How far the player is with these quests and duties, by ContentFinderCondition number. Null when no character is in the world.</summary>
    Task<Journey?> GetJourneyAsync(IReadOnlyList<uint> quests, IReadOnlyList<uint> duties, CancellationToken ct);

    /// <summary>The parties for a duty that the player saw in Party Finder. Null when no character is in the world.</summary>
    /// <param name="duty">Its ContentFinderCondition number.</param>
    Task<PartySearch?> GetPartiesAsync(uint duty, CancellationToken ct);

    /// <summary>Puts the flag on the map where the player pressed for it, and shows the map. Answers with a problem, or null when it's there.</summary>
    Task<string?> SetFlagAsync(string zone, float x, float y, CancellationToken ct);

    /// <summary>Shows clothes on the character in the game's fitting window, because the player pressed for it. Answers with a problem, or null when they're there.</summary>
    Task<string?> TryOnAsync(IReadOnlyList<OutfitPiece> pieces, CancellationToken ct);

    /// <summary>Puts clothes on the glamour plate that is open, because the player pressed for it. Saving it is up to them.</summary>
    Task<PlateResult> FillPlateAsync(IReadOnlyList<PlatePiece> pieces, CancellationToken ct);

    /// <summary>The Duty Finder now: the queue, its settings, and whether the player can join one. Null when no character is in the world.</summary>
    Task<FinderState?> GetDutyFinderAsync(CancellationToken ct);

    /// <summary>Joins the queue, because the player pressed for it. Answers with a problem, or null when they're in it. Accepting the duty is up to them.</summary>
    Task<string?> JoinQueueAsync(QueuePick pick, CancellationToken ct);

    /// <summary>Leaves the queue, because the player pressed for it. Answers with a problem or null.</summary>
    Task<string?> LeaveQueueAsync(CancellationToken ct);

    /// <summary>Opens the game's Duty Finder there, because the player pressed for it. Answers with a problem or null.</summary>
    Task<string?> OpenDutyFinderAsync(QueuePick pick, CancellationToken ct);

    /// <summary>What only the running game knows about goals. Null when no character is in the world.</summary>
    Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct);

    /// <summary>Which achievements are nearly complete, and which of these are complete. Null when no character is in the world.</summary>
    Task<AchievementsNow?> GetAchievementsAsync(IReadOnlyList<uint> asked, CancellationToken ct);

    /// <summary>How far these achievements are. The game's server is asked for one after the other, so give only a few. One that it doesn't answer for is missing.</summary>
    Task<IReadOnlyDictionary<uint, (long Have, long Need)>> GetAchievementProgressAsync(IReadOnlyList<uint> asked, CancellationToken ct);

    /// <summary>Whether the character has unlocked and cleared these duties, by ContentFinderCondition number.</summary>
    Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct);
}
