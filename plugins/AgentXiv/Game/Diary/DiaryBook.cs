using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game.Diary;

/// <summary>One line of the diary. Runs of the same duty after each other are one, and so are quests.</summary>
internal sealed record Line(EntryKind Kind, DateTimeOffset At, Named Named, IReadOnlyList<Entry> Entries)
{
    public uint What => Entries[^1].What;
    public int Clears => Entries.Count(entry => entry.IsCleared);
    public IReadOnlyList<string> Wipes => [.. Entries.SelectMany(entry => entry.Wipes)];
    public TimeSpan Lasted => Entries.Aggregate(TimeSpan.Zero, (sum, entry) => sum + (entry.End - entry.At));
}

/// <summary>Reads the diary: for the AI, and for the card with one session.</summary>
public sealed class DiaryBook(GameFiles files, DiaryStore store, PlayerClock clock)
{
    private const int MostSessions = 8;
    private const int MostQuests = 12;
    private static readonly TimeSpan Week = TimeSpan.FromDays(7);

    /// <summary>It is written once a minute.</summary>
    private static readonly TimeSpan StillPlaying = TimeSpan.FromMinutes(2);

    public Tool CreateTool() => new("game", "read_diary",
        "What the player did in the game and when: duties with wipes, clears and how long they took, levels, finished quests, new mounts, minions and emotes, gil and where they stopped. " +
        "Use it for \"what did I do last night?\", \"where was I?\", \"how many tries did it take?\" and \"when did I first clear X?\". It works without the game too. " +
        "For one session, end with a link to its `card` on a line of its own: the card has every line and time, so say only what stands out.",
        Schema.Object(
            Schema.Text("from", "From which day or moment on, on the player's clock: 2026-12-15 or 2026-12-15 18:00. The last 7 days when left out, and everything with find."),
            Schema.Text("until", "Up to and with this day, or up to this moment. Now when left out."),
            Schema.Text("find", "Only lines with these words: a duty, a boss, a quest, a job or a mount.")),
        (arguments, _) => System.Threading.Tasks.Task.FromResult<ToolResult>(
            Read(arguments.Text("from"), arguments.Text("until"), arguments.Text("find"), DateTimeOffset.UtcNow).ToJsonString()));

    internal JsonObject Read(string? from, string? until, string? find, DateTimeOffset now)
    {
        if (store.List(DateTimeOffset.UnixEpoch, now + Week) is not [_, ..] all)
            return Problem("The diary is still empty. It starts by itself when they play, and can't know what was before.");
        if (ReadMoment(from, 0) is not { } first || ReadMoment(until, 1) is not { } last)
            return Problem("Write a day as 2026-12-15 and a moment as 2026-12-15 18:00.");

        var start = from is null ? find is null ? now - Week : DateTimeOffset.UnixEpoch : first;
        var end = until is null ? now + Week : last;
        var sessions = all.Where(session => session.End >= start && session.Start < end).ToArray();
        // After a break the last time they played is what they mean.
        if (sessions.Length == 0 && from is null && until is null)
            sessions = [all[0]];
        var words = (find ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries);
        var found = sessions.Select(session => (Session: session, Lines: (IReadOnlyList<Line>)[.. ReadLines(session).Where(Matches)])).Where(one => find is null || one.Lines.Count > 0).ToArray();
        var lines = found.SelectMany(one => one.Lines).ToArray();
        var duties = lines.Where(line => line.Kind == EntryKind.Duty).ToArray();
        return ItemTools.Tidy(new JsonObject
        {
            ["sessions"] = new JsonArray([.. found.Take(MostSessions).Select(one => (JsonNode?)ForModel(one.Session, one.Lines, all, find is null, now))]),
            ["olderOnesLeftOut"] = found.Length > MostSessions ? found.Length - MostSessions : null,
            ["inAll"] = found.Length < 2 && find is null ? null : ItemTools.Tidy(new JsonObject
            {
                ["sessions"] = found.Length,
                ["played"] = find is null ? DescribeSpan(Sum(found.Select(one => Span(one.Session)))) : null,
                ["inDuties"] = duties.Length > 0 ? DescribeSpan(Sum(duties.Select(line => line.Lasted))) : null,
                ["duties"] = duties.Sum(line => line.Entries.Count),
                ["cleared"] = duties.Where(line => line.Named.IsWon).Sum(line => line.Clears),
                ["wipes"] = duties.Sum(line => line.Wipes.Count),
                ["quests"] = lines.Where(line => line.Kind == EntryKind.Quest).Sum(line => line.Entries.Count),
                ["gil"] = find is null ? DescribeGil(found.Sum(one => one.Session.Gil - one.Session.GilAtStart)) : null,
            }),
            ["firstClear"] = duties.SelectMany(line => line.Entries).Where(entry => entry.IsCleared).OrderBy(entry => entry.At).FirstOrDefault() is { } clear && find is not null ? DescribeMoment(clear.End) : null,
            ["diaryStarts"] = DescribeMoment(all[^1].Start),
        });

        DateTimeOffset? ReadMoment(string? text, int later) => text is null ? now
            : clock.Parse(text.Length <= 10 ? $"{text} 00:00" : text, now) is { } moment ? text.Length <= 10 ? moment.AddDays(later) : moment : null;

        bool Matches(Line line)
        {
            var text = string.Join(' ', [line.Named.Name, .. line.Wipes, .. line.Entries.Select(entry => Name(entry)?.Name ?? ""), line.Kind.ToString(), JobName(line.Entries[^1].Job) ?? ""]);
            return words.All(word => text.Contains(word, StringComparison.OrdinalIgnoreCase));
        }
    }

