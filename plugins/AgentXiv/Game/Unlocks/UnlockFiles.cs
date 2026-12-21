using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using Lumina;
using Lumina.Excel;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.Unlocks;

/// <summary>
/// Reads what opens what from the game's files. No sheet says it for all duties: a quest names the duty in its script, or a person does,
/// and the later fights of a raid only need the one before.
/// </summary>
public sealed partial class UnlockFiles(GameData data, Zones zones, Func<string, JobMatch?> findJob) : IUnlockFiles
{
    private const int StoryIcon = 61412;
    private const byte AnyIsEnough = 2;
    private const byte UnlockedByQuest = 1;
    private const uint Dungeons = 2;
    private const uint Guildhests = 3;
    private const uint Trials = 4;
    private const uint Raids = 5;
    private const uint Ultimates = 28;
    private const uint ChaoticRaids = 37;
    private const byte Person = 8;

    /// <summary>A group with this many jobs isn't worth naming.</summary>
    private const int Many = 12;

    /// <summary>The main story, and the two kinds of quests with a plus, which open something.</summary>
    private static readonly uint[] OpeningIcons = [3, 8, 10];

    /// <summary>Quests that only say in their cutscenes what they open. The keys are numbers of InstanceContent. From Garland Tools.</summary>
    private static readonly Dictionary<uint, uint> KnownQuests = new()
    {
        [30002] = 66695, [30007] = 66849, [30012] = 67095, [30016] = 65579, [30025] = 67644, [30034] = 67790, [30043] = 67876, [41001] = 67065, [42001] = 68543,
    };

    /// <summary>The first fights of Omega's harder versions open at the Magitek Terminal in Rhalgr's Reach, which is no person. The files don't say so.</summary>
    private static readonly uint[] AtTerminal = [30053, 30063, 30073];
    private const uint RhalgrsReach = 635;
    private const uint RhalgrsReachMap = 366;

    private readonly ConcurrentDictionary<uint, QuestNode?> quests = new();
    private readonly ConcurrentDictionary<uint, JobGroup?> groups = new();
    private Lazy<IReadOnlyDictionary<uint, DutyNode>>? duties;
    private Lazy<IReadOnlyList<Unlockable>>? all;

    private IReadOnlyDictionary<uint, DutyNode> Duties => LazyOf(ref duties, ReadDuties);

    public IReadOnlyList<Unlockable> All => LazyOf(ref all, ReadAll);

    public QuestNode? FindQuest(uint id) => quests.GetOrAdd(id, ReadQuest);

    public DutyNode? FindDuty(uint id) => Duties.GetValueOrDefault(id);

    public uint? FindJobQuest(uint job) => data.GetExcelSheet<ClassJob>()!.GetRowOrDefault(job)?.UnlockQuest.RowId is > 0 and var quest ? quest : null;

    public QuestPlace? FindStart(uint quest)
    {
        if (data.GetExcelSheet<Quest>()!.GetRowOrDefault(quest) is not { } row)
            return null;
        return Place(row.IssuerLocation.ValueNullable, row.IssuerStart.RowId);
    }

    public QuestPlace? FindStep(uint quest, byte step) => QuestPlaces.Find(data, zones, quest, step);

    public string? FindCompany(uint id) => data.GetExcelSheet<GrandCompany>()!.GetRowOrDefault(id)?.Name.ExtractText();

    private static T LazyOf<T>(ref Lazy<T>? field, Func<T> read)
    {
        if (System.Threading.Volatile.Read(ref field) is { } known)
            return known.Value;
        System.Threading.Interlocked.CompareExchange(ref field, new(read), null);
        return field.Value;
    }

    private QuestNode? ReadQuest(uint id)
    {
        if (data.GetExcelSheet<Quest>()!.GetRowOrDefault(id) is not { } row || Tidy(row.Name.ExtractText()) is not { Length: > 0 } name)
            return null;
        var standing = row.BeastReputationRank.RowId > 0 && row.BeastTribe.ValueNullable?.Name.ExtractText() is { Length: > 0 } tribe
            ? $"Rank {Tidy(row.BeastReputationRank.Value.Name.ExtractText())} with the {Tidy(tribe)}" : null;
        return new(id, name)
        {
            IsStory = row.JournalGenre.ValueNullable?.Icon == StoryIcon,
            Previous = [.. row.PreviousQuest.Select(quest => quest.RowId).Where(quest => quest > 0)],
            IsAnyPreviousEnough = row.PreviousQuestJoin == AnyIsEnough,
            Locks = [.. row.QuestLock.Select(quest => quest.RowId).Where(quest => quest > 0)],
            Duties = [.. row.InstanceContent.Select(duty => duty.ValueNullable?.ContentFinderCondition.RowId ?? 0).Where(duty => duty > 0)],
            IsAnyDutyEnough = row.InstanceContentJoin == AnyIsEnough,
            Level = row.ClassJobLevel[0],
            Jobs = FindGroup(row.ClassJobCategory0.RowId),
            Company = row.GrandCompany.RowId,
            Standing = standing,
            Picture = row.Icon,
            Gives = [.. Rewards(row)],
        };
    }

