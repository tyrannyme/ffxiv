using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Game.Inventory;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>
/// A made-up tank with a full armoury chest: four tank jobs at the highest level, some jobs on the way, a crafter, old relics and
/// a saddlebag with little room. They only do two of the four ultimates.
/// </summary>
public sealed class ArmouryPlanTests
{
    private const uint Strength = 1;
    private const uint Dexterity = 2;
    private const uint Craft = 70;

    private static readonly Job Gladiator = new(1, "GLA", "Gladiator", true, [Strength], 1);
    private static readonly Job Paladin = new(19, "PLD", "Paladin", true, [Strength], 1);
    private static readonly Job Warrior = new(21, "WAR", "Warrior", true, [Strength], 3);
    private static readonly Job DarkKnight = new(32, "DRK", "Dark Knight", true, [Strength], 32);
    private static readonly Job Gunbreaker = new(37, "GNB", "Gunbreaker", true, [Strength], 37);
    private static readonly Job Ninja = new(30, "NIN", "Ninja", true, [Dexterity], 29);
    private static readonly Job Viper = new(41, "VPR", "Viper", true, [Dexterity], 41);
    private static readonly Job Carpenter = new(8, "CRP", "Carpenter", false, [Craft], 8);
    private static readonly Job Monk = new(20, "MNK", "Monk", true, [Strength], 2);
    private static readonly Job[] Jobs = [Gladiator, Paladin, Warrior, DarkKnight, Gunbreaker, Ninja, Viper, Carpenter, Monk];
    private static readonly Dictionary<uint, int> Levels = new() { [1] = 100, [19] = 100, [21] = 100, [32] = 100, [37] = 100, [30] = 63, [41] = 82, [8] = 100 };

    private static uint lastId = 100;

    private static readonly ItemKind BestSword = Weapon("Star Sword", Paladin, 795, 100);
    private static readonly ItemKind BestShield = Weapon("Star Shield", Paladin, 795, 100, part: Place.OffHand);
    private static readonly ItemKind BestAxe = Weapon("Star Axe", Warrior, 795, 100);
    private static readonly ItemKind BestBlade = Weapon("Star Blade", Gunbreaker, 795, 100);
    private static readonly ItemKind WornGreatsword = Weapon("Star Greatsword", DarkKnight, 795, 100);
    private static readonly ItemKind SecondAxe = Weapon("Comet Axe", Warrior, 790, 100);
    private static readonly ItemKind OldAxe = Weapon("Dust Axe", Warrior, 710, 100);
    private static readonly ItemKind HeronRelic = Weapon("Heron Relic", Warrior, 535, 80, renown: "a relic weapon");
    private static readonly ItemKind HeronSword = Weapon("Heron Sword", Paladin, 535, 80, renown: "a relic weapon");
    private static readonly ItemKind HeronShield = Weapon("Heron Shield", Paladin, 535, 80, part: Place.OffHand, renown: "a relic weapon");
    private static readonly ItemKind ToadBlade = Weapon("Toad Blade", Gunbreaker, 475, 80, renown: "an ultimate weapon");
    private static readonly ItemKind ToadSword = Weapon("Toad Sword", Paladin, 475, 80, renown: "an ultimate weapon");
    private static readonly ItemKind ToadShield = Weapon("Toad Shield", Paladin, 475, 80, part: Place.OffHand, renown: "an ultimate weapon");
    private static readonly ItemKind Fangs = Weapon("Copper Fangs", Ninja, 290, 63, stat: Dexterity);
    private static readonly ItemKind BetterFangs = Weapon("Silver Fangs", Ninja, 400, 70, stat: Dexterity);
    private static readonly ItemKind WorseFangs = Weapon("Tin Fangs", Ninja, 120, 50, stat: Dexterity);
    private static readonly ItemKind Twinblade = Weapon("Copper Twinblade", Viper, 540, 82, stat: Dexterity);
    private static readonly ItemKind Saw = Weapon("Star Saw", Carpenter, 750, 100, stat: Craft);
    private static readonly ItemKind OldSaw = Weapon("Dust Saw", Carpenter, 440, 78, stat: Craft);
    private static readonly ItemKind Claws = Weapon("Copper Claws", Monk, 20, 20);
    private static readonly ItemKind Ore = new() { Id = 2, Name = "Moon Ore", StackSize = 99, IsTradable = true };
    private static readonly ItemKind Helmet = new() { Id = 3, Name = "Star Helmet", Armoury = Place.Head, Slots = [2], Jobs = new HashSet<uint> { DarkKnight.Id }, EquipLevel = 100, ItemLevel = 790 };
    private static readonly ItemKind Soul = new() { Id = 4, Name = "Soul of the Dark Moon", Armoury = Place.SoulCrystals, Slots = [13], Jobs = new HashSet<uint> { DarkKnight.Id }, CrystalOf = DarkKnight, EquipLevel = 30 };

