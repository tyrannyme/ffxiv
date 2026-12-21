using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Chats;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Game;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Diary;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Reminders;
using AgentXiv.Game.Rotations;
using AgentXiv.Game.Story;
using AgentXiv.Game.Unlocks;
using AgentXiv.Server;
using Lumina;
using Lumina.Excel.Sheets;
using Action = Lumina.Excel.Sheets.Action;

// DevHost serve <sqpack folder> <data folder> [--fake] [--no-game] [--port 7414] [--duty 16] [--world Name] [--job WAR] [--level 100] [--gear file] [--at Zone/x/y] [--has 33477,43116] [--bags FourTabs] [--full] [--fight] [--diary]   the whole app with a made-up game
// DevHost check <sqpack folder> [picture folder]                        what the game files give, and how fast
// DevHost guides <sqpack folder> <guides folder>                         what in the raid guides isn't what the game's files say
// DevHost find <sqpack folder> <sheet> <pattern>                        the rows of a game sheet that match, or of "all"
// DevHost ask <sqpack folder> <tool> <json> [picture file]              one tool's answer: get_catch_times '{"item":"Coelacanth"}'. --data keeps a rotation in the data folder of "serve"

// A typo ends with its message. An unhandled exception would leave a crash dump, and some desktops show a window for it.
AppDomain.CurrentDomain.UnhandledException += (_, e) =>
{
    Console.Error.WriteLine((e.ExceptionObject as Exception)?.Message);
    Environment.Exit(1);
};

if (args is not [var mode, var sqpack, ..])
{
    Console.Error.WriteLine("Usage: serve <sqpack folder> <data folder> [--fake] [--no-game] [--port n] [--duty n] [--world name] [--job ROG] [--bags FourTabs] | check <sqpack folder> [picture folder] | guides <sqpack folder> <guides folder> | find <sqpack folder> <sheet> <pattern> | ask <sqpack folder> <tool> <json>");
    return 1;
}

using var data = new GameData(sqpack, new LuminaOptions { PanicOnSheetChecksumMismatch = false });
var files = new GameFiles(data);
var kinds = new ItemKinds(() => data);

if (mode == "check")
{
    await CheckAsync();
    return 0;
}

if (mode == "guides")
    return GuideCheck.Run(data, args[2]);

if (mode == "find")
    return SheetSearch.Run(data, args[2], args[3]);

if (mode == "ask")
{
    using var sites = new HttpClient();
    var folder = Directory.CreateTempSubdirectory("agent-xiv-");
    var diary = new DiaryStore(folder.FullName);
    MadeUpDiary.Write(diary);
    var character = new FakeGame(files, level: ReadNumber("--level", 100), world: ReadText("--world") ?? "Exampleworld", bags: MakeBags());
    var tool = AgentTools.Create(files, new RaidGuides(files.FightNames), sites, new ItemCards(files, sites, character), new CraftTools(files, sites, new ItemCards(files, sites, character), character), new DiaryBook(files, diary, new PlayerClock()), new UnlockTools(files, character), new StoryTools(files, character), new GoalBook(files, new GoalStore(), new UnlockTools(files, character), new ItemCards(files, sites, character), character), new ReminderBook(files, new ReminderStore(), new PlayerClock(), character), new ClosestFinder(files, new ItemCards(files, sites, character), character), new RotationTools(files, new RotationGuides(sites), new RotationStore(ReadText("--data") ?? folder.FullName), character), new PlayerClock(), character, new AgentName()).Single(one => one.Name == args[2]);
    var answer = await tool.Run(JsonNode.Parse(args[3])!.AsObject(), CancellationToken.None);
    Console.WriteLine(answer.Text);
    if (answer.Picture is { } picture && args.Length > 4 && !args[4].StartsWith("--", StringComparison.Ordinal))
        File.WriteAllBytes(args[4], picture);
    foreach (var (index, own) in answer.Pictures.Index())
    {
        if (args.Length > 4 && !args[4].StartsWith("--", StringComparison.Ordinal))
            File.WriteAllBytes($"{args[4]}.{index + 1}", own.Data);
    }

    folder.Delete(recursive: true);
    return 0;
}