    private static IEnumerable<string> Rewards(Quest row) =>
        new[] { row.EmoteReward.ValueNullable?.Name.ExtractText(), row.ActionReward.ValueNullable?.Name.ExtractText() }
            .Concat(row.GeneralActionReward.Select(action => action.ValueNullable?.Name.ExtractText())).Select(name => Tidy(name ?? "")).Where(name => name.Length > 0);

    private JobGroup? FindGroup(uint category) => category == 0 ? null : groups.GetOrAdd(category, id =>
    {
        if (data.GetExcelSheet<ClassJobCategory>()!.GetRowOrDefault(id) is not { } row)
            return null;
        // The sheet has a column for each job, named after its three letters.
        var jobs = data.GetExcelSheet<ClassJob>(Lumina.Data.Language.English)!
            .Where(job => typeof(ClassJobCategory).GetProperty(job.Abbreviation.ExtractText())?.GetValue(row) is true).Select(job => job.RowId).ToHashSet();
        if (jobs.Count >= Many)
            return new(null, jobs);
        var name = Brackets().Replace(row.Name.ExtractText(), "").Trim();
        // Some are only a list of letters: "ALC, CUL".
        var named = name.Split([',', ' '], StringSplitOptions.RemoveEmptyEntries).Select(findJob).ToArray();
        return new(named.All(job => job is not null) ? string.Join(" or ", named.Select(job => job!.Name)) : name, jobs);
    });

    private Dictionary<uint, DutyNode> ReadDuties()
    {
        var rows = data.GetExcelSheet<ContentFinderCondition>()!.Where(row => row.RowId > 0 && !row.Name.IsEmpty).ToArray();
        var byInstance = new Dictionary<uint, uint>();
        foreach (var row in rows)
        {
            if (row.Content.Is<InstanceContent>())
                byInstance.TryAdd(row.Content.RowId, row.RowId);
        }

        var openers = FindOpeningQuests(byInstance);
        foreach (var row in rows)
        {
            if (row.UnlockType == UnlockedByQuest && FindQuest(row.UnlockCriteria.RowId) is { } quest)
                openers[row.RowId] = [quest.Id];
        }

        var (people, spoken) = FindPeople(rows.Where(row => !openers.ContainsKey(row.RowId) && IsForPeople(row)).Select(row => row.RowId).ToHashSet(), byInstance);
        if (FindTerminal() is { } terminal)
        {
            foreach (var instance in AtTerminal.Where(byInstance.ContainsKey))
                people.TryAdd(byInstance[instance], terminal);
        }

        var byName = new Dictionary<string, uint>();
        foreach (var row in rows)
            byName.TryAdd(Simplify(row.Name.ExtractText()), row.RowId);
        var after = FindEarlier(rows, openers, people, spoken, byName);
        return rows.ToDictionary(row => row.RowId, row => new DutyNode(row.RowId, Tidy(row.Name.ExtractText()))
        {
            Kind = DescribeKind(row),
            Level = row.ClassJobLevelRequired,
            ItemLevel = row.ItemLevelRequired,
            Jobs = FindGroup(row.AcceptClassJobCategory.RowId),
            IsInFinder = row is { IsInDutyFinder: true, HighEndDuty: false, ContentType.RowId: Dungeons or Guildhests or Trials or Raids },
            IsForLeveling = row.LevelingRoulette,
            Icon = row.ContentType.ValueNullable?.Icon ?? 0,
            Quests = openers.GetValueOrDefault(row.RowId) ?? [],
            Person = people.GetValueOrDefault(row.RowId),
            IsMachine = row.Content.Is<InstanceContent>() && AtTerminal.Contains(row.Content.RowId),
            After = after.TryGetValue(row.RowId, out var earlier) ? earlier : null,
            AfterQuest = people.ContainsKey(row.RowId) && earlier > 0 && row.ContentType.RowId == Raids && openers.GetValueOrDefault(earlier) is [var last, ..] ? FindClosing(last) : null,
        });
    }

    /// <summary>Only these fights are opened by a person, since the first ones at level 70. People name other duties for other reasons.</summary>
    private static bool IsForPeople(ContentFinderCondition row) => row is { ContentType.RowId: Trials or Raids or Ultimates or ChaoticRaids, ClassJobLevelRequired: >= 70 };