    private static readonly Fight Heron = new("HRN", "The Heron's Last Dance", 70);
    private static readonly Fight Moon = new("MND", "Moon's End", 100);
    private static readonly Fight Toad = new("TOD", "The Epic of the Toad", 80);

    private static readonly ItemKind[] Chest = [BestAxe, BestBlade, SecondAxe, OldAxe, HeronRelic, HeronSword, ToadBlade, ToadSword, Fangs, BetterFangs, WorseFangs, Twinblade, Saw, OldSaw, Claws, BestSword];

    [Fact]
    public void Keeps_what_every_job_needs_and_says_why()
    {
        var judged = Judge(Wants(Heron, Moon));

        Assert.Equal(
            ["Copper Claws", "Tin Fangs", "Dust Saw", "Toad Blade", "Toad Shield", "Toad Sword", "Dust Axe", "Comet Axe"],
            judged.Where(one => one.Verdict == Verdict.Spare).OrderBy(one => one.Item.Kind != Claws).ThenBy(one => one.Item.Kind.ItemLevel).ThenBy(one => one.Item.Kind.Name).Select(one => one.Item.Kind.Name));
        // What no job can use goes first.
        Assert.Equal("Copper Claws", judged[0].Item.Kind.Name);
        Assert.Equal("for a job you don't have", Reason(judged, Claws));
        Assert.Equal("only for TOD", Reason(judged, ToadBlade));
        Assert.Equal("HRN (Warrior)", Reason(judged, HeronRelic));
        Assert.Equal("best for your level 63 Ninja", Reason(judged, Fangs));
        Assert.Equal("for your level 63 Ninja, from level 70", Reason(judged, BetterFangs));
        Assert.Equal("best for your level 82 Viper", Reason(judged, Twinblade));
        Assert.Equal("best for your level 100 Carpenter", Reason(judged, Saw));
        Assert.Equal("MND (Warrior), current best in slot (Warrior)", Reason(judged, BestAxe));
        Assert.Equal("best for your level 100 Paladin", Reason(judged, BestShield));
    }

    [Fact]
    public void Is_unsure_when_the_stats_differ_or_nothing_is_published()
    {
        var other = Judge(Wants(Heron, Moon), relicStats: "Critical Hit 200, Skill Speed 100");
        Assert.Equal(Verdict.Unsure, other.Single(one => one.Item.Kind == HeronRelic).Verdict);
        Assert.Equal("other stats than the HRN set", Reason(other, HeronRelic));
        Assert.Equal("The Warrior set has Critical Hit 200, Determination 100. Yours has Critical Hit 200, Skill Speed 100.", other.Single(one => one.Item.Kind == HeronRelic).Detail);

        // The order of the stats means nothing.
        Assert.Equal(Verdict.Needed, Judge(Wants(Heron, Moon), relicStats: "Determination 100, Critical Hit 200").Single(one => one.Item.Kind == HeronRelic).Verdict);

        // Nothing is published for Paladin, and its shield is as unsure as its sword.
        var paladin = Judge(Wants(Heron, Moon));
        Assert.Equal((Verdict.Unsure, Verdict.Unsure), (paladin.Single(one => one.Item.Kind == HeronSword).Verdict, paladin.Single(one => one.Item.Kind == HeronShield).Verdict));
    }

    [Fact]
    public void Without_knowing_what_they_play_old_weapons_stay()
    {
        var judged = Judge(Wanted.Nothing);
        Assert.All(judged.Where(one => one.Item.Kind.Renown is not null), one => Assert.NotEqual(Verdict.Spare, one.Verdict));
    }

    [Fact]
    public void What_the_player_said_comes_first()
    {
        var notes = new ItemNotes();
        notes.Save([ToadBlade], true, "it is   pretty");
        notes.Save([Twinblade], false, "");
        var judged = Judge(Wants(Heron, Moon), notes);
        Assert.Equal("you said: it is pretty", Reason(judged, ToadBlade));
        Assert.Equal(Verdict.Spare, judged.Single(one => one.Item.Kind == Twinblade).Verdict);
    }

