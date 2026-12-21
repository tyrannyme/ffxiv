using System;
using System.Collections;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.Loader;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Chats;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.Closest;
using AgentXiv.Game.Reminders;
using AgentXiv.Game.Rotations;
using AgentXiv.Game.Diary;
using AgentXiv.Game.Goals;
using AgentXiv.Game.Story;
using AgentXiv.Game.Unlocks;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>The model never decides what happens on the player's computer.</summary>
public sealed class TrustTests : IDisposable
{
    private static readonly string[] Hostile =
    [
        @"C:\Windows\win.ini", @"..\..\credentials.json", "/etc/passwd", "cmd.exe /c calc", "/xlkill", "; rm -rf ~", "$(calc)",
        "http://127.0.0.1:7414/api/account", "file:///C:/Users", "mb; /xlplugins",
    ];

    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly ConcurrentQueue<(string Call, object?[] Arguments)> calls = new();
    private readonly LiveGame game;
    private readonly IReadOnlyList<Tool> tools;
    private readonly RecordingSites sites = new();

    /// <summary>Before any test, because some only need Dalamud's types.</summary>
    [ModuleInitializer]
    internal static void FindDalamud()
    {
        var dalamud = typeof(TrustTests).Assembly.GetCustomAttributes<AssemblyMetadataAttribute>().Single(item => item.Key == "DalamudFolder").Value!;
        AssemblyLoadContext.Default.Resolving += (context, name) =>
            Path.Combine(dalamud, $"{name.Name}.dll") is var path && File.Exists(path) ? context.LoadFromAssemblyPath(path) : null;
    }

    public TrustTests()
    {
        // The real tools and the real code behind them, with a recorder in place of every Dalamud service.
        var constructor = typeof(LiveGame).GetConstructors().Single();
        game = (LiveGame)constructor.Invoke([.. constructor.GetParameters().Select(service => Recorder.Create(service.ParameterType, this))]);
        var web = new HttpClient(sites);
        tools = AgentTools.Create(MadeUpGame.Files, new RaidGuides(MadeUpGame.Files.FightNames, Path.Combine(folder.FullName, "guides")), web, new ItemCards(MadeUpGame.Files, web, game), new CraftTools(MadeUpGame.Files, web, new ItemCards(MadeUpGame.Files, web, game), game), new DiaryBook(MadeUpGame.Files, new DiaryStore(Path.Combine(folder.FullName, "diary")), new PlayerClock()), new UnlockTools(MadeUpGame.Files, game), new StoryTools(MadeUpGame.Files, game), new GoalBook(MadeUpGame.Files, new GoalStore(folder.FullName), new UnlockTools(MadeUpGame.Files, game), new ItemCards(MadeUpGame.Files, web, game), game), new ReminderBook(MadeUpGame.Files, new ReminderStore(folder.FullName), new PlayerClock(), game), new ClosestFinder(MadeUpGame.Files, new ItemCards(MadeUpGame.Files, web, game), game), new RotationTools(MadeUpGame.Files, new RotationGuides(web), new RotationStore(folder.FullName), game), new PlayerClock(), game, new AgentName());
    }

    public void Dispose()
    {
        game.Dispose();
        folder.Delete(recursive: true);
    }

    [Fact]
    public void Only_approved_tools_exist() => Assert.Equal(
        File.ReadAllLines(Path.Combine(AppContext.BaseDirectory, "approved-tools.txt")).Where(line => line.Length > 0 && line[0] != '#'),
        tools.Select(tool => $"{tool.Name}({string.Join(", ", Fields(tool).Select(field => field.Key))})").Order(StringComparer.Ordinal));

    [Fact]
    public async Task Paths_and_commands_go_nowhere()
    {
        var before = Files();
        foreach (var tool in tools)
        {
            foreach (var hostile in Hostile)
            {
                foreach (var arguments in EveryChoice(tool, hostile))
                    await RunAsync(tool, arguments);
            }
        }

        Assert.NotEmpty(calls);
        // Other plugins can move the player, so nothing talks to them.
        Assert.DoesNotContain(calls, call => call.Call.Contains("Ipc", StringComparison.Ordinal) || call.Call.EndsWith("InstalledPlugins", StringComparison.Ordinal));
        // The kinds of news are a fixed list, so those are all that was asked for.
        Assert.DoesNotContain(sites.Asked, address => !address.StartsWith("https://lodestonenews.com/news/", StringComparison.Ordinal)
            || Hostile.Any(hostile => Uri.UnescapeDataString(address).Contains(hostile, StringComparison.OrdinalIgnoreCase)));
        var leaked = calls.Where(call => !call.Call.StartsWith(nameof(IPluginLog), StringComparison.Ordinal)
            && call.Arguments.OfType<string>().Any(text => Hostile.Any(hostile => text.Contains(hostile, StringComparison.OrdinalIgnoreCase))));
        Assert.Empty(leaked.Select(call => call.Call).Distinct());
        Assert.Equal(before, Files());
    }

