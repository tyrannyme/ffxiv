using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using AgentXiv.Game.State;
using Dalamud.Plugin.Services;

namespace AgentXiv.Game.Events;

/// <summary>
/// Writes down what Raid Mode could see in a duty and when, to check its timing afterwards. Only the Dev copy has it.
/// It names enemies and their casts, never players.
/// </summary>
internal sealed class RunRecorder : IDisposable
{
    private static readonly TimeSpan Every = TimeSpan.FromMilliseconds(100);
    private static readonly TimeSpan PageGone = TimeSpan.FromSeconds(3);
    private readonly string folder;
    private readonly GameStateService state;
    private readonly IFramework framework;
    private readonly IPluginLog log;
    private readonly Dictionary<string, string> last = [];
    private HashSet<(ulong, uint)> casting = [];
    private DateTime next;
    private DateTime pageAsked;
    private string? run;

    public RunRecorder(string folder, GameStateService state, IFramework framework, IPluginLog log)
    {
        (this.folder, this.state, this.framework, this.log) = (folder, state, framework, log);
        Directory.CreateDirectory(folder);
        framework.Update += OnUpdate;
    }

    public void Dispose() => framework.Update -= OnUpdate;

    /// <summary>The page asked for the run. Runs on the framework thread, as the rest here.</summary>
    public void PageAsked() => pageAsked = DateTime.UtcNow;

    private void OnUpdate(IFramework _)
    {
        var now = DateTime.UtcNow;
        if (now < next)
            return;
        next = now + Every;
        try
        {
            var duty = state.GetDuty();
            if (duty.RunId != run)
            {
                run = duty.RunId;
                last.Clear();
                casting.Clear();
            }

            if (run is null)
                return;
            Note("duty", new { id = duty.ContentFinderConditionId, started = duty.IsDutyStarted, completed = duty.IsCompleted });
            Note("objectives", duty.Objectives.Select(objective => new { objective.Text, objective.Current, objective.IsCompleted }));
            Note("target", state.GetEnemyTarget());
            Note("page", now - pageAsked < PageGone);
            var casts = state.GetEnemyCasts();
            foreach (var cast in casts.Where(cast => !casting.Contains((cast.EntityId, cast.ActionId))))
                Write("cast", cast);
            casting = [.. casts.Select(cast => (cast.EntityId, cast.ActionId))];
        }
        catch (Exception error)
        {
            log.Debug(error, "A moment of the run could not be written down");
        }
    }

    /// <summary>Writes it when it changed.</summary>
    private void Note(string what, object? value)
    {
        var json = JsonSerializer.Serialize(value);
        if (last.GetValueOrDefault(what) == json)
            return;
        last[what] = json;
        Write(what, value);
    }

    private void Write(string what, object? value) => File.AppendAllText(
        Path.Combine(folder, $"{run}.jsonl"), JsonSerializer.Serialize(new { at = DateTime.UtcNow, what, value }) + "\n");
}
