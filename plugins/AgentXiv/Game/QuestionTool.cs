using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;

namespace AgentXiv.Game;

/// <summary>Lets the AI ask the player something with buttons. What they press comes back as their next message.</summary>
public static class QuestionTool
{
    private const int MostChoices = 5;

    public static IReadOnlyList<Tool> Create() =>
    [
        new Tool("game", "ask_question",
            "Ask the player one question, with buttons for the answers. It ends your answer, and what they choose is their next message. " +
            "Use it when the answer depends on what they want and you can't see that in the game or the conversation, such as which of two jobs a plan is for. " +
            "Don't use it for what you can look up, to ask whether to go on, or after an answer that is complete.",
            Schema.Object(
                Schema.Text("question", "One short question.").Required(),
                Schema.List("choices", "Two to five answers that are really different. They can always write another.", Schema.Object(
                    Schema.Text("label", "One to five words, as the player would say it.").Required(),
                    Schema.Text("about", "One short line on what it means, when the label doesn't say it."))).Required()),
            (arguments, _) =>
            {
                var question = arguments.Need("question");
                var choices = (arguments["choices"] as JsonArray ?? []).OfType<JsonObject>()
                    .Select(choice => ((string?)choice["label"] ?? "").Trim()).Where(label => label.Length > 0).Distinct(StringComparer.OrdinalIgnoreCase).Count();
                return choices is >= 2 and <= MostChoices
                    ? Task.FromResult(new ToolResult("The player sees the question and the buttons.", LastWords: question))
                    : throw new InvalidOperationException($"Give two to {MostChoices} different choices.");
            }),
    ];
}
