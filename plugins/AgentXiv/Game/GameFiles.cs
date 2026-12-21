using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json.Nodes;
using AgentXiv.ChatGpt;
using AgentXiv.Game.Diary;
using AgentXiv.Game.Story;
using AgentXiv.Game.Unlocks;
using Lumina;
using Lumina.Data.Files;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game;

/// <param name="IsWorn">Only then does its item level mean something to a player.</param>
public sealed record ItemMatch(uint Id, string Name, uint Icon, string Category, uint ItemLevel, byte EquipLevel, bool CanTrade, bool IsWorn = false);

/// <param name="Short">The three letters players use, such as WAR.</param>
/// <param name="Role">tank, healer, melee, ranged, caster, crafter or gatherer.</param>
public sealed record JobMatch(uint Id, string Short, string Name, string Role);

/// <param name="Slots">Where it can be worn, as places in the game's list of worn gear.</param>
/// <param name="Jobs">The number of every class and job that can wear it.</param>
public sealed record GearMatch(IReadOnlyList<int> Slots, IReadOnlySet<uint> Jobs);

/// <summary>What the game calls things. Markets are the worlds, data centers and regions with a market board to compare.</summary>
public sealed record GameNames(IReadOnlyList<ItemMatch> Items, IReadOnlyDictionary<uint, string> Places, IReadOnlyList<string> Markets, IReadOnlyList<JobMatch> Jobs, Almanac? Almanac = null, IReadOnlyList<Zone>? Zones = null, IFightNames? FightNames = null, IReadOnlyDictionary<uint, GearMatch>? Gear = null, IReadOnlyDictionary<uint, int>? Syncs = null, Recipes? Recipes = null, IDiaryNames? Diary = null, IUnlockFiles? Unlocks = null, IStoryFiles? Story = null);

/// <summary>Reads the player's own copy of the game: its tables and its pictures.</summary>
public sealed class GameFiles(GameData data, GameNames? madeUp = null)
{
    /// <summary>As Universalis calls them.</summary>
    private static readonly string[] Regions = ["Japan", "North-America", "Europe", "Oceania"];

    private readonly Lazy<ItemMatch[]> items = new(() => madeUp is not null ? [.. madeUp.Items] : [.. data.GetExcelSheet<Item>()!
        .Select(item => new ItemMatch(
            item.RowId,
            item.Name.ExtractText(),
            item.Icon,
            item.ItemUICategory.ValueNullable?.Name.ExtractText() ?? "",
            item.LevelItem.RowId,
            item.LevelEquip,
            !item.IsUntradable,
            item.EquipSlotCategory.RowId > 0))
        .Where(item => item.Name.Length > 0)]);

    private readonly Lazy<string[]> markets = new(() => madeUp is not null ? [.. madeUp.Markets] : [.. data.GetExcelSheet<World>()!
        .Where(world => world.IsPublic && world.DataCenter.RowId > 0)
        .SelectMany(world => new[] { world.Name.ExtractText(), world.DataCenter.Value.Name.ExtractText() })
        .Concat(Regions)
        .Where(name => name.Length > 0)
        .Distinct()]);

    private readonly Lazy<JobMatch[]> jobs = new(() => madeUp is not null ? [.. madeUp.Jobs] : [.. data.GetExcelSheet<ClassJob>(Lumina.Data.Language.English)!
        .Select(job => new JobMatch(job.RowId, job.Abbreviation.ExtractText(), CultureInfo.InvariantCulture.TextInfo.ToTitleCase(job.Name.ExtractText()), FindRole(job)))
        .Where(job => job.Name.Length > 0)]);

    private static string FindRole(ClassJob job) => (job.Role, job.PrimaryStat, job.ClassJobCategory.RowId) switch
    {
        (1, _, _) => "tank",
        (4, _, _) => "healer",
        (2, _, _) => "melee",
        // 4 is Intelligence.
        (3, 4, _) => "caster",
        (3, _, _) => "ranged",
        (_, _, 33) => "crafter",
        _ => "gatherer",
    };

