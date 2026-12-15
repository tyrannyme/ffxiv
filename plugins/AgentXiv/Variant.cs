namespace AgentXiv;

/// <summary>
/// What tells the two copies of the plugin apart, so that both can run at once: the one players install, and the
/// Dev copy that "pnpm build:dev" makes. Dalamud keeps the settings, chats, sign-in and log lines apart by assembly name.
/// </summary>
internal static class Variant
{
#if DEV
    public const string Name = "Agent XIV Dev";
    public const string Command = "/agentxivdev";
    public const int Port = 7415;
    public static bool IsDev => true;
#else
    public const string Name = "Agent XIV";
    public const string Command = "/agentxiv";
    public const int Port = 7414;
    public static bool IsDev => false;
#endif
}