if (args.Contains("--diary"))
    MadeUpDiary.Write(new DiaryStore(args[2]));
using var fake = args.Contains("--fake") ? new FakeOpenAi() : null;
var port = ReadNumber("--port", AppOptions.DefaultPort);
using var app = new App(new AppOptions
{
    WebRoot = Path.Combine(AppContext.BaseDirectory, "web"),
    DataFolder = args[2],
    Protector = new WindowsProtector(),
    Files = files,
    Game = args.Contains("--no-game") ? null : new FakeGame(files, (uint)ReadNumber("--duty", 0), ReadText("--world") ?? "Exampleworld",
        ReadText("--gear") is { } gear ? File.ReadAllText(gear) : null, ReadText("--job") ?? "WAR", (int)ReadNumber("--level", 100), ReadText("--at") ?? "Tuliyollal/13.9/13.4",
            ReadText("--has")?.Split(',').Select(uint.Parse).ToArray(), MakeBags(), args.Contains("--fight"), ReadText("--setting")),
    OnReminder = reminder => Console.WriteLine($"Told them: {reminder.Told}"),
    OnError = (message, error) => Console.Error.WriteLine($"{message}: {error}"),
    Port = port,
    OpenAi = fake?.Endpoints ?? new OpenAiEndpoints(),
});
Console.WriteLine($"Agent XIV is at {app.Address}{(fake is null ? "" : " with a fake OpenAI")}");
await Task.Delay(Timeout.Infinite);
return 0;

string? ReadText(string option) => Array.IndexOf(args, option) is >= 0 and var at ? args[at + 1] : null;

// Only these jobs have made-up bags.
MadeUpBags? MakeBags() => (ReadText("--job") ?? "WAR") is "WAR" or "ROG" or "NIN" ? MadeUpBags.Create(files, kinds, ReadText("--job") ?? "WAR", Enum.Parse<BagLayout>(ReadText("--bags") ?? nameof(BagLayout.AllAtOnce)), args.Contains("--full")) : null;

int ReadNumber(string option, int otherwise) => ReadText(option) is { } number ? int.Parse(number) : otherwise;

async Task CheckAsync()
{
    Console.WriteLine($"{Environment.OSVersion}, .NET {Environment.Version}");
    Time("Items by name, first search", () => files.FindItems("potion", 5).Count);
    Time("Items by name, next search", () => files.FindItems("grade potion", 5).Count);
    foreach (var item in files.FindItems("grade potion", 3))
        Console.WriteLine($"  {item}");

    await CheckTimesAsync();
    CheckUnlocks();
    CheckStory();

    Pictures("Duty pictures", data.GetExcelSheet<ContentFinderCondition>()!.Where(duty => duty.Image > 0).Select(duty => duty.Image));
    Pictures("Item icons", data.GetExcelSheet<Item>()!.Where(item => !item.Name.IsEmpty).Select(item => (uint)item.Icon), 500);
    Pictures("Action icons", data.GetExcelSheet<Action>()!.Where(action => !action.Name.IsEmpty).Select(action => (uint)action.Icon), 500);
    Pictures("Status icons", data.GetExcelSheet<Status>()!.Where(status => !status.Name.IsEmpty).Select(status => status.Icon), 500);

    if (args.Length > 2)
    {
        Directory.CreateDirectory(args[2]);
        File.WriteAllBytes(Path.Combine(args[2], "duty-1.png"), files.GetDutyPicture(1)!);
        File.WriteAllBytes(Path.Combine(args[2], "item.png"), files.GetIcon(files.FindItems("potion", 1)[0].Icon)!);
    }

    using var http = new HttpClient();
    foreach (var url in new[] { new OpenAiEndpoints().Keys, "https://api.openai.com/v1/models" })
    {
        using var response = await http.GetAsync(url);
        Console.WriteLine($"{url}: {(int)response.StatusCode}");
    }

    var online = new ItemTools(files, http).Create();
    foreach (var item in new[] { "Everkeep Striking Dummy", "Rarefied Titanium Gold Ore", "Aithon Whistle", "Iron Ingot" })
        Console.WriteLine((await online[0].Run(new JsonObject { ["item"] = item }, CancellationToken.None)).Text);
    foreach (var where in new[] { "Gilgamesh", "Aether", "North America" })
        Console.WriteLine((await online[1].Run(new JsonObject { ["item"] = "Iron Ingot", ["where"] = where }, CancellationToken.None)).Text);

    var secret = "secret"u8.ToArray();
    var sealedSecret = new WindowsProtector().Protect(secret);
    Console.WriteLine($"Protected storage: {(new WindowsProtector().Unprotect(sealedSecret).SequenceEqual(secret) && sealedSecret.AsSpan().IndexOf(secret) < 0 ? "works" : "FAILS")}");
}