    private readonly Lazy<Almanac> almanac = new(() => madeUp is not null ? madeUp.Almanac ?? new([], [], [], [], FishNeeds.ReadAll(), new HashSet<uint>()) : Almanac.Read(data));

    /// <summary>What has to do with time.</summary>
    public Almanac Almanac => almanac.Value;

    /// <summary>What the numbers in the diary stand for.</summary>
    public IDiaryNames Diary { get; } = madeUp?.Diary ?? new DiaryNames(data);

    private IUnlockFiles? unlocks;

    /// <summary>What opens what.</summary>
    public IUnlockFiles Unlocks => unlocks ??= madeUp?.Unlocks ?? new UnlockFiles(data, Zones, FindJob);

    private IStoryFiles? story;

    /// <summary>What happens in the main story.</summary>
    public IStoryFiles Story => story ??= madeUp?.Story ?? new StoryFiles(data, Unlocks);

    private readonly Lazy<Recipes> recipes = new(() => madeUp is not null ? madeUp.Recipes ?? new([], new HashSet<uint>()) : Recipes.Read(data));

    /// <summary>What can be crafted, and from what.</summary>
    public Recipes Recipes => recipes.Value;

    /// <summary>The region of a world, by its number in the game.</summary>
    public (uint Id, string Name)? FindRegion(string world)
    {
        if (madeUp is not null)
            return null;
        foreach (var row in data.GetExcelSheet<World>()!)
        {
            if (row.Name.ExtractText().Equals(world, StringComparison.OrdinalIgnoreCase) && row.DataCenter.ValueNullable is { } center)
                return ((uint)center.Region.RowId, center.Name.ExtractText());
        }

        return null;
    }

