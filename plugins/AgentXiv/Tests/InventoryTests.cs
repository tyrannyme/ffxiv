using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AgentXiv.DevHost;
using AgentXiv.Game.Inventory;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>Moving items can lose nothing, take nothing off and break no gear set, whatever is asked.</summary>
public sealed class InventoryTests
{
    private const uint Dexterity = 2;
    private static readonly Job Rogue = new(29, "ROG", "Rogue", true, [Dexterity], 29);
    private static readonly Job Ninja = new(30, "NIN", "Ninja", true, [Dexterity], 29);
    private static readonly Job Warrior = new(21, "WAR", "Warrior", true, [1], 3);

    private static readonly ItemKind Tea = Thing(1, "Moon Tea", "Meal", 5001);
    private static readonly ItemKind Tonic = Thing(2, "Moon Tonic", "Medicine", 5000);
    private static readonly ItemKind Ore = Thing(3, "Moon Ore", "Metal", 6003);
    private static readonly ItemKind Wood = Thing(4, "Moon Wood", "Lumber", 6004);
    private static readonly ItemKind Card = Thing(5, "Moon Card", "Other", 7006, stack: 1);
    private static readonly ItemKind Hat = Gear(10, "Moon Hat", Place.Head, 2);
    private static readonly ItemKind Cap = Gear(11, "Moon Cap", Place.Head, 2, level: 20);
    private static readonly ItemKind Coat = Gear(12, "Moon Coat", Place.Body, 3);
    private static readonly ItemKind Robe = Gear(13, "Moon Robe", Place.Body, 3, level: 50, blocks: [2]);
    private static readonly ItemKind Ring = Gear(14, "Moon Ring", Place.Rings, 11, slots: [11, 12], unique: true);
    private static readonly ItemKind Band = Gear(15, "Moon Band", Place.Rings, 11, level: 5, slots: [11, 12], tradable: true);
    private static readonly ItemKind Knives = Gear(16, "Moon Knives", Place.MainHand, 0);
    private static readonly ItemKind Daggers = Gear(17, "Moon Daggers", Place.MainHand, 0, level: 40);
    private static readonly ItemKind Axe = Gear(18, "Moon Axe", Place.MainHand, 0, jobs: [Warrior]);
    private static readonly ItemKind Plate = Gear(19, "Moon Plate", Place.Body, 3, level: 90, jobs: [Warrior]);
    private static readonly ItemKind Relic = Gear(21, "Moon Relic", Place.MainHand, 0, level: 30, renown: "a relic weapon");
    private static readonly ItemKind Soul = new()
    {
        Id = 20, Name = "Soul of the Moon", Category = "Soul Crystal", Armoury = Place.SoulCrystals, Slots = [13], Jobs = new HashSet<uint> { Rogue.Id, Ninja.Id }, CrystalOf = Ninja, EquipLevel = 30,
    };

    private static readonly ItemKind[] Things = [Tea, Tonic, Ore, Wood, Card];
    private static readonly ItemKind[] Wearable = [Hat, Cap, Coat, Robe, Ring, Band, Knives, Daggers, Axe, Plate, Soul];

    // ── Whatever is asked ───────────────────────────────────────────────────

    /// <summary>Set it higher to look longer: AGENTXIV_PLANS=100000 dotnet test</summary>
    private static readonly int Plans = int.TryParse(Environment.GetEnvironmentVariable("AGENTXIV_PLANS"), out var plans) ? plans : 3000;

