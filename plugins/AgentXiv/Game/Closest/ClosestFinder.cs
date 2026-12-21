using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Goals;

namespace AgentXiv.Game.Closest;

/// <summary>
/// What the player is closest to finishing. The prices are in the game's files, and what they have and which achievements are nearly
/// complete comes from the running game. Nothing is guessed: what only comes from luck isn't in here.
/// </summary>
public sealed class ClosestFinder(GameFiles files, ItemCards cards, ILiveGame? game)
{
    private const int Most = 8;

    /// <summary>With everything together, one kind of coin or one kind of thing shouldn't fill the card.</summary>
    private const int MostForOnePrice = 2;
    private const int MostOfAKind = 3;

    /// <summary>Further away than this isn't close.</summary>
    private const double Close = 0.25;

    private const string NotInGame = "Log in first, then I can see what you have.";

    /// <summary>What the model calls them. Music and cards are hundreds, so only on request.</summary>
    private static readonly Dictionary<string, Collectible[]> Kinds = new()
    {
        ["any"] = [Collectible.Mount, Collectible.Minion, Collectible.Look, Collectible.Relic], ["mounts"] = [Collectible.Mount], ["minions"] = [Collectible.Minion],
        ["looks"] = [Collectible.Look], ["music"] = [Collectible.Music], ["cards"] = [Collectible.Card], ["relics"] = [Collectible.Relic], ["achievements"] = [],
    };

    /// <param name="Percent">How much of the price they have, from 0 to 1.</param>
    /// <param name="IsLocked">A quest or an achievement is still in the way.</param>
    private sealed record Find(string Id, string Kind, double Percent, bool IsLocked, Offer? Offer = null, AchievementMatch? Achievement = null, (long Have, long Need)? Progress = null);

    public IReadOnlyList<Tool> Create() => game is null ? [] :
    [
        new Tool("game", "ingame_closest",
            "What the player is closest to finishing, nearest first: mounts, minions and looks they don't have and can already pay for or nearly, the next step of a relic they own, and nearly complete achievements. " +
            "Use it for \"what am I closest to finishing?\", \"what can I get right now?\" and \"which mount next?\". It compares every shop in the game with what they have, so look nothing else up. " +
            "It can't see what only drops by luck. End with a link to `card` on a line of its own: the card has each picture, the price, what they have and where, and a button that makes it a goal. So say only which one you'd go for and why.",
            Schema.Object(Schema.Choice("kind", "any when left out. looks are emotes, hairstyles, barding, facewear and fashion accessories.", [.. Kinds.Keys])),
            async (arguments, ct) => (await FindAsync(arguments.Text("kind") ?? "any", ct).ConfigureAwait(false)).ToJsonString()),
    ];

    internal async Task<JsonObject> FindAsync(string kind, CancellationToken ct)
    {
        if (!Kinds.TryGetValue(kind, out var kinds))
            throw new ArgumentException("\"kind\" must be one of the choices.");
        var isAny = kind == "any";
        if (await ReadOffersAsync([.. files.Offers.Where(offer => kinds.Contains(offer.Kind))], ct).ConfigureAwait(false) is not { } offers)
            return new JsonObject { ["problem"] = NotInGame };
        var achievements = kind is "any" or "achievements" ? await game!.GetAchievementsAsync([], ct).ConfigureAwait(false) : null;
        var near = achievements?.Near?.Select(files.FindAchievement).OfType<AchievementMatch>()
            .OrderBy(one => one.Item > 0 ? 0 : one.Title is not null ? 1 : 2).ThenByDescending(one => one.Points).Take(isAny ? MostOfAKind : Most).ToArray() ?? [];
        var progress = near.Length > 0 ? await game!.GetAchievementProgressAsync([.. near.Select(one => one.Id)], ct).ConfigureAwait(false) : null;

        var found = Order(offers.Concat(near.Select(one => Measure(one, progress))));
        var picked = new List<Find>();
        foreach (var one in found.Where(one => !isAny || one.Percent >= Close))
        {
            if (picked.Count == Most)
                break;
            // Two that cost the same coin say enough, and the rest is counted.
            if (one.Offer is { From: 0 } offer && picked.Count(other => other.Offer?.Costs[0].Item == offer.Costs[0].Item) >= MostForOnePrice)
                continue;
            if (isAny && picked.Count(other => other.Kind == one.Kind) >= MostOfAKind)
                continue;
            picked.Add(one);
        }

        var card = await DescribeAsync(picked, ct).ConfigureAwait(false);
        foreach (var one in card["found"]!.AsArray().OfType<JsonObject>())
        {
            one.Remove("picture");
            one.Remove("place");
            foreach (var part in ItemTools.List(one["parts"]).OfType<JsonObject>())
                part.Remove("picture");
        }

        return ItemTools.Tidy(new JsonObject
        {
            ["card"] = picked.Count > 0 ? $"/closest/{string.Join('.', picked.Select(one => one.Id))}" : null,
            ["found"] = card["found"]!.DeepClone(),
            ["canGetNowInAll"] = offers.Count(one => one is { Percent: >= 1, IsLocked: false }),
            ["nothing"] = picked.Count == 0 ? "Nothing is close. What they have pays for none of it." : null,
            ["notSeen"] = kind is "any" or "achievements" && achievements?.Near is null ? "Which achievements are nearly complete: they can open Nearly Complete in the game's Achievements once, and ask again." : null,
        });
    }

