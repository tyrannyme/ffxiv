using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game.Story;

/// <summary>What happened in the main story until now, as the game's own journal tells it. What comes later is never in an answer.</summary>
public sealed class StoryTools(GameFiles files, ILiveGame? game)
{
    private const int Recent = 25;
    private const int Short = 160;

    /// <summary>In letters.</summary>
    private const int LongEnd = 900;
    private const int ShortEnd = 350;
    private const int MostFirst = 4;
    private const int MostFound = 16;
    private const string NotInGame = "Your place in the story can’t be seen until you’re in the game.";

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "read_story",
            "What has happened in the main story until where the player is, as their journal tells it, and the quest they're on. Nothing in it is ahead of them, so it spoils nothing. " +
            $"It has the last {Recent} quests. For \"who was X again?\" pass `find`, and for a whole part of the story `expansion`. " +
            "Tell it as a list, where each event starts with a link to the `card` of its quest.",
            Schema.Object(
                Schema.Text("find", "A name or word that the journal has to have, such as Alphinaud."),
                Schema.Text("expansion", "Such as Heavensward. Everything that they've done of it.")),
            async (arguments, ct) => (await TellAsync(arguments.Text("find"), arguments.Text("expansion"), ct).ConfigureAwait(false)).ToJsonString()),
    ];

    /// <summary>For the card: which of these quests are done, and where the story goes on.</summary>
    public async Task<JsonObject> DescribeAsync(IReadOnlyList<uint> quests, CancellationToken ct)
    {
        if (await ReadAsync(ct).ConfigureAwait(false) is not { } read)
            return Problem(NotInGame);
        var (line, journey) = read;
        var past = line.Past.Select(quest => quest.Id).ToHashSet();
        return ItemTools.Tidy(new JsonObject
        {
            // Only some quests have one. The last one they've seen fits the best.
            ["picture"] = (line.Now is { } now ? line.Past.Append(now) : line.Past).LastOrDefault(quest => quest.Picture > 0) is { } seen ? $"/game/icon/{seen.Picture}.png" : null,
            ["done"] = new JsonArray([.. quests.Where(past.Contains).Select(quest => JsonValue.Create(quest))]),
            ["now"] = line.Now is null ? null : DescribeNow(line, journey),
        });
    }

    private async Task<JsonObject> TellAsync(string? find, string? expansion, CancellationToken ct)
    {
        if (await ReadAsync(ct).ConfigureAwait(false) is not { } read)
            return Problem(NotInGame);
        var (line, journey) = read;
        var told = line.Past.Where(quest => expansion is null || files.Story.FindExpansion(quest.Id)?.Contains(expansion, StringComparison.OrdinalIgnoreCase) is true)
            .ToArray();
        if (find is null && expansion is null)
            told = [.. told.TakeLast(Recent)];
        var texts = told.Select(quest => (Quest: quest, Text: find is null ? ReadEnd(files.Story, quest.Id, expansion is null ? LongEnd : ShortEnd) : ReadAbout(files.Story, quest.Id, find))).Where(one => one.Text.Length > 0).ToArray();
        var kept = find is null || texts.Length <= MostFound ? texts : [.. texts.Take(MostFirst), .. texts.TakeLast(MostFound - MostFirst)];
        var now = line.Now is null ? null : DescribeNow(line, journey);
        if (now is not null)
        {
            now["card"] = $"/story/{line.Now!.Id}";
            now["journal"] = string.Join(' ', line.ReadNow(files.Story));
            now["expansion"] = files.Story.FindExpansion(line.Now.Id);
        }

        return ItemTools.Tidy(new JsonObject
        {
            ["past"] = new JsonArray([.. kept.Select(one => (JsonNode?)new JsonObject { ["card"] = $"/story/{one.Quest.Id}", ["quest"] = one.Quest.Name, ["told"] = one.Text })]),
            ["matches"] = kept.Length < texts.Length ? texts.Length : null,
            ["now"] = now,
            ["note"] = line.Past.Count == 0 ? "They are at the very start of the main story." : line.Now is null ? "They have finished the main story as far as it goes in their copy of the game." : null,
        });
    }

    /// <summary>How a quest ends says what it was about. The journal says it the best, and without it the last things that were said do.</summary>
    public static string ReadEnd(IStoryFiles story, uint quest, int longest)
    {
        var journal = story.ReadJournal(quest);
        if (journal.Count > 1)
            return journal[^1].Length < Short ? $"{journal[^2]} {journal[^1]}" : journal[^1];
        var length = 0;
        return Quote(story.ReadTalk(quest).Reverse().TakeWhile(line => (length += line.Text.Length) <= longest).Reverse());
    }

    /// <summary>What the journal says about somebody or something, or else what was said by them and about them.</summary>
    public static string ReadAbout(IStoryFiles story, uint quest, string what)
    {
        var journal = story.ReadJournal(quest);
        if (journal.Count > 1 && string.Join(' ', journal.Where(text => text.Contains(what, StringComparison.OrdinalIgnoreCase))) is { Length: > 0 } told)
            return told;
        var name = string.Concat(what.Where(char.IsLetterOrDigit));
        var length = 0;
        return Quote(story.ReadTalk(quest).Where(line => line.Who.Equals(name, StringComparison.OrdinalIgnoreCase) || line.Text.Contains(what, StringComparison.OrdinalIgnoreCase))
            .TakeWhile(line => (length += line.Text.Length) <= LongEnd));
    }

    private static string Quote(IEnumerable<StoryTalk> lines) => string.Join(' ', lines.Select(line => $"{line.Who}: \"{line.Text}\""));

    private JsonObject DescribeNow(StoryLine line, Journey journey)
    {
        var quest = line.Now!;
        var place = line.Step == 0 ? files.Unlocks.FindStart(quest.Id) : files.Unlocks.FindStep(quest.Id, line.Step);
        return ItemTools.Tidy(new JsonObject
        {
            ["id"] = quest.Id,
            ["name"] = quest.Name,
            ["level"] = quest.Level > 0 ? quest.Level : null,
            ["isStarted"] = line.Step > 0 ? true : null,
            ["person"] = place?.Person,
            ["place"] = place is null ? null : ItemCards.DescribePlace(files, place.Zone, place.X, place.Y, journey.At),
        });
    }

    private async Task<(StoryLine Line, Journey Journey)?> ReadAsync(CancellationToken ct) =>
        game is not null && await game.GetJourneyAsync(files.Story.Quests, [], ct).ConfigureAwait(false) is { } journey ? (StoryLine.Create(files.Story, files.Unlocks, journey), journey) : null;

    private static JsonObject Problem(string text) => new() { ["problem"] = text };
}
