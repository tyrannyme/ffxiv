using System;
using Dalamud.Plugin;
using Dalamud.Plugin.Services;

namespace AgentXiv;

/// <summary>
/// Reaches the player's phone through XIV ntfy, our other plugin, when they use it. It is the only thing here that talks to another plugin,
/// and all it can do is send a title and a text.
/// </summary>
internal sealed class Phone(IDalamudPluginInterface plugins, IPluginLog log)
{
    /// <summary>From 1 to 5. This one buzzes, and stays quiet when the phone does.</summary>
    private const int Priority = 4;

    public bool IsThere => plugins.GetIpcSubscriber<string, string, int, object?>("XivNtfy.Send").HasAction;

    public void Send(string title, string text)
    {
        try
        {
            if (IsThere)
                plugins.GetIpcSubscriber<string, string, int, object?>("XivNtfy.Send").InvokeAction(title, text, Priority);
        }
        catch (Exception error)
        {
            log.Warning(error, "XIV ntfy couldn't send this");
        }
    }
}
