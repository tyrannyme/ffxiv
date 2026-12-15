using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <summary>The weapons and shields in the sheets that <see cref="BestInSlotSheets"/> reads.</summary>
public sealed class GearSheets(GameFiles files, HttpClient http) : IPublishedSets
{
    private readonly BestInSlotSheets sheets = new(files, http);

    public IReadOnlyList<Fight> Fights { get; } = [.. Ultimate.All.Select(one => new Fight(one.Short.ToUpperInvariant(), one.Name, one.Level))];
    public int HighestLevel => files.HighestLevel;

    public async Task<IReadOnlyList<PublishedPiece>?> ReadAsync(Job job, Fight? fight, CancellationToken ct)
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
                [.. sheet.Sets.SelectMany(set => new[] { set.Gear.GetValueOrDefault("weapon"), set.Gear.GetValueOrDefault("shield") })
                    .Where(item => item?.Id is not null).Select(item => new PublishedPiece(item!.Id!.Value, item.RelicStats ?? "")).Distinct()];
        }
        catch (InvalidOperationException)
        {
            // The site can't be reached. That isn't the same as a sheet without this weapon.
            return null;
        }
    }
}
