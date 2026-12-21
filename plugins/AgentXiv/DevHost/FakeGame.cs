using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.Actions;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Duties;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using AgentXiv.Game.Parties;
using AgentXiv.Game.State;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.DevHost;

/// <summary>Stands in for the running game, with a made-up character in a made-up party.</summary>
/// <param name="files">The game's files.</param>
/// <param name="duty">The ContentFinderCondition number of a duty that the character runs alone, or 0 for none.</param>
/// <param name="gear">What the equipment tool says, to ask about other gear.</param>
/// <param name="job">The three letters of the character's job.</param>
/// <param name="has">Gear in their bags, by its number.</param>
/// <param name="at">Where they stand, as zone/x/y.</param>
/// <param name="fight">They are fighting, and the tools that then refuse do.</param>
/// <param name="world">Where the character is. A real world makes prices and times work.</param>
/// <param name="bags">What the character carries.</param>
/// <param name="setting">What is on in the settings of the Duty Finder.</param>
public sealed class FakeGame(
    GameFiles files, uint duty = 0, string world = "Exampleworld", string? gear = null, string job = "WAR", int level = 100, string at = "Tuliyollal/13.9/13.4",
    IReadOnlyList<uint>? has = null, MadeUpBags? bags = null, bool fight = false, string? setting = null) : ILiveGame
{
    private static readonly string[] SlotNames = ["Main Hand", "Off Hand", "Head", "Body", "Hands", "", "Legs", "Feet", "Ears", "Neck", "Wrists", "Right Ring", "Left Ring"];

    /// <summary>As the real tool writes it.</summary>
    private const string Gear = """
        Equipped gear — average item level 710:
        • Main Hand: Skyruin Axe (i710) · cond 61%
        • Head: Archeo Kingdom Helm of Fending (i710) · cond 61%
        • Body: Archeo Kingdom Coat of Fending (i710) · cond 61%
        • Hands: Quetzalli Gauntlets of Fending (i710) · cond 61%
        • Legs: Quetzalli Cuisses of Fending (i710) · cond 61%
        • Feet: Quetzalli Sollerets of Fending (i710) · cond 61%
        • Ears: Quetzalli Earring of Fending (i710) · cond 61%
        • Neck: Quetzalli Choker of Fending (i710) · cond 61%
        • Wrists: Quetzalli Bracelet of Fending (i710) · cond 61%
        • Right Ring: Quetzalli Ring of Fending (i710) · cond 61%
        • Left Ring: Archeo Kingdom Ring of Fending (i710) · cond 61%
        """;

    private static readonly TimeSpan StepTime = TimeSpan.FromSeconds(12);
    private readonly Stopwatch run = Stopwatch.StartNew();
    private readonly string runId = Guid.NewGuid().ToString();

    public IReadOnlyList<Tool> Tools => Canned();

    public Organizer? Organizer { get; } = bags is null ? null : new Organizer(bags);

    private Tool[] Canned() =>
    [
        Canned("ingame_get_situation", "Live snapshot: zone, player status, current target, and the Duty Finder queue with how long they have waited. Call it first when the player may be talking about something they see in the game.",
            Schema.Object(), $"In Tuliyollal, map 856. Client is {(fight ? "in combat" : "idle")}.\nMossy Quill ({job} {level}) on {world}. HP 250000/250000, MP 10000/10000.\nNo target.\nNot in a Duty Finder queue."),
        Canned("ingame_get_player", "The player's character: name, job, HP and MP, position, Free Company, minion, statuses and how long food and buffs last, the level of every job with how far it is to the next one, rested EXP, and the stats of the job they are. Use it for what to level next and for advice on materia and food.",
            Schema.Object(), $"Mossy Quill ({job} {level}) on {world}. HP 250000/250000, MP 10000/10000. Statuses: Well Fed (24 min left).\nStats as they are now, with gear, food and buffs: Strength 6120, Vitality 6890, Critical Hit 3190, Determination 2470, Direct Hit Rate 1210, Skill Speed 474, Tenacity 960.\nLevels, with how far to the next: PLD 100, WAR 100, NIN 63 (41%), VPR 82 (7%), CRP 100, MIN 71 (88%).\nNot unlocked: RPR, SGE, PCT."),
        Canned("ingame_get_equipment", "The gear the player wears now: each slot's item, item level, materia and condition, and the average item level.",
            Schema.Object(), Worn),
        Canned("ingame_get_aetherytes", "The aetherytes the player can teleport to, with what each costs.",
            Schema.Object(Schema.Text("nameContains", "Part of an aetheryte or zone name.")),
            "Unlocked aetherytes (teleport address · name @ territory):\n• /teleport/8 Limsa Lominsa Lower Decks (400 gil)\n• /teleport/216 Tuliyollal (400 gil)\n• /teleport/217 Solution Nine (400 gil)"),
        Canned("ingame_get_currency", "Gil, Grand Company seals, Allied and Centurio Seals, Sacks of Nuts, Wolf Marks, tomestones with their weekly cap and reset, scrips, Bicolor Gemstones, Ventures, Allied Society currencies, MGP and crystals, each with its cap, and what is nearly full.",
            Schema.Object(Schema.Text("nameContains", "Part of a name, such as seal or Poetics.")),
            "Gil 1842300. Storm Seals 41200/90000. Allagan Tomestone of Poetics 1480/2000. MGP 35210. This week's limited tomestone 120/450. Bicolor Gemstone 1420/1500, nearly full. Orange Crafters' Scrip 2100/4000. Venture 312/65000."),
        Canned("ingame_quest", "The player's journal, their place in the main story (msq), quests by name (search), one quest (get), and what still blocks a quest (gate).",
            Schema.Object(Schema.Choice("action", null, "journal", "msq", "search", "get", "gate").Required(), Schema.Text("q"), Schema.Integer("id")),
            "Main story: Dawntrail complete up to patch 7.1. Stormblood complete, all of its aether currents found, flying unlocked in every zone there.\n" + DescribeJournal(files)),
        Canned("ingame_target", "Selects somebody by entityId or name, or clears a target. Not in combat.",
            Schema.Object(Schema.Choice("action", null, "set", "clear").Required(), Schema.Integer("entityId"), Schema.Text("name"), Schema.Choice("slot", "hard when left out. all only clears.", "hard", "soft", "focus", "all")),
            fight ? PlayerActionService.NoTargetsInCombat : "Nobody with that name is close enough to target."),
        Canned("ingame_gearset", "Lists the player's gearsets, or switches to one by index or name. Not in combat or in a duty, and not when a piece is missing.",
            Schema.Object(Schema.Choice("action", null, "list", "equip").Required(), Schema.Text("q", "Part of a name."), Schema.Integer("index"), Schema.Text("name")),
            fight ? GearChange.InCombat : "1 gearset: #0 Raid WAR i710 (active)."),
        new Tool("game", "ingame_get_party_finder", "The parties in Party Finder, and which ones take the player. For one duty, end with a link to its `card` on a line of its own.",
            Schema.Object(Schema.Text("duty", "Part of the duty's name or of the description."), Schema.Text("job", "Three letters, such as WAR."), Schema.Integer("limit")),
            (arguments, _) =>
            {
                var (text, facts) = PartyFinder.Describe(ListParties(1031), arguments.Text("duty"), arguments.Text("job"), arguments.Integer("limit", 15, 1, 50), Seeker);
                return Task.FromResult<ToolResult>(new JsonObject { ["text"] = text, ["source"] = "party-finder", ["facts"] = System.Text.Json.JsonSerializer.SerializeToNode(facts) }.ToJsonString());
            }),
        Canned("ingame_unlocks", "The mounts, minions, emotes or duties this character has.",
            Schema.Object(Schema.Choice("kind", null, "mount", "minion", "fashion", "orchestrion", "title", "emote", "duty").Required(), Schema.Text("q"), Schema.Flag("unlockedOnly")),
            "No match among what this character has."),
        new Tool("game", "ingame_screenshot", "Takes a picture of the game.", Schema.Object(), (_, _) => Task.FromResult(
            new ToolResult("""{"text":"A picture of the game, 1024×576.","source":"screenshot"}""", files.GetDutyPicture(1), "image/png"))),
    ];

    private string Worn => gear ?? (bags is null ? Gear : string.Join("\n", bags.Now.Stacks.Where(stack => stack.Key.Place == Place.Worn).OrderBy(stack => stack.Key.Index)
        .Select(stack => $"• {SlotNames.ElementAtOrDefault(stack.Key.Index) ?? "Soul Crystal"}: {stack.Value} (i{stack.Value.Kind.ItemLevel}) · cond {stack.Value.Condition}%")));

    /// <summary>Four real quests at a made-up step, one of them done and waiting to be handed in.</summary>
    private static string DescribeJournal(GameFiles files)
    {
        (uint Id, byte Step)[] quests = [(70273, 2), (70233, 1), (70209, QuestPlaces.LastStep), (70185, 1)];
        return "4 accepted quest(s):\n" + string.Join('\n', quests.Select(quest => files.FindQuest(quest.Id, quest.Step) is { } found
            ? $"• {found.Name} (#{quest.Id & 0xFFFF} step {quest.Step}){(found.Next is null ? "" : $": {found.Next}")}" : ""));
    }

    private static Tool Canned(string name, string description, JsonObject parameters, string text) => new("game", name, description, parameters,
        (_, _) => Task.FromResult<ToolResult>(new JsonObject { ["text"] = text, ["source"] = name, ["freshness"] = "live · last revalidated just now" }.ToJsonString()));

    public Task<JsonObject?> GetRaidModeAsync(CancellationToken ct) => Task.FromResult<JsonObject?>(new JsonObject
    {
        ["session"] = new JsonObject { ["territory"] = "Tuliyollal", ["territoryId"] = 1185 },
        ["itemLevel"] = 780,
        ["player"] = new JsonObject { ["contentId"] = "1", ["name"] = "Mossy Quill", ["job"] = job, ["level"] = level, ["world"] = world, ["homeWorld"] = world, ["companyTag"] = "MOSS" },
        ["duty"] = duty == 0 ? new JsonObject { ["inDuty"] = false } : DescribeRun(),
        ["environment"] = new JsonObject { ["weather"] = files.Almanac.FindZone(1185)?.FindWeather(DateTimeOffset.UtcNow)?.Name },
        ["targets"] = new JsonObject { ["hard"] = duty == 0 ? null : DescribeTarget() },
    });

    public Task<OpenTasks?> GetOpenTasksAsync(CancellationToken ct) => Task.FromResult<OpenTasks?>(new OpenTasks
    {
        Roulettes = [.. files.Roulettes.Where(roulette => roulette.HasBonus && roulette.Id != DutyRoulette.Mentor).Select(roulette => new OpenTasks.Roulette(roulette.Name, Taken.Contains(roulette.Id), roulette.Id))],
        AlliedQuests = 9,
        Leves = 87,
        NextMap = DateTimeOffset.UtcNow.AddHours(5),
        CustomDeliveries = 6,
        Tomestones = (120, 450),
        HasJournal = true,
        Journal = new(5, 1, 3, FixedTimes.WeeklyReset.NextAfter(DateTimeOffset.UtcNow)),
        Bills = [new("Beginner Dawn Hunt Bills", false, null, 5), new("Intermediate Dawn Hunt Bills", false, 2, 5), new("Elite Dawn Hunt Bills", true, 1, 1)],
        // Not the Challenge Log: the player hasn't opened it since they logged in.
        Enclave = (12000, 40000),
        Retainers = [new("Pebble", DateTimeOffset.UtcNow.AddMinutes(-20)), new("Thimble", DateTimeOffset.UtcNow.AddMinutes(25))],
        Voyages = [new("submersible 1", DateTimeOffset.UtcNow.AddHours(-1)), new("submersible 2", DateTimeOffset.UtcNow.AddHours(7))],
        Squadron = new(DateTimeOffset.UtcNow.AddHours(-2), null),
        HasCarnivale = true,
        Carnivale = (true, false, false),
    });

    /// <summary>The character has cleared half of the duties.</summary>
    public Task<JsonObject?> GetDutyUnlocksAsync(IReadOnlyList<uint> duties, CancellationToken ct) => Task.FromResult<JsonObject?>(new JsonObject
    {
        ["duties"] = new JsonArray([.. duties.Select(id => new JsonObject { ["contentFinderConditionId"] = id, ["unlocked"] = true, ["completed"] = id % 2 == 0 })]),
    });

    /// <summary>The bosses of the duty in its guide. Boss 1 after one step, boss 2 after two, and cleared after the last.</summary>
    /// <summary>Every third aetheryte isn't unlocked, to see what the button does then.</summary>
    public Task<JsonObject?> TeleportAsync(uint aetheryte, bool go, CancellationToken ct)
    {
        if (files.Zones.FindAetheryte(aetheryte) is not { } place)
            return Task.FromResult<JsonObject?>(null);
        var answer = new JsonObject { ["id"] = aetheryte, ["name"] = place.Name };
        if (aetheryte % 3 == 0)
            answer["problem"] = "You haven't unlocked this aetheryte yet.";
        else
            answer["gil"] = 400;
        if (go && aetheryte % 3 != 0)
            answer["started"] = true;
        return Task.FromResult<JsonObject?>(answer);
    }

    public Task<Belongings?> GetBelongingsAsync(IReadOnlyList<uint> items, CancellationToken ct)
    {
        var worn = Regex.Matches(Worn, @"• (?<slot>[\w ]+): (?<name>.+?) \(i(?<level>\d+)\)(?:.*? · stats the player chose: (?<stats>[^·\r\n]+))?(?:.*? · melds: (?<materia>[^·\r\n]+))?")
            .Select(one => new WornItem(
                Array.IndexOf(SlotNames, one.Groups["slot"].Value), one.Groups["name"].Value, int.Parse(one.Groups["level"].Value, CultureInfo.InvariantCulture),
                one.Groups["stats"] is { Success: true } stats ? stats.Value.Trim() : null, one.Groups["materia"] is { Success: true } materia ? materia.Value.Trim() : null));
        return Task.FromResult<Belongings?>(new(files.FindJob(job)!.Id, [.. worn], items.ToDictionary(item => item, Count), level, world, Stand()) { Kept = bags is null ? null : Kept.From(bags.Now, bags.Storage) });

        Standing? Stand()
        {
            if (at.Split('/') is not [var name, var x, var y] || files.Zones.Find(name) is not { } zone)
                return null;
            var (left, top) = zone.ToWorld(double.Parse(x, CultureInfo.InvariantCulture), double.Parse(y, CultureInfo.InvariantCulture));
            return new Standing(zone.Id, zone.MapId, left, top);
        }

        // 1 is gil and 28 is Poetics. They have no other gear, and a little of everything else.
        long Count(uint item) => item switch { 1 => 1_842_300, 28 => 1480, _ when has?.Contains(item) is true => 1, _ => files.FindGear(item) is null ? item % 50 : 0 };
    }

    /// <summary>A crafter who is good at everything but weaving, with some of everything.</summary>
    public Task<Workshop?> GetWorkshopAsync(CancellationToken ct)
    {
        var parts = files.Recipes.All.SelectMany(recipe => recipe.Parts).Select(part => part.Item).Distinct().ToArray();
        return Task.FromResult<Workshop?>(new(
            world,
            parts.ToDictionary(item => item, item => (long)(item < 20 ? 20 + (item * 13 % 80) : item * 7 % 11 % 5)),
            parts.Where(item => item % 9 == 0).ToDictionary(item => item, _ => 2L),
            Enumerable.Range(8, 11).ToDictionary(id => (uint)id, id => id switch { 13 => 84, 17 => 92, 18 => 0, _ => 100 }),
            new HashSet<uint>())
        {
            Gil = 1_842_300, OnRetainers = parts.Where(item => item % 4 == 0).ToDictionary(item => item, item => $"{item % 30 + 1} with the retainer Pebble"),
        });
    }

    /// <summary>They have finished the story up to their level, and of the other quests only the easier ones.</summary>
    public Task<Journey?> GetJourneyAsync(IReadOnlyList<uint> quests, IReadOnlyList<uint> duties, CancellationToken ct)
    {
        var mine = files.FindJob(job)!.Id;
        var done = quests.Where(id => files.Unlocks.FindQuest(id) is { } quest && quest.Level < (quest.IsStory ? level : level * 7 / 10) && quest.Jobs?.Name is null).ToHashSet();
        return Task.FromResult<Journey?>(new(
            done, new Dictionary<uint, byte>(), Enumerable.Range(1, 43).ToDictionary(id => (uint)id, id => id == mine ? level : id % 5 * level / 5), mine, level == 100 ? 780 : level > 70 ? 400 : level, 1,
            duties.Where(IsOpen).ToHashSet(), duties.Where(id => IsOpen(id) && (quests.Count > 0 || id % 2 == 0)).ToHashSet(), null));

        // Nobody asks about quests for the Duty Finder. There they have most of what their level can enter.
        bool IsOpen(uint id) => files.Unlocks.FindDuty(id) is { } duty && (quests.Count > 0 ? duty.Quests.Any(done.Contains) : duty.Level <= level && id % 7 != 0);
    }

    private PartySeeker Seeker => new(job, 780, new HashSet<uint>());

    /// <summary>They looked at Party Finder two minutes ago, and there were parties for everything.</summary>
    public Task<PartySearch?> GetPartiesAsync(uint duty, CancellationToken ct) => Task.FromResult<PartySearch?>(new(ListParties(duty), Seeker));

    private PartyListing[] ListParties(uint duty)
    {
        string[] tanks = ["PLD", "WAR", "DRK", "GNB"], healers = ["WHM", "SCH", "AST", "SGE"], others = ["DRG", "NIN", "SAM", "BRD", "MCH", "BLM", "PCT"];
        var now = DateTimeOffset.UtcNow;
        return
        [
            List(1, "Pebble", "P2 prog, know P1, chill, no blame", 0, ["PLD", "WHM", "SCH", "DRG", "NIN", "BRD"], [tanks, others], "Practice"),
            List(2, "Thimble", "Farm 1 chest, BYO food", 0, ["GNB", "AST", "SGE", "SAM", "MCH", "BLM", "PCT"], [tanks], "Loot", "OnePlayerPerJob"),
            List(3, "Button", "", 770, ["WAR", "WHM"], [tanks, healers, others, others, others, others], "DutyCompletion", "BeginnersWelcome"),
            List(4, "Marble", "healers pls", 0, ["PLD", "WAR", "DRG", "NIN", "BRD", "PCT"], [healers, healers]),
            List(5, "Acorn", "a2c last spot", 0, ["PLD", "GNB", "AST", "SGE", "SAM", "MCH", "BLM"], [others], "DutyCompletion"),
            List(6, "Ribbon", "speed", 785, ["DRK", "WHM", "SCH", "DRG", "NIN", "BRD", "PCT"], [tanks], "Loot"),
        ];

        PartyListing List(ulong id, string host, string words, int itemLevel, string[] joined, string[][] open, params string[] notes) => new(
            id, now.AddMinutes(-2), now.AddMinutes(11 + 7 * (long)id), host, "Exampleworld", files.Unlocks.FindDuty(duty)?.Name ?? "", words, itemLevel, joined.Length, joined.Length + open.Length, joined, open, notes, duty);
    }

    public Task<string?> SetFlagAsync(string zone, float x, float y, CancellationToken ct) => Task.FromResult(
        files.Zones.Find(zone) is not { } place ? "The game has no zone with that name." : x >= 1 && y >= 1 && x <= place.Size && y <= place.Size ? null : "That is not on the map.");

    /// <summary>Trusted with everybody, and they own nothing that anybody asks about.</summary>
    public Task<Standings?> GetStandingsAsync(IReadOnlyList<GameThing> things, CancellationToken ct) => Task.FromResult<Standings?>(new(1, files.Societies.ToDictionary(society => society.Id, _ => (4, 320)), new HashSet<GameThing>()));

    /// <summary>The game says that some are nearly complete, and the server knows how far each is.</summary>
    public Task<AchievementsNow?> GetAchievementsAsync(IReadOnlyList<uint> asked, CancellationToken ct) => Task.FromResult<AchievementsNow?>(new([1, 303, 1014, 2341], asked.Where(id => id % 2 == 0).ToHashSet()));

    public Task<IReadOnlyDictionary<uint, (long Have, long Need)>> GetAchievementProgressAsync(IReadOnlyList<uint> asked, CancellationToken ct) =>
        Task.FromResult<IReadOnlyDictionary<uint, (long, long)>>(asked.Where(id => id != 303).ToDictionary(id => id, id => (80 + (long)id % 19, 100L)));

    private static readonly HashSet<uint> Taken = [5, 6];
    private (QueuePick Pick, DateTimeOffset Since)? queue;

    /// <summary>The duty is ready 20 seconds after they joined, and 20 seconds later they have missed it.</summary>
    public Task<FinderState?> GetDutyFinderAsync(CancellationToken ct)
    {
        if (queue is { } old && DateTimeOffset.UtcNow - old.Since > TimeSpan.FromSeconds(40))
            queue = null;
        return Task.FromResult<FinderState?>(new(Read(), setting is null ? [] : [setting], fight ? "You left a duty early, so the Duty Finder is closed to you for 12 more minutes." : null, Taken));

        QueueSnapshot? Read()
        {
            if (queue is not var (pick, since))
                return null;
            var waited = DateTimeOffset.UtcNow - since;
            string[] names = pick.Roulette > 0 ? [$"Duty Roulette: {files.Roulettes.First(roulette => roulette.Id == pick.Roulette).Name}"] : [.. pick.Duties.Select(id => files.Unlocks.FindDuty(id)!.Name)];
            var step = waited < TimeSpan.FromSeconds(20) ? QueueStep.Waiting : QueueStep.Ready;
            return pick.Roulette > 0 ? new(step, names, job, waited, step == QueueStep.Waiting ? 7 : null, step == QueueStep.Waiting ? 5 : null, null, pick)
                : new(step, names, job, waited, null, step == QueueStep.Waiting ? 12 : null, step == QueueStep.Waiting ? ["tanks 1/1", "healers 0/1", waited.TotalSeconds < 10 ? "DPS 1/2" : "DPS 2/2"] : null, pick);
        }
    }

    public Task<string?> JoinQueueAsync(QueuePick pick, CancellationToken ct)
    {
        queue = (pick, DateTimeOffset.UtcNow);
        return Task.FromResult<string?>(null);
    }

    public Task<string?> LeaveQueueAsync(CancellationToken ct)
    {
        queue = null;
        return Task.FromResult<string?>(null);
    }

    public Task<string?> OpenDutyFinderAsync(QueuePick pick, CancellationToken ct) => Task.FromResult<string?>(null);

    public Task<string?> TryOnAsync(IReadOnlyList<OutfitPiece> pieces, CancellationToken ct) => Task.FromResult(fight ? "You're in the middle of a fight. Finish it and the mirror is yours." : null);

    public Task<PlateResult> FillPlateAsync(IReadOnlyList<PlatePiece> pieces, CancellationToken ct) => Task.FromResult(fight ? new PlateResult("Open a glamour plate at a glamour dresser first, then press this again.", [])
        : new(null, [$"{pieces[^1].Name} isn't in your glamour dresser or armoire. Put it in there, then press this again."]));

    private JsonObject[] Bosses => [.. new RaidGuides().Find(duty)!["sections"]!.AsArray().Where(section => (string)section!["kind"]! == "boss").Select(section => section!.AsObject())];
    private int Step => (int)(run.Elapsed / StepTime);

    private JsonObject DescribeRun()
    {
        var bosses = Bosses;
        return new JsonObject
        {
            ["inDuty"] = true,
            ["contentFinderConditionId"] = duty,
            ["name"] = "The duty",
            ["started"] = true,
            ["runId"] = runId,
            ["completed"] = Step > bosses.Length,
            ["timeRemainingSeconds"] = 5400 - run.Elapsed.TotalSeconds,
            ["objectives"] = new JsonArray([.. bosses.Select((boss, index) => new JsonObject
            {
                ["text"] = $"Defeat {boss["name"]}",
                ["current"] = Step > index + 1 ? 1 : 0,
                ["required"] = 1,
                ["completed"] = Step > index + 1,
            })]),
        };
    }

    private JsonObject? DescribeTarget()
    {
        var bosses = Bosses;
        return Step < 1 || Step > bosses.Length ? null : new JsonObject
        {
            ["name"] = bosses[Step - 1]["watch"]?["enterWhen"]?[0]?["names"]?[0]?.DeepClone() ?? bosses[Step - 1]["name"]!.DeepClone(),
            ["nameId"] = null,
            ["castActionId"] = null,
        };
    }
}