    [Fact]
    public async Task Stores_what_fits_and_says_what_is_left()
    {
        var organizer = Create(out var bags);
        var tools = new InventoryTools(organizer, new MadeUpSets()).Create();
        JsonArray conversation = [new JsonObject { ["role"] = "user", ["content"] = "Store all the weapons I don't need on my saddlebag. I'm only doing HRN and MND right now." }];

        var plan = await Run("ingame_plan_armoury", """{"part":"weapons","playing":["hrn","Moon's End"]}""");
        Assert.Empty(bags.Sent);
        Assert.Contains("Can go and fits (8)", plan, StringComparison.Ordinal);
        // Two more than the saddlebag has free places for, so two things in it would go to the bags.
        Assert.Contains("Would go from the saddlebag to the bags to make that room (2)", plan, StringComparison.Ordinal);
        Assert.Contains("6 in the saddlebag.", plan, StringComparison.Ordinal);
        var names = plan[plan.IndexOf("Can go", StringComparison.Ordinal)..plan.IndexOf("Would go", StringComparison.Ordinal)].Split('\n').Skip(1).Select(line => line.Split(' ')[0]).Where(name => name.Length > 2).ToArray();
        Assert.Equal(8, names.Length);
        var request = new JsonObject
        {
            ["groups"] = new JsonArray(new JsonObject { ["items"] = new JsonArray([.. names.Select(name => JsonValue.Create(name))]), ["to"] = "saddlebag" }), ["rest"] = "leave", ["playerAgreed"] = true,
        }.ToJsonString();

        // Not in the same message as the plan.
        Assert.Contains("Nothing was moved", (await Run("ingame_organize_items", request)).Replace("Nothing had to move", "Nothing was moved", StringComparison.Ordinal), StringComparison.Ordinal);
        Assert.Empty(bags.Sent);

        conversation.Add(new JsonObject { ["role"] = "user", ["content"] = new JsonArray(new JsonObject { ["type"] = "input_text", ["text"] = "Yes, store them" }) });
        var before = bags.Now;
        var done = await Run("ingame_organize_items", request);
        Assert.Equal(6, bags.Sent.Count);
        Assert.All(bags.Sent, move => Assert.Equal(Place.Saddlebag, move.To.Place));
        Assert.Contains("there is no room left in the saddlebag", done, StringComparison.Ordinal);
        Assert.Equal(before.Stacks.Where(stack => stack.Key.Place is Place.Worn or Place.Bags), bags.Now.Stacks.Where(stack => stack.Key.Place is Place.Worn or Place.Bags));

        await organizer.PutBackAsync(organizer.FindChange(null)!, default);
        Assert.Equal(before.Stacks.OrderBy(stack => stack.Key.ToString()), bags.Now.Stacks.OrderBy(stack => stack.Key.ToString()));

        async Task<string> Run(string name, string arguments)
        {
            var tool = tools.Single(tool => tool.Name == name);
            var answer = await tool.RunInConversation!(JsonNode.Parse(arguments)!.AsObject(), conversation, CancellationToken.None);
            return (string)JsonNode.Parse(answer.Text)!["text"]!;
        }
    }

    [Fact]
    public async Task The_card_moves_what_is_lit_and_only_that()
    {
        var organizer = Create(out var bags);
        var plan = await PlanAsync(organizer, "weapons");
        var card = (await StoringPlan.DescribeAsync(organizer, plan, default))!;
        Assert.Equal((6, "Saddlebag"), ((int)card["free"]!, (string?)card["to"]));
        var (goes, unsure, makesRoom) = (Ids(card, "goes"), Ids(card, "unsure"), Ids(card, "makesRoom"));
        Assert.Equal((8, 2, 2), (goes.Length, unsure.Length, makesRoom.Length));
        Assert.Empty(Ids(card, "noRoom"));
        Assert.Equal(["TOD GNB"], Group(card, "goes")!["items"]!.AsArray().Single(item => (string?)item!["name"] == "Toad Blade")!["sets"]!.AsArray().Select(set => (string?)set));

        // Neither too much, nor what isn't on it, nor nothing.
        foreach (var items in new string[]?[] { null, [], goes, [.. goes, unsure[0], .. makesRoom], [goes[0], "kt1"], ["Star Axe"] })
            Assert.NotNull((string?)(await StoringPlan.MoveAsync(organizer, plan, items, default))!["problem"]);
        Assert.Empty(bags.Sent);

        // They keep one, and send one along that was unsure.
        var before = bags.Now;
        string[] lit = [.. goes[1..], unsure[0], .. makesRoom];
        var done = (await StoringPlan.MoveAsync(organizer, plan, lit, default))!;
        Assert.Equal((10, null), (bags.Sent.Count, (string?)done["stopped"]));
        Assert.Equal(0, ArmouryPlan.CountFree(bags.Now, Place.Saddlebag));
        Assert.Equal(3, bags.Now.Stacks.Keys.Count(spot => spot.Place == Place.Bags));
        Assert.Contains("8 of its pieces went to the saddlebag, and they chose to leave Copper Claws", organizer.LastPress!.Value.What, StringComparison.Ordinal);
        Assert.Equal((string?)done["change"], (string?)(await StoringPlan.DescribeAsync(organizer, plan, default))!["change"]);
        // A second press does nothing more.
        Assert.Equal((string?)done["change"], (string?)(await StoringPlan.MoveAsync(organizer, plan, lit, default))!["change"]);
        Assert.Equal(10, bags.Sent.Count);

        Assert.Equal(10, (int)(await ChangeCard.PutBackAsync(organizer, (string)done["change"]!, default))!["returned"]!);
        Assert.Equal(before.Stacks.OrderBy(stack => stack.Key.ToString()), bags.Now.Stacks.OrderBy(stack => stack.Key.ToString()));
    }