    [Fact]
    public async Task Random_requests_never_lose_anything_take_anything_off_or_break_a_gear_set()
    {
        var noWay = 0;
        for (var seed = 0; seed < Plans; seed++)
        {
            var random = new Random(seed);
            var bags = new MadeUpBags(MakeBags(random)) { Delay = random.Next(3) };
            var organizer = Create(bags);
            var start = bags.Now;
            var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;
            var join = random.Next(4) == 0;

            var agrees = random.Next(3) == 0;
            if (agrees)
                organizer.Show(start.Stacks.Keys.Select(nameOf), new Said("1"));

            var done = (await organizer.OrganizeAsync(MakeGroups(random, start, nameOf), random.Next(2) == 0, join, new Said("2", HasAgreed: random.Next(2) == 0 || agrees), default))!;

            Assert.True(done.Stopped is null || done.Change is null, $"Plan {seed} stopped: {done.Stopped}");
            Check(start, bags.Now, join, $"Plan {seed}", agrees);
            if (done.Change is null)
                continue;

            var card = (await ChangeCard.DescribeAsync(organizer, done.Change.Id, default))!;
            Assert.All(card["items"]!.AsArray(), item => Assert.True((int)item!["after"]!["page"]! >= 0, $"Plan {seed}"));
            var stays = done.Change.Moved.Count(one => Rules.FindProblem(start, one.Item, one.End.Place, one.Start.Place) is not null);
            var after = bags.Now;
            var back = (await organizer.PutBackAsync(done.Change, default))!.Value;
            Check(after, bags.Now, false, $"Plan {seed} back", true);
            if (back.Stopped is not null)
            {
                Assert.True(back.Stopped.Contains("empty slot", StringComparison.Ordinal) || back.Stays.Count == done.Change.Moved.Count(), $"Plan {seed}: {back.Stopped}");
                noWay++;
                continue;
            }

            Assert.Equal((stays, done.Change.Moved.Count() - stays), (back.Stays.Count(item => !item.Reason.StartsWith("something else", StringComparison.Ordinal)), back.Returned + back.Stays.Count - stays));
            if (stays == 0 && !join)
                Assert.Equal(Draw(start), Draw(bags.Now));
        }

        // Only bags without a single empty slot can be in the way.
        Assert.InRange(noWay, 0, Plans / 10);
    }

    [Fact]
    public async Task Whatever_happens_in_the_middle_nothing_is_lost_and_it_stops()
    {
        for (var seed = 0; seed < Plans; seed++)
        {
            var random = new Random(seed);
            var bags = new MadeUpBags(MakeBags(random));
            var organizer = Create(bags);
            var start = bags.Now;
            var groups = MakeGroups(random, start, (await organizer.LookAsync(default))!.Value.NameOf);
            var (trouble, happened) = (random.Next(4), false);
            bags.Meddle = (self, count) =>
            {
                if (happened || count < trouble)
                    return null;
                happened = true;
                switch (random.Next(3))
                {
                    case 0:
                        return "The game refused it.";
                    case 1:
                        self.Replace(self.Now.Stacks, notNow: "You're in combat.");
                        return null;
                    default:
                        // The player drags something themselves.
                        var from = self.Now.Stacks.Keys.Where(spot => spot.Place == Place.Bags).OrderBy(_ => random.Next()).FirstOrDefault();
                        var to = new Spot(Place.Bags, random.Next(140));
                        if (self.Now[from] is { } item && self.Now[to]?.IsSameItem(item) != true)
                            self.Drag(from, to);
                        return null;
                }
            };

            var done = (await organizer.OrganizeAsync(groups, random.Next(2) == 0, false, new Said("1"), default))!;

            Check(start, bags.Now, false, $"Plan {seed}");
            if (done.Change is not { } change)
                continue;
            bags.Replace(bags.Now.Stacks);
            var before = bags.Now;
            await organizer.PutBackAsync(change, default);
            Check(before, bags.Now, false, $"Plan {seed} back", true);
        }
    }

