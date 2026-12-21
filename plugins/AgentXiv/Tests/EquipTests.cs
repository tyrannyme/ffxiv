using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.DevHost;
using AgentXiv.Game.Inventory;
using Xunit;
using static AgentXiv.Tests.InventoryTests;

namespace AgentXiv.Tests;

/// <summary>
/// Putting gear on: only what was asked, nothing is lost, and it can all go back. The made-up game throws when a gear set with a
/// missing piece is worn, because the real one would then ask the player what to wear instead.
/// </summary>
public sealed class EquipTests
{
    private static readonly Job[] Jobs = [Rogue, Ninja, Marauder, Warrior];
    private static readonly ItemKind Vest = Gear(30, "Moon Vest", Place.Body, 3, level: 30, jobs: [Rogue]);
    private static readonly ItemKind Edge = Gear(31, "Toad Edge", Place.MainHand, 0, level: 25, jobs: [Ninja], renown: "an ultimate weapon");
    private static readonly ItemKind Hood = Gear(32, "Toad Hood", Place.Head, 2, level: 12);
    private static readonly ItemKind Mail = Gear(33, "Toad Mail", Place.Body, 3, level: 12);
    private static readonly ItemKind WarriorSoul = new()
    {
        Id = 34, Name = "Soul of the Sun", Category = "Soul Crystal", Armoury = Place.SoulCrystals, Slots = [13], Jobs = new HashSet<uint> { Marauder.Id, Warrior.Id }, CrystalOf = Warrior, EquipLevel = 30,
    };

    internal static readonly ItemKind[] Everything = [.. Wearable, Vest, Edge, Hood, Mail, WarriorSoul];
    private static readonly Fight Toad = new("TOD", "The Epic of the Toad", 50);

    // ── Whatever is asked ───────────────────────────────────────────────────

    [Fact]
    public async Task Random_outfits_lose_nothing_and_go_back()
    {
        var (worn, wasFull) = (0, 0);
        for (var seed = 0; seed < Plans; seed++)
        {
            var random = new Random(seed);
            var bags = new MadeUpBags(MakeBags(random)) { Delay = random.Next(3) };
            var organizer = Create(bags);
            var start = bags.Now;

            var done = (await AskAsync(organizer, random, start))!;

            var end = bags.Now;
            Check(start, end, $"Outfit {seed}");
            Assert.True(done.Stopped is null || done.Change is null, $"Outfit {seed} stopped in the middle: {done.Stopped}");
            Assert.True(ReferenceEquals(done.Change, null) == (Draw(start) == Draw(end)), $"Outfit {seed} hides what it did");
            if (done.Change is null)
                continue;
            worn++;
            var card = (await ChangeCard.DescribeAsync(organizer, done.Change.Id, default))!;
            Assert.All(card["items"]!.AsArray(), item => Assert.True((int)item!["after"]!["page"]! >= 0, $"Outfit {seed}"));

            var back = (await organizer.PutBackAsync(Reload(done.Change), default))!.Value;
            Check(start, bags.Now, $"Outfit {seed} back");
            if (back.Stopped is null && back.Stays.Count == 0)
                Assert.True(Draw(start) == Draw(bags.Now), $"Outfit {seed} didn't go back to what it was");
            else
                wasFull++;
        }

        Assert.InRange(worn, Plans / 2, Plans);
        Assert.InRange(wasFull, 0, worn / 20);
    }

    [Fact]
    public async Task Whatever_happens_in_the_middle_nothing_is_lost()
    {
        for (var seed = 0; seed < Plans; seed++)
        {
            var random = new Random(seed);
            var bags = new MadeUpBags(MakeBags(random));
            var organizer = Create(bags);
            var start = bags.Now;
            var kind = Meddle(bags, random);

            var done = (await AskAsync(organizer, random, start))!;

            Check(start, bags.Now, $"Outfit {seed}");
            bags.Meddle = null;
            bags.Replace(bags.Now.Stacks);
            if (done.Change is not { } change)
                continue;
            var back = (await organizer.PutBackAsync(change, default))!.Value;
            Check(start, bags.Now, $"Outfit {seed} back");
            if (kind != 3 && back.Stopped is null && back.Stays.Count == 0)
                Assert.True(Draw(start) == Draw(bags.Now), $"Outfit {seed} didn't go back to what it was");
        }
    }

