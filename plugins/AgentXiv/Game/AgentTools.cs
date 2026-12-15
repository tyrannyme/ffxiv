using System.Collections.Generic;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>
/// Everything the model can do, and there is no other way to add a tool. It decides nothing on the player's computer:
/// no tool runs a program, and none takes a path, a file name, an address or a command. Tests/approved-tools.txt has to match.
/// </summary>
public static class AgentTools
{
    public static IReadOnlyList<Tool> Create(GameFiles files, ILiveGame? game) => [.. files.CreateTools(), .. game?.Tools ?? []];
}