    private static string? DescribeKind(ContentFinderCondition row) => row.ContentType.RowId switch
    {
        Dungeons => "Dungeon",
        Guildhests => "Guildhest",
        Trials => "Trial",
        Raids => row.AllianceRoulette ? "Alliance raid" : "Raid",
        6 => "PvP",
        21 => "Deep dungeon",
        Ultimates => "Ultimate raid",
        ChaoticRaids => "Chaotic alliance raid",
        _ => null,
    };

    /// <summary>The quests that open a duty by their script, or name it as their reward, and of those only the likeliest.</summary>
    private Dictionary<uint, IReadOnlyList<uint>> FindOpeningQuests(Dictionary<uint, uint> byInstance)
    {
        var found = new List<(uint Duty, uint Quest, (int, int, int, int) Rank)>();
        foreach (var row in data.GetExcelSheet<Quest>()!)
        {
            if (row.Name.IsEmpty)
                continue;
            var named = row.QuestParams.Where(one => one.ScriptArg > 0 && byInstance.ContainsKey(one.ScriptArg) && one.ScriptInstruction.ExtractText().StartsWith("INSTANCEDUNGEON", StringComparison.Ordinal))
                .Select(one => one.ScriptArg).Distinct().ToArray();
            var reward = row.InstanceContentUnlock.RowId;
            foreach (var instance in reward > 0 && byInstance.ContainsKey(reward) ? named.Append(reward).Distinct() : named)
                found.Add((byInstance[instance], row.RowId, (instance == reward ? 0 : 1, OpeningIcons.Contains(row.EventIconType.RowId) ? 0 : 1, row.IsRepeatable ? 1 : 0, named.Length > 1 ? 1 : 0)));
        }

        foreach (var (instance, quest) in KnownQuests)
        {
            if (byInstance.TryGetValue(instance, out var duty) && FindQuest(quest) is not null)
                found.Add((duty, quest, (0, 0, 0, 0)));
        }

        var lengths = new Dictionary<uint, int>();
        return found.GroupBy(one => one.Duty).ToDictionary(same => same.Key, same =>
            (IReadOnlyList<uint>)[.. same.Where(one => one.Rank.CompareTo(same.Min(other => other.Rank)) == 0).Select(one => one.Quest).Distinct().OrderBy(Measure).ThenBy(quest => quest)]);

        // How many quests come before it.
        int Measure(uint id)
        {
            if (lengths.TryGetValue(id, out var known))
                return known;
            lengths[id] = 0;
            return lengths[id] = FindQuest(id) is { Previous.Count: > 0 } quest ? 1 + quest.Previous.Max(Measure) : 0;
        }
    }

    /// <summary>Who opens a duty when the player talks to them. Their script names the fight. For a few of those the files don't say who has the script.</summary>
    private (Dictionary<uint, QuestPlace> People, HashSet<uint> Spoken) FindPeople(HashSet<uint> missing, Dictionary<uint, uint> byInstance)
    {
        var talks = new Dictionary<uint, HashSet<uint>>();
        foreach (var talk in data.GetExcelSheet<CustomTalk>()!)
        {
            foreach (var one in talk.Script)
            {
                if (one.ScriptArg == 0 || one.ScriptInstruction.IsEmpty)
                    continue;
                var duty = byInstance.TryGetValue(one.ScriptArg, out var of) ? of : one.ScriptArg;
                if (!missing.Contains(duty) || !(of > 0 ? InstanceInScript() : DutyInScript()).IsMatch(one.ScriptInstruction.ExtractText()))
                    continue;
                if (!talks.TryGetValue(talk.RowId, out var opens))
                    talks[talk.RowId] = opens = [];
                opens.Add(duty);
            }
        }

        var byPerson = new Dictionary<uint, HashSet<uint>>();
        foreach (var person in data.GetExcelSheet<ENpcBase>()!)
        {
            foreach (var what in person.ENpcData)
            {
                if (talks.TryGetValue(what.RowId, out var opens))
                    byPerson[person.RowId] = byPerson.TryGetValue(person.RowId, out var more) ? [.. more, .. opens] : opens;
            }
        }

        var found = new Dictionary<uint, QuestPlace>();
        foreach (var level in data.GetExcelSheet<Level>()!)
        {
            if (level.Type != Person || !byPerson.TryGetValue(level.Object.RowId, out var opens) || Place(level, level.Object.RowId) is not { Person: not null, Aetheryte: not null } place)
                continue;
            foreach (var duty in opens)
                found.TryAdd(duty, place);
        }

        return (found, [.. talks.Values.SelectMany(opens => opens)]);
    }

    private QuestPlace? FindTerminal() => zones.Find(RhalgrsReach, RhalgrsReachMap) is { } zone
        ? new("Magitek Terminal", zone.Name, 13.5, 12.4, zone.Flag(13.5, 12.4), zone.FindAetheryte(13.5, 12.4), false) : null;