    /// <summary>Something goes wrong at one moment: the game refuses, doesn't answer, a fight starts, or the player drags something themselves.</summary>
    private static int Meddle(MadeUpBags bags, Random random)
    {
        var (trouble, calls, kind) = (random.Next(5), 0, random.Next(4));
        bags.Meddle = (self, _) =>
        {
            if (calls++ != trouble)
                return null;
            switch (kind)
            {
                case 0:
                    return "The game refused it.";
                case 1:
                    throw new TimeoutException();
                case 2:
                    self.Replace(self.Now.Stacks, notNow: "You're in combat.");
                    return "You're in combat.";
                default:
                    var from = self.Now.Stacks.Keys.Where(spot => spot.Place == Place.Bags).OrderBy(_ => random.Next()).FirstOrDefault();
                    var to = new Spot(Place.Bags, random.Next(140));
                    if (self.Now[from] is { } item && self.Now[to]?.IsSameItem(item) != true)
                        self.Drag(from, to);
                    return null;
            }
        };
        return kind;
    }

    private static Task<Dressed?> AskAsync(Organizer organizer, Random random, BagsNow start)
    {
        var job = Jobs[random.Next(Jobs.Length)];
        var kind = random.Next(4);
        var set = start.Sets.Count == 0 ? null : start.Sets[random.Next(start.Sets.Count)];
        var wearable = start.Stacks.Where(stack => stack.Value.Kind.Slots.Count > 0 && stack.Key.Place != Place.Worn).Select(stack => stack.Key).ToArray();
        var some = wearable.Length == 0 ? [] : random.GetItems(wearable, random.Next(1, 5)).Distinct().ToArray();
        var spares = start.Stacks.Keys.Where(spot => spot.Place.IsArmoury()).Where(_ => random.Next(3) == 0).ToArray();
        return organizer.DressAsync(
            (now, _, except) => kind switch
            {
                0 when set is not null => Outfit.FindFor(now, set, Jobs.Single(one => one.Id == set.Job), except),
                1 => Outfit.FindFor(now, [MakeSheet(new Random(some.Length))], job, except)!,
                2 => Outfit.FindWith(now, some, job, except),
                _ => Outfit.FindBest(now, job, except),
            },
            (_, _) => spares, false, "1", default);
    }

    private static PublishedSet MakeSheet(Random random) => new("Published", Everything.Where(_ => random.Next(2) == 0).GroupBy(kind => kind.Slots[0])
        .ToDictionary(slot => slot.Key, slot => new PublishedPiece(random.Next(4) == 0 ? null : slot.First().Id, slot.First().Name, slot.First().ItemLevel)));

    /// <summary>Looks only at the bags, and not at what the code says about them.</summary>
    private static void Check(BagsNow start, BagsNow end, string what)
    {
        Assert.True(All(start).SequenceEqual(All(end)), $"{what} lost, made or changed something");
        Assert.True(end.Stacks.All(stack => !stack.Key.Place.IsArmoury() || stack.Value.Kind.Armoury == stack.Key.Place), $"{what} put something into the wrong part");
        Assert.True(end[new(Place.Worn, 0)] is not null, $"{what} left them without a weapon");
        foreach (var (spot, item) in end.Stacks.Where(stack => stack.Key.Place == Place.Worn))
        {
            Assert.True(item.Kind.Slots.Contains(spot.Index) && item.Kind.Jobs.Contains(end.Wearer.Job.Id), $"{what}: a {end.Wearer.Job.Name} wears {item} in slot {spot.Index}");
            Assert.True(!item.IsSellable || start.Stacks.Any(stack => stack.Key.Place == Place.Worn && stack.Value.IsSameItem(item)), $"{what} put on {item}, which could still be sold");
            Assert.DoesNotContain(item.Kind.Blocks, blocked => end[new(Place.Worn, blocked)] is not null);
        }

        static IEnumerable<string> All(BagsNow now) => now.Stacks.Values.Select(stack => $"{stack} {stack.Details}").Order();
    }