    /// <summary>Looks only at the bags, and not at what the code says about them.</summary>
    private static void Check(BagsNow start, BagsNow end, bool mayJoin, string what, bool hasAgreed = false)
    {
        Assert.True(Total(start).SequenceEqual(Total(end)), $"{what} lost or made something");
        if (!mayJoin)
            Assert.True(All(start).SequenceEqual(All(end)), $"{what} changed a stack");
        Assert.True(In(start, Place.Worn).SequenceEqual(In(end, Place.Worn)), $"{what} changed what is worn");
        Assert.True(end.Stacks.All(stack => !stack.Key.Place.IsArmoury() || stack.Value.Kind.Armoury == stack.Key.Place), $"{what} put something into the wrong part");
        foreach (var (id, isHighQuality) in hasAgreed ? [] : start.Sets.SelectMany(set => set.Items).Distinct())
        {
            bool IsIt(KeyValuePair<Spot, Stack> stack) => stack.Value.Kind.Id == id && stack.Value.IsHighQuality == isHighQuality;
            Assert.True(end.Stacks.Count(stack => IsIt(stack) && stack.Key.Place.IsArmoury()) >= start.Stacks.Count(stack => IsIt(stack) && stack.Key.Place.IsArmoury()), $"{what} took {id} out of the armoury chest");
            Assert.True(end.Stacks.Count(stack => IsIt(stack) && stack.Key.Place.IsSaddlebag()) <= start.Stacks.Count(stack => IsIt(stack) && stack.Key.Place.IsSaddlebag()), $"{what} put {id} into a saddlebag");
        }

        static IEnumerable<string> Total(BagsNow now) => now.Stacks.Values.GroupBy(stack => (stack.Kind.Name, stack.IsHighQuality, stack.Details)).Select(item => $"{item.Key} {item.Sum(stack => stack.Quantity)}").Order();
        static IEnumerable<string> All(BagsNow now) => now.Stacks.Values.Select(stack => $"{stack} {stack.Details}").Order();
        static IEnumerable<string> In(BagsNow now, Place place) => now.Stacks.Where(stack => stack.Key.Place == place).Select(stack => $"{stack.Key} {stack.Value}").Order();
    }

    private static string Draw(BagsNow now) => string.Join('\n', now.Stacks.OrderBy(stack => stack.Key.Place).ThenBy(stack => stack.Key.Index).Select(stack => $"{stack.Key} {stack.Value} {stack.Value.Details}"));

    /// <summary>Some bags are full, some items are there twice, and some sets name a copy that isn't there.</summary>
    private static BagsNow MakeBags(Random random)
    {
        var sizes = Enum.GetValues<Place>().ToDictionary(place => place, place => place switch { Place.Bags => 140, Place.Worn => 14, Place.Saddlebag or Place.SecondSaddlebag => 70, _ => 8 });
        if (random.Next(2) == 0)
            sizes.Remove(Place.SecondSaddlebag);
        if (random.Next(4) == 0)
            sizes.Remove(Place.Saddlebag);
        var stacks = new Dictionary<Spot, Stack>();
        foreach (var (place, size) in sizes)
        {
            var full = random.Next(4) == 0 ? 1 : random.NextDouble();
            foreach (var index in Enumerable.Range(0, size).Where(_ => random.NextDouble() < full))
            {
                var choices = place == Place.Worn ? Wearable.Where(item => item.Slots.Contains(index)).ToArray() : place.IsArmoury() ? Wearable.Where(item => item.Armoury == place).ToArray()
                    : [.. Things, .. Things, .. Wearable];
                if (choices.Length > 0)
                    stacks[new Spot(place, index)] = MakeStack(choices[random.Next(choices.Length)], random);
            }
        }

        return new BagsNow
        {
            Stacks = stacks,
            Sizes = sizes,
            Sets = [.. Enumerable.Range(0, random.Next(4)).Select(number => new GearSet($"Set {number}", [.. Wearable.Where(_ => random.Next(3) == 0).Select(item => (item.Id, random.Next(2) == 0))]))],
            Wearer = new Wearer(Rogue, 50),
            Layout = Enum.GetValues<BagLayout>()[random.Next(4)],
        };
    }

