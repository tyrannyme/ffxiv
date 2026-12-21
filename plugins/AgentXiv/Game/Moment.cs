using System;
using System.Collections.Generic;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Chats;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Reminders;

namespace AgentXiv.Game;

/// <summary>
/// What a friend next to the player would know without asking: the time, who they are, where they are and what comes
/// next. The model gets it with each message, so it needs no tool for that.
/// </summary>
public sealed class Moment(PlayerClock clock, GameFiles files, ILiveGame? game, AgentName? name = null, GoalBook? goals = null, ReminderBook? reminders = null)
{
    /// <summary>An answer shouldn't wait for a loading screen.</summary>
    private static readonly TimeSpan GameTimeout = TimeSpan.FromSeconds(1);

    public async Task<string> DescribeAsync(CancellationToken ct)
    {
        JsonObject? state = null;
        OpenTasks? tasks = null;
        string? wishes = null;
        try
        {
            if (game is not null)
            {
                state = await game.GetRaidModeAsync(ct).WaitAsync(GameTimeout, ct).ConfigureAwait(false);
                tasks = await game.GetOpenTasksAsync(ct).WaitAsync(GameTimeout, ct).ConfigureAwait(false);
                if (goals is not null)
                    wishes = await goals.SummarizeAsync(ct).WaitAsync(GameTimeout, ct).ConfigureAwait(false);
            }
        }
        catch (TimeoutException)
        {
            // The game is loading.
        }

        return Describe(state, tasks, DateTimeOffset.UtcNow, wishes);
    }

    /// <summary>What they did with a card this long ago may still be what they talk about.</summary>
    private static readonly TimeSpan NewsAge = TimeSpan.FromHours(1);

    private const string Voice =
        "Now answer as their friend on the couch: chatty but quick, with your own take on it, the way you'd say it out loud. " +
        "If a line could stand in a manual or a support ticket, say it differently. No long dashes. Skip what you can't do or see, unless they'd plan wrong without knowing.";

    internal string Describe(JsonObject? state, OpenTasks? tasks, DateTimeOffset now, string? wishes = null)
    {
        var world = (string?)state?["player"]?["world"];
        var region = world is null ? null : files.FindRegion(world);
        List<string> lines =
        [
            "As this message was sent. It is for you, so don't repeat what they didn't ask about.",
            $"Now: {clock.DescribeNow(now)} where the player is ({clock.Name}). All times below are theirs.",
            state?["player"] is not { } player ? "No character is in the world."
                : $"Character: {player["name"]}, {player["job"]} {player["level"]}, on {world}{(region is null ? "" : $" ({region.Value.Name})")}, in {state["session"]?["territory"]}.",
        ];
        if ((bool?)state?["duty"]?["inDuty"] == true)
            lines.Add($"In a duty: {state["duty"]!["name"]}.");
        lines.Add($"Eorzea time: {EorzeaClock.DescribeTime(now)}.{DescribeWeather(state, now)}");
        if (tasks?.Summarize(now) is { } left)
            lines.Add(left);
        if (wishes is not null)
            lines.Add(wishes);
        if (reminders?.Summarize(now) is { } waiting)
            lines.Add(waiting);
        if (game?.Organizer?.LastPress is var (at, what) && now - at < NewsAge)
            lines.Add($"{Math.Max(1, (int)(now - at).TotalMinutes)} min ago they {what}");
        lines.Add("What happens next at fixed times:");
        lines.AddRange(FixedTimes.Describe(clock, region?.Id, now));
        if (name?.Describe() is { } called)
            lines.Add(called);
        // Last, right before their message, because the voice fades when it's only in the instructions.
        lines.Add(Voice);
        return string.Join('\n', lines);
    }

    /// <summary>The weather they see, and what comes next when the forecast agrees with that.</summary>
    private string DescribeWeather(JsonObject? state, DateTimeOffset now)
    {
        if ((string?)state?["environment"]?["weather"] is not { } seen)
            return "";
        var next = EorzeaClock.FindWeatherStart(now) + EorzeaClock.WeatherPeriod;
        var zone = (int?)state["session"]?["territoryId"] is { } territory ? files.Almanac.FindZone((uint)territory) : null;
        return zone?.FindWeather(now)?.Name == seen && zone.FindWeather(next) is { } then
            ? $" Weather here: {seen}, and from {clock.Describe(next, now)} {then.Name}."
            : $" Weather here: {seen}.";
    }
}