    /// <summary>Somebody who wears what they can, with parts of the armoury chest full, and pieces of their gear sets anywhere.</summary>
    private static BagsNow MakeBags(Random random)
    {
        var sizes = Enum.GetValues<Place>().ToDictionary(place => place, place => place switch { Place.Bags => 140, Place.Worn => 14, Place.Saddlebag or Place.SecondSaddlebag => 70, _ => 6 });
        if (random.Next(4) == 0)
            sizes.Remove(Place.Saddlebag);
        var stacks = new Dictionary<Spot, Stack>();
        foreach (var (place, size) in sizes.Where(size => size.Key != Place.Worn))
        {
            var full = random.Next(5) == 0 ? 1 : random.NextDouble();
            foreach (var index in Enumerable.Range(0, size).Where(_ => random.NextDouble() < full))
            {
                var choices = place.IsArmoury() ? Everything.Where(item => item.Armoury == place).ToArray() : [.. Things, .. Things, .. Everything];
                if (choices.Length > 0)
                    stacks[new Spot(place, index)] = MakeStack(choices[random.Next(choices.Length)], random);
            }
        }

        var job = Jobs[random.Next(Jobs.Length)];
        foreach (var slot in Outfit.SlotNames.Keys.Where(slot => slot is 0 or 13 || random.Next(3) > 0))
        {
            var choices = Everything.Where(item => item.Slots.Contains(slot) && item.Jobs.Contains(job.Id) && item.Blocks.Count == 0 && (item.CrystalOf is null || item.CrystalOf == job)
                && (slot != 12 || stacks.GetValueOrDefault(new(Place.Worn, 11))?.Kind != item)).ToArray();
            if (choices.Length > 0)
                stacks[new Spot(Place.Worn, slot)] = MakeStack(choices[random.Next(choices.Length)], random) with { IsLocked = false, IsBound = true };
        }

        return new BagsNow
        {
            Stacks = stacks,
            Sizes = sizes,
            Sets = [.. Enumerable.Range(0, random.Next(5)).Select(number => MakeSet(number, Jobs[random.Next(Jobs.Length)]))],
            Wearer = new Wearer(job, 50, LevelOf: _ => 50, FindJob: id => Jobs.FirstOrDefault(one => one.Id == id)),
        };

        GearSet MakeSet(int number, Job owner)
        {
            var pieces = Everything.Where(item => item.Jobs.Contains(owner.Id) && item.Blocks.Count == 0 && (item.CrystalOf is null || item.CrystalOf == owner)).OrderBy(_ => random.Next())
                .GroupBy(item => item.Slots[0]).Where(slot => slot.Key is 0 or 13 && owner != Rogue || slot.Key == 0 || random.Next(2) == 0)
                .Select(slot => slot.Select(item => stacks.Values.FirstOrDefault(stack => stack.Kind == item)).OfType<Stack>().FirstOrDefault() is { } here ? (here.Kind.Id, here.IsHighQuality) : (slot.First().Id, false));
            return new($"Set {number}", [.. pieces], owner.Id, number);
        }
    }

    // ── What players ask ────────────────────────────────────────────────────

    [Fact]
    public async Task A_new_ninja_gets_the_crystal_and_the_best_of_everything()
    {
        var bags = new MadeUpBags(Bags([(0, Coat, 1), (1, Ring, 1), (2, Ring, 1), (3, Plate, 1), (4, Daggers, 1)],
            [(new(Place.Worn, 0), Knives), (new(Place.SoulCrystals, 0), Soul), (new(Place.Head, 0), Hat), (new(Place.Head, 1), Cap), (new(Place.Body, 0), Robe)], jobs: Jobs));

        var done = await WearAsync(bags, now => Outfit.FindBest(now, Ninja, None));

        // The robe is better than the coat, but it would keep the head empty. Only one of the rings can be worn.
        Assert.Equal("main hand Moon Daggers, head Moon Cap, body Moon Coat, right ring Moon Ring, soul crystal Soul of the Moon", On(done));
        Assert.Equal(Ninja, done.Job);
        Assert.Equal(["off hand", "hands", "legs", "feet", "ears", "neck", "wrists", "left ring"], done.Empty);
        // The old weapon went where weapons belong.
        Assert.Equal(Place.MainHand, bags.Now.Stacks.Single(stack => stack.Value.Kind == Knives).Key.Place);
    }