    private static Stack MakeStack(ItemKind kind, Random random) => new(kind, random.Next(2) == 0, random.Next(5) == 0 ? kind.StackSize : random.Next(1, kind.StackSize + 1),
        Details: random.Next(6) == 0 ? "dyed" : "", IsLocked: random.Next(60) == 0);

    /// <summary>Also asks for what isn't allowed: worn things, gear sets, tabs that don't exist and the same item twice.</summary>
    private static (IReadOnlyList<string>, Group)[] MakeGroups(Random random, BagsNow now, Func<Spot, string> nameOf)
    {
        var all = now.Stacks.Keys.ToArray();
        return [.. Enumerable.Range(0, random.Next(5)).Select(_ => ((IReadOnlyList<string>)[.. random.GetItems(all, random.Next(all.Length < 1 ? 1 : 60)).Select(nameOf)],
            new Group([], Enum.GetValues<Place>()[random.Next(5) == 0 ? random.Next(16) : random.Next(3) switch { 0 => (int)Place.Saddlebag, 1 => (int)Place.SecondSaddlebag, _ => 0 }],
                Enum.GetValues<Corner>()[random.Next(5)], random.Next(3) == 0 ? random.Next(-2, 9) : null)))];
    }

    // ── What the player sees ────────────────────────────────────────────────

    [Theory]
    [InlineData(BagLayout.AllAtOnce, Corner.BottomRight, null, new[] { 139, 138, 137, 136, 135, 134 })]
    [InlineData(BagLayout.AllAtOnce, Corner.TopRight, null, new[] { 39, 38, 37, 36, 35, 44 })]
    [InlineData(BagLayout.AllAtOnce, Corner.BottomLeft, 3, new[] { 100, 101, 102, 103, 104, 95 })]
    [InlineData(BagLayout.TwoTabs, Corner.BottomRight, 1, new[] { 69, 68, 67, 66, 65, 64 })]
    [InlineData(BagLayout.TwoTabs, Corner.TopLeft, 2, new[] { 70, 71, 72, 73, 74, 75 })]
    [InlineData(BagLayout.FourTabs, Corner.TopLeft, 3, new[] { 70, 71, 72, 73, 74, 75 })]
    [InlineData(BagLayout.FourTabs, Corner.BottomRight, null, new[] { 139, 138, 137, 136, 135, 134 })]
    public void A_corner_is_one_of_what_the_window_shows(BagLayout layout, Corner corner, int? tab, int[] slots) =>
        Assert.Equal(slots, Arranger.OrderFrom(corner, tab, layout).Take(6).Select(spot => spot.Index));

    [Fact]
    public void Every_corner_leads_through_all_slots_once() => Assert.All(
        from layout in Enum.GetValues<BagLayout>() from corner in Enum.GetValues<Corner>() from tab in new int?[] { null, -1, 1, 2, 3, 4, 9 } select Arranger.OrderFrom(corner, tab, layout),
        order => Assert.Equal(Enumerable.Range(0, 140), order.Select(spot => spot.Index).Order()));

    [Fact]
    public async Task Puts_a_group_into_the_corner_and_only_makes_room_there()
    {
        var bags = new MadeUpBags(Bags([(0, Tea, 5), (1, Ore, 9), (7, Tonic, 3), (139, Wood, 4)]));
        var organizer = Create(bags);
        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;

        var done = await organizer.OrganizeAsync([([nameOf(InBags(0)), nameOf(InBags(7))], new Group([], Place.Bags, Corner.BottomRight))], false, false, new Said("1"), default);

        // The wood changes places with the tea, so this takes two moves.
        Assert.Equal("0 Moon Wood ×4, 1 Moon Ore ×9, 138 Moon Tonic ×3, 139 Moon Tea ×5", List(bags.Now));
        Assert.Equal(2, done!.Change!.Moves);
        Assert.Equal((3, 0, null), await BackAsync(organizer, done.Change));
        Assert.Equal("0 Moon Tea ×5, 1 Moon Ore ×9, 7 Moon Tonic ×3, 139 Moon Wood ×4", List(bags.Now));
        Assert.True(done.Change.IsPutBack);
    }

