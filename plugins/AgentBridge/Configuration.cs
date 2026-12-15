using System;
using AgentBridge.Host;
using Dalamud.Configuration;

namespace AgentBridge;

[Serializable]
public class Configuration : IPluginConfiguration
{
    public int Version { get; set; } = 1;

    /// <summary>When true, open the main window on plugin load.</summary>
    public bool OpenOnStartup { get; set; }

    /// <summary>Whether the config window can be moved.</summary>
    public bool IsConfigWindowMovable { get; set; } = true;

    /// <summary>When true, run the HTTP API.</summary>
    public bool HttpEnabled { get; set; } = true;

    /// <summary>Port of the HTTP API on 127.0.0.1.</summary>
    public int HttpPort { get; set; } = LoopbackHttpServer.DefaultPort;

    /// <summary>
    /// Optional secret. When it is not empty, requests must send it as
    /// <c>Authorization: Bearer …</c>, <c>X-AgentBridge-Token</c>, or <c>?token=</c>.
    /// </summary>
    public string HttpToken { get; set; } = string.Empty;

    public void Save()
    {
        Plugin.PluginInterface.SavePluginConfig(this);
    }
}
