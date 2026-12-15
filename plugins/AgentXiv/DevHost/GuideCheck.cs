using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using Lumina;
using Lumina.Excel.Sheets;
using Action = Lumina.Excel.Sheets.Action;

/// <summary>Compares every raid guide with the game's files, and prints what doesn't match. Nothing in here changes a guide.</summary>
internal static class GuideCheck
{
    public static int Run(GameData data, string folder)
    {
        var duties = data.GetExcelSheet<ContentFinderCondition>()!;
        var actions = data.GetExcelSheet<Action>()!;
        var enemies = data.GetExcelSheet<BNpcName>()!;
        var actionNames = actions.Select(action => Simplify(action.Name.ExtractText())).ToHashSet();
        var found = 0;
        var covered = new HashSet<uint>();

        foreach (var file in Directory.EnumerateFiles(folder, "*.json").Order(StringComparer.Ordinal))
        {
            var slug = Path.GetFileNameWithoutExtension(file);
            var page = JsonNode.Parse(File.ReadAllText(file))!;
            var duty = page["duty"]!;
            if (duties.GetRowOrDefault((uint)duty["cfcId"]!) is not { } real)
            {
                Say("no such duty", $"{duty["cfcId"]}");
                continue;
            }

            covered.Add(real.RowId);
            Compare("duty name", (string?)duty["name"], real.Name.ExtractText());
            Compare("duty level", $"{duty["level"]}", $"{real.ClassJobLevelRequired}");
            if (duty["itemLevel"] is { } itemLevel)
                Compare("duty item level", $"{itemLevel}", $"{real.ItemLevelRequired}");
            else if (real.ItemLevelRequired > 0)
                Say("duty item level missing", $"{real.ItemLevelRequired}");
            Compare("duty picture", $"{duty["bannerImageId"]}", $"{real.Image}");
            Compare("territory", string.Join(' ', duty["territoryIds"]!.AsArray()), $"{real.TerritoryType.RowId}");
            Compare("expansion", (string?)duty["expansion"], real.TerritoryType.Value.ExVersion.Value.Name.ExtractText());

            foreach (var section in page["guide"]!["sections"]!.AsArray())
            {
                var name = (string)section!["name"]!;
                if (section["bossNameId"] is { } boss)
                    Enemy($"boss of \"{name}\"", (uint)boss, name);
                foreach (var trigger in Triggers(section["watch"]))
                {
                    var names = trigger["names"] is JsonArray list ? list.Select(item => (string)item!).ToArray() : [];
                    foreach (var id in trigger["nameIds"] as JsonArray ?? [])
                        Enemy($"target in \"{name}\"", (uint)id!, names);
                    foreach (var id in trigger["actionIds"] as JsonArray ?? [])
                        if (!actions.HasRow((uint)id!))
                            Say("trigger action doesn't exist", $"{id} in \"{name}\"");
                }

                foreach (var card in section["cards"] as JsonArray ?? [])
                {
                    var bar = card!["castBar"];
                    string[] bars = [.. new[] { (string?)bar?["abilityName"] }.OfType<string>(), .. Texts(bar?["alternateAbilityNames"]), .. Texts(bar?["followupAbilityNames"])];
                    foreach (var text in bars.Where(text => !actionNames.Contains(Simplify(text))))
                        Say("no skill in the game has this cast bar name", $"\"{text}\" in {card["id"]}");
                    var ids = (card["castActionIds"] as JsonArray ?? []).Select(id => (uint)id!).ToArray();
                    foreach (var id in ids.Where(id => !actions.HasRow(id)))
                        Say("cast action doesn't exist", $"{id} in {card["id"]}");
                    var cast = ids.Select(id => actions.GetRowOrDefault(id)?.Name.ExtractText()).OfType<string>().Distinct().ToArray();
                    var said = Simplify(string.Join(' ', [.. bars, (string?)card["mechanicName"], (string?)card["command"], (string?)card["see"], (string?)card["detail"]]));
                    if (ids.Length > 0 && !cast.Any(text => text.Length > 0 && said.Contains(Simplify(text), StringComparison.Ordinal)))
                        Say("the card never says the name of its cast", $"{card["id"]} ({card["mechanicName"]}): the game says {string.Join(", ", cast.Select(text => $"\"{text}\""))}");
                    else if (bars.Length > 0 && ids.Length > 0 && !cast.Any(text => bars.Any(shown => Simplify(shown) == Simplify(text))))
                        Say("cast bar name and cast action differ", $"{card["id"]}: {string.Join(", ", bars)} / {string.Join(", ", cast)}");
                }
            }

            void Enemy(string where, uint id, params string[] names)
            {
                var text = enemies.GetRowOrDefault(id)?.Singular.ExtractText();
                if (text is null)
                    Say("enemy doesn't exist", $"{id}, {where}");
                else if (names.Length > 0 && !names.Any(name => Simplify(name) == Simplify(text) || Simplify(name).Contains(Simplify(text), StringComparison.Ordinal)))
                    Say("enemy has another name", $"{id}, {where}: guide says {string.Join(" / ", names)}, the game says {text}");
            }

            void Compare(string what, string? said, string real)
            {
                if (what.EndsWith("name", StringComparison.Ordinal) ? Simplify(said ?? "") != Simplify(real) : said != real)
                    Say(what, $"guide says {said}, the game says {real}");
            }

            void Say(string what, string details)
            {
                found++;
                Console.WriteLine($"{what}\t{slug}\t{details}");
            }
        }

        // 2 to 5 are dungeons, guildhests, trials and raids, 28 ultimates, 30 variant and criterion dungeons, and 37 chaotic raids.
        foreach (var duty in duties.Where(duty => duty.ContentType.RowId is 2 or 4 or 5 or 28 or 30 or 37 && duty.Name.ByteLength > 0 && !covered.Contains(duty.RowId)))
            Console.WriteLine($"no guide\t{duty.RowId}\t{duty.Name.ExtractText()}, {duty.ContentType.Value.Name.ExtractText()} {duty.ClassJobLevelRequired}");
        Console.WriteLine($"{found} differences");
        return found == 0 ? 0 : 1;
    }

    private static IEnumerable<string> Texts(JsonNode? list) => (list as JsonArray ?? []).Select(item => (string)item!);

    private static IEnumerable<JsonNode> Triggers(JsonNode? watch) => watch is null ? [] :
        (watch["enterWhen"] as JsonArray ?? []).Concat((watch["phases"] as JsonArray ?? []).SelectMany(phase => phase!["enterWhen"] as JsonArray ?? [])).OfType<JsonNode>();

    private static string Simplify(string text)
    {
        var name = new string([.. text.ToLowerInvariant().Where(char.IsLetterOrDigit)]);
        return name.StartsWith("the", StringComparison.Ordinal) ? name[3..] : name;
    }
}
