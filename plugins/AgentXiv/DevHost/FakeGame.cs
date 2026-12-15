using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;

namespace AgentXiv.DevHost;

/// <summary>Stands in for the running game, with a made-up character in a made-up party.</summary>
/// <param name="files">The game's files.</param>
/// <param name="duty">The ContentFinderCondition number of a duty that the character runs alone, or 0 for none.</param>
public sealed class FakeGame(GameFiles files, uint duty = 0) : ILiveGame
{
    private static readonly TimeSpan StepTime = TimeSpan.FromSeconds(12);
    private readonly Stopwatch run = Stopwatch.StartNew();
    private readonly string runId = Guid.NewGuid().ToString();

    public IReadOnlyList<Tool> Tools { get; } =
    [
        new Tool("game", "ingame_get_player", "The player's character.", Schema.Object(), (_, _) => Task.FromResult<ToolResult>(
            """{"text":"Mossy Quill (WAR 100) on Exampleworld. HP 250000/250000, MP 10000/10000.","source":"player","freshness":"live · last revalidated just now","facts":{"name":"Mossy Quill"}}""")),
        new Tool("game", "ingame_screenshot", "Takes a picture of the game.", Schema.Object(), (_, _) => Task.FromResult(
            new ToolResult("""{"text":"A picture of the game, 1024×576.","source":"screenshot"}""", files.GetDutyPicture(1), "image/png"))),
    ];

    public Task<JsonObject?> GetRaidModeAsync(CancellationToken ct) => Task.FromResult<JsonObject?>(new JsonObject
    {
        ["player"] = new JsonObject { ["contentId"] = "1", ["job"] = "WAR", ["level"] = 100 },
        ["duty"] = duty == 0 ? new JsonObject { ["inDuty"] = false } : DescribeRun(),
        ["targets"] = new JsonObject { ["hard"] = duty == 0 ? null : DescribeTarget() },
    });

    /// <summary>The character has cleared half of the duties.</summary>
    public Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<JsonObject?>(new JsonObject
    {
        ["duties"] = new JsonArray([.. duties.Select(id => new JsonObject { ["contentFinderConditionId"] = id, ["unlocked"] = true, ["completed"] = id % 2 == 0 })]),
    });

    /// <summary>The bosses of the duty in its guide. Boss 1 after one step, boss 2 after two, and cleared after the last.</summary>
    private JsonObject[] Bosses => [.. new RaidGuides().Find(duty)!["sections"]!.AsArray().Where(section => (string)section!["kind"]! == "boss").Select(section => section!.AsObject())];
    private int Step => (int)(run.Elapsed / StepTime);

    private JsonObject DescribeRun()
    {
        var bosses = Bosses;
        return new JsonObject
        {
            ["inDuty"] = true,
            ["contentFinderConditionId"] = duty,
            ["name"] = "The duty",
            ["started"] = true,
            ["runId"] = runId,
            ["completed"] = Step > bosses.Length,
            ["timeRemainingSeconds"] = 5400 - run.Elapsed.TotalSeconds,
            ["objectives"] = new JsonArray([.. bosses.Select((boss, index) => new JsonObject
            {
                ["text"] = $"Defeat {boss["name"]}",
                ["current"] = Step > index + 1 ? 1 : 0,
                ["required"] = 1,
                ["completed"] = Step > index + 1,
            })]),
        };
    }

    private JsonObject? DescribeTarget()
    {
        var bosses = Bosses;
        return Step < 1 || Step > bosses.Length ? null : new JsonObject
        {
            ["name"] = bosses[Step - 1]["watch"]?["enterWhen"]?[0]?["names"]?[0]?.DeepClone() ?? bosses[Step - 1]["name"]!.DeepClone(),
            ["nameId"] = null,
            ["castActionId"] = null,
        };
    }
}
