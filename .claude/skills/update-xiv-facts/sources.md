# Where to look each thing up

Tried on 2026-12-15, for patch 7.58. "Opens" means with a plain request. Two sources in one line of [Copies](#copies-of-each-other) count as one.

## The game

| What | How |
| --- | --- |
| Any sheet | `DevHost find <sqpack folder> <sheet> <pattern>` |
| Everything the game says: resets, limits, rules, what people tell you | `DevHost find <sqpack folder> all <pattern>` |
| Times in those texts | `<setresettime(17,2)>` is 17:00 in Japan on weekday 2, with Sunday as 0. That is Tuesday, 08:00 UTC |
| What a tool of Agent XIV answers | `DevHost ask <sqpack folder> <tool> '<json>'` |
| Which items a patch added | `https://v2.xivapi.com/api/sheet/Item?version=7.58`, compared with the version before |
| The running game, reading only | Agent XIV Dev or Agent Bridge on this computer |

Articles on the web repeat each other's mistakes about resets and limits. The game's own texts have nearly all of them.

## Square Enix

- Patch notes and notices: `https://na.finalfantasyxiv.com/lodestone/news/news.xml` and `/news/topics.xml`
- Play guide: `https://na.finalfantasyxiv.com/lodestone/playguide/contentsguide/`, then `goldsaucer/fashionreport/`, `goldsaucer/cactpot/`, `housing_land/` or `frontline/`
- Jobs: `https://na.finalfantasyxiv.com/jobguide/whitemage/`

## Guides for duties

| Source | Good for | How to read it |
| --- | --- | --- |
| [The wiki](https://ffxiv.consolegameswiki.com) | Normal duties, all patches | `/mediawiki/api.php?action=parse&page=X&prop=wikitext&format=json` |
| BossMod and BossModReborn | Cast IDs, cast times, order, shapes and sizes. Not why, and not who does what | Their code on GitHub |
| cactbot | The same, from another project | `OverlayPlugin/cactbot` |
| [WTFDIG](https://wtfdig.info) | Extreme, savage and ultimate | `src/routes/**/data.ts` in `mczub/wtfdig` |
| [NAUR](https://naurffxiv.com) | The same | Opens |
| [Materia Raiding](https://materiaraiding.com) | Savage, criterion, Forked Tower | Opens |
| [Gamer Escape](https://ffxiv.gamerescape.com) | Older duties | `/w/api.php` opens, its pages don't |
| Icy Veins | Many duties | Only a search result's preview |
| ffxiv.guide, hungrychad | Old duties | Nothing new since long |

## Players' facts

| What | Source | Second source |
| --- | --- | --- |
| Fish | Carbuncle Plushy | GatherBuddy. ff14angler.com counts the weather of reported catches, which can settle a dispute |
| What to spear first | The wiki's table on Fisher's Intuition | GatherBuddy |
| Boats | The game's `IKDRouteTable`. Where it starts isn't in there | GatherBuddy, priestkos/ocean-fishing |
| Weather | The game's `WeatherRate` | eorzea-weather.com has every zone in one file, `data-weather-*.js` |
| Resets without a text in the game | `DailyDuty/Utilities/Time.cs` in `MidoriKami/DailyDuty` | The wiki's Timers page |
| How to get an item | Garland Tools | The wiki, also for Cosmic Exploration and the online store, which Garland leaves out |
| Prices | Universalis | none |
| Best gear | xivgear.app | It has no healers and no black mage. `https://www.thebalanceffxiv.com/jobs/<role>/<job>/best-in-slot/` links their sets. Look at the date: some are a patch old |

## Copies of each other

- The Eorzean Tavern takes from the wiki, word for word in places. Never count the two as two.
- WTFDIG, NAUR, Hector and thepfstrat describe the same party finder strategies.
- BossMod and BossModReborn are one family.
- xivgear.app and The Balance are the same people.
- Garland Tools, Teamcraft, XIVAPI and the datamining repositories read the same game files.

## Don't use

- inverse.com, Destructoid and MMOGAH for resets: old, or closed to a plain request
- Etro for gear: its sets are from 7.4
- `www.wtfdig.info`: somebody else's page. The right one has no www