    [Fact]
    public async Task Online_tools_only_reach_fixed_sites_with_known_names()
    {
        var online = tools.Where(tool => tool.Name is "get_item_sources" or "get_market_prices").ToArray();
        Assert.Equal(2, online.Length);
        var gear = tools.Single(tool => tool.Name == "get_best_in_slot");
        var news = tools.Single(tool => tool.Name == "get_news");
        var rotation = tools.Single(tool => tool.Name == "get_rotation_guide");
        foreach (var hostile in Hostile)
        {
            await RunAsync(online[0], new JsonObject { ["item"] = hostile });
            await RunAsync(online[1], new JsonObject { ["item"] = "Moon Nut", ["where"] = hostile });
            await RunAsync(gear, new JsonObject { ["job"] = hostile });
            await RunAsync(gear, new JsonObject { ["job"] = "mkn", ["ultimate"] = hostile });
            await RunAsync(news, new JsonObject { ["kind"] = hostile });
            await RunAsync(rotation, new JsonObject { ["job"] = hostile });
            await RunAsync(rotation, new JsonObject { ["job"] = "mkn", ["level"] = 100, ["page"] = hostile });
        }

        Assert.Empty(sites.Asked);

        await RunAsync(online[0], new JsonObject { ["item"] = "moon nut" });
        await RunAsync(online[1], new JsonObject { ["item"] = "101", ["where"] = "north america" });
        await RunAsync(gear, new JsonObject { ["job"] = "moon knight" });
        await RunAsync(gear, new JsonObject { ["job"] = "mkn", ["ultimate"] = "UWU" });
        await RunAsync(news, new JsonObject { ["kind"] = "maintenance" });
        await RunAsync(rotation, new JsonObject { ["job"] = "mkn", ["level"] = 100 });
        Assert.Equal(
            ["https://www.garlandtools.org/db/doc/item/en/3/101.json", "https://universalis.app/api/v2/North-America/101?listings=8&entries=5",
                "https://staticbis.xivgear.app/mkn/current.json", "https://staticbis.xivgear.app/mkn/ultimate/uwu.json", "https://staticbis.xivgear.app/mkn/current.json", "https://lodestonenews.com/news/maintenance/current?locale=na",
                "https://www.thebalanceffxiv.com/jobs/tanks/moon-knight/openers/"],
            sites.Asked);
    }

    private string[] Files() => [.. folder.EnumerateFileSystemInfos("*", SearchOption.AllDirectories).Select(file => file.FullName).Order(StringComparer.Ordinal)];

    private static JsonObject Fields(Tool tool) => tool.Parameters["properties"]!.AsObject();

    /// <summary>Once with the text in every field, and once for each value of each choice, with the text in all the others.</summary>
    private static IEnumerable<JsonObject> EveryChoice(Tool tool, string text)
    {
        yield return Fill(null, null);
        foreach (var (name, field) in Fields(tool))
        {
            foreach (var choice in field!["enum"] as JsonArray ?? [])
                yield return Fill(name, (string)choice!);
        }

        JsonObject Fill(string? chosen, string? value) => new(Fields(tool).Select(field => KeyValuePair.Create<string, JsonNode?>(
            field.Key,
            field.Key == chosen ? value : (string?)field.Value!["type"] is "integer" or "number" ? 1 : text)));
    }

    private static async Task RunAsync(Tool tool, JsonObject arguments)
    {
        try
        {
            using var limit = new CancellationTokenSource(TimeSpan.FromSeconds(5));
            await tool.Run(arguments, limit.Token);
        }
        catch (Exception)
        {
            // Without the game most of them fail. What counts is what they did before that.
        }
    }

    private sealed class RecordingSites : HttpMessageHandler
    {
        public ConcurrentQueue<string> Asked { get; } = new();

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Asked.Enqueue(request.RequestUri!.AbsoluteUri);
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.NotFound));
        }
    }

    /// <summary>Answers every call with something empty, and writes down what it was given.</summary>
    public class Recorder : DispatchProxy
    {
        private TrustTests test = null!;
        private Type type = null!;

        public static object Create(Type type, TrustTests test)
        {
            var recorder = (Recorder)Create(type, typeof(Recorder));
            recorder.test = test;
            recorder.type = type;
            return recorder;
        }

        protected override object? Invoke(MethodInfo? method, object?[]? arguments)
        {
            test.calls.Enqueue(($"{type.Name}.{method!.Name}", arguments ?? []));
            switch (method.Name)
            {
                case "get_ConfigDirectory":
                    return test.folder;
                case "get_IsLoaded" or "get_IsLoggedIn":
                    return true;
                case "get_InternalName":
                    return "OtherMod";
                case "get_InstalledPlugins":
                    return new[] { (IExposedPlugin)Create(typeof(IExposedPlugin), test) };
                case "RunOnFrameworkThread":
                    return RunNow((Delegate)arguments![0]!, method.ReturnType);
            }

            var result = method.ReturnType;
            if (result == typeof(void))
                return null;
            if (result == typeof(Task))
                return Task.CompletedTask;
            if (result.IsValueType)
                return Activator.CreateInstance(result);
            return result.IsInterface && !typeof(IEnumerable).IsAssignableFrom(result) ? Create(result, test) : null;
        }

        private static object RunNow(Delegate work, Type task)
        {
            object? value = null;
            Exception? problem = null;
            try
            {
                value = work.DynamicInvoke();
            }
            catch (TargetInvocationException error)
            {
                problem = error.InnerException!;
            }

            if (!task.IsGenericType)
                return problem is null ? Task.CompletedTask : Task.FromException(problem);
            var factory = typeof(Task).GetMethods().Single(method => method.IsGenericMethod
                && method.Name == (problem is null ? nameof(Task.FromResult) : nameof(Task.FromException)));
            return factory.MakeGenericMethod(task.GenericTypeArguments).Invoke(null, [problem ?? value])!;
        }
    }
}