    /// <summary>For the card.</summary>
    public JsonObject Describe(long id, DateTimeOffset now)
    {
        if (store.Find(id) is not { } session)
            return Problem("This page of the diary is gone.");
        var lines = ReadLines(session);
        // The duty they spent the most time in says best what the evening was about.
        var main = lines.Where(line => line.Kind == EntryKind.Duty).MaxBy(line => line.Lasted);
        return ItemTools.Tidy(new JsonObject
        {
            ["start"] = session.Start.ToUnixTimeMilliseconds(),
            ["end"] = session.End.ToUnixTimeMilliseconds(),
            ["isNow"] = now - session.End < StillPlaying ? true : null,
            ["picture"] = main is null ? null : $"/game/duty/{main.What}.png",
            ["place"] = files.Diary.FindZone(session.Zone),
            ["gil"] = session.Gil - session.GilAtStart is not 0 and var gil ? gil : null,
            ["lines"] = new JsonArray([.. lines.Select(line => (JsonNode?)Describe(line))]),
        });
    }

    private JsonObject Describe(Line line)
    {
        var last = line.Entries[^1];
        return ItemTools.Tidy(new JsonObject
        {
            ["at"] = line.At.ToUnixTimeMilliseconds(),
            ["kind"] = line.Kind.ToString().ToLowerInvariant(),
            ["name"] = line.Named.Name,
            ["picture"] = $"/game/icon/{line.Named.Icon}.png",
            ["times"] = line.Entries.Count > 1 ? line.Entries.Count : null,
            ["story"] = line.Named.IsStory ? true : null,
            ["names"] = line.Kind == EntryKind.Quest && line.Entries.Count > 1 ? new JsonArray([.. line.Entries.Select(entry => JsonValue.Create(Name(entry)?.Name))]) : null,
            ["job"] = line.Kind == EntryKind.Duty ? JobName(last.Job) : null,
            ["cleared"] = line.Kind == EntryKind.Duty && line.Named.IsWon ? line.Clears : null,
            ["minutes"] = line.Kind == EntryKind.Duty ? (int)Math.Max(1, Math.Round(line.Lasted.TotalMinutes)) : null,
            ["wipes"] = line.Wipes.Count > 0 ? line.Wipes.Count : null,
            ["wipedOn"] = line.Wipes.Any(name => name.Length > 0) ? new JsonArray([.. line.Wipes.Where(name => name.Length > 0).Distinct().Select(name => JsonValue.Create(name))]) : null,
            ["from"] = line.Kind == EntryKind.Level ? last.From : null,
            ["to"] = line.Kind == EntryKind.Level ? last.To : null,
        });
    }

    private JsonObject ForModel(Session session, IReadOnlyList<Line> lines, IReadOnlyList<Session> all, bool isWhole, DateTimeOffset now)
    {
        var isNow = now - session.End < StillPlaying;
        return ItemTools.Tidy(new JsonObject
        {
            ["card"] = $"/diary/{session.Id}",
            // Only somebody with more than one character needs to know which one it was.
            ["character"] = all.Select(one => one.Character).Distinct().Count() > 1 ? session.Name : null,
            ["when"] = $"{DescribeMoment(session.Start)} to {(isNow ? "now" : clock.DescribeTime(session.End))}",
            ["played"] = DescribeSpan(Span(session)),
            ["did"] = new JsonArray([.. lines.Select(line => JsonValue.Create($"{clock.DescribeTime(line.At)} {DescribeForModel(line)}"))]),
            ["gil"] = isWhole ? DescribeGil(session.Gil - session.GilAtStart) : null,
            ["stoppedIn"] = isWhole && !isNow ? files.Diary.FindZone(session.Zone) : null,
        });
    }