    [Fact]
    public async Task Their_own_gear_set_comes_out_of_the_saddlebag_and_everything_goes_back()
    {
        var bags = new MadeUpBags(Toads([(new(Place.Saddlebag, 4), Edge), (new(Place.Saddlebag, 9), Hood), (InBags(7), Mail)]));
        var start = bags.Now;
        var organizer = Create(bags);

        var done = (await organizer.DressAsync((now, _, except) => Outfit.FindFor(now, now.Sets[0], Ninja, except), (_, _) => [], false, "1", default))!;

        Assert.Equal("main hand Toad Edge, head Toad Hood, body Toad Mail", On(done));
        Assert.Equal(["Moon Daggers", "Moon Cap", "Moon Coat"], done.On.Select(piece => piece.Before!.Kind.Name));
        Assert.Equal(1, bags.SetsWorn);
        Assert.Empty(done.Wish!.Missing);
        Assert.DoesNotContain(bags.Now.Stacks, stack => stack.Key.Place is Place.Bags or Place.Saddlebag);

        Assert.Equal((6, null), await BackAsync(organizer));
        Assert.Equal(Draw(start), Draw(bags.Now));
        Assert.True(organizer.FindChange(done.Change!.Id)!.IsPutBack);
    }

    [Fact]
    public async Task What_a_gear_set_lacks_is_named_and_the_best_takes_its_place()
    {
        var bags = new MadeUpBags(Toads([(new(Place.Saddlebag, 4), Edge), (InBags(7), Mail)]));

        var done = await WearAsync(bags, now => Outfit.FindFor(now, now.Sets[0], Ninja, None));

        // The game would ask what to wear instead of the hood, so the pieces go on one by one.
        Assert.Equal(0, bags.SetsWorn);
        Assert.Equal("main hand Toad Edge, body Toad Mail", On(done));
        Assert.Equal(["Toad Hood"], done.Wish!.Missing);
        Assert.Equal(Cap, bags.Now[new(Place.Worn, 2)]!.Kind);
    }

    [Fact]
    public async Task In_a_full_chest_it_changes_places_with_what_nobody_needs()
    {
        var full = Enumerable.Range(0, 35).Select(index => (new Spot(Place.MainHand, index), Knives)).ToArray();
        var bags = new MadeUpBags(Toads([(new(Place.Saddlebag, 4), Edge), (InBags(6), Hood), (InBags(7), Mail), .. full]));
        var start = bags.Now;
        var organizer = Create(bags);

        var done = (await organizer.DressAsync((now, _, except) => Outfit.FindFor(now, now.Sets[0], Ninja, except), (_, _) => [new(Place.MainHand, 20)], false, "1", default))!;

        Assert.Equal((null, 1), (done.Stopped, bags.SetsWorn));
        Assert.Equal((new Spot(Place.Saddlebag, 4), Knives), bags.Now.Stacks.Where(stack => stack.Key.Place.IsSaddlebag()).Select(stack => (stack.Key, stack.Value.Kind)).Single());
        Assert.DoesNotContain(bags.Now.Stacks, stack => stack.Key.Place == Place.Bags);
        await BackAsync(organizer);
        Assert.Equal(Draw(start), Draw(bags.Now));

        // With nothing to spare, it waits in the bags until it's put on, and the old weapon stays there.
        done = (await organizer.DressAsync((now, _, except) => Outfit.FindFor(now, now.Sets[0], Ninja, except), (_, _) => [], false, "2", default))!;
        Assert.Equal((null, 1), (done.Stopped, bags.SetsWorn));
        Assert.Equal("main hand Toad Edge, head Toad Hood, body Toad Mail", On(done));
        Assert.Equal([Daggers], bags.Now.Stacks.Where(stack => stack.Key.Place == Place.Bags).Select(stack => stack.Value.Kind));
        await BackAsync(organizer);
        Assert.Equal(Draw(start), Draw(bags.Now));
    }