// What the files say about times, next to what others published. FixedTimes.cs and Almanac.cs name the sources.
async Task CheckTimesAsync()
{
    Time("Weather, nodes, fish and boats, first read", () => files.Almanac.Nodes.Count);
    var almanac = files.Almanac;
    Compare("Eureka Anemos", almanac.FindZone("Eureka Anemos")?.FindWeather(DateTimeOffset.FromUnixTimeSeconds(1522399121))?.Name, "Showers");
    Compare("Eureka Pagos", almanac.FindZone("Eureka Pagos")?.FindWeather(DateTimeOffset.FromUnixTimeSeconds(1542651599))?.Name, "Fog");
    foreach (var (zone, weather) in new[] { ("Eureka Pyros", "Umbral Wind"), ("The Sea of Clouds", "Fog"), ("The Ruby Sea", "Fair Skies") })
        Compare(zone, almanac.FindZone(zone)?.FindWeather(DateTimeOffset.FromUnixTimeSeconds(1542591400))?.Name, weather);
    Compare("Boat at the start of 2026", DescribeStops(almanac.FindVoyages(new(2026, 1, 1, 0, 0, 0, TimeSpan.Zero)).Ruby), "The Sirensong Sea night, Kugane day, The One River sunset");
    Compare("Boat on 11 December 2026", DescribeStops(almanac.FindVoyages(new(2026, 12, 11, 20, 0, 0, TimeSpan.Zero)).Ruby), "Unnamed Island sunset, The Sirensong Sea night, Thavnair day");

    var clock = new PlayerClock();
    var made = new FakeGame(files);
    foreach (var question in new JsonObject[]
    {
        new() { ["about"] = "weather" }, new() { ["about"] = "weather", ["place"] = "Empyreum" }, new() { ["about"] = "weather", ["place"] = "Coerthas Central", ["find"] = "Blizzards" },
        new() { ["about"] = "nodes" }, new() { ["about"] = "nodes", ["find"] = "legendary", ["place"] = "Urqopacha" }, new() { ["about"] = "boats" }, new() { ["about"] = "events" },
    })
        await AskAsync("get_schedule", question);
    foreach (var item in new[] { "Coelacanth", "Ruby Dragon", "The Drowned Sniper", "Sothis", "Silver Ore", "Nothing at all" })
        await AskAsync("get_catch_times", new() { ["item"] = item });
    await AskAsync("ingame_get_open_tasks", []);
    Time("The note that comes with every message", () => new Moment(clock, files, made).DescribeAsync(CancellationToken.None).Result);

    async Task AskAsync(string tool, JsonObject question)
    {
        var watch = Stopwatch.StartNew();
        var answer = await new TimeTools(files, clock, made).Create().Single(one => one.Name == tool).Run(question, CancellationToken.None);
        Console.WriteLine($"{tool} {question.ToJsonString()}: {watch.Elapsed.TotalMilliseconds:F1} ms, {answer.Text.Length} characters\n{answer.Text}\n");
    }

    static string DescribeStops(Voyage voyage) => string.Join(", ", voyage.Stops.Select(stop => $"{stop.Name} {stop.TimeOfDay}"));
    static void Compare(string what, string? found, string published) => Console.WriteLine($"{what}: {found}{(found == published ? "" : $", but {published} was published: WRONG")}");
}

