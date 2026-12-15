# XIV ntfy in detail

For people who write their own rules, run their own ntfy server or call the plugin from another one. [README.md](README.md) has the normal setup.

## Your own server

Set **Server**, **Topic** and **Access token** in `/ntfy`. Live alerts, which clear themselves from the phone, need ntfy server 2.16 or newer.

For phone buttons, also create a **Button token** that can only publish to `<topic>-reply`. On the official ntfy server that is a user with `ntfy access <button-user> <topic>-reply write-only` plus `ntfy token add <button-user>`. Servers with topic-scoped tokens can issue one directly.

## Rules

Each rule has a trigger, a match, and an ntfy priority (5 breaks through Do Not Disturb). A rule fires at most once every 5 seconds.

| Trigger       | Match                                                                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Game event    | Duty pop, disconnect (lost connection), logout (logging out, returning to title or closing the game), login (useful after a login queue), retainers back, duty complete, wipe. |
| Log message   | Comma-separated row ids from the `LogMessage` sheet. These work in every client language.                                                                                      |
| Chat          | A regex over `Sender: message`, plus optional channel names (`TellIncoming`, `FreeCompany`, …).                                                                                |
| Window        | Comma-separated window (addon) names.                                                                                                                                          |
| Yes/No prompt | A regex over the prompt text. The notification gets **Yes** and **No** buttons.                                                                                                |

Optional per rule:

- **Not in duties:** stay quiet inside a duty, raid, trial or dungeon, so ready checks and the like don't buzz the phone on every raid pull. On by default, except for duty pops, disconnects, duty complete, wipes and the AFK and duty inactivity warnings.
- **Dismiss when closed:** a window whose closing means you handled it. The phone notification clears itself then. Prompt and Window rules watch their own window.
- **Repeat every:** re-alert at urgent priority until that window closes, at most three times.
- **Icon:** pick a bundled icon, type a game icon number (fetched from XIVAPI), or paste an image URL. Bundled icons are uploaded once to `<topic>-icons` on your server and reused until the server expires them, so your token needs write access to that topic.
- **Reply buttons:** chat commands offered as buttons, one per line. ntfy allows three buttons per notification; prompts use two for Yes and No. `/r text` is rewritten to `/tell Name@World text` for the player who sent that message, so a later tell from someone else can't redirect it; without a known sender the button is left out.

On an English client, ready checks and party invites are Yes/No prompt rules with buttons. Other client languages get language-independent log message rules without Yes/No buttons.

The defaults cover duty pops, ready checks, party invites, trade and meld requests, tells, lost connections, logins, AFK warnings, retainers, Party Finder, duty completion, market sales and a full inventory. **Add missing default rules** restores any you deleted.

## Desktop notifications

Turn on **Desktop notifications on this PC** to show every notification on the computer running the game as well. They follow the same rules as the phone; buttons stay on the phone.

| Client                    | How                                       | Behavior                                                                                                                                                           | Status   |
| ------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| Linux (XIVLauncher, Wine) | `notify-send` (libnotify), `gdbus` (GLib) | Priority 5 is a critical notification that stays up; repeats replace it in place; dismissed when you deal with it in game.                                         | Tested   |
| macOS (XIV on Mac, Wine)  | `osascript`                               | First alert only: AppleScript can't update or dismiss a notification. Shown under Script Editor's name; macOS asks for permission once. Priority 4+ plays a sound. | Untested |
| Windows                   | Tray icon notification                    | One at a time; a new one replaces the current one, and it's dismissed when you deal with it in game. A tray icon appears with the first notification.              | Untested |

## How phone buttons stay safe

Each button carries a random one-time code, and the plugin keeps the action that code stands for. Publishing to the reply topic can only trigger a button you were actually sent, once, within 15 minutes. Yes/No only answers the prompt if it still shows the same text, so a stale button can't answer a different question.

The button request carries a token so the phone can post to the reply topic, and that token is stored with the notification on your ntfy server. Anyone who can read your topic can see it. Use a **Button token** that can only publish to the reply topic, and an `https://` server; the settings warn otherwise.

A button press that fails (say, Yes before the prompt can accept it) brings the notification back with its buttons. A quick reply stops the repeats but keeps watching, so the notification still clears when you deal with it at the PC.

## Sending from macros and plugins

- `/ntfy <message>` sends a notification. It works inside macros and ignores the background-only setting.
- Other plugins can call the IPC action `XivNtfy.Send` with `(string title, string message, int priority)`.