    [Fact]
    public async Task The_published_set_that_they_own_the_weapon_of_wins()
    {
        var bags = new MadeUpBags(Toads([(new(Place.Saddlebag, 4), Edge), (InBags(7), Mail)]));
        PublishedSet[] sets =
        [
            new("Faster", new Dictionary<int, PublishedPiece> { [0] = new(999, "Star Edge", 99), [2] = new(Cap.Id, Cap.Name, 20) }),
            new("Slower", new Dictionary<int, PublishedPiece> { [0] = new(Edge.Id, Edge.Name, 25, "Critical Hit 2"), [2] = new(Hood.Id, Hood.Name, 12), [3] = new(null, "Synced Coat", 11) }),
        ];

        var done = await WearAsync(bags, now => Outfit.FindFor(now, sets, Ninja, None)!);

        Assert.Equal("the published set \"Slower\"", done.Wish!.Name);
        Assert.Equal(["Toad Hood (head)"], done.Wish.Missing);
        Assert.Equal("Toad Edge should have Critical Hit 2, and theirs shows no chosen stats", Assert.Single(done.Wish.Remarks));
        Assert.Equal(Edge, bags.Now[new(Place.Worn, 0)]!.Kind);
    }

    [Fact]
    public async Task Another_job_takes_off_what_it_cannot_wear_and_comes_back()
    {
        var bags = new MadeUpBags(Bags([(0, Axe, 1), (1, Plate, 1)],
            [(new(Place.Worn, 0), Knives), (new(Place.Worn, 2), Hat), (new(Place.Worn, 3), Coat), (new(Place.Worn, 13), Soul), (new(Place.SoulCrystals, 3), WarriorSoul)], job: Ninja, jobs: Jobs));
        var start = bags.Now;
        var organizer = Create(bags);

        var done = (await organizer.DressAsync((now, _, except) => Outfit.FindBest(now, Warrior, except), (_, _) => [], false, "1", default))!;

        Assert.Equal((null, Warrior), (done.Stopped, done.Job));
        Assert.Equal("main hand Moon Axe, body Moon Plate, soul crystal Soul of the Sun", On(done));
        Assert.Contains("head", done.Empty);
        Assert.Null((await BackAsync(organizer)).Stopped);
        Assert.Equal(Draw(start), Draw(bags.Now));
        Assert.Equal(Ninja, bags.Now.Wearer.Job);
    }

    [Fact]
    public async Task Without_room_for_what_comes_off_nothing_happens()
    {
        var bags = new MadeUpBags(Bags([(0, Axe, 1)], [(new(Place.Worn, 0), Knives), (new(Place.Worn, 2), Hat), .. Enumerable.Range(0, 35).Select(index => (new Spot(Place.Head, index), Cap))], jobs: Jobs));

        var done = await WearAsync(bags, now => Outfit.FindBest(now, Warrior, None));

        Assert.Contains("armoury chest, head", done.Stopped, StringComparison.Ordinal);
        Assert.Null(done.Change);
        Assert.Empty(bags.Sent);
    }

    [Theory]
    [InlineData(true, null, "You're in a duty. This has to wait until you're out.")]
    [InlineData(false, "You're in combat.", "You're in combat.")]
    public async Task Never_in_a_duty_or_in_combat(bool isInDuty, string? notNow, string reason)
    {
        var start = Bags([(0, Hat, 1)], [(new(Place.Worn, 0), Knives)]);
        var bags = new MadeUpBags(new BagsNow { Stacks = start.Stacks, Sizes = start.Sizes, Wearer = start.Wearer, IsInDuty = isInDuty, NotNow = notNow });
        Assert.Equal(reason, (await WearAsync(bags, now => Outfit.FindBest(now, Rogue, None))).Stopped);
        Assert.Empty(bags.Sent);
    }

    [Fact]
    public async Task What_can_still_be_sold_needs_a_yes_in_a_later_message()
    {
        var bags = new MadeUpBags(Bags([(0, Band, 1), (1, Hat, 1)], [(new(Place.Worn, 0), Knives)]));
        var organizer = Create(bags);

        // Everything else goes on already. The AI can't agree for the player, and not in the message it asks in.
        Assert.Equal("head Moon Hat", On(await Ask(true, "1")));
        Assert.Equal(Band, Assert.Single((await Ask(true, "1")).Ask).Item.Kind);
        Assert.Single((await Ask(false, "2")).Ask);
        Assert.Single(bags.Sent);
        Assert.Equal("right ring Moon Band", On(await Ask(true, "3")));

        async Task<Dressed> Ask(bool agreed, string message) => (await organizer.DressAsync((now, _, except) => Outfit.FindBest(now, Rogue, except), (_, _) => [], agreed, message, default))!;
    }

