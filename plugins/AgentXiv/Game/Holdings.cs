using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game;

/// <summary>How much of something the player has anywhere: in their bags and purse, and in what they last saw of the saddlebag and their retainers.</summary>
public static class Holdings
{
    public static async Task<Func<uint, long>> ReadAsync(ILiveGame game, IReadOnlyList<uint> items, CancellationToken ct)
    {
        if (items.Count == 0)
            return _ => 0;
        var have = (await game.GetBelongingsAsync(items, ct).ConfigureAwait(false))?.Have ?? new Dictionary<uint, long>();
        var stored = game.Organizer is { } organizer ? await organizer.ReadStorageAsync(ct).ConfigureAwait(false) : null;
        var asked = items.ToHashSet();
        var elsewhere = (stored?.Places.SelectMany(place => place.Items) ?? []).Where(item => asked.Contains(item.Kind.Id)).GroupBy(item => item.Kind.Id).ToDictionary(same => same.Key, same => same.Sum(item => (long)item.Amount));
        return item => have.GetValueOrDefault(item) + elsewhere.GetValueOrDefault(item);
    }
}