    [Fact]
    public async Task A_plan_is_over_when_its_pieces_are_gone()
    {
        var organizer = Create(out var bags);
        var plan = await PlanAsync(organizer, "weapons");
        var goes = Ids((await StoringPlan.DescribeAsync(organizer, plan, default))!, "goes");
        bags.Replace(bags.Now.Stacks.Where(stack => stack.Value.Kind != Claws).ToDictionary());
        Assert.Contains("changed", (string?)(await StoringPlan.MoveAsync(organizer, plan, [goes[0]], default))!["problem"], StringComparison.Ordinal);
        Assert.Contains("too long ago", (string?)(await StoringPlan.DescribeAsync(organizer, "0123456789ab", default))!["problem"], StringComparison.Ordinal);
    }

    [Fact]
    public async Task Room_for_changing_jobs_is_made_in_the_parts_that_are_full()
    {
        var organizer = Create(out _);
        var tool = new InventoryTools(organizer, new MadeUpSets()).Create().Single(tool => tool.Name == "ingame_plan_armoury");
        organizer.Notes.SavePlaying([]);
        var answer = JsonNode.Parse((await tool.Run(new JsonObject { ["part"] = "full" }, default)).Text)!;
        Assert.Contains("this is what stops them from changing gear: main hand", (string?)answer["text"], StringComparison.Ordinal);
        // Not more than it takes.
        Assert.Equal(ArmouryPlan.RoomToBreathe, Ids((await StoringPlan.DescribeAsync(organizer, (string)answer["facts"]!["plan"]!, default))!, "goes").Length);
    }

    private static async Task<string> PlanAsync(Organizer organizer, string part)
    {
        var tool = new InventoryTools(organizer, new MadeUpSets()).Create().Single(tool => tool.Name == "ingame_plan_armoury");
        return (string)JsonNode.Parse((await tool.Run(new JsonObject { ["part"] = part, ["playing"] = new JsonArray("HRN", "MND") }, default)).Text)!["facts"]!["plan"]!;
    }

    private static JsonNode? Group(JsonObject card, string kind) => card["groups"]!.AsArray().FirstOrDefault(group => (string?)group!["kind"] == kind);

    private static string[] Ids(JsonObject card, string kind) => [.. Group(card, kind)?["items"]!.AsArray().Select(item => (string)item!["id"]!) ?? []];

    [Fact]
    public async Task Finds_the_part_that_is_in_the_way_of_a_weapon()
    {
        var organizer = Create(out _);
        var look = (await organizer.LookAsync(default))!.Value;
        Assert.Equal([Helmet, Soul], Outfit.FindWhatComesOff(look.Now, BestAxe).Select(item => item.Kind));
        Assert.Empty(Outfit.FindWhatComesOff(look.Now, WornGreatsword));

        var tool = new InventoryTools(organizer, new MadeUpSets()).Create().Single(tool => tool.Name == "ingame_plan_armoury");
        var axe = look.NameOf(look.Now.Stacks.First(stack => stack.Value.Kind == BestAxe).Key);
        var text = (string)JsonNode.Parse((await tool.Run(new JsonObject { ["newItem"] = axe }, default)).Text)!["text"]!;
        Assert.Contains("takes off Star Helmet (head), Soul of the Dark Moon (soul crystals)", text, StringComparison.Ordinal);
    }

    [Fact]
    public void Notes_are_still_there_after_a_restart()
    {
        var folder = Directory.CreateTempSubdirectory().FullName;
        try
        {
            var notes = new ItemNotes(folder);
            notes.Save([ToadBlade, OldAxe], true, new string('a', 500));
            notes.SavePlaying(["HRN"]);
            notes.Forget([OldAxe]);
            var again = new ItemNotes(folder);
            Assert.Equal(ItemNotes.LongestText, Assert.Single(again.All).Text.Length);
            Assert.Equal(["HRN"], again.Playing.Fights);
            Assert.NotNull(again.Playing.Since);
        }
        finally
        {
            Directory.Delete(folder, true);
        }
    }

