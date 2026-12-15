using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game;
using AgentXiv.Game.Inventory;

namespace AgentXiv.DevHost;

/// <summary>
/// Bags that behave as the running game's do: a move onto the same item joins the stacks, one onto another item changes their places,
/// and the game confirms both a moment later.
/// </summary>
public sealed class MadeUpBags(BagsNow start) : IBags
{
    private BagsNow now = start;
    private int waiting;

    public BagsNow Now => now;

    /// <summary>How many times the bags still look busy after a move.</summary>
    public int Delay { get; set; }
    public List<(Spot From, Spot To)> Sent { get; } = [];

    /// <summary>Comes before each move, for what else can happen at that moment. Returning a text refuses the move.</summary>
    public Func<MadeUpBags, int, string?>? Meddle { get; set; }

    public ItemKinds? Kinds { get; init; }

    public Job? FindJob(string name) => Kinds?.FindJob(name);

    public Task<BagsNow?> ReadAsync(CancellationToken ct)
    {
        var settled = waiting <= 0;
        waiting--;
        return Task.FromResult<BagsNow?>(new BagsNow
        {
            Stacks = now.Stacks.ToDictionary(), Sizes = now.Sizes, Sets = now.Sets, Wearer = now.Wearer, Layout = now.Layout, NotNow = now.NotNow, IsInDuty = now.IsInDuty, IsSettled = settled,
            KeyItems = now.KeyItems, HasSecondSaddlebag = now.HasSecondSaddlebag,
        });
    }

    public Task<string?> MoveAsync(Move move, CancellationToken ct)
    {
        if ((Meddle?.Invoke(this, Sent.Count) ?? Rules.FindProblem(now, move)) is { } problem)
            return Task.FromResult<string?>(problem);
        Sent.Add((move.From, move.To));
        Drag(move.From, move.To);
        waiting = Delay;
        return Task.FromResult<string?>(null);
    }

    public Task<string?> EquipAsync(Choice choice, CancellationToken ct)
    {
        var to = new Spot(Place.Worn, choice.Slot);
        if ((Meddle?.Invoke(this, Sent.Count) ?? Rules.FindEquipProblem(now, choice.From, choice.Item, choice.Slot)) is { } problem)
            return Task.FromResult<string?>(problem);
        Sent.Add((choice.From, to));
        var stacks = now.Stacks.ToDictionary();
        stacks.Remove(choice.From);
        stacks[to] = choice.Item with { IsBound = true };
        Replace(stacks, choice.Item.Kind.CrystalOf);
        waiting = Delay;
        return Task.FromResult<string?>(null);
    }

    /// <summary>What the game does when something is dragged from one slot to another.</summary>
    public void Drag(Spot from, Spot to)
    {
        var stacks = now.Stacks.ToDictionary();
        var item = stacks[from];
        stacks.Remove(from);
        if (stacks.TryGetValue(to, out var other))
        {
            if (other.Kind.Id == item.Kind.Id && other.IsHighQuality == item.IsHighQuality && other.Quantity < item.Kind.StackSize && item.Quantity < item.Kind.StackSize)
            {
                var fits = Math.Min(item.Quantity, item.Kind.StackSize - other.Quantity);
                if (fits < item.Quantity)
                    stacks[from] = item with { Quantity = item.Quantity - fits };
                item = other with { Quantity = other.Quantity + fits };
            }
            else
            {
                stacks[from] = other;
            }
        }

        stacks[to] = item;
        Replace(stacks);
    }

    /// <param name="notNow">Why nothing can be moved from now on.</param>
    public void Replace(IReadOnlyDictionary<Spot, Stack> stacks, Job? job = null, string? notNow = null) => now = new BagsNow
    {
        Stacks = stacks, Sizes = now.Sizes, Sets = now.Sets, Wearer = job is null ? now.Wearer : now.Wearer with { Job = job }, Layout = now.Layout, NotNow = notNow, IsInDuty = now.IsInDuty,
        KeyItems = now.KeyItems, HasSecondSaddlebag = now.HasSecondSaddlebag,
    };

