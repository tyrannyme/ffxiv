# Game event signals and ntfy delivery

Notes from building [XIV ntfy](../../plugins/XivNtfy/). Verified against Dalamud 15.0.4.1 reference assemblies (`Dalamud.xml`) and the local sheets from ffxiv-datamining. Not yet confirmed in game unless marked. `UiBuilder.Draw` and framework events share the main thread, so plugin state needs no locks except for `CfPop`.

## Signals

| Event | Signal |
| --- | --- |
| Duty Finder pop | `IClientState.CfPop` (`Action<ContentFinderCondition>`). **Raised from a thread-pool `Task.Run`**, unlike the other events here; marshal with `IFramework.RunOnFrameworkThread`. Confirm window is addon `ContentsFinderConfirm`; 45 s to commit. |
| Login / logout | `IClientState.Login` (no args), `IClientState.Logout(int type, int code)`. Logout fires for voluntary logout, game exit and disconnects. Code `10000` is a normal logout and `90002` a lost connection (FFXIVClientStructs `LogoutCallbackInterface.LogoutParams`); type `2` opens the error dialog. Closing the game was confirmed in game as type 0, code 10000 (2026-12-14). The plugin treats every code except 10000 as a disconnect. |
| Duty complete / wipe | `IDutyState.DutyCompleted` / `DutyWiped`, both `IDutyStateEventArgs` (`TerritoryType`, `ContentFinderCondition`). |
| Log messages | `IChatGui.LogMessage(ILogMessage)`: `LogMessageId` is the `LogMessage` sheet row, `SourceEntity?.Name` the player. Language independent. Avoid `FormatLogMessageForDebugging` (side effects such as sounds). |
| Chat | `IChatGui.ChatMessageHandled` / `ChatMessageUnhandled` (`IChatMessage`: `LogKind`, `Sender`, `Message`). Sender's `PlayerPayload` gives `PlayerName` and `World` for an explicit `/tell Name@World` (don't rely on `/r`, which follows the latest tell). |
| Window open / close | `IAddonLifecycle.RegisterListener(AddonEvent.PostSetup, handler)` without names listens to every addon. `PreFinalize` does **not** fire when an addon is only hidden, so to know whether a window is still up, poll `IGameGui.GetAddonByName(name)` + `IsVisible` instead. |
| Yes/No prompts | Addon `SelectYesno`; text via `AddonSelectYesno.PromptText` (valid at PostSetup and PreFinalize). Answer with `AtkUnitBase.FireCallbackInt(0 = yes, 1 = no)`; that bypasses checkbox/hold confirmations, so check `YesButton->IsEnabled` and visibility first. |
| Retainer ventures | `RetainerManager.Instance()->Retainers[i].VentureComplete` (unix seconds), `IsReady`. Data likely only loads after visiting a summoning bell that session. |
| Login queue | `AgentLobby.QueuePosition` (not used by the plugin). |
| Window focus | `Framework.Instance()->WindowInactive`. |
| In an instance | `ICondition.Any(BoundByDuty, BoundByDuty56, BoundByDuty95)` (SimpleTweaks pattern). Set from entering a duty, raid, trial or dungeon until leaving, so it covers pre-pull ready checks. |
| Send chat | `UIModule.Instance()->ProcessChatBoxEntry(Utf8String*)` after `SanitizeString` (pattern from SimpleTweaks `ChatHelper`). |

Prompt texts from the `Addon` sheet: party invite `Join <name>'s party?` (row 120); ready check `A ready check has been commenced. Inform your comrades that you are ready?` (row 8133). Both are assumed to be `SelectYesno`.

## LogMessage rows

| Row | Text |
| --- | --- |
| 3 | `<name> invites you to a party.` |
| 34 | `<name> wishes to trade with you.` |
| 1217 | `You receive a materia meld request from <name>.` |
| 3791 | `<name> have initiated a ready check.` |
| 1479 | `Due to extended inactivity, you will be disconnected from the server.` |
| 916 | Duty inactivity warning before expulsion |
| 983, 984 | `Party recruitment ended. All places have been filled.` |
| 745, 748, 384 | Market board item sold / all items sold |
| 1234, 1872, 460, 1288, 1289 | Inventory full variants |

