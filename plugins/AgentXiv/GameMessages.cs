using System;
using System.Diagnostics;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using Dalamud.Plugin.Services;
using GameFramework = FFXIVClientStructs.FFXIV.Client.System.Framework.Framework;

namespace AgentXiv;

/// <summary>
/// Says things in the game's chat, where only the player sees them. The game is usually full screen, so they can't
/// see that the browser opened or that something there needs them.
/// </summary>
internal sealed class GameMessages(IChatGui chat, IFramework framework, IPluginLog log)
{
    /// <summary>Opens one of our own pages, and says so.</summary>
    public void Open(string address, string what = $"{Variant.Name} is") => Task.Run(() =>
    {
        try
        {
            using var browser = Process.Start(new ProcessStartInfo(address) { UseShellExecute = true });
            chat.Print($"{what} open in your browser: {address}");
        }
        catch (Exception error)
        {
            log.Warning(error, "The browser could not be opened");
            chat.PrintError($"Your browser couldn't be opened. Go to this address yourself: {address}");
        }
    });

    /// <summary>Only while the player is in the game: in the browser they see it there.</summary>
    public void AnswerFailed(PlanProblem problem, string address) => framework.RunOnFrameworkThread(() =>
    {
        if (IsGameInFront())
            chat.PrintError($"{Variant.Name} couldn't finish its answer: {Describe(problem)} {address}");
    });

    internal static string Describe(PlanProblem problem) => problem switch
    {
        PlanProblem.SignedOut => "you're signed out of ChatGPT. Sign in again in your browser.",
        PlanProblem.PlanNotAllowed => "it isn't allowed to use your ChatGPT plan. Sign in again in your browser.",
        PlanProblem.NotEligible => "it needs ChatGPT Plus or Pro.",
        PlanProblem.LimitReached => "you've reached your ChatGPT usage limit.",
        PlanProblem.Unavailable => "ChatGPT is busy. Try again in a moment.",
        PlanProblem.NoConnection => "ChatGPT can't be reached. Check your internet connection.",
        _ => "something went wrong. Try again in your browser.",
    };

    private static unsafe bool IsGameInFront()
    {
        var game = GameFramework.Instance();
        return game is not null && !game->WindowInactive;
    }
}
