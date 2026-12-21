using System.Collections.Generic;

namespace AgentXiv.Game;

/// <summary>What a crafter has to work with, at one moment.</summary>
/// <param name="Bags">How many of each item is in the bags, crystals too.</param>
/// <param name="Saddlebag">How many is in the saddlebag, or null until the player has opened it once.</param>
/// <param name="Levels">Of every crafter and gatherer, by the number of the job.</param>
/// <param name="Locked">The numbers of the recipes that need a book or a quest the player doesn't have.</param>
public sealed record Workshop(
    string? World, IReadOnlyDictionary<uint, long> Bags, IReadOnlyDictionary<uint, long>? Saddlebag, IReadOnlyDictionary<uint, int> Levels, IReadOnlySet<uint> Locked)
{
    public long Gil { get; init; }

    /// <summary>What is with the retainers, as text: "12 with the retainer Pebble". It isn't counted, because it has to be fetched. Null when nobody looked.</summary>
    public IReadOnlyDictionary<uint, string>? OnRetainers { get; init; }

    /// <summary>The crafters the player is a specialist in.</summary>
    public IReadOnlySet<uint> Specialties { get; init; } = new HashSet<uint>();

    public long Count(uint item) => Bags.GetValueOrDefault(item) + (Saddlebag?.GetValueOrDefault(item) ?? 0);

    /// <summary>Whether the player can make it once they have the parts.</summary>
    public bool CanMake(Recipe recipe) => Levels.GetValueOrDefault(recipe.Job) >= recipe.Level && !Locked.Contains(recipe.Id) && !NeedsSpecialist(recipe);

    public bool NeedsSpecialist(Recipe recipe) => recipe.IsForSpecialists && !Specialties.Contains(recipe.Job);
}
