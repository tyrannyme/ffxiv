using System;
using Dalamud.Plugin.Ipc.Exceptions;
using Dalamud.Plugin.Services;

namespace AgentXiv.Game.Navigation;

internal static class IpcUtil
{
    public static T SafeFunc<T>(Func<T> func, T fallback, IPluginLog? log = null, string? warn = null)
    {
        try
        {
            return func();
        }
        catch (IpcNotReadyError)
        {
            return fallback;
        }
        catch (IpcError)
        {
            return fallback;
        }
        catch (Exception ex)
        {
            log?.Debug(ex, warn ?? "IPC call failed");
            return fallback;
        }
    }

    public static bool SafeAction(Action action, IPluginLog? log = null, string? warn = null)
    {
        try
        {
            action();
            return true;
        }
        catch (IpcNotReadyError)
        {
            return false;
        }
        catch (IpcError)
        {
            return false;
        }
        catch (Exception ex)
        {
            log?.Debug(ex, warn ?? "IPC action failed");
            return false;
        }
    }

    public static bool PluginLoaded(Dalamud.Plugin.IDalamudPluginInterface pi, string internalName)
    {
        foreach (var p in pi.InstalledPlugins)
        {
            if (p.InternalName.Equals(internalName, StringComparison.OrdinalIgnoreCase) && p.IsLoaded)
                return true;
        }

        return false;
    }
}
