using System;
using System.Collections.Generic;
using System.Linq;
using Lumina;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Closest;

/// <summary>What a collector looks for. Looks are emotes, hairstyles, barding, facewear and fashion accessories.</summary>
public enum Collectible { Mount, Minion, Look, Music, Card, Relic }

public sealed record Price(uint Item, long Amount);

/// <summary>Something that somebody in the game gives for something else.</summary>
/// <param name="Quest">What has to be done before they do, or 0.</param>
/// <param name="Achievement">The same for an achievement.</param>
/// <param name="From">For a relic: the weapon or tool that becomes this one.</param>
public sealed record Offer(uint Item, Collectible Kind, IReadOnlyList<Price> Costs, uint Quest = 0, uint Achievement = 0, uint From = 0)
{
    /// <summary>Weapons and tools of a relic have purple names.</summary>
    private const byte RelicRarity = 4;

    private const uint Gil = 1;

    /// <summary>The Moogle Treasure Trove takes them. The game's files don't say that its shops are only there for some weeks.</summary>
    private const string EventCoins = "Irregular Tomestone";

    /// <summary>What using an item does, in the game's Action sheet.</summary>
    private static readonly Dictionary<uint, Collectible> Uses = new()
    {
        [1322] = Collectible.Mount, [853] = Collectible.Minion, [2633] = Collectible.Look, [1013] = Collectible.Look, [20086] = Collectible.Look, [37312] = Collectible.Look,
        [25183] = Collectible.Music, [3357] = Collectible.Card,
    };

    /// <summary>Every offer in the game but those of events, which are only there for some weeks, and those for scrips.</summary>
    public static Offer[] ReadAll(GameData data)
    {
        var items = data.GetExcelSheet<Item>()!;
        // These shops name a tomestone by its place among the ones that duties give.
        var stones = data.GetExcelSheet<TomestonesItem>()!.Where(stone => stone is { Item.RowId: > 0, Tomestones.RowId: > 0 }).ToDictionary(stone => stone.Tomestones.RowId, stone => stone.Item.RowId);
        var offers = new List<Offer>();
        foreach (var shop in data.GetExcelSheet<SpecialShop>()!.Where(shop => shop.RequiredFestival.RowId == 0))
        {
            foreach (var trade in shop.Item)
            {
                Price?[] costs = [.. trade.ItemCosts.Where(cost => cost.ItemCost.RowId > 0 && cost.CurrencyCost > 0).Select(cost => cost.CostType switch
                {
                    2 => stones.TryGetValue(cost.ItemCost.RowId, out var stone) ? new Price(stone, cost.CurrencyCost) : null,
                    3 => null,
                    _ => new Price(cost.ItemCost.RowId, cost.CurrencyCost),
                })];
                // With an unknown price, or none, there is nothing to count.
                if (costs.Length == 0 || costs.Contains(null) || costs.Any(cost => items.GetRowOrDefault(cost!.Item)?.Name.ExtractText().StartsWith(EventCoins, StringComparison.Ordinal) == true))
                    continue;
                var quest = trade.Quest.RowId > 0 ? trade.Quest.RowId : shop.Quest.RowId;
                foreach (var gives in trade.ReceiveItems.Where(gives => gives.Item.RowId > 0))
                {
                    if (items.GetRowOrDefault(gives.Item.RowId) is not { } item)
                        continue;
                    if (Uses.TryGetValue(item.ItemAction.ValueNullable?.Action.RowId ?? 0, out var kind))
                        offers.Add(new(item.RowId, kind, costs!, quest, trade.AchievementUnlock.RowId));
                    else if (IsRelic(item) && costs.FirstOrDefault(cost => items.GetRowOrDefault(cost!.Item) is { } from && IsHeld(from) && from.LevelItem.RowId < item.LevelItem.RowId) is { } old)
                        offers.Add(new(item.RowId, Collectible.Relic, [.. costs.Where(cost => cost != old).OfType<Price>()], quest, trade.AchievementUnlock.RowId, old.Item));
                }
            }
        }

        foreach (var sold in data.GetSubrowExcelSheet<GilShopItem>()!.SelectMany(shop => shop))
        {
            if (sold.Item.ValueNullable is { PriceMid: > 0 } item && Uses.TryGetValue(item.ItemAction.ValueNullable?.Action.RowId ?? 0, out var kind))
                offers.Add(new(item.RowId, kind, [new(Gil, item.PriceMid)], sold.QuestRequired.Select(quest => quest.RowId).FirstOrDefault(quest => quest > 0), sold.AchievementRequired.RowId));
        }

        return [.. offers.DistinctBy(offer => (offer.Item, offer.Quest, offer.Achievement, string.Join(' ', offer.Costs)))];

        static bool IsHeld(Item item) => item.EquipSlotCategory.ValueNullable is { } slot && (slot.MainHand == 1 || slot.OffHand == 1);
        static bool IsRelic(Item item) => item.Rarity == RelicRarity && IsHeld(item);
    }
}

/// <param name="Item">What it gives, or 0.</param>
/// <param name="Title">The title it gives.</param>
public sealed record AchievementMatch(uint Id, string Name, string Text, uint Icon, int Points, uint Item, string? Title)
{
    public static AchievementMatch[] ReadAll(GameData data) => [.. data.GetExcelSheet<Achievement>()!
        .Where(one => one.RowId > 0 && !one.Name.IsEmpty)
        .Select(one => new AchievementMatch(one.RowId, one.Name.ExtractText(), one.Description.ExtractText(), one.Icon, one.Points, one.Item.RowId,
            one.Title is { RowId: > 0, ValueNullable: { } title } && title.Masculine.ExtractText() is { Length: > 0 } name ? name : null))];
}

/// <summary>What the running game says about achievements.</summary>
/// <param name="Near">Those that the game itself counts as nearly complete. Null when it hasn't said which.</param>
/// <param name="Complete">Which of those that were asked about are complete. Null when it doesn't know.</param>
public sealed record AchievementsNow(IReadOnlyList<uint>? Near, IReadOnlySet<uint>? Complete);
