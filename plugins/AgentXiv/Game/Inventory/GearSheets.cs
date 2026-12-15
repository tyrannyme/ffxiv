using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <summary>What <see cref="BestInSlotSheets"/> reads, by worn slot.</summary>
public sealed class GearSheets(GameFiles files, HttpClient http) : IPublishedSets
{
    private static readonly Dictionary<string, int> Slots = new()
    {
        ["weapon"] = 0, ["shield"] = 1, ["head"] = 2, ["body"] = 3, ["hands"] = 4, ["legs"] = 6, ["feet"] = 7, ["earrings"] = 8, ["necklace"] = 9, ["bracelets"] = 10, ["right ring"] = 11, ["left ring"] = 12,
    };

    private readonly BestInSlotSheets sheets = new(files, http);

    public IReadOnlyList<Fight> Fights { get; } = [.. Ultimate.All.Select(one => new Fight(one.Short.ToUpperInvariant(), one.Name, one.Level))];
    public int HighestLevel => files.HighestLevel;

    public async Task<IReadOnlyList<PublishedSet>?> ReadAsync(Job job, Fight? fight, CancellationToken ct)
    {
        if (files.FindJob(job.Id) is not { } match)
            return null;
        try
        {
            var ultimate = fight is null ? null : Ultimate.Find(fight.Short);
            var sheet = await sheets.ReadAsync(match, ultimate, ct).ConfigureAwait(false);
            // Where the fight doesn't lower gear, the current sets are right too.
            if (sheet is null && ultimate is not null && files.FindItemLevelSync(ultimate.Duty) is 0)
                sheet = await sheets.ReadAsync(match, null, ct).ConfigureAwait(false);
            return sheet is null ? null :
                [.. sheet.Sets.Select(set => new PublishedSet(set.Heading is null ? set.Name : $"{set.Heading}: {set.Name}",
                    set.Gear.Where(piece => Slots.ContainsKey(piece.Key)).ToDictionary(piece => Slots[piece.Key], piece => new PublishedPiece(piece.Value.Id, piece.Value.Name, piece.Value.ItemLevel, piece.Value.RelicStats ?? ""))))];
        }
        catch (InvalidOperationException)
        {
            // The site can't be reached. That isn't the same as a sheet without this weapon.
            return null;
        }
    }
}
