using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;

namespace AgentXiv.Game.Parties;

/// <param name="Term">As the host wrote it.</param>
public sealed record PartyTerm(string Term, string Meaning);

/// <summary>What hosts mean by the short words that everybody in the game uses the same way. What isn't here stays as it is.</summary>
public static class PartyWords
{
    private const int Most = 4;
    private const RegexOptions AnyCase = RegexOptions.IgnoreCase | RegexOptions.CultureInvariant;

    /// <summary>A longer one comes before the ones inside of it. $1 is the number in it. Short ones that are also words only count in capitals.</summary>
    private static readonly (Regex Pattern, string Meaning)[] Known =
    [
        Word(@"(?:p|phase )(\d) prog(?:ression)?", "practicing phase $1"),
        Word(@"fresh prog(?:ression)?", "practicing from the start of the fight"),
        Word(@"blind(?: prog(?:ression)?)?", "nobody looks at a guide"),
        Word(@"enrage(?: prog(?:ression)?)?", "they get to the end and run out of time"),
        Word(@"prog(?:ression)?", "practicing the fight"),
        Word(@"know (?:p|phase )(\d)", "you should know phase $1"),
        Word(@"p(\d)", "phase $1 of the fight"),
        Word(@"a2c|aim(?:ing)? (?:to|for) clear", "they know the fight and want to clear it now"),
        Word(@"reclears?", "clearing it again this week"),
        Word(@"farm(?:ing)?", "clearing it many times, so everybody knows the fight"),
        Word(@"2 ?chests?|2c", "nobody in the party has cleared it this week, so all the loot drops"),
        Word(@"1 ?chest|1c", "somebody has cleared it this week, so less loot drops"),
        Word(@"0 ?chests?|0c", "no loot"),
        Word(@"unsync(?:ed)?", "without level sync, so much stronger than the fight"),
        Word(@"pars(?:e|es|ing)", "for high damage numbers"),
        Word(@"mercs?|merc(?:enary)? runs?", "some of them clear it for somebody who pays"),
        Word(@"ffa", "everybody may roll on everything"),
        Word(@"byo food", "bring your own food"),
        Word(@"lfm|lf\dm", "looking for more people"),
        Capitals(@"MINE", "at the lowest item level and without the Echo"),
        Capitals(@"WT", "for Wondrous Tails"),
        Capitals(@"MT", "main tank"),
        Capitals(@"OT|ST", "off tank"),
        Capitals(@"B[iI]S", "the best gear for the job"),
    ];

    /// <summary>In the order of the text.</summary>
    public static IReadOnlyList<PartyTerm> Explain(string text)
    {
        var found = new List<(int Start, int End, PartyTerm Term)>();
        foreach (var (pattern, meaning) in Known)
        {
            if (pattern.Matches(text).FirstOrDefault(one => !found.Any(other => one.Index < other.End && other.Start < one.Index + one.Length)) is not { } match)
                continue;
            found.Add((match.Index, match.Index + match.Length, new(match.Value, match.Result(meaning))));
        }

        return [.. found.OrderBy(one => one.Start).Take(Most).Select(one => one.Term)];
    }

    private static (Regex, string) Word(string pattern, string meaning) => (new($@"(?<![\p{{L}}\d])(?:{pattern})(?![\p{{L}}\d])", AnyCase), meaning);

    private static (Regex, string) Capitals(string pattern, string meaning) => (new($@"(?<![\p{{L}}\d])(?:{pattern})(?![\p{{L}}\d])", RegexOptions.CultureInvariant), meaning);
}