    /// <summary>For the card: the same ones as they are now.</summary>
    /// <param name="list">What <see cref="FindAsync"/> found, by number, with an a in front of an achievement: 26001.a123.</param>
    public async Task<JsonObject> DescribeAsync(string list, CancellationToken ct)
    {
        string[] ids = [.. list.Split('.').Distinct().Take(Most)];
        var items = ids.Select(ReadNumber).ToHashSet();
        if (await ReadOffersAsync([.. files.Offers.Where(offer => items.Contains(offer.Item))], ct, withOwned: true).ConfigureAwait(false) is not { } offers)
            return new JsonObject { ["problem"] = NotInGame };
        AchievementMatch[] asked = [.. ids.Where(id => id.StartsWith('a')).Select(id => files.FindAchievement(ReadNumber(id[1..]))).OfType<AchievementMatch>()];
        var progress = asked.Length > 0 ? await game!.GetAchievementProgressAsync([.. asked.Select(one => one.Id)], ct).ConfigureAwait(false) : null;
        // The order stays as the answer has it.
        return await DescribeAsync([.. ids.Select(id => offers.FirstOrDefault(one => one.Id == id) ?? asked.Where(one => $"a{one.Id}" == id).Select(one => Measure(one, progress)).FirstOrDefault()).OfType<Find>()], ct).ConfigureAwait(false);

        static uint ReadNumber(string id) => uint.TryParse(id, NumberStyles.None, CultureInfo.InvariantCulture, out var number) ? number : 0;
    }

    private static Find Measure(AchievementMatch one, IReadOnlyDictionary<uint, (long Have, long Need)>? progress)
    {
        var known = progress?.TryGetValue(one.Id, out var found) == true ? found : ((long, long)?)null;
        // The game counts it as nearly complete, also when the server doesn't say how near.
        return new($"a{one.Id}", "achievement", known is var (have, need) ? Share(have, need) : 0.9, false, Achievement: one, Progress: known);
    }

    /// <summary>What they can get now comes first, a mount before a minion and what costs more before what costs less.</summary>
    private static IEnumerable<Find> Order(IEnumerable<Find> found) => found
        .OrderBy(one => one.IsLocked ? 1 : 0)
        .ThenByDescending(one => one.Percent)
        .ThenBy(one => one.Offer?.Kind)
        .ThenByDescending(one => one.Offer?.Costs.Sum(cost => cost.Amount));

    /// <summary>The best offer for each thing that they don't have. Null when no character is in the world.</summary>
    private async Task<IReadOnlyList<Find>?> ReadOffersAsync(IReadOnlyList<Offer> offers, CancellationToken ct, bool withOwned = false)
    {
        if (game is null || await game.GetStandingsAsync([.. offers.Select(offer => offer.Item).Distinct().Select(id => new GameThing(ThingKind.Item, id, "", 0))], ct).ConfigureAwait(false) is not { } mine)
            return null;
        var owned = mine.Owned.Select(thing => thing.Id).ToHashSet();
        offers = [.. offers.Where(offer => withOwned || !owned.Contains(offer.Item))];
        var have = await Holdings.ReadAsync(game, [.. offers.SelectMany(offer => offer.Costs.Select(cost => cost.Item).Append(offer.From).Append(offer.Item)).Where(id => id > 0).Distinct()], ct).ConfigureAwait(false);
        // Only a relic they have can become the next one.
        offers = [.. offers.Where(offer => withOwned || offer.From == 0 || (have(offer.From) > 0 && have(offer.Item) == 0))];
        var done = (await game.GetJourneyAsync([.. offers.Select(offer => offer.Quest).Where(quest => quest > 0).Distinct()], [], ct).ConfigureAwait(false))?.Finished ?? new HashSet<uint>();
        var complete = offers.Any(offer => offer.Achievement > 0) ? (await game.GetAchievementsAsync([.. offers.Select(offer => offer.Achievement).Where(id => id > 0).Distinct()], ct).ConfigureAwait(false))?.Complete : null;
        return
        [
            .. Order(offers.Select(offer => new Find(
                $"{offer.Item}", offer.Kind.ToString().ToLowerInvariant(), owned.Contains(offer.Item) || (offer.From > 0 && have(offer.Item) > 0) ? 2 : offer.Costs.Count == 0 ? 1 : offer.Costs.Average(cost => Share(have(cost.Item), cost.Amount)),
                (offer.Quest > 0 && !done.Contains(offer.Quest)) || (offer.Achievement > 0 && complete?.Contains(offer.Achievement) != true), offer))).DistinctBy(one => one.Id),
        ];
    }

