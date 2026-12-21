using System;
using System.Collections.Generic;
using System.Net.Http;
using AgentXiv.ChatGpt;
using AgentXiv.Chats;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Diary;
using AgentXiv.Game.Duties;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using AgentXiv.Game.Reminders;
using AgentXiv.Game.Rotations;
using AgentXiv.Game.Story;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game;

/// <summary>
/// Everything the model can do, and there is no other way to add a tool. It decides nothing on the player's computer:
/// no tool runs a program, and none takes a path, a file name, an address or a command. Tests/approved-tools.txt has to match.
/// </summary>
public static class AgentTools
{
    public static IReadOnlyList<Tool> Create(GameFiles files, RaidGuides guides, HttpClient http, ItemCards cards, CraftTools crafts, DiaryBook diary, UnlockTools unlocks, StoryTools story, GoalBook goals, ReminderBook reminders, ClosestFinder closest, RotationTools rotations, PlayerClock clock, ILiveGame? game, AgentName name) =>
        [.. QuestionTool.Create(), name.CreateTool(), .. files.CreateTools(), .. new ItemTools(files, http).Create(), .. new GearTool(files, http, game).Create(), .. new UpgradeTool(files, http, cards, game).Create(), .. crafts.Create(), diary.CreateTool(), .. unlocks.Create(), .. story.Create(), .. goals.Create(), .. reminders.Create(), .. closest.Create(), .. rotations.Create(), .. new NewsTool(http, clock).Create(),
            .. new TimeTools(files, clock, game).Create(), .. new DutyCards(files, game).Create(), .. guides.CreateTools(), .. game?.Tools ?? [],
            .. game?.Organizer is { } organizer ? [.. new InventoryTools(organizer, new GearSheets(files, http)).Create(), .. new StylistTools(files, organizer).Create()] : Array.Empty<Tool>()];
}
