using System.Text.RegularExpressions;

namespace AgentXiv.Tests;

internal static class TimeLinks
{
    /// <summary>The same text with only the words of its times, to compare what is said.</summary>
    public static string WithoutTimeLinks(this string text) => Regex.Replace(text, @"\[([^\]]+)\]\(/time/\d+\)", "$1");
}
