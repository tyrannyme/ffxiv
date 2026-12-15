# Agent Bridge

Dalamud plugin that runs a small HTTP server on your own PC, so local programs can read what is happening in your game and act in it. [Agent XIV](../../apps/agent-xiv) uses it, and so can anything that speaks HTTP.

- **Reads** your character, target, party, duty, inventory, currency, equipment, quests, unlocks, chat, nearby objects, the market board and Party Finder pages you have open, and a log of recent events. It can also take a screenshot.
- **Acts** when asked: set a target, play an emote, change gear set, place a map flag, walk, travel, interact, leave a duty.
- **Stays local.** It listens on `127.0.0.1` only, and refuses requests that come from a web page on another site.

Walking needs the [vnavmesh](https://github.com/awgil/ffxiv_navmesh) plugin and travel needs [Lifestream](https://github.com/NightmareXIV/Lifestream). Everything else works without them.

Square Enix forbids third-party tools, and ones that act for you most of all. Use it at your own risk.

## Install

You need XIVLauncher with Dalamud, started at least once, and the [.NET 10 SDK](https://dotnet.microsoft.com/download). From the repository root:

```sh
dotnet build plugins/AgentBridge/AgentBridge.csproj
```

In the game, open `/xlsettings` → **Experimental** → **Dev Plugin Locations** and add the full path of `plugins/AgentBridge/bin/x64/Debug/AgentBridge.dll`. Then enable **Agent Bridge** in `/xlplugins` → **Dev Tools**.

`/agentbridge` or `/ab` opens its window, which shows what the API is serving. Check it from a terminal:

```sh
curl -s http://127.0.0.1:7920/v1/player
```

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| HTTP API | On | Turns the server on or off |
| Port | `7920` | Takes effect when you apply it |
| Token | Empty | When set, every request must send it as `Authorization: Bearer …`, `X-AgentBridge-Token` or `?token=`. Agent XIV doesn't send one, so leave it empty if you use the app |

## Responses

Answers are JSON, written to be read by a model as well as by a program:

```json
{
  "text": "Wedge (WAR100) @ Gilgamesh, 5y, HP 120000/120000 [id 12345]",
  "source": "targets",
  "freshness": "live · last revalidated just now (api_read)",
  "facts": { "hard": { "entityId": 12345, "name": "Wedge", "job": "WAR" } }
}
```

`text` is the answer in plain English, `facts` holds the IDs and names for a next call, and `freshness` says how old the data is. Add `?format=raw` for the full data. Errors have a status code and a message. `GET /v1` lists every path.

## Reading

| Path | Query | What it returns |
| --- | --- | --- |
| `/v1/health`, `/v1/freshness` | | Server state, and how old each source is |
| `/v1/session`, `/v1/player`, `/v1/conditions`, `/v1/job-gauge` | | Login and zone, your character, active conditions, job gauge |
| `/v1/environment` | | Eorzea time, weather, conditions |
| `/v1/targets` | | Hard, soft, focus and mouseover targets |
| `/v1/nearby` | `maxDistance`, `limit`, `playersOnly`, `kind` | Objects around you |
| `/v1/objects/{entityId}` | | One object. Add `/appearance` for the gear a character is showing |
| `/v1/examine` | | Gear of the last character you examined |
| `/v1/party`, `/v1/buddies`, `/v1/fates` | | Party, companion and pet, FATEs in the zone |
| `/v1/social/friends`, `/v1/social/free-company` | `q`, `contentId` | Friend List and Free Company members the game has loaded |
| `/v1/duty`, `/v1/raid-mode` | | Current duty and its objectives. `raid-mode` adds player and targets in one snapshot |
| `/v1/duty-unlocks` | `ids` | Whether duties are unlocked and have been cleared |
| `/v1/inventory` | `types`, `q` | Bags, armory, gear, currency |
| `/v1/currency`, `/v1/equipment` | `q` on currency | Currencies, and what you are wearing |
| `/v1/gearsets`, `/v1/emotes`, `/v1/achievements` | `q`, and `unlocked` on emotes | Search your gear sets, emotes and achievements |
| `/v1/achievements/{id}` | | One achievement with its progress |
| `/v1/quests`, `/v1/quests/msq` | | Accepted quests, and main story progress |
| `/v1/quests/search`, `/v1/quests/{id}` | `q`, `acceptedOnly` | Find a quest, and its prerequisites. Add `/gate` for what blocks you |
| `/v1/aetherytes` | | Aetherytes you can teleport to |
| `/v1/unlocks`, `/v1/unlock-catalog` | `kind`, `q`, `limit`, `unlocked` | Mounts, minions, ornaments, orchestrion rolls, titles |
| `/v1/unlocks/{kind}/{rowId}` | | Whether one thing is unlocked |
| `/v1/chat` | `limit`, `type` | Messages since the plugin loaded |
| `/v1/events` | `limit`, `since`, `kinds`, `q` | Recent game events, kept across restarts |
| `/v1/market-board`, `/v1/party-finder` | | The last listings the game showed you |
| `/v1/map/flag` | | Your map flag |
| `/v1/nav/status` | | Walking and travel state |
| `/v1/screenshot` | `hideHud`, `format=json` for the file path | The game window as a PNG |
| `/v1/game-gui`, `/v1/game-config`, `/v1/input` | `detail` on input | Hovered item or action, a few game settings, pressed keys |
| `/v1/state` | `nearby`, `inventory`, `maxDistance`, `limit` | Most of the above at once |

## Acting

These are all `POST`, with the values in the query string.

| Path | Query | What it does |
| --- | --- | --- |
| `/v1/target`, `/v1/target/clear` | `entityId` or `name`, `slot` | Set or clear a target |
| `/v1/emote` | `id` or `name` | Play an emote |
| `/v1/gearsets/equip` | `index` or `name` | Change gear set |
| `/v1/map/flag`, `/v1/map/flag/clear` | `x`, `y`, `z` or `here=1`, `openMap` | Place or clear the map flag |
| `/v1/nav/move` | `x`, `y`, `z`, `fly`, `range` | Walk to a position |
| `/v1/nav/approach` | `name`, `range` | Walk up to a character or object |
| `/v1/nav/move-to-entity`, `/v1/nav/move-to-target`, `/v1/nav/move-to-flag` | `entityId`, `range` | Walk to something you already have |
| `/v1/nav/stop` | | Stop walking and travelling |
| `/v1/travel/li` | `args` | Run any Lifestream `/li` command: a place, a world, `home`, `fc`, `shared` |
| `/v1/travel/teleport` | `aetheryteId`, `subIndex` | Teleport to an aetheryte |
| `/v1/travel/aethernet`, `/v1/travel/world` | `name` | Use the city aethernet, or visit a world |
| `/v1/travel/address` | `city`, `ward`, `plot`, `world` | Walk to a house |
| `/v1/travel/home`, `/v1/travel/fc`, `/v1/travel/apartment` | | Go to your own housing |
| `/v1/travel/instance`, `/v1/travel/abort` | `number` | Change instance, or stop travelling |
| `/v1/interact` | `entityId` or `name` | Target something and interact |
| `/v1/interact/entrance`, `/v1/interact/confirm-yes` | | Use the nearest house entrance, and press Yes |
| `/v1/duty/leave` | | Leave the current duty |

For example, walk up to the nearest vendor you can name, then stop:

```sh
curl -s -X POST --get http://127.0.0.1:7920/v1/nav/approach --data-urlencode 'name=Material Supplier'
curl -s -X POST http://127.0.0.1:7920/v1/nav/stop
```

`approach` stops on open floor about 2.75 yalms away instead of walking into the counter. If your character gets stuck, it looks for a new path twice.

## Working on it

Dalamud reloads the plugin when you build it, so keep the game open while you change code. Plugin messages are in `/xllog`; filter for `AgentBridge`.

| Folder | What's there |
| --- | --- |
| `Host/` | The HTTP server, which requests it accepts, and the shape of the answers |
| `GameState/` | Everything that reads the game |
| `Actions/`, `Navigation/` | Everything that acts in the game |
| `Events/` | What is worth logging, and the SQLite log |
| `Capture/` | Screenshots |
| `Windows/` | The window and the settings |

Read game state on the framework thread. Never read a game window's text while answering a request: the window can close halfway through, and reading freed memory closes the game. Copy the text when the window updates and serve the copy, as the duty objectives do.
