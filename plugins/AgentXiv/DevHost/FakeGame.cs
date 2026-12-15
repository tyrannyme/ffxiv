using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;

namespace AgentXiv.DevHost;

/// <summary>Stands in for the running game, with a made-up character in a made-up party.</summary>
public sealed class FakeGame(GameFiles files) : ILiveGame
{
    /// <summary>The duty the character is in, by its ContentFinderCondition number. 0 for none.</summary>
    public uint Duty { get; set; }

    public IReadOnlyList<Tool> Tools { get; } =
    [
        new Tool("game", "ingame_get_player", "The player's character.", Schema.Object(), (_, _) => Task.FromResult<ToolResult>(
            """{"text":"Mossy Quill (WAR 100) on Exampleworld. HP 250000/250000, MP 10000/10000.","source":"player","freshness":"live · last revalidated just now","facts":{"name":"Mossy Quill"}}""")),
        new Tool("game", "ingame_screenshot", "Takes a picture of the game.", Schema.Object(), (_, _) => Task.FromResult(
            new ToolResult("""{"text":"A picture of the game, 1024×576.","source":"screenshot"}""", files.GetDutyPicture(1), "image/png"))),
    ];

    public Task<JsonObject?> GetRaidModeAsync(CancellationToken ct) => Task.FromResult<JsonObject?>(new JsonObject
    {
        ["session"] = new JsonObject { ["loggedIn"] = true, ["territory"] = "Limsa Lominsa Lower Decks", ["territoryId"] = 129 },
        ["player"] = new JsonObject { ["loaded"] = true, ["name"] = "Mossy Quill", ["job"] = "WAR", ["level"] = 100, ["homeWorld"] = "Exampleworld" },
        ["duty"] = new JsonObject { ["inDuty"] = Duty > 0, ["cfcId"] = Duty },
        ["targets"] = new JsonObject(),
    });

    public Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<JsonObject?>(new JsonObject
    {
        ["duties"] = new JsonArray([.. duties.Select(id => new JsonObject { ["id"] = id, ["unlocked"] = true, ["completed"] = id % 2 == 0 })]),
    });
}
