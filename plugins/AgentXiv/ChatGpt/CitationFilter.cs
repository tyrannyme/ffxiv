using System;
using System.Text;

namespace AgentXiv.ChatGpt;

/// <summary>
/// Takes the links that OpenAI writes into an answer after a web search out of the sentences: " ([site](address))".
/// The same links also come with the finished answer, and the page lists them below it.
/// </summary>
public sealed class CitationFilter
{
    private const string Start = "([";
    private const string End = "))";
    private const int MaxLength = 2000;
    private readonly StringBuilder held = new();

    /// <summary>Takes the next piece of the answer and gives what can be shown.</summary>
    public string Read(string delta)
    {
        held.Append(delta);
        var shown = new StringBuilder();
        while (held.Length > 0)
        {
            var text = held.ToString();
            var start = text.IndexOf(Start, StringComparison.Ordinal);
            if (start < 0)
            {
                // The end can be the start of a link.
                var safe = text.EndsWith('(') ? text.Length - 1 : text.Length;
                while (safe > 0 && text[safe - 1] == ' ')
                    safe--;
                Show(safe);
                break;
            }

            var end = text.IndexOf(End, start, StringComparison.Ordinal);
            if (end < 0)
            {
                if (text.Length - start > MaxLength || text.IndexOf('\n', start) >= 0)
                    Show(text.Length);
                break;
            }

            end += End.Length;
            if (!IsCitation(text[start..end]))
            {
                Show(end);
                continue;
            }

            var before = text[..start].TrimEnd(' ');
            shown.Append(before);
            held.Remove(0, end);
        }

        return shown.ToString();

        void Show(int length)
        {
            shown.Append(held.ToString(0, length));
            held.Remove(0, length);
        }
    }

    /// <summary>The address has OpenAI's mark, or the words of the link are only the site it goes to.</summary>
    private static bool IsCitation(string link)
    {
        if (link.Contains("utm_source=openai", StringComparison.Ordinal))
            return true;
        return link.Split("](", 2) is [var words, var address]
            && Uri.TryCreate(address[..^End.Length], UriKind.Absolute, out var target)
            && Bare(target.Host).Equals(Bare(words[Start.Length..]), StringComparison.OrdinalIgnoreCase);

        static string Bare(string host) => host.StartsWith("www.", StringComparison.OrdinalIgnoreCase) ? host[4..] : host;
    }

    /// <summary>Gives what was held back, at the end of an answer.</summary>
    public string Finish()
    {
        var rest = held.ToString();
        held.Clear();
        return rest.TrimEnd(' ');
    }
}
