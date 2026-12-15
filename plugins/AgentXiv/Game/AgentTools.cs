using System.Collections.Generic;
using System.Net.Http;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>
/// Everything the model can do, and there is no other way to add a tool. It decides nothing on the player's computer:
/// no tool runs a program, and none takes a path, a file name, an address or a command. Tests/approved-tools.txt has to match.
/// </summary>
public static class AgentTools
{
    public static IReadOnlyList<Tool> Create(GameFiles files, RaidGuides guides, HttpClient http, ILiveGame? game) =>
        [.. files.CreateTools(), .. new ItemTools(files, http).Create(), .. guides.CreateTools(), .. game?.Tools ?? []];
}
