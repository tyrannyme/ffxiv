using System;
using System.Collections.Generic;
using System.Linq;

namespace AgentXiv.Game;

/// <param name="Offers">What is for sale on the player's world, cheapest first.</param>
public sealed record MarketPrice(IReadOnlyList<(long Each, int Amount)> Offers)
{
    /// <summary>What this many cost together, or null when nobody sells any. When there aren't enough, the rest counts as much as the last one.</summary>
    public long? Cost(long amount)
    {
        if (Offers.Count == 0)
            return null;
        var cost = 0L;
        foreach (var (each, count) in Offers)
        {
            var taken = Math.Min(amount, count);
            cost += taken * each;
            amount -= taken;
            if (amount == 0)
                return cost;
        }

        return cost + (amount * Offers[^1].Each);
    }
}

public enum How { Have, Merchant, Market, Craft, Gather, Other }

/// <summary>One thing on the list: how many it takes, how many are missing and the best way to get those.</summary>
/// <param name="Cost">What the missing ones cost this way, or null when nobody knows.</param>
/// <param name="Buy">What buying the missing ones costs, when that is possible.</param>
/// <param name="Craft">What making them costs, when the player can.</param>
/// <param name="Recipe">How it is made, also when the player can't.</param>
/// <param name="For">What it goes into, when that isn't only the item itself.</param>
public sealed record CraftLine(uint Item, long Need, long Bags, long Saddlebag, How How, long? Cost, long? Buy, long? Craft, Recipe? Recipe, GatheringNode? Node, IReadOnlyList<uint> For)
{
    public long Missing => Math.Max(0, Need - Bags - Saddlebag);
}

/// <param name="Lines">What it is made of, and below that what those things are made of. Each item is there once, and before its own parts.</param>
/// <param name="Cost">Everything that has to be bought. Null when a price is missing.</param>
public sealed record CraftPlan(Recipe Recipe, long Amount, IReadOnlyList<CraftLine> Lines, long? Cost);