    [Fact]
    public async Task Tidies_the_rest_by_kind_without_gaps()
    {
        var bags = new MadeUpBags(Bags([(3, Wood, 5), (9, Ore, 9), (20, Tonic, 3), (40, Ore, 40), (41, Tea, 4), (77, Hat, 1)]));
        var organizer = Create(bags);
        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;

        await organizer.OrganizeAsync([([nameOf(InBags(20)), nameOf(InBags(41))], new Group([], Place.Bags, Corner.BottomRight))], true, false, new Said("1"), default);

        Assert.Equal("0 Moon Hat, 1 Moon Ore ×40, 2 Moon Ore ×9, 3 Moon Wood ×5, 138 Moon Tea ×4, 139 Moon Tonic ×3", List(bags.Now));
    }

    [Fact]
    public async Task Joins_stacks_only_when_asked()
    {
        var organizer = Create(new MadeUpBags(Bags([(0, Tea, 60), (5, Tea, 60), (9, Tea, 99)])));
        await organizer.OrganizeAsync([], true, false, new Said("1"), default);
        Assert.Equal("0 Moon Tea ×99, 1 Moon Tea ×60, 2 Moon Tea ×60", List((await organizer.LookAsync(default))!.Value.Now));
        var done = await organizer.OrganizeAsync([], true, true, new Said("1"), default);
        Assert.Equal("0 Moon Tea ×99, 1 Moon Tea ×99, 2 Moon Tea ×21", List((await organizer.LookAsync(default))!.Value.Now));
        Assert.Equal(1, done!.Change!.Joined);
    }

    [Fact]
    public async Task Says_so_when_full_bags_leave_no_way()
    {
        // Two started stacks of the same item in each other's place would join, and there is no slot to wait in.
        var full = Enumerable.Range(0, 140).Select(index => index < 2 ? (index, Tea, 10 + index * 10) : (index, Ore, 99));
        var bags = new MadeUpBags(Bags(full));
        var organizer = Create(bags);
        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;

        var done = await organizer.OrganizeAsync([([nameOf(InBags(1)), nameOf(InBags(0))], new Group([], Place.Bags, Corner.TopLeft))], false, false, new Said("1"), default);

        Assert.Contains("empty slot", done!.Stopped, StringComparison.Ordinal);
        Assert.Empty(bags.Sent);
    }

    [Fact]
    public async Task Names_that_are_old_or_made_up_move_nothing()
    {
        var bags = new MadeUpBags(Bags([(0, Tea, 5), (1, Ore, 9)]));
        var organizer = Create(bags);
        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;
        var (tea, ore) = (nameOf(InBags(0)), nameOf(InBags(1)));
        bags.Drag(InBags(0), InBags(50));

        foreach (var name in new[] { tea, "1", "Moon Ore", "aa1", "" })
            await Assert.ThrowsAsync<ArgumentException>(() => organizer.OrganizeAsync([([ore, name], new Group([], Place.Bags, Corner.BottomRight))], true, false, new Said("1"), default));
        Assert.Empty(bags.Sent);
        // What nobody touched keeps its name, also after we moved it.
        await organizer.OrganizeAsync([([ore], new Group([], Place.Bags, Corner.BottomRight))], false, false, new Said("1"), default);
        Assert.Equal(ore, (await organizer.LookAsync(default))!.Value.NameOf(InBags(139)));
    }