    /// <summary>A character with full and untidy bags, from the items of the game's files.</summary>
    /// <param name="job">WAR in raid gear, or a class or job that was just unlocked and wears nothing but its weapon.</param>
    public static MadeUpBags Create(GameFiles files, ItemKinds kinds, string job, BagLayout layout)
    {
        var stacks = new Dictionary<Spot, Stack>();
        var random = new Random(7);
        var armoury = Enum.GetValues<Place>().Where(place => place.IsArmoury()).ToArray();
        var isRaider = job == "WAR";

        var worn = isRaider
            ? "Grand Champion's War Axe|Quetzalli Helm of Fending|Archeo Kingdom Cuirass of Fending|Quetzalli Gauntlets of Fending|Quetzalli Brais of Fending|Quetzalli Sollerets of Fending|Resilient Earring of Fending|Light-heavy Choker of Fending|Light-heavy Bangle of Fending|Resilient Ring of Fending|Light-heavy Ring of Fending|Soul of the Warrior"
            : job == "NIN" ? "Steel Knives|Soul of the Ninja" : "Steel Knives";
        foreach (var item in worn.Split('|').Select(Find))
            stacks[new Spot(Place.Worn, item.Slots.First(slot => !stacks.ContainsKey(new Spot(Place.Worn, slot))))] = new Stack(item, false, 1, 61, true);

        // What gear sets need, in the armoury chest, and one piece of it forgotten in the bags.
        var paladin = "Grand Champion's Falchion|Archeo Kingdom Helm of Fending|Neo Kingdom Tabard of Fending|Neo Kingdom Gloves of Fending|Neo Kingdom Brayettes of Fending|Neo Kingdom Thighboots of Fending|Soul of the Paladin".Split('|').Select(Find).ToArray();
        var ninja = "Mythril Pugiones|Batliege Okabuto|Batliege Osode".Split('|').Select(Find).ToArray();
        foreach (var item in paladin.Concat(ninja))
            Put(item.Armoury!.Value, item, 1);

        // Gear that is on no set.
        foreach (var item in "Light-heavy Bandana of Fending|Light-heavy Coat of Fending|Light-heavy Halfgloves of Fending|Dated Canvas Beret|Dated Canvas Gown|Dated Canvas Halfgloves|Dated Canvas Chausses|Dated Elm Pattens|Sunstone Earrings|Goatskin Wristbands|Silver Gorget|Silver Ring|Serpent Private's Ring|Neo Kingdom Ring of Fending|Cobalt Baselards".Split('|').Select(Find))
            Put(item.Armoury!.Value, item, 1);
        if (!isRaider && job != "NIN")
            Put(Place.SoulCrystals, Find("Soul of the Ninja"), 1);

        // A tank who plays all four, with the weapons of every ultimate, jobs on the way and crafters: a full main hand.
        if (isRaider)
        {
            foreach (var name in ("Palazzo Diamond Axe|Mandervillous Battleaxe|Blade's Valor|Ultimate Ukonvasara|Ultimate Axe of the Heavens|Ultimate Omega Battleaxe|Bravura Ultima|Shamash Eureka|Ultimate Edenmorn Battleaxe|"
                + "Palazzo Diamond Greatsword|Grand Champion's Guillotine|Mandervillous Greatsword|Blade's Justice|Ultimate Nothung|Ultimate Claymore of the Heavens|Voidvessel Guillotine|Cronus Lux|"
                + "Palazzo Diamond Bayonet|Mandervillous Gunblade|Blade's Resolve|Ultimate Anarchy|Ultimate Omega Bayonet|Ultimate Edenmorn Gunblade|Omega Bayonet|"
                + "Palazzo Diamond Sword|Mandervillous Falchion|Blade's Honor|Ultimate Almace|Ultimate Sword of the Heavens|Curtana Ultima|Excalibur Zeta|"
                + "Neo Kingdom War Axe|Archeo Kingdom Claymore|Quetzalli Greatsword|Archeo Kingdom Gunblade|Dark Horse Champion's Gunblade|Quetzalli Longsword|"
                + "Ruby Tide Daggers|Lakeland Daggers|Ghost Barque Cinquedeas|High Durium Twinfangs|Empyrean Twinfangs|"
                + "Stellar Saw v1.2|Lodestar Saw|Skybuilders' Saw|Star Tech Claw Hammer|Indagator's Claw Hammer|Deepgold Pickaxe|High Mythrite Pickaxe|Deepgold Sledgehammer|"
                + "Palazzo Diamond Shield|Mandervillous Kite Shield|Blade's Fortitude|Ultimate Ancile|Holy Shield Ultima").Split('|'))
                Put(Find(name).Armoury!.Value, Find(name), 1);
            foreach (var (spot, stack) in stacks.ToArray())
            {
                // As the published sets have them, but not for the last one.
                var stats = stack.Kind.Name switch
                {
                    "Mandervillous Battleaxe" => "Critical Hit 293, Determination 293, Tenacity 72", "Mandervillous Falchion" => "Critical Hit 219, Determination 219, Tenacity 51",
                    "Blade's Valor" => "Direct Hit 182, Skill Speed 182, Tenacity 108", _ => "",
                };
                stacks[spot] = stack with { ChosenStats = stats };
            }
        }

        (string Name, int Quantity, bool IsHighQuality)[] carried =
        [
            ("Grade 2 Gemdraught of Strength", 23, true), ("Grade 2 Gemdraught of Dexterity", 4, true), ("Grade 1 Gemdraught of Strength", 61, true), ("Mate Cookie", 12, true), ("Alpaca Stew", 38, true),
            ("Lomo Saltado", 3, false), ("Hyper-Potion", 88, true), ("Max-Potion", 14, false), ("Hi-Elixir", 40, false), ("Super-Ether", 99, false), ("Phoenix Down", 99, false), ("Echo Drops", 17, false),
            ("Moogle Miniature", 1, false), ("Glamour Prism", 187, false), ("Grade 8 Dark Matter", 412, false), ("Gysahl Greens", 76, false), ("Aetheryte Ticket", 130, false),
            ("Commanding Craftsman's Draught", 22, true), ("Silver Ore", 340, false), ("Iron Ore", 512, false), ("Titanium Gold Nugget", 18, true), ("Iron Ingot", 77, true), ("Iron Ingot", 12, false),
            ("Ruby Cotton Boll", 120, false), ("Cotton Cloth", 33, true), ("Undyed Cotton Cloth", 9, false), ("Maple Log", 201, false), ("Maple Lumber", 45, false), ("Leather", 60, false), ("Beastkin Blood", 44, false),
            ("Table Salt", 210, false), ("Chicken Egg", 77, false), ("Highland Wheat Flour", 90, false), ("Rock Salt", 14, false), ("Distilled Water", 99, false), ("Ice Crystal", 1, false),
            ("Savage Aim Materia XII", 5, false), ("Savage Might Materia XII", 8, false), ("Heavens' Eye Materia XII", 3, false), ("Quicktongue Materia XI", 2, false),
            ("Timeworn Br'aaxskin Map", 1, false), ("Timeworn Loboskin Map", 1, false), ("Triple Triad Card", 1, false), ("Magicked Prism (Job Mastery)", 33, false), ("Allagan Tin Piece", 12, false), ("Allagan Bronze Piece", 7, false),
            ("Oliphant's Tear", 3, false), ("Snurbleshell", 2, false), ("Pure White Dye", 1, false), ("Jet Black Dye", 1, false), ("Soot Black Dye", 14, false), ("Wine Red Dye", 5, false),
            ("Venture Coffer", 6, false), ("Fireworks Set", 1, false), ("Rainbow Shower", 40, false), ("Heavenscracker", 44, false), ("Bronze Knives", 1, false), ("Weathered Daggers", 1, false),
            ("Wootz Daggers", 1, true), ("Archeo Kingdom Ring of Fending", 1, true), ("Archeo Kingdom Sabatons of Fending", 1, true), ("Quetzalli Choker of Fending", 1, false), ("Neo Kingdom Hood of Fending", 1, false),
            ("Silver Ring", 1, true), ("Horn Earrings", 1, false), ("Animal Skin", 22, false), ("Sheepskin", 31, false), ("Goatskin", 12, false), ("Grade 3 Carbonized Matter", 11, false),
            ("Silver Ore", 25, false), ("Grade 2 Gemdraught of Strength", 60, true), ("Alpaca Stew", 5, false), ("Hi-Cordial", 180, false), ("Cordial", 40, true), ("Versatile Lure", 1, false), ("Krill", 70, false),
        ];
        var slots = Enumerable.Range(0, BagsNow.PageSize * 4).OrderBy(_ => random.Next()).ToArray();
        var taken = 0;
        foreach (var (name, quantity, isHighQuality) in carried)
        {
            if (files.FindItem(name) is { } item && kinds.Find(item.Id) is { } kind)
                stacks[new Spot(Place.Bags, slots[taken++])] = new Stack(kind, isHighQuality, Math.Min(quantity, kind.StackSize));
        }

        // Fills up to 128 of 140 with materials.
        foreach (var kind in Enumerable.Range(5100, 400).Select(id => kinds.Find((uint)id)).OfType<ItemKind>().Where(kind => kind.StackSize > 1))
        {
            if (taken >= 128)
                break;
            stacks[new Spot(Place.Bags, slots[taken++])] = new Stack(kind, false, random.Next(1, 300));
        }

        foreach (var name in "Elm Log|Copper Ore|Cock Feather|Flax|Hempen Yarn".Split('|'))
            Put(Place.Saddlebag, Find(name), random.Next(10, 400));

        // A raider's saddlebag is nearly full.
        foreach (var kind in Enumerable.Range(4500, isRaider ? 600 : 0).Select(id => kinds.Find((uint)id)).OfType<ItemKind>().Where(kind => kind.StackSize > 1).Take(52))
            Put(Place.Saddlebag, kind, random.Next(1, 90));

        return new(new BagsNow
        {
            Stacks = stacks,
            Sizes = armoury.ToDictionary(place => place, place => place switch
            {
                Place.MainHand or Place.Rings => 50,
                _ => 35,
            })
                .Concat([new(Place.Bags, BagsNow.PageSize * 4), new(Place.Saddlebag, BagsNow.PageSize * 2), new(Place.Worn, 14)]).ToDictionary(),
            Sets =
            [
                .. isRaider ? new[] { new GearSet("Warrior", [.. stacks.Where(stack => stack.Key.Place == Place.Worn).Select(stack => (stack.Value.Kind.Id, false)), (Find("Neo Kingdom Hood of Fending").Id, false)]) } : [],
                new GearSet("Paladin", [.. paladin.Select(item => (item.Id, false))]),
                .. isRaider ? new[] { new GearSet("TEA GNB", [(Find("Ultimate Anarchy").Id, false)]), new GearSet("UWU PLD", [(Find("Mandervillous Falchion").Id, false)]), new GearSet("Dark", [(Find("Palazzo Diamond Greatsword").Id, false)]) } : [],
                new GearSet("Old ninja", [.. ninja.Select(item => (item.Id, false))]),
            ],
            Wearer = new Wearer(kinds.FindJob(job)!, isRaider ? 100 : 30, LevelOf: id => kinds.FindJob(id) is not { } one ? 0 : !isRaider ? 30 : one.Short switch
            {
                "GLA" or "PLD" or "MRD" or "WAR" or "DRK" or "GNB" or "CRP" => 100, "ROG" or "NIN" => 63, "VPR" => 82, "MIN" => 71, _ => 0,
            }, FindJob: kinds.FindJob),
            Layout = layout,
            KeyItems = [new Stack(new ItemKind { Id = 2_000_001, Name = "Moon Harbor Pass", Category = "Key item" }, false, 1)],
        }) { Kinds = kinds };

        ItemKind Find(string name) => files.FindItem(name) is { } item && kinds.Find(item.Id) is { } kind ? kind : throw new InvalidOperationException($"The game has no {name}.");

        void Put(Place place, ItemKind item, int quantity) =>
            stacks[new Spot(place, Enumerable.Range(0, BagsNow.PageSize * 2).First(index => !stacks.ContainsKey(new Spot(place, index))))] = new Stack(item, false, quantity, IsBound: !item.IsTradable && item.Slots.Count > 0);
    }
}