/// <summary>Works out what is still missing for something, and whether to buy or make each part.</summary>
/// <param name="merchants">What merchants sell that the player can walk up to, and the price of one.</param>
public sealed class CraftPlanner(
    Recipes recipes, Workshop workshop, IReadOnlyDictionary<uint, MarketPrice> market, IReadOnlyDictionary<uint, long> merchants, IReadOnlyList<GatheringNode> nodes,
    IReadOnlyDictionary<string, uint> gatherers)
{
    /// <summary>No recipe of the game is deeper, and a mistake in the files must not go on forever.</summary>
    private const int MostSteps = 8;

    /// <summary>The player wants to make or buy these, whatever is cheaper.</summary>
    public IReadOnlySet<uint> AlwaysCraft { get; init; } = new HashSet<uint>();
    public IReadOnlySet<uint> AlwaysBuy { get; init; } = new HashSet<uint>();

    /// <summary>Everything that could be needed for it, so that prices can be asked for once.</summary>
    public static IReadOnlyList<uint> FindParts(Recipes recipes, Workshop workshop, Recipe recipe)
    {
        var found = new List<uint>();
        Add(recipe, 0);
        return found;

        void Add(Recipe one, int steps)
        {
            foreach (var part in one.Parts)
            {
                if (found.Contains(part.Item))
                    continue;
                found.Add(part.Item);
                if (steps < MostSteps && Choose(recipes, workshop, part.Item) is { } next)
                    Add(next, steps + 1);
            }
        }
    }

    /// <summary>The recipe that the player can make, or else the easiest.</summary>
    public static Recipe? Choose(Recipes recipes, Workshop workshop, uint item) =>
        recipes.Find(item).OrderBy(recipe => workshop.CanMake(recipe) ? 0 : 1).ThenByDescending(recipe => workshop.Levels.GetValueOrDefault(recipe.Job)).ThenBy(recipe => recipe.Level).FirstOrDefault();

    public CraftPlan Plan(Recipe recipe, long amount)
    {
        var lines = new List<CraftLine>();
        var left = new Dictionary<uint, long>();
        var need = new Dictionary<uint, long>();
        var uses = new Dictionary<uint, List<uint>>();
        Ask(recipe, amount);

        // Each item comes after everything it is needed for, so by then it is known how many it takes.
        foreach (var item in Sort(recipe))
        {
            if (!need.TryGetValue(item, out var count))
                continue;
            var line = Decide(item, count, left) with { For = uses.GetValueOrDefault(item) ?? [] };
            lines.Add(line);
            if (line.How == How.Craft)
                Ask(line.Recipe!, line.Missing);
        }

        var bought = lines.Where(line => line.Missing > 0 && line.How is not How.Craft).ToArray();
        return new CraftPlan(recipe, amount, lines, bought.Any(line => line.Cost is null) ? null : bought.Sum(line => line.Cost));

        void Ask(Recipe one, long wanted)
        {
            foreach (var part in one.Parts)
            {
                need[part.Item] = need.GetValueOrDefault(part.Item) + (part.Amount * Crafts(one, wanted));
                if (one == recipe)
                    continue;
                if (!uses.TryGetValue(part.Item, out var goesInto))
                    uses[part.Item] = goesInto = [];
                goesInto.Add(one.Item);
            }
        }
    }

    private static long Crafts(Recipe recipe, long amount) => (amount + recipe.Makes - 1) / recipe.Makes;

    private List<uint> Sort(Recipe recipe)
    {
        var sorted = new List<uint>();
        var seen = new HashSet<uint>();
        Visit(recipe, 0);
        sorted.Reverse();
        return sorted;

        // From the last part to the first, so that they come out in the order of the recipe.
        void Visit(Recipe one, int steps)
        {
            foreach (var part in one.Parts.Reverse())
            {
                if (!seen.Add(part.Item))
                    continue;
                if (steps < MostSteps && Choose(recipes, workshop, part.Item) is { } next)
                    Visit(next, steps + 1);
                sorted.Add(part.Item);
            }
        }
    }

    private CraftLine Decide(uint item, long need, Dictionary<uint, long> left)
    {
        var bags = Math.Min(need, workshop.Bags.GetValueOrDefault(item));
        var saddlebag = Math.Min(need - bags, workshop.Saddlebag?.GetValueOrDefault(item) ?? 0);
        left[item] = workshop.Count(item) - bags - saddlebag;
        var missing = need - bags - saddlebag;
        var recipe = Choose(recipes, workshop, item);
        var node = nodes.Where(one => one.Items.Contains(item) && CanGather(one)).OrderBy(one => one.Hours.Count).ThenBy(one => one.Level).FirstOrDefault();
        if (missing == 0)
            return new(item, need, workshop.Bags.GetValueOrDefault(item), saddlebag, How.Have, 0, null, null, recipe, node, []);

        var (shop, board) = Prices(item, missing);
        var buy = shop is { } one && board is { } other ? Math.Min(one, other) : shop ?? board;
        var canMake = recipe is not null && workshop.CanMake(recipe);
        var craft = canMake ? CostOfParts(recipe!, missing, new(left), 1) : null;
        var how = canMake && !AlwaysBuy.Contains(item) && (AlwaysCraft.Contains(item) || buy is null || craft < buy) ? How.Craft
            : buy is null ? node is null ? canMake ? How.Craft : How.Other : How.Gather
            : shop == buy ? How.Merchant : How.Market;
        var cost = how switch { How.Craft => craft, How.Merchant or How.Market => buy, How.Gather => 0, _ => null };
        return new(item, need, bags, saddlebag, how, cost, buy, craft, recipe, node, []);
    }

    private (long? Merchant, long? Market) Prices(uint item, long amount) =>
        (merchants.TryGetValue(item, out var each) ? each * amount : null, market.GetValueOrDefault(item)?.Cost(amount));

    private bool CanGather(GatheringNode node) => gatherers.TryGetValue(node.Job, out var job) && workshop.Levels.GetValueOrDefault(job) >= node.Level;

    /// <summary>The cheapest way to everything a recipe takes, after what the player still has. Null when a price is missing.</summary>
    private long? CostOfParts(Recipe recipe, long amount, Dictionary<uint, long> left, int steps)
    {
        var sum = 0L;
        foreach (var part in recipe.Parts)
        {
            var needed = part.Amount * Crafts(recipe, amount);
            var has = left.TryGetValue(part.Item, out var rest) ? rest : workshop.Count(part.Item);
            var taken = Math.Min(has, needed);
            left[part.Item] = has - taken;
            if (needed == taken)
                continue;
            var missing = needed - taken;
            var (shop, board) = Prices(part.Item, missing);
            var cost = shop < board || board is null ? shop : board;
            if (steps < MostSteps && Choose(recipes, workshop, part.Item) is { } next && workshop.CanMake(next)
                && CostOfParts(next, missing, new(left), steps + 1) is { } made && (cost is null || made < cost))
                cost = made;
            if (cost is null)
                return null;
            sum += cost.Value;
        }

        return sum;
    }
}