    [Fact]
    public async Task Stops_when_a_fight_starts_and_can_put_back_what_it_did()
    {
        var bags = new MadeUpBags(Bags([(0, Tea, 5), (1, Ore, 9), (2, Tonic, 3)]));
        var organizer = Create(bags);
        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;
        bags.Meddle = (self, count) =>
        {
            if (count == 2)
                self.Replace(self.Now.Stacks, notNow: "You're in combat.");
            return null;
        };

        var done = await organizer.OrganizeAsync([([nameOf(InBags(0)), nameOf(InBags(1)), nameOf(InBags(2))], new Group([], Place.Bags, Corner.BottomRight))], false, false, new Said("1"), default);

        Assert.Equal(("You're in combat.", 2, 3), (done!.Stopped, done.Change!.Moves, done.Planned));
        Assert.Equal("You're in combat.", (await organizer.PutBackAsync(done.Change, default))!.Value.Stopped);
        bags.Meddle = null;
        bags.Replace(bags.Now.Stacks);
        // The player used some of the ore, so that one stays.
        bags.Replace(bags.Now.Stacks.ToDictionary(stack => stack.Key, stack => stack.Value.Kind == Ore ? stack.Value with { Quantity = 4 } : stack.Value));
        Assert.Equal((1, 1, null), await BackAsync(organizer, done.Change));
        Assert.Equal("0 Moon Tea ×5, 2 Moon Tonic ×3, 138 Moon Ore ×4", List(bags.Now));
    }

    // ── Gear sets ───────────────────────────────────────────────────────────

    [Fact]
    public async Task What_a_gear_set_needs_stays_in_the_armoury_chest()
    {
        var bags = new MadeUpBags(Bags([(0, Hat, 1), (1, Coat, 1)], [(new(Place.Head, 0), Hat), (new(Place.Head, 1), Cap), (new(Place.Worn, 0), Knives)],
            [new GearSet("Raid", [(Hat.Id, false), (Coat.Id, true), (Knives.Id, false)])]));
        var organizer = Create(bags);
        var look = (await organizer.LookAsync(default))!.Value;

        // Which of the two hats the set means is unknown, and the set's own coat isn't there, so the other one counts.
        Assert.Equal(["Moon Coat", "Moon Hat", "Moon Hat", "Moon Knives"], look.Now.Stacks.Where(stack => look.Now.IsOnSet(stack.Value)).Select(stack => stack.Value.Kind.Name).Order());
        var all = look.Now.Stacks.Keys.Select(look.NameOf).ToArray();
        var done = await organizer.OrganizeAsync([(all, new Group([], Place.Saddlebag))], false, false, new Said("1"), default);

        Assert.Equal("0 Moon Hat, 1 Moon Coat", List(bags.Now));
        Assert.Equal(["Moon Cap"], bags.Now.Stacks.Where(stack => stack.Key.Place == Place.Saddlebag).Select(stack => stack.Value.Kind.Name));
        Assert.Contains(done!.LeftOut, item => item.Reason.Contains("gear set Raid", StringComparison.Ordinal));
        Assert.Contains(done.LeftOut, item => item.Item.Kind == Knives && item.Reason.Contains("worn", StringComparison.Ordinal));
    }

    [Fact]
    public async Task What_is_needed_leaves_only_when_the_player_says_so()
    {
        var bags = new MadeUpBags(Bags([], [(new(Place.Head, 0), Hat), (new(Place.Head, 1), Cap), (new(Place.MainHand, 0), Relic), (new(Place.Worn, 0), Knives)], [new GearSet("Raid", [(Hat.Id, false)])]));
        var organizer = Create(bags);
        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;
        var (hat, relic) = (nameOf(new(Place.Head, 0)), nameOf(new(Place.MainHand, 0)));

        // The AI can't agree for the player, not in the message it asks in and not without asking.
        Assert.Equal(2, (await Store([hat, relic], new Said("1", "store it", true))).LeftOut.Count);
        Assert.Equal(2, (await Store([hat, relic], new Said("1", "store it", true))).LeftOut.Count);
        Assert.Equal(2, (await Store([hat, relic], new Said("2", "hm", false))).LeftOut.Count);
        Assert.Empty(bags.Sent);
        // Naming it is enough.
        Assert.Equal(Hat, Assert.Single((await Store([hat, relic], new Said("3", "put the moon RELIC there"))).LeftOut).Item.Kind);
        Assert.Empty((await Store([hat], new Said("4", "yes", true))).LeftOut);
        Assert.Equal(["Moon Cap", "Moon Knives"], bags.Now.Stacks.Where(stack => stack.Key.Place != Place.Saddlebag).Select(stack => stack.Value.Kind.Name).Order());

        async Task<Organized> Store(string[] items, Said said) => (await organizer.OrganizeAsync([(items, new Group([], Place.Saddlebag))], false, false, said, default))!;
    }