    [Fact]
    public async Task A_ring_takes_the_place_of_the_weaker_one_and_never_twice()
    {
        var other = Gear(40, "Moon Loop", Place.Rings, 11, level: 30, slots: [11, 12], unique: true);
        var bags = new MadeUpBags(Bags([(0, other, 1)], [(new(Place.Worn, 0), Knives), (new(Place.Worn, 11), Ring), (new(Place.Worn, 12), Band), (new(Place.Rings, 0), Ring)]));
        Assert.Equal("left ring Moon Loop", On(await WearAsync(bags, now => Outfit.FindBest(now, Rogue, None))));
        // The second one of a unique ring can only take the place of the first.
        Assert.Equal("", On(await WearAsync(bags, now => Outfit.FindBest(now, Rogue, None))));
    }

    [Fact]
    public async Task The_answer_says_what_they_wear_what_is_missing_and_what_it_differs_in()
    {
        var bags = new MadeUpBags(Toads([(new(Place.Saddlebag, 4), Edge), (InBags(7), Mail)]));
        var tool = new InventoryTools(Create(bags), new MadeUpSets()).Create().Single(tool => tool.Name == "ingame_equip_items");

        var answer = JsonNode.Parse((await tool.RunInConversation!(new JsonObject { ["aim"] = "tod" }, [new JsonObject { ["role"] = "user", ["content"] = "It's time for TOD, equip my bis." }], default)).Text)!;

        var text = (string)answer["text"]!;
        Assert.Contains("The outfit is their gear set TOD NIN, for Ninja.", text, StringComparison.Ordinal);
        Assert.Contains("Toad Edge i25 (main hand) instead of Moon Daggers i40", text, StringComparison.Ordinal);
        Assert.Contains("Not here: Toad Hood.", text, StringComparison.Ordinal);
        Assert.Equal(("NIN", "Toad Edge", "Moon Daggers"), ((string?)answer["facts"]!["job"], (string?)answer["facts"]!["on"]![0]!["name"], (string?)answer["facts"]!["on"]![0]!["before"]));
        Assert.NotNull((string?)answer["facts"]!["change"]);
    }

    private static readonly IReadOnlySet<Spot> None = new HashSet<Spot>();

    private static async Task<Dressed> WearAsync(MadeUpBags bags, Func<BagsNow, Wish> choose) => (await Create(bags).DressAsync((now, _, _) => choose(now), (_, _) => [], false, "1", default))!;

    private static async Task<(int Returned, string? Stopped)> BackAsync(Organizer organizer)
    {
        var back = (await organizer.PutBackAsync(organizer.FindChange(null)!, default))!.Value;
        Assert.Empty(back.Stays);
        return (back.Returned, back.Stopped);
    }

    private static string On(Dressed done) => string.Join(", ", done.On.Select(piece => $"{Outfit.SlotNames[piece.Slot]} {piece.Item.Kind.Name}"));

    /// <summary>A ninja in good gear, with a gear set for an old fight.</summary>
    private static BagsNow Toads((Spot, ItemKind)[] elsewhere) => Bags([],
        [(new(Place.Worn, 0), Daggers), (new(Place.Worn, 2), Cap), (new(Place.Worn, 3), Coat), (new(Place.Worn, 13), Soul), .. elsewhere],
        [new GearSet("TOD NIN", [(Edge.Id, false), (Hood.Id, false), (Mail.Id, false), (Soul.Id, false)], Ninja.Id, 4)], Ninja, Jobs);

    private sealed class MadeUpSets : IPublishedSets
    {
        public IReadOnlyList<Fight> Fights => [Toad];
        public int HighestLevel => 50;
        public Task<IReadOnlyList<PublishedSet>?> ReadAsync(Job job, Fight? fight, CancellationToken ct) => Task.FromResult<IReadOnlyList<PublishedSet>?>(null);
    }
}
