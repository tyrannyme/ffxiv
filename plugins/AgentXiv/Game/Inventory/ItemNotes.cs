using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Threading;

namespace AgentXiv.Game.Inventory;

/// <param name="IsNeeded">It stays in the armoury chest until the player says otherwise. False means that it may leave.</param>
/// <param name="Text">What the player said it's for, or nothing.</param>
public sealed record ItemNote(uint Item, string Name, bool IsNeeded, string Text);

/// <param name="Playing">The short names of the ultimates that the player does now.</param>
/// <param name="PlayingSince">When they said so.</param>
public sealed record SavedNotes(IReadOnlyList<ItemNote> Items, IReadOnlyList<string> Playing, DateOnly? PlayingSince);

/// <summary>What the player said about their items, kept in a file on their computer. A note is about every copy of an item.</summary>
/// <param name="folder">Null keeps them only while this runs.</param>
public sealed class ItemNotes(string? folder = null)
{
    public const int LongestText = 120;

    private readonly Lock gate = new();
    private SavedNotes? saved;

    public IReadOnlyList<ItemNote> All
    {
        get
        {
            lock (gate)
                return [.. Read().Items.OrderBy(note => note.Name, StringComparer.OrdinalIgnoreCase)];
        }
    }

    /// <summary>What the player does now, and since when. It changes whenever they say something else.</summary>
    public (IReadOnlyList<string> Fights, DateOnly? Since) Playing
    {
        get
        {
            lock (gate)
                return (Read().Playing, Read().PlayingSince);
        }
    }

    public void SavePlaying(IReadOnlyList<string> fights) => Change(now => now with { Playing = fights, PlayingSince = DateOnly.FromDateTime(DateTime.Now) });

    public ItemNote? Find(ItemKind kind)
    {
        lock (gate)
            return Read().Items.FirstOrDefault(note => note.Item == kind.Id);
    }

    public void Save(IReadOnlyList<ItemKind> kinds, bool isNeeded, string text)
    {
        var line = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        Change(now => now with { Items = [.. Without(now, kinds), .. kinds.DistinctBy(kind => kind.Id).Select(kind => new ItemNote(kind.Id, kind.Name, isNeeded, line[..Math.Min(line.Length, LongestText)]))] });
    }

    public void Forget(IReadOnlyList<ItemKind> kinds) => Change(now => now with { Items = [.. Without(now, kinds)] });

    private static IEnumerable<ItemNote> Without(SavedNotes now, IReadOnlyList<ItemKind> kinds) => now.Items.Where(note => kinds.All(kind => kind.Id != note.Item));

    /// <summary>Why an item should stay in the armoury chest unless the player says otherwise. Null when nothing speaks for it.</summary>
    public string? FindNeed(ItemKind kind) => Find(kind) is { } note
        ? note.IsNeeded ? $"the player wants to keep it there{(note.Text.Length > 0 ? $" (\"{note.Text}\")" : "")}" : null
        : kind.Renown is { } renown ? $"it's {renown}, and players use those in old duties" : null;

    private void Change(Func<SavedNotes, SavedNotes> change)
    {
        lock (gate)
        {
            var next = change(Read());
            if (folder is not null)
            {
                Directory.CreateDirectory(folder);
                File.WriteAllText(FilePath + ".new", JsonSerializer.Serialize(next, JsonSerializerOptions.Web));
                File.Move(FilePath + ".new", FilePath, overwrite: true);
            }

            saved = next;
        }
    }

    private string FilePath => Path.Combine(folder!, "item-notes.json");

    private SavedNotes Read() => saved ??= folder is null || !File.Exists(FilePath) ? new([], [], null)
        : JsonSerializer.Deserialize<SavedNotes>(File.ReadAllText(FilePath), JsonSerializerOptions.Web)!;
}