    private async Task<JsonObject> DescribeAsync(IReadOnlyList<Find> found, CancellationToken ct)
    {
        ItemMatch[] items = [.. found.Select(one => one.Offer is { } offer ? files.FindItem(offer.Item) : null).OfType<ItemMatch>()];
        // The files don't say who has an offer, and the cards of items do.
        var described = items.Length > 0 ? (await cards.DescribeAsync(items, ct).ConfigureAwait(false)).Cards : [];
        var have = await Holdings.ReadAsync(game!, [.. found.SelectMany(one => one.Offer?.Costs.Select(cost => cost.Item) ?? []).Distinct()], ct).ConfigureAwait(false);
        return new JsonObject { ["found"] = new JsonArray([.. found.Select(one => (JsonNode?)(one.Achievement is { } achievement ? DescribeAchievement(one, achievement) : DescribeOffer(one, one.Offer!)))]) };

        JsonObject DescribeOffer(Find one, Offer offer)
        {
            var item = files.FindItem(offer.Item);
            // Some of the shops have no seller there, so the first one with a place is taken.
            var way = ItemTools.List(Array.Find(described, card => (uint?)card["id"] == offer.Item)?["ways"]).OfType<JsonObject>()
                .Where(way => ItemTools.List(way["costs"]).Any(cost => (string?)cost!["name"] == files.FindItem(offer.Costs.Select(price => price.Item).Append(offer.From).First(id => id > 0))?.Name))
                .OrderBy(way => way["place"] is null ? 1 : 0).ThenBy(way => way["by"] is null ? 1 : 0).FirstOrDefault();
            return ItemTools.Tidy(new JsonObject
            {
                ["id"] = one.Id,
                ["name"] = item?.Name,
                ["kind"] = one.Kind,
                ["picture"] = item is null ? null : $"/game/icon/{item.Icon}.png",
                ["percent"] = (int)(Math.Min(one.Percent, 1) * 100),
                ["isDone"] = one.Percent > 1 ? true : null,
                ["isReady"] = one is { Percent: 1, IsLocked: false } ? true : null,
                ["from"] = offer.From > 0 ? files.FindItem(offer.From)?.Name : null,
                ["parts"] = new JsonArray([.. offer.Costs.Select(cost => (JsonNode?)ItemTools.Tidy(new JsonObject
                {
                    ["name"] = files.FindItem(cost.Item)?.Name,
                    ["picture"] = files.FindItem(cost.Item) is { } price ? $"/game/icon/{price.Icon}.png" : null,
                    ["have"] = have(cost.Item),
                    ["need"] = cost.Amount,
                }))]),
                ["first"] = !one.IsLocked || one.Percent > 1 ? null : offer.Quest > 0 && files.Unlocks.FindQuest(offer.Quest) is { } quest ? $"the quest {quest.Name}"
                    : offer.Achievement > 0 ? $"the achievement {files.FindAchievement(offer.Achievement)?.Name}" : "a quest that isn’t done yet",
                ["by"] = way?["by"]?.DeepClone(),
                ["place"] = way?["place"]?.DeepClone(),
                ["pin"] = new JsonObject { ["item"] = offer.Item },
            });
        }

        JsonObject DescribeAchievement(Find one, AchievementMatch achievement) => ItemTools.Tidy(new JsonObject
        {
            ["id"] = one.Id,
            ["name"] = achievement.Name,
            ["kind"] = one.Kind,
            ["picture"] = $"/game/icon/{achievement.Icon}.png",
            ["percent"] = one.Progress is var (count, need) ? (int)(Share(count, need) * 100) : null,
            ["isDone"] = one.Progress is var (all, full) && all >= full ? true : null,
            ["what"] = achievement.Text,
            ["gives"] = achievement.Item > 0 ? files.FindItem(achievement.Item)?.Name : achievement.Title is { } title ? $"the title {title}" : null,
            ["parts"] = one.Progress is var (now, whole) ? new JsonArray(new JsonObject { ["have"] = now, ["need"] = whole }) : null,
            ["pin"] = new JsonObject { ["achievement"] = achievement.Id },
        });
    }

    private static double Share(long have, long need) => need <= 0 ? 1 : Math.Clamp((double)have / need, 0, 1);
}
