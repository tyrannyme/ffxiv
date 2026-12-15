using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Game;
using AgentXiv.Server;
using Lumina;
using Lumina.Excel.Sheets;
using Action = Lumina.Excel.Sheets.Action;

// DevHost serve <sqpack folder> <data folder> [--fake] [--no-game] [--port 7414] [--duty 16] [--world Name]   the whole app with a made-up game
// DevHost check <sqpack folder> [picture folder]                        what the game files give, and how fast

if (args is not [var mode, var sqpack, ..])
{
    Console.Error.WriteLine("Usage: serve <sqpack folder> <data folder> [--fake] [--no-game] [--port n] [--duty n] [--world name] | check <sqpack folder> [picture folder] | guides <sqpack folder> <guides folder>");
    return 1;
}

using var data = new GameData(sqpack, new LuminaOptions { PanicOnSheetChecksumMismatch = false });
var files = new GameFiles(data);

if (mode == "check")
{
    await CheckAsync();
    return 0;
}

if (mode == "guides")
    return GuideCheck.Run(data, args[2]);

using var fake = args.Contains("--fake") ? new FakeOpenAi() : null;
var port = ReadNumber("--port", AppOptions.DefaultPort);
using var app = new App(new AppOptions
{
    WebRoot = Path.Combine(AppContext.BaseDirectory, "web"),
    DataFolder = args[2],
    Protector = new WindowsProtector(),
    Files = files,
    Game = args.Contains("--no-game") ? null : new FakeGame(files, (uint)ReadNumber("--duty", 0), ReadText("--world") ?? "Exampleworld"),
    OnError = (message, error) => Console.Error.WriteLine($"{message}: {error}"),
    Port = port,
    OpenAi = fake?.Endpoints ?? new OpenAiEndpoints(),
});
Console.WriteLine($"Agent XIV is at {app.Address}{(fake is null ? "" : " with a fake OpenAI")}");
await Task.Delay(Timeout.Infinite);
return 0;

string? ReadText(string option) => Array.IndexOf(args, option) is >= 0 and var at ? args[at + 1] : null;

int ReadNumber(string option, int otherwise) => ReadText(option) is { } number ? int.Parse(number) : otherwise;

async Task CheckAsync()
{
    Console.WriteLine($"{Environment.OSVersion}, .NET {Environment.Version}");
    Time("Items by name, first search", () => files.FindItems("potion", 5).Count);
    Time("Items by name, next search", () => files.FindItems("grade potion", 5).Count);
    foreach (var item in files.FindItems("grade potion", 3))
        Console.WriteLine($"  {item}");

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
