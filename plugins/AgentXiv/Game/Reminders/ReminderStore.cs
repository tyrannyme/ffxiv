using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading;

namespace AgentXiv.Game.Reminders;

/// <summary>Keeps what the player waits for in a file on their computer.</summary>
/// <param name="folder">Null keeps it only while this runs.</param>
public sealed class ReminderStore(string? folder = null)
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { Converters = { new JsonStringEnumConverter() } };

    private readonly Lock gate = new();
    private IReadOnlyList<Reminder>? known;

    private string? FilePath => folder is null ? null : Path.Combine(folder, "reminders.json");

    /// <summary>In the order they were asked for.</summary>
    public IReadOnlyList<Reminder> Read()
    {
        lock (gate)
            return known ??= FilePath is { } file && File.Exists(file) ? JsonSerializer.Deserialize<Reminder[]>(File.ReadAllText(file), Json) ?? [] : [];
    }

    public void Change(Func<IReadOnlyList<Reminder>, IReadOnlyList<Reminder>> change)
    {
        lock (gate)
        {
            var next = change(Read());
            if (FilePath is { } file)
            {
                Directory.CreateDirectory(folder!);
                File.WriteAllText(file + ".new", JsonSerializer.Serialize(next, Json));
                File.Move(file + ".new", file, overwrite: true);
            }

            known = next;
        }
    }
}
