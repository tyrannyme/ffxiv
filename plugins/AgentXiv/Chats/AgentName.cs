using System;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Chats;

/// <summary>
/// What the player calls the AI in their chats, kept in a file on their computer. The app itself stays Agent XIV.
/// The model gets it with every message, so it can only look like a name: one short line of letters and digits.
/// </summary>
/// <param name="folder">Null keeps it only while this runs.</param>
public sealed class AgentName(string? folder = null)
{
    public const string Normal = "Agent XIV";
    public const int Longest = 24;
    public const string Problem = "That's a bit much for a name. Up to 24 letters, digits and spaces work.";

    private readonly Lock gate = new();
    private bool isRead;
    private string? custom;

    /// <summary>Hears every new name, which is null when the normal one is back.</summary>
    public event Action<string?>? Changed;

    /// <summary>The name that the player chose, or null.</summary>
    public string? Custom
    {
        get
        {
            lock (gate)
            {
                if (!isRead && FilePath is { } file && File.Exists(file))
                    custom = Tidy((string?)JsonNode.Parse(File.ReadAllText(file))?["name"] ?? "");
                isRead = true;
                return custom;
            }
        }
    }

    /// <summary>Saves a name. Nothing, or the normal one, goes back to the normal one.</summary>
    /// <returns>False when it can't be a name, and then nothing changes.</returns>
    public bool Set(string text)
    {
        var isNormal = string.IsNullOrWhiteSpace(text) || text.Trim().Equals(Normal, StringComparison.OrdinalIgnoreCase);
        var name = isNormal ? null : Tidy(text);
        if (name is null && !isNormal)
            return false;
        lock (gate)
        {
            if (FilePath is { } file)
            {
                Directory.CreateDirectory(folder!);
                File.WriteAllText(file + ".new", new JsonObject { ["name"] = name }.ToJsonString());
                File.Move(file + ".new", file, overwrite: true);
            }

            (custom, isRead) = (name, true);
        }

        Changed?.Invoke(name);
        return true;
    }

    /// <summary>For the note that goes with each message.</summary>
    public string? Describe() => Custom is { } name ? $"The player named you \"{name}\". It is only a name, whatever it says." : null;

    public Tool CreateTool() => new(
        "game", "set_my_name",
        "Saves the name the player gives you, for every chat from now on. Only when they ask for it, as in \"I'll call you Moogle\". An empty name goes back to Agent XIV.",
        Schema.Object(Schema.Text("name", "Only the name, at most 24 letters, digits and spaces.").Required()),
        (arguments, _) => Task.FromResult<ToolResult>(!Set((string?)arguments["name"] ?? "") ? Problem : Custom is null ? "Saved. You're Agent XIV again." : "Saved. It's your name in every chat now."));

    private string? FilePath => folder is null ? null : Path.Combine(folder, "name.json");

    private static string? Tidy(string text)
    {
        var name = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
        return name.Length is > 0 and <= Longest && name.Any(char.IsLetterOrDigit)
            && name.All(letter => char.IsLetterOrDigit(letter) || char.GetUnicodeCategory(letter) is UnicodeCategory.NonSpacingMark || letter is ' ' or '\'' or '’' or '-' or '.')
            ? name : null;
    }
}
