using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Threading;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// Keeps what is in the armoire on the player's computer, one file for each character. The game only knows it while they play, after
/// they opened it.
/// </summary>
public sealed class ArmoireStore(string folder, Action<Exception>? onError = null)
{
    private readonly Lock gate = new();
    private readonly string folder = Path.Combine(folder, "armoires");

    /// <summary>The numbers of the items, as they were when it was last open. Null when it never was, or when the file can't be read.</summary>
    public IReadOnlyList<uint>? Read(ulong character) => Try(() =>
        File.Exists(FindFile(character)) ? JsonSerializer.Deserialize<uint[]>(File.ReadAllText(FindFile(character))) : null);

    public void Save(ulong character, IReadOnlyList<uint> items) => Try<object>(() =>
    {
        Directory.CreateDirectory(folder);
        var file = FindFile(character);
        File.WriteAllText(file + ".new", JsonSerializer.Serialize(items));
        File.Move(file + ".new", file, overwrite: true);
        return null;
    });

    private string FindFile(ulong character) => Path.Combine(folder, $"{character}.json");

    private T? Try<T>(Func<T?> act) where T : class
    {
        try
        {
            lock (gate)
                return act();
        }
        catch (Exception error) when (error is IOException or UnauthorizedAccessException or JsonException)
        {
            onError?.Invoke(error);
            return null;
        }
    }
}
