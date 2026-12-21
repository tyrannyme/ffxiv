using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading;

namespace AgentXiv.Game.Goals;

/// <summary>Keeps the goals on the player's computer, one file for each character.</summary>
/// <param name="folder">Null keeps them only while this runs.</param>
public sealed class GoalStore(string? folder = null)
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { Converters = { new JsonStringEnumConverter() } };

    private readonly Lock gate = new();
    private readonly Dictionary<ulong, IReadOnlyList<Goal>> known = [];

    /// <summary>In the order they were pinned.</summary>
    public IReadOnlyList<Goal> Read(ulong character)
    {
        lock (gate)
        {
            if (known.TryGetValue(character, out var goals))
                return goals;
            return known[character] = folder is not null && File.Exists(FindFile(character)) ? JsonSerializer.Deserialize<Goal[]>(File.ReadAllText(FindFile(character)), Json) ?? [] : [];
        }
    }

    public void Change(ulong character, Func<IReadOnlyList<Goal>, IReadOnlyList<Goal>> change)
    {
        lock (gate)
        {
            var next = change(Read(character));
            if (folder is not null)
            {
                var file = FindFile(character);
                Directory.CreateDirectory(Path.GetDirectoryName(file)!);
                File.WriteAllText(file + ".new", JsonSerializer.Serialize(next, Json));
                File.Move(file + ".new", file, overwrite: true);
            }

            known[character] = next;
        }
    }

    private string FindFile(ulong character) => Path.Combine(folder!, "goals", $"{character}.json");
}
