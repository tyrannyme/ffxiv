using System.Collections.Generic;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>The running game, as the rest of Agent XIV sees it. The dev host has a made-up one.</summary>
public interface ILiveGame
{
    /// <summary>What the agent can read and do in the game.</summary>
    IReadOnlyList<Tool> Tools { get; }

    /// <summary>The session, player, duty, targets and weather of one frame, or null when no character is in the world.</summary>
    Task<JsonObject?> GetRaidModeAsync(CancellationToken ct);

    /// <summary>What the player has left today and this week, or null when no character is in the world.</summary>
    Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct);

    /// <summary>Whether the character has unlocked and cleared these duties, by ContentFinderCondition number.</summary>
    Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct);
}