    // ── Wearing ─────────────────────────────────────────────────────────────

    [Fact]
    public async Task A_new_ninja_gets_the_crystal_and_the_best_for_every_empty_slot()
    {
        var bags = new MadeUpBags(Bags([(0, Coat, 1), (1, Ring, 1), (2, Ring, 1), (3, Plate, 1), (4, Daggers, 1)],
            [(new(Place.Worn, 0), Knives), (new(Place.SoulCrystals, 0), Soul), (new(Place.Head, 0), Hat), (new(Place.Head, 1), Cap), (new(Place.Body, 0), Robe)]));
        var organizer = Create(bags);

        var done = (await organizer.EquipAsync(null, Ninja, false, "1", default))!;

        // The robe is better than the coat, but it would keep the head empty. Only one of the rings can be worn.
        Assert.Equal(["soul crystal Soul of the Moon", "head Moon Cap", "body Moon Coat", "right ring Moon Ring"], done.On.Select(choice => $"{Outfit.SlotNames[choice.Slot]} {choice.Item.Kind.Name}"));
        Assert.Equal(Ninja, done.Job);
        // The weapon stays in hand, and the answer names the better one.
        Assert.Equal(Knives, bags.Now[new Spot(Place.Worn, 0)]!.Kind);
        Assert.Equal((Daggers, Knives), done.Better.Select(one => (one.Better.Item.Kind, one.Worn.Kind)).First());
        Assert.Contains("left ring", done.Empty);
    }

    [Fact]
    public async Task In_a_duty_gear_stays_on_and_saddlebags_stay_closed()
    {
        var start = Bags([(0, Hat, 1), (1, Ore, 5), (2, Tea, 1)], [(new(Place.Worn, 0), Knives)]);
        var bags = new MadeUpBags(new BagsNow { Stacks = start.Stacks, Sizes = start.Sizes, Wearer = start.Wearer, Layout = start.Layout, IsInDuty = true });
        var organizer = Create(bags);
        Assert.Equal("You're in a duty.", (await organizer.EquipAsync(null, null, true, "1", default))!.Stopped);

        var nameOf = (await organizer.LookAsync(default))!.Value.NameOf;
        var done = (await organizer.OrganizeAsync(
            [([nameOf(InBags(1))], new Group([], Place.Saddlebag)), ([nameOf(InBags(2))], new Group([], Place.Bags, Corner.BottomRight))], false, false, new Said(""), default))!;
        Assert.Contains("inside a duty", Assert.Single(done.LeftOut).Reason, StringComparison.Ordinal);
        Assert.Equal(new Spot(Place.Bags, 139), Assert.Single(bags.Sent).To);
    }

    [Fact]
    public async Task Another_weapon_is_the_players_to_take()
    {
        var bags = new MadeUpBags(Bags([(0, Axe, 1)], [(new(Place.Worn, 0), Knives), (new(Place.Head, 0), Hat)]));
        var done = (await Create(bags).EquipAsync(null, Warrior, false, "1", default))!;
        Assert.True(done.NeedsWeapon);
        Assert.Equal(Axe, done.Weapon!.Item.Kind);
        Assert.Empty(bags.Sent);
    }