No log message exists for an incoming repair request; find its addon with `/xldata` → Addon Inspector.

## ntfy

- JSON publish: `POST <server>/` with `topic`, `title`, `message`, `priority` (1–5), `tags`, `click`, `icon`, `actions`, `sequence_id`.
- Up to 3 actions. `http` action: `{action, label, url, method, headers, body, clear}`; the phone sends the request itself.
- Update / dismiss (server 2.16+): publish again with the same `sequence_id` to replace; `PUT /<topic>/<seq>/clear` to dismiss; `DELETE /<topic>/<seq>` to delete.
- Subscribe: `GET /<topic>/json?since=<unix|id>` streams NDJSON (`open`, `keepalive`, `message`, …). Auth: `Authorization: Bearer <token>`.
- Attachments need a raw-body `PUT` with `Filename`; they can't be combined with the JSON body. The response's `attachment.url` / `attachment.expires` can be reused as an `icon` URL until it expires (the plugin hosts its bundled icons this way on `<topic>-icons`).
- `icon` (notification icon) and `attach` (picture) take any http(s) URL. Game textures as PNG: `https://v2.xivapi.com/api/asset?path=ui/icon/{id/1000*1000:000000}/{id:000000}_hr1.tex&format=png`. `ContentFinderCondition.Image` is the duty banner (e.g. Sastasha 112001, 1128×330).

## Desktop notifications under Wine

Verified with XIVLauncher's Wine (`wine-xiv-staging-fsync-git-10.8`) and its .NET 10 runtime on KDE Plasma.

- A Windows process can start a native Linux program: `Process.Start` on `Z:\usr\bin\env` runs `/usr/bin/env`. `cmd.exe` can't, `start /unix` can. Get the DOS path with `wine_get_dos_file_name` and convert paths back with `wine_get_unix_file_name` (kernel32 exports; results are on the process heap, `HeapFree` them). `Util.IsWine()` detects Wine.
- Wine returns **no process handle** for native programs (`WaitForExit` throws E_HANDLE), and redirected stdout/stderr are **not connected**: output goes to Wine's own console. Treat launches as fire-and-forget; hand results back through a file written by `sh -c`.
- Arguments pass through Windows command-line quoting intact (quotes, `$`, backticks, backslashes, newlines, empty strings, UTF-8), so `sh -c '<script>' arg0 args…` with `"$@"` is safe.
- Run native tools as `env -u LD_LIBRARY_PATH …`: an inherited library path (seen from an AppImage-launched parent) made `notify-send` fail with `undefined symbol: notify_notification_get_activation_app_launch_context`.
- `notify-send -p` prints the server's notification id; `-r <id>` replaces it (`-r 0` means new). Dismiss with `gdbus call --session --dest org.freedesktop.Notifications --object-path /org/freedesktop/Notifications --method org.freedesktop.Notifications.CloseNotification <id>`. `plugins/XivNtfy/Desktop.Wine.cs` keeps the id per sequence id in a temp file.
- `Util.IsWine()` is also true for XIV on Mac. Use `Util.GetHostPlatform()` (`OSPlatform.Linux` / `OSX` / `Windows`) to pick a desktop backend.
- macOS (untested): `osascript -e 'on run argv' -e 'display notification (item 2 of argv) with title (item 1 of argv)' -e 'end run' <title> <message>`. It can't replace or dismiss notifications, shows Script Editor's name and icon, and needs notification permission once.
- Windows (untested on Windows; works under Wine 10.8): `Shell_NotifyIconW` balloon on the game window (`NIF_INFO`, `NIIF_USER | NIIF_LARGE_ICON` with `hBalloonIcon`). `NOTIFYICONDATAW` is 976 bytes on x64. `CreateIconFromResourceEx` accepts PNG bytes directly (version `0x00030000`). `NIF_INFO` with empty `szInfo` dismisses the balloon.
