using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// Keeps changes on the player's computer, one file each, so that they can still be shown and put back after a restart.
/// Items are saved by number, and the game's files say the rest.
/// </summary>
public sealed class ChangeStore(string folder, Func<uint, ItemKind?> findKind, Func<uint, Job?> findJob, Action<Exception>? onError = null)
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingDefault,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
        // By name, so that a new place between the others changes nothing.
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.CamelCase) },
    };

    private readonly string folder = Path.Combine(folder, "bag-changes");

    /// <summary>The newest first. One that can't be read is left out.</summary>
    public IReadOnlyList<Change> Load()
    {
        var found = new List<Change>();
        Try(() =>
        {
            if (!Directory.Exists(folder))
                return;
            foreach (var file in Directory.GetFiles(folder, "*.json"))
                Try(() => found.Add(Read(File.ReadAllText(file))));
        });
        return [.. found.OrderByDescending(change => change.At)];
    }

    /// <summary>The items have moved already, so a full disk is no reason to fail.</summary>
    public void Save(Change change) => Try(() =>
    {
        Directory.CreateDirectory(folder);
        var file = FindFile(change);
        File.WriteAllText(file + ".new", Write(change));
        File.Move(file + ".new", file, overwrite: true);
    });

    public void Delete(Change change) => Try(() => File.Delete(FindFile(change)));

    internal static string Write(Change change) => JsonSerializer.Serialize(change.Save(), Json);

    internal Change Read(string text) => Change.Load(
        JsonSerializer.Deserialize<SavedChange>(text, Json) ?? throw new InvalidDataException("The file is empty."), findKind, findJob);

    private string FindFile(Change change) => Path.Combine(folder, $"{change.Id}.json");

    private void Try(Action action)
    {
        try
        {
            action();
        }
        catch (Exception error) when (error is IOException or UnauthorizedAccessException or JsonException or InvalidDataException)
        {
            onError?.Invoke(error);
        }
    }
}

public sealed record SavedStack(uint Item, bool IsHighQuality, int Quantity, int Condition, bool IsBound, string? Details, ulong Partner, string? ChosenStats)
{
    public static SavedStack From(Stack stack) => new(
        stack.Kind.Id, stack.IsHighQuality, stack.Quantity, stack.Condition, stack.IsBound, stack.Details, stack.Partner, stack.ChosenStats);

    public Stack ToStack(Func<uint, ItemKind?> findKind) => new(
        findKind(Item) ?? throw new InvalidDataException($"The game has no item {Item}."), IsHighQuality, Quantity, Condition, IsBound, Details ?? "")
    {
        Partner = Partner, ChosenStats = ChosenStats ?? "",
    };
}

public sealed record SavedSpot(Place Place, int Index, SavedStack Stack);

public sealed record SavedPlace(Spot Start, Spot End, SavedStack Stack);

public sealed record SavedJoin(Spot From, Spot Onto);

public sealed record SavedLeftOut(SavedStack Stack, string Reason);

public sealed record SavedChange
{
    public required string Id { get; init; }
    public required DateTimeOffset At { get; init; }
    public string? Plan { get; init; }
    public ulong Character { get; init; }
    public uint Job { get; init; }
    public int Level { get; init; }
    public BagLayout Layout { get; init; }
    public required IReadOnlyDictionary<Place, int> Sizes { get; init; }
    public required IReadOnlyList<SavedSpot> Before { get; init; }
    public required IReadOnlyList<SavedPlace> Places { get; init; }
    public required IReadOnlyList<SavedJoin> Onto { get; init; }
    public int Moves { get; init; }
    public int Joined { get; init; }
    public bool IsPutBack { get; init; }
    public IReadOnlyList<Spot>? Asked { get; init; }
    public string? Stopped { get; init; }
    public required IReadOnlyList<SavedLeftOut> LeftOut { get; init; }
}