    /// <summary>Items whose name has every word of the query. The closest names come first.</summary>
    public IReadOnlyList<ItemMatch> FindItems(string query, int limit)
    {
        var words = query.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        if (words.Length == 0)
            return [];
        return [.. items.Value
            .Where(item => words.All(word => item.Name.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .OrderBy(item => item.Name.Equals(query.Trim(), StringComparison.OrdinalIgnoreCase) ? 0 : 1)
            .ThenBy(item => item.Name.Length)
            .ThenByDescending(item => item.ItemLevel)
            .Take(limit)];
    }

    /// <summary>Every item by name, short enough to send at once: its number, icon, item level when it is worn, and kind.
    /// A 1 at the end says that a job, a duty, an attack or an enemy has the same name.</summary>
    public JsonObject DescribeItems()
    {
        var kinds = new List<string>();
        var found = new JsonObject();
        var others = jobs.Value.Select(job => job.Name).Concat(madeUp is not null ? [] : data.GetExcelSheet<ContentFinderCondition>()!.Select(duty => duty.Name.ExtractText())
            .Concat(data.GetExcelSheet<Lumina.Excel.Sheets.Action>()!.Select(action => action.Name.ExtractText()))
            .Concat(data.GetExcelSheet<BNpcName>()!.Select(enemy => enemy.Singular.ExtractText()))).ToHashSet(StringComparer.OrdinalIgnoreCase);
        foreach (var item in items.Value)
        {
            var kind = kinds.IndexOf(item.Category);
            if (kind < 0)
            {
                kind = kinds.Count;
                kinds.Add(item.Category);
            }

            // A few names are there twice. The first is the one that players know.
            found.TryAdd(item.Name, new JsonArray(item.Id, item.Icon, item.IsWorn ? item.ItemLevel : 0, kind, others.Contains(item.Name) ? 1 : 0));
        }

        return new JsonObject { ["kinds"] = new JsonArray([.. kinds.Select(kind => JsonValue.Create(kind))]), ["items"] = found };
    }

    /// <summary>The names of duties, enemies and casts, to compare a raid guide with.</summary>
    public IFightNames? FightNames { get; } = madeUp is null ? new FightNames(data) : madeUp.FightNames;

    public Zones Zones { get; } = new(() => data, madeUp is null ? null : madeUp.Zones ?? []);

    /// <summary>Where a quest goes on from a step, or null when the files don't say.</summary>
    public (string Name, QuestPlace? Next)? FindQuest(uint quest, byte step) =>
        madeUp is null && data.GetExcelSheet<Quest>()!.GetRowOrDefault(quest) is { } row ? (row.Name.ExtractText(), QuestPlaces.Find(data, Zones, quest, step)) : null;

    /// <summary>The item with exactly this name or number.</summary>
    public ItemMatch? FindItem(string nameOrId) =>
        uint.TryParse(nameOrId, NumberStyles.None, CultureInfo.InvariantCulture, out var id)
            ? FindItem(id)
            : items.Value.FirstOrDefault(item => item.Name.Equals(nameOrId.Trim(), StringComparison.OrdinalIgnoreCase));

    public ItemMatch? FindItem(uint id) => items.Value.FirstOrDefault(item => item.Id == id);

    /// <summary>The name of a zone, a city or a spot in one.</summary>
    public string? FindPlace(uint id) =>
        (madeUp is not null ? madeUp.Places.GetValueOrDefault(id) : data.GetExcelSheet<PlaceName>()!.GetRowOrDefault(id)?.Name.ExtractText()) is { Length: > 0 } name
            ? name
            : null;

    /// <summary>The world, data center or region with this name, as the game writes it.</summary>
    public string? FindMarket(string name)
    {
        var asked = name.Trim().Replace(' ', '-');
        return markets.Value.FirstOrDefault(market => market.Equals(asked, StringComparison.OrdinalIgnoreCase));
    }

    /// <summary>The class or job with this name or these three letters.</summary>
    public JobMatch? FindJob(string name)
    {
        var asked = name.Replace(" ", "", StringComparison.Ordinal);
        return jobs.Value.FirstOrDefault(job => asked.Equals(job.Short, StringComparison.OrdinalIgnoreCase)
            || asked.Equals(job.Name.Replace(" ", "", StringComparison.Ordinal), StringComparison.OrdinalIgnoreCase));
    }

    /// <summary>The item level that a duty lowers gear to, 0 when it doesn't, or null when there is no such duty.</summary>
    /// <param name="duty">Its ContentFinderCondition number.</param>
    public int? FindItemLevelSync(uint duty) => madeUp is null
        ? data.GetExcelSheet<ContentFinderCondition>()!.GetRowOrDefault(duty)?.ItemLevelSync
        : madeUp.Syncs?.TryGetValue(duty, out var sync) is true ? sync : null;

    public JobMatch? FindJob(uint id) => jobs.Value.FirstOrDefault(job => job.Id == id);

    /// <summary>The highest level that gear asks for, which is the highest a job can have.</summary>
    public int HighestLevel => items.Value.Max(item => item.EquipLevel);

    /// <summary>What a job at this level can wear in one of the places, best first.</summary>
    /// <param name="above">Only what has a higher item level than this.</param>
    public IReadOnlyList<ItemMatch> FindGear(uint job, int level, IReadOnlyCollection<int> slots, int above) =>
        [.. items.Value.Where(item => item.ItemLevel > above && item.EquipLevel <= level)
            .Where(item => FindGear(item.Id) is { } gear && gear.Jobs.Contains(job) && gear.Slots.Any(slots.Contains))
            .OrderByDescending(item => item.ItemLevel)];

    /// <summary>The icon of the item with exactly this name, or null when there is none.</summary>
    public uint? FindItemIcon(string name) =>
        FindItem(name)?.Icon;

    /// <summary>The icon of whatever has exactly this name: an item, a job, an action, a mount, a minion or an emote. Null when nothing has.</summary>
    public uint? FindOwnIcon(string name)
    {
        // A number would be taken for the number of an item.
        if (name.Length == 0 || name.All(char.IsDigit))
            return null;
        if (FindItemIcon(name) is > 0 and var item)
            return item;
        if (FindJob(name) is { } job)
            return 62_100 + job.Id;
        if (madeUp is not null)
            return null;
        return data.GetExcelSheet<Lumina.Excel.Sheets.Action>()!.Where(one => one.IsPlayerAction).Select(one => (one.Name, Icon: (uint)one.Icon))
            .Concat(data.GetExcelSheet<Mount>()!.Select(one => (Name: one.Singular, Icon: (uint)one.Icon)))
            .Concat(data.GetExcelSheet<Companion>()!.Select(one => (Name: one.Singular, Icon: (uint)one.Icon)))
            .Concat(data.GetExcelSheet<Emote>()!.Select(one => (one.Name, Icon: (uint)one.Icon)))
            .FirstOrDefault(one => one.Icon > 0 && one.Name.ExtractText().Equals(name, StringComparison.OrdinalIgnoreCase)) is { Icon: > 0 and var icon } ? icon : null;
    }

    /// <summary>A game icon as PNG, or null when the game has no icon with that number.</summary>
    public byte[]? GetIcon(uint id) =>
        FindIcon(id) is { } path && data.GetFile<TexFile>(path) is { } texture
            ? Png.Encode(texture.ImageData, texture.Header.Width, texture.Header.Height)
            : null;

    public bool HasIcon(uint id) => FindIcon(id) is not null;

    private string? FindIcon(uint id)
    {
        var folder = $"ui/icon/{id / 1000 * 1000:D6}";
        string[] paths =
        [
            $"{folder}/{id:D6}_hr1.tex",
            $"{folder}/{id:D6}.tex",
            // Pictures with words on them have one version per language.
            $"{folder}/en/{id:D6}_hr1.tex",
            $"{folder}/en/{id:D6}.tex",
        ];
        return Array.Find(paths, data.FileExists);
    }

    /// <summary>The picture Duty Finder shows, by the duty's ContentFinderCondition number.</summary>
    public byte[]? GetDutyPicture(uint dutyId) =>
        data.GetExcelSheet<ContentFinderCondition>()!.GetRowOrDefault(dutyId) is { Image: > 0 } duty ? GetIcon(duty.Image) : null;

    /// <summary>The artwork that the game shows while it loads this zone, or null when it has none. The small one, because the large one is made for the whole screen.</summary>
    public byte[]? GetZonePicture(uint zoneId) =>
        data.GetExcelSheet<TerritoryType>()!.GetRowOrDefault(zoneId)?.LoadingImage.ValueNullable is { FileName: var name } && !name.IsEmpty
        && Array.Find([$"ui/loadingimage/{name.ExtractText()}.tex", $"ui/loadingimage/{name.ExtractText()}_hr1.tex"], data.FileExists) is { } path
        && data.GetFile<TexFile>(path) is { } texture
            ? Png.Encode(texture.ImageData, texture.Header.Width, texture.Header.Height)
            : null;

    /// <summary>Where an item is worn and by whom, or null when nobody wears it.</summary>
    public GearMatch? FindGear(uint itemId)
    {
        if (madeUp is not null)
            return madeUp.Gear?.GetValueOrDefault(itemId);
        if (data.GetExcelSheet<Item>()!.GetRowOrDefault(itemId) is not { EquipSlotCategory: { RowId: > 0, ValueNullable: { } slot }, ClassJobCategory.ValueNullable: { } category })
            return null;
        // 5 was the waist.
        sbyte[] slots = [slot.MainHand, slot.OffHand, slot.Head, slot.Body, slot.Gloves, 0, slot.Legs, slot.Feet, slot.Ears, slot.Neck, slot.Wrists, slot.FingerR, slot.FingerL];
        // The sheet has a column for each job, named after its three letters.
        var wearers = jobs.Value.Where(job => typeof(ClassJobCategory).GetProperty(job.Short)?.GetValue(category) is true).Select(job => job.Id);
        return new GearMatch([.. Enumerable.Range(0, slots.Length).Where(index => slots[index] == 1)], wearers.ToHashSet());
    }

    /// <summary>The map of the zone with this name, and how many map coordinates it is wide and high, starting at 1.</summary>
    public (uint Id, double Size)? FindMap(string zone)
    {
        if (madeUp is not null)
            return null;
        // Some duties use the map of a city or a field, so those come first.
        foreach (var territory in data.GetExcelSheet<TerritoryType>()!.OrderBy(territory => territory.TerritoryIntendedUse.RowId is 0 or 1 ? 0 : 1))
        {
            if (territory.Map.ValueNullable is { RowId: > 0, SizeFactor: > 0 } map
                && map.PlaceName.ValueNullable?.Name.ExtractText().Equals(zone.Trim(), StringComparison.OrdinalIgnoreCase) == true
                && FindMapFile(map) is not null)
                return (map.RowId, 4100.0 / map.SizeFactor);
        }

        return null;
    }

    public byte[]? GetMap(uint id) =>
        data.GetExcelSheet<Map>()!.GetRowOrDefault(id) is { } map && FindMapFile(map) is { } path && data.GetFile<TexFile>(path) is { } texture
            ? Png.Encode(texture.ImageData, texture.Header.Width, texture.Header.Height)
            : null;

    private string? FindMapFile(Map map)
    {
        var name = map.Id.ExtractText();
        var path = $"ui/map/{name}/{name.Replace("/", "", StringComparison.Ordinal)}_m.tex";
        return name.Length > 0 && data.FileExists(path) ? path : null;
    }

    public IReadOnlyList<Tool> CreateTools() =>
    [
        new Tool("game", "search_skills",
            "Find the skills of jobs by name in the player's copy of the game: which job has it, from what level, its cast and recast time, and the address of its icon. " +
            "It doesn't know what a skill does.",
            Schema.Object(Schema.Text("query", "Words from the skill's name.").Required()),
            (arguments, _) => System.Threading.Tasks.Task.FromResult<ToolResult>(DescribeSkills(arguments.Need("query")).ToJsonString())),
        new Tool(
            "game",
            "search_items",
            "Find items by name in the player's copy of the game. Returns item IDs, levels, categories, whether they can be traded, and the address of each item's icon.",
            Schema.Object(Schema.Text("query", "Words from the item's name.").Required()),
            (arguments, _) => System.Threading.Tasks.Task.FromResult<ToolResult>(new JsonArray([.. FindItems((string?)arguments["query"] ?? "", 10)
                .Select(item => new JsonObject
                {
                    ["id"] = item.Id,
                    ["name"] = item.Name,
                    ["picture"] = $"/game/icon/{item.Icon}.png",
                    ["category"] = item.Category,
                    ["itemLevel"] = item.ItemLevel,
                    ["equipLevel"] = item.EquipLevel,
                    ["canTrade"] = item.CanTrade,
                })]).ToJsonString())),
    ];

    private JsonArray DescribeSkills(string query)
    {
        var words = query.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        if (madeUp is not null || words.Length == 0)
            return [];
        return new([.. data.GetExcelSheet<Lumina.Excel.Sheets.Action>()!
            .Where(skill => skill.IsPlayerAction && skill.ClassJobCategory.RowId > 0)
            .Select(skill => (Skill: skill, Name: skill.Name.ExtractText()))
            .Where(skill => words.All(word => skill.Name.Contains(word, StringComparison.OrdinalIgnoreCase)))
            .OrderBy(skill => skill.Name.Length)
            .Take(10)
            .Select(skill => ItemTools.Tidy(new JsonObject
            {
                ["id"] = skill.Skill.RowId,
                ["name"] = skill.Name,
                ["picture"] = $"/game/icon/{skill.Skill.Icon}.png",
                ["jobs"] = skill.Skill.ClassJobCategory.ValueNullable?.Name.ExtractText(),
                ["fromLevel"] = skill.Skill.ClassJobLevel,
                ["pvpOnly"] = skill.Skill.IsPvP ? true : null,
                ["castSeconds"] = skill.Skill.Cast100ms / 10.0,
                ["recastSeconds"] = skill.Skill.Recast100ms / 10.0,
                ["charges"] = skill.Skill.MaxCharges > 1 ? (int)skill.Skill.MaxCharges : null,
            }))]);
    }
}