    [Fact]
    public async Task The_crystal_waits_when_something_worn_would_come_off()
    {
        var bags = new MadeUpBags(Bags([], [(new(Place.Worn, 0), Knives), (new(Place.Worn, 3), Gear(30, "Moon Vest", Place.Body, 3, jobs: [Rogue])), (new(Place.SoulCrystals, 0), Soul)]));
        var organizer = Create(bags);
        var soul = (await organizer.LookAsync(default))!.Value.NameOf(new Spot(Place.SoulCrystals, 0));
        var done = (await organizer.EquipAsync([soul], null, true, "1", default))!;
        Assert.Contains("would come off", Assert.Single(done.LeftOut).Reason, StringComparison.Ordinal);
        Assert.Empty(bags.Sent);
    }

    [Fact]
    public async Task What_can_still_be_sold_needs_a_yes_in_a_later_message()
    {
        var bags = new MadeUpBags(Bags([(0, Band, 1)], [(new(Place.Worn, 0), Knives)]));
        var organizer = Create(bags);

        // The AI can't agree for the player, and not in the message it asks in.
        Assert.Equal(Band, Assert.Single((await organizer.EquipAsync(null, null, true, "1", default))!.Ask).Item.Kind);
        Assert.Single((await organizer.EquipAsync(null, null, true, "1", default))!.Ask);
        Assert.Single((await organizer.EquipAsync(null, null, false, "2", default))!.Ask);
        Assert.Empty(bags.Sent);
        Assert.Equal(Band, Assert.Single((await organizer.EquipAsync(null, null, true, "3", default))!.On).Item.Kind);
    }

    private static Spot InBags(int index) => new(Place.Bags, index);

    private static string List(BagsNow now) => string.Join(", ", now.Stacks.Where(stack => stack.Key.Place == Place.Bags).OrderBy(stack => stack.Key.Index).Select(stack => $"{stack.Key.Index} {stack.Value}"));

    private static async Task<(int Returned, int Stays, string? Stopped)> BackAsync(Organizer organizer, Change change)
    {
        var back = (await organizer.PutBackAsync(change, default))!.Value;
        return (back.Returned, back.Stays.Count, back.Stopped);
    }

    private static BagsNow Bags(IEnumerable<(int Index, ItemKind Kind, int Quantity)> items, IEnumerable<(Spot Spot, ItemKind Kind)>? elsewhere = null, IReadOnlyList<GearSet>? sets = null) => new()
    {
        Stacks = items.Select(item => (Spot: InBags(item.Index), item.Kind, item.Quantity)).Concat((elsewhere ?? []).Select(item => (item.Spot, item.Kind, Quantity: 1)))
            .ToDictionary(item => item.Spot, item => new Stack(item.Kind, false, item.Quantity)),
        Sizes = Enum.GetValues<Place>().ToDictionary(place => place, place => place switch { Place.Bags => 140, Place.Worn => 14, _ => 35 }),
        Sets = sets ?? [],
        Wearer = new Wearer(Rogue, 50),
        Layout = BagLayout.AllAtOnce,
    };

    private static Organizer Create(MadeUpBags bags) => new(bags) { Pause = _ => Task.CompletedTask, Patience = TimeSpan.Zero };

    private static ItemKind Thing(uint id, string name, string category, int order, int stack = 99) =>
        new() { Id = id, Name = name, Category = category, Order = order, StackSize = stack, IsTradable = true };

    private static ItemKind Gear(uint id, string name, Place part, int slot, int level = 10, int[]? slots = null, int[]? blocks = null, bool unique = false, bool tradable = false, Job[]? jobs = null, string? renown = null) => new()
    {
        Id = id, Name = name, Category = part.ToString(), Order = (int)part, ItemLevel = level, EquipLevel = 1, Armoury = part, Slots = slots ?? [slot], Blocks = blocks ?? [], IsUnique = unique,
        IsTradable = tradable, Renown = renown, Jobs = (jobs ?? [Rogue, Ninja]).Select(job => job.Id).ToHashSet(), Defense = 1, Stats = new Dictionary<uint, int> { [Dexterity] = level }, HighQualityStats = new Dictionary<uint, int> { [Dexterity] = level + 2 },
    };
}