    private static string Reason(IReadOnlyList<Judged> judged, ItemKind kind) => judged.Single(one => one.Item.Kind == kind).Reason;

    private static IReadOnlyList<Judged> Judge(Wanted wanted, ItemNotes? notes = null, string relicStats = "Critical Hit 200, Determination 100") =>
        ArmouryPlan.Judge(MakeBags(relicStats), [Place.MainHand, Place.OffHand], notes ?? new(), wanted);

    private static Wanted Wants(params Fight[] fights)
    {
        var now = MakeBags("");
        return Wanted.ReadAsync(new MadeUpSets(), ArmouryPlan.FindJobs(now, [Place.MainHand, Place.OffHand]), fights, default).Result;
    }

    private static Organizer Create(out MadeUpBags bags) => new(bags = new MadeUpBags(MakeBags("Critical Hit 200, Determination 100"))) { Pause = _ => Task.CompletedTask, Patience = TimeSpan.Zero };

    private static BagsNow MakeBags(string relicStats)
    {
        var stacks = Chest.Select((kind, index) => (Spot: new Spot(Place.MainHand, index), kind)).Concat(new[] { BestShield, HeronShield, ToadShield }.Select((kind, index) => (Spot: new Spot(Place.OffHand, index), kind)))
            .Append((new(Place.Worn, 0), WornGreatsword)).Append((new(Place.Worn, 2), Helmet)).Append((new(Place.Worn, 13), Soul))
            .ToDictionary(item => item.Item1, item => new Stack(item.Item2, false, 1) { ChosenStats = item.Item2 == HeronRelic ? relicStats : "" });
        for (var index = 0; index < 64; index++)
            stacks[new Spot(Place.Saddlebag, index)] = new Stack(Ore, false, 99);
        stacks[new Spot(Place.Bags, 3)] = new Stack(Ore, false, 12);
        return new BagsNow
        {
            Stacks = stacks,
            Sizes = new Dictionary<Place, int> { [Place.Bags] = 140, [Place.MainHand] = Chest.Length, [Place.OffHand] = 35, [Place.Head] = 0, [Place.SoulCrystals] = 0, [Place.Saddlebag] = 70, [Place.Worn] = 14 },
            Sets =
            [
                new("Paladin", [(BestSword.Id, false), (BestShield.Id, false)]), new("Dark", [(WornGreatsword.Id, false)]), new("TOD GNB", [(ToadBlade.Id, false)]), new("Toads", [(BestBlade.Id, false)]),
            ],
            Wearer = new Wearer(DarkKnight, 100, null, job => Levels.GetValueOrDefault(job), id => Jobs.FirstOrDefault(job => job.Id == id)),
            Layout = BagLayout.AllAtOnce,
        };
    }

    private static ItemKind Weapon(string name, Job job, int itemLevel, int level, uint stat = Strength, Place part = Place.MainHand, string? renown = null) => new()
    {
        Id = ++lastId, Name = name, Armoury = part, Slots = [part == Place.MainHand ? 0 : 1], Jobs = job == Paladin ? new HashSet<uint> { 1, 19 } : [job.Id], ItemLevel = itemLevel, EquipLevel = level, WeaponClass = job.Class,
        Stats = new Dictionary<uint, int> { [stat] = itemLevel }, Renown = renown, Wearers = job.Short,
    };

    internal sealed class MadeUpSets : IPublishedSets
    {
        public IReadOnlyList<Fight> Fights => [Heron, Moon, Toad];
        public int HighestLevel => 100;

        public Task<IReadOnlyList<PublishedSet>?> ReadAsync(Job job, Fight? fight, CancellationToken ct) => Task.FromResult<IReadOnlyList<PublishedSet>?>((job.Short, fight?.Short) switch
        {
            ("PLD", "HRN") => null,
            ("WAR", "HRN") => [Only(HeronRelic, "Critical Hit 200, Determination 100")],
            ("WAR", "MND" or null) => [Only(BestAxe)],
            ("WAR", "TOD") => [Only(ToadBlade)],
            _ => [],
        });

        private static PublishedSet Only(ItemKind kind, string stats = "") => new("Best", new Dictionary<int, PublishedPiece> { [0] = new(kind.Id, kind.Name, kind.ItemLevel, stats) });
    }
}