    private string DescribeForModel(Line line)
    {
        var last = line.Entries[^1];
        switch (line.Kind)
        {
            case EntryKind.Duty:
                var tries = line.Entries.Count > 1 ? $" {line.Entries.Count} times" : "";
                var result = !line.Named.IsWon ? "" : line.Clears == 0 ? ", not cleared" : line.Entries.Count > 1 ? $", cleared {line.Clears}" : ", cleared";
                var wipes = line.Wipes.Count == 0 ? "" : $", {line.Wipes.Count} wipes ({string.Join(", ", line.Wipes.GroupBy(name => name).Select(same => $"{same.Count()} on {(same.Key.Length > 0 ? same.Key : "somebody unknown")}"))})";
                return $"{line.Named.Name}{tries}{(JobName(last.Job) is { } job ? $" as {job}" : "")}{result}{wipes}, {DescribeSpan(line.Lasted)}";
            case EntryKind.Level:
                return last.From == 0 ? $"new job: {line.Named.Name}, level {last.To}" : $"{line.Named.Name} from level {last.From} to {last.To}";
            case EntryKind.Quest:
                var names = line.Entries.Take(MostQuests).Select(entry => Name(entry) is { } quest ? $"{quest.Name}{(quest.IsStory ? " (main story)" : "")}" : "");
                return $"finished {(line.Entries.Count > 1 ? $"{line.Entries.Count} quests" : "a quest")}: {string.Join(", ", names)}{(line.Entries.Count > MostQuests ? " and more" : "")}";
            default:
                return $"new {line.Kind.ToString().ToLowerInvariant()}: {line.Named.Name}";
        }
    }

    internal IReadOnlyList<Line> ReadLines(Session session)
    {
        var lines = new List<Line>();
        foreach (var entry in store.ListEntries(session).OrderBy(entry => entry.At))
        {
            // After a patch the game may not know something anymore.
            if (Name(entry) is not { } named)
                continue;
            if (lines is [.., var last] && last.Kind == entry.Kind && (entry.Kind == EntryKind.Quest ? last.Named.IsStory == named.IsStory : entry.Kind == EntryKind.Duty && last.What == entry.What))
                lines[^1] = last with { Named = named, Entries = [.. last.Entries, entry] };
            else
                lines.Add(new(entry.Kind, entry.At, named, [entry]));
        }

        return lines;
    }

    private Named? Name(Entry entry) => entry.Kind != EntryKind.Level ? files.Diary.Find(entry.Kind, entry.What)
        : files.FindJob(entry.What) is { } job ? new(job.Name, 62_100 + job.Id) : null;

    private string? JobName(uint job) => files.FindJob(job)?.Name;

    private string DescribeMoment(DateTimeOffset at) => $"{clock.ToLocal(at).ToString("dddd, MMMM d, yyyy", CultureInfo.InvariantCulture)}, {clock.DescribeTime(at)}";

    private static string? DescribeGil(long change) => change == 0 ? null : change.ToString("+#,0;-#,0", CultureInfo.InvariantCulture);

    /// <summary>Counted as the clock shows it, or 14:00 to 15:24 could be 85 minutes.</summary>
    private static TimeSpan Span(Session session) => TimeSpan.FromMinutes(session.End.ToUnixTimeSeconds() / 60 - session.Start.ToUnixTimeSeconds() / 60);

    private static TimeSpan Sum(IEnumerable<TimeSpan> spans) => spans.Aggregate(TimeSpan.Zero, (sum, span) => sum + span);

    private static string DescribeSpan(TimeSpan span) => Math.Max(1, (int)Math.Round(span.TotalMinutes)) is var minutes && minutes < 60 ? $"{minutes} min"
        : minutes % 60 == 0 ? $"{minutes / 60} h" : $"{minutes / 60} h {minutes % 60} min";

    private static JsonObject Problem(string text) => new() { ["problem"] = text };
}