// What opens the duties in Duty Finder. Those that the files say nothing about are listed, to see what a patch changed.
void CheckUnlocks()
{
    Time("What opens what, first read", () => files.Unlocks.All.Count);
    var listed = data.GetExcelSheet<ContentFinderCondition>()!.Where(duty => duty.IsInDutyFinder).Select(duty => files.Unlocks.FindDuty(duty.RowId)).OfType<DutyNode>().ToArray();
    Console.WriteLine($"Duties: {listed.Length}, by a quest {listed.Count(duty => duty.Quests.Count > 0)}, by a person {listed.Count(duty => duty.Person is not null)}, after another {listed.Count(duty => duty.After is not null)}");
    foreach (var duty in files.Unlocks.All.Where(one => one.Kind == UnlockKind.Duty).Select(one => files.Unlocks.FindDuty(one.Id)!))
    {
        if (duty.Person is not null || duty.After is not null)
            Console.WriteLine($"  {duty.Name}: {duty.Person?.Person} {duty.Person?.Zone}, after {(duty.After is { } after ? files.Unlocks.FindDuty(after)!.Name : "nothing known")}");
        else if (!duty.IsKnown)
            Console.WriteLine($"  {duty.Name} ({duty.Kind}): UNKNOWN");
    }
}

// Plays the main story from each of its beginnings, and has to get to the end.
void CheckStory()
{
    var quests = files.Story.Quests;
    Console.WriteLine($"Story: {quests.Count} quests, told by their journal: {quests.Count(quest => files.Story.ReadJournal(quest).Count > 1)}, by nothing: {quests.Count(quest => StoryTools.ReadEnd(files.Story, quest, 900).Length == 0)}");
    foreach (var first in quests.Select(files.Unlocks.FindQuest).OfType<QuestNode>().Where(quest => !quest.Previous.Any(quests.Contains)))
    {
        var finished = new HashSet<uint> { first.Id };
        while (true)
        {
            var line = StoryLine.Create(files.Story, files.Unlocks, new(finished, new Dictionary<uint, byte>(), new Dictionary<uint, int>(), 1, 1, 1, new HashSet<uint>(), new HashSet<uint>(), null));
            if (line.Past.Count != finished.Count)
                Console.WriteLine($"  LOST {finished.Count - line.Past.Count} quests at {line.Now?.Name}");
            if (line.Now is null || !finished.Add(line.Now.Id))
            {
                Console.WriteLine($"  {first.Name}: {finished.Count} quests until {line.Past[^1].Name}");
                break;
            }
        }
    }
}

static void Time(string name, Func<object> action)
{
    var watch = Stopwatch.StartNew();
    var result = action();
    Console.WriteLine($"{name}: {watch.Elapsed.TotalMilliseconds:F1} ms ({result})");
}

void Pictures(string name, IEnumerable<uint> ids, int sample = int.MaxValue)
{
    var all = ids.Where(id => id > 0).Distinct().ToArray();
    var missing = all.Where(id => !files.HasIcon(id)).ToArray();
    var chosen = all.Where((_, index) => index % Math.Max(1, all.Length / sample) == 0).ToArray();
    var watch = Stopwatch.StartNew();
    long bytes = 0;
    var failed = 0;
    var slowest = TimeSpan.Zero;
    foreach (var id in chosen)
    {
        var before = watch.Elapsed;
        if (files.GetIcon(id) is { } picture)
            bytes += picture.Length;
        else
            failed++;
        var took = watch.Elapsed - before;
        if (took > slowest)
            slowest = took;
    }

    Console.WriteLine($"{name}: {all.Length}, missing {missing.Length} [{string.Join(' ', missing.Take(8))}]; "
        + $"read {chosen.Length} ({failed} failed), {bytes / 1024.0 / chosen.Length:F0} KB and {watch.Elapsed.TotalMilliseconds / chosen.Length:F1} ms each, slowest {slowest.TotalMilliseconds:F0} ms");
}