    /// <summary>The story of a raid goes on for one quest after its last fight, and only then is the harder version there.</summary>
    private uint? FindClosing(uint opener)
    {
        var sheet = data.GetExcelSheet<Quest>()!;
        var story = sheet.GetRow(opener).JournalGenre.RowId;
        return sheet.Where(row => row.JournalGenre.RowId == story && row.PreviousQuest.Any(quest => quest.RowId == opener)).Select(row => row.RowId).FirstOrDefault() is > 0 and var closing ? closing : null;
    }

    /// <summary>
    /// The fights of a raid follow each other in Duty Finder, and each opens the next. The first one of a harder version asks for the last one
    /// of the version with the same names.
    /// </summary>
    private static Dictionary<uint, uint> FindEarlier(ContentFinderCondition[] rows, Dictionary<uint, IReadOnlyList<uint>> openers, Dictionary<uint, QuestPlace> people, HashSet<uint> spoken, Dictionary<string, uint> byName)
    {
        var after = new Dictionary<uint, uint>();
        var raids = rows.Where(row => row.ContentType.RowId == Raids).OrderBy(row => row.SortKey).ToArray();
        for (var index = 0; index < raids.Length; index++)
        {
            var id = raids[index].RowId;
            if (openers.ContainsKey(id) || spoken.Contains(id))
                continue;
            if (index > 0 && raids[index].SortKey == raids[index - 1].SortKey + 1)
                after[id] = raids[index - 1].RowId;
        }

        foreach (var row in rows.Where(row => people.ContainsKey(row.RowId)))
        {
            var last = row;
            if (row.ContentType.RowId == Raids)
            {
                for (var index = Array.FindIndex(raids, raid => raid.RowId == row.RowId) + 1; index < raids.Length && after.ContainsKey(raids[index].RowId); index++)
                    last = raids[index];
            }

            var name = last.Name.ExtractText();
            if (Brackets().Replace(name, "") is var easier && easier != name && byName.TryGetValue(Simplify(easier), out var normal))
                after[row.RowId] = normal;
        }

        return after;
    }

    private List<Unlockable> ReadAll()
    {
        var found = Duties.Values.Select(duty => new Unlockable(UnlockKind.Duty, duty.Id, duty.Name, duty.Quests)).ToList();
        foreach (var job in data.GetExcelSheet<ClassJob>()!)
        {
            if (job.UnlockQuest.RowId > 0 && findJob(job.Abbreviation.ExtractText()) is { } named)
                found.Add(new(UnlockKind.Job, job.RowId, named.Name, [job.UnlockQuest.RowId]));
        }

        var rows = data.GetExcelSheet<Quest>()!.Where(row => !row.Name.IsEmpty).ToArray();
        Add(UnlockKind.Reward, rows.SelectMany(row => Rewards(row).Select(reward => (reward, row.RowId))));
        Add(UnlockKind.Quest, rows.Select(row => (Tidy(row.Name.ExtractText()), row.RowId)));
        return found;

        void Add(UnlockKind kind, IEnumerable<(string Name, uint Quest)> named) => found.AddRange(named.Where(one => one.Name.Length > 0)
            .GroupBy(one => one.Name, StringComparer.OrdinalIgnoreCase).Select(same => new Unlockable(kind, same.First().Quest, same.Key, [.. same.Select(one => one.Quest)])));
    }

    private QuestPlace? Place(Level? level, uint person)
    {
        if (level is not { RowId: > 0 } place || zones.Find(place.Territory.RowId, place.Map.RowId) is not { } zone)
            return null;
        var (x, y) = zone.ToMap(place.X, place.Z);
        var name = data.GetExcelSheet<ENpcResident>()!.GetRowOrDefault(person)?.Singular.ExtractText() ?? "";
        // Somebody without a name of their own: "wandering minstrel".
        if (name.Length > 0 && char.IsLower(name[0]) && data.Options.DefaultExcelLanguage == Lumina.Data.Language.English)
            name = $"the {name}";
        return new(name.Length > 0 ? name : null, zone.Name, Math.Round(x, 1), Math.Round(y, 1), zone.Flag(x, y), zone.FindAetheryte(x, y), false);
    }

    /// <summary>Many names are written as in the middle of a sentence, and quests have a small picture before theirs.</summary>
    private static string Tidy(string name) => new string([.. name.Where(letter => letter is < '' or > '')]).Trim() is { Length: > 0 } text ? char.ToUpperInvariant(text[0]) + text[1..] : "";

    private static string Simplify(string name) => Tidy(name).ToUpperInvariant();

    [GeneratedRegex(@"\s*\([^)]*\)\s*")]
    private static partial Regex Brackets();

    [GeneratedRegex("INST|CONTENT|RAID|CHECK|DUNGEON|ID_")]
    private static partial Regex InstanceInScript();

    [GeneratedRegex("^ID_(?:BATTLE|RAID)|CONTENT")]
    private static partial Regex DutyInScript();
}
