namespace AgentXiv.Game.Actions;

public sealed record ActionResult(bool Ok, string Text)
{
    public static ActionResult Success(string text) => new(true, text);
    public static ActionResult Fail(string text) => new(false, text);
}
