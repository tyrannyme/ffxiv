# The Labyrinth of the Ancients

## Why this duty

“Crystal Tower” is the three-duty A Realm Reborn alliance-raid series. The Labyrinth of the Ancients
is its first duty in both quest order and current guide references, before Syrcus Tower and The World
of Darkness. This artifact intentionally covers only that concrete duty.

## Stable identity

| Field                    | Value                                                                                  | Evidence                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Content Finder Condition | `92`                                                                                   | XIVAPI `ContentFinderCondition/92`; all local BossMod modules use CFC group 92  |
| Territory                | `174`                                                                                  | XIVAPI CFC territory relationship; local AutoDuty resource name                 |
| English name             | `the Labyrinth of the Ancients` (sheet); product title `The Labyrinth of the Ancients` | XIVAPI; Lodestone                                                               |
| Content                  | level 50 alliance raid, minimum item level 50, 120 minutes                             | Lodestone and XIVAPI                                                            |
| Tracking mode            | `sequence`                                                                             | Six targetable encounter surfaces and eight ordered Duty Information objectives |

Verified `BNpcName` row IDs:

| Encounter     | BNpcName row | Verification                                                                |
| ------------- | -----------: | --------------------------------------------------------------------------- |
| Bone Dragon   |        `706` | BossMod CFC module `NameID`; XIVAPI BNpcName                                |
| Atomos        |       `1872` | BossMod CFC module `NameID`; XIVAPI BNpcName                                |
| Thanatos      |        `710` | BossMod CFC module `NameID`; XIVAPI BNpcName                                |
| Allagan Bomb  |       `1873` | BossMod CFC module `NameID`; XIVAPI BNpcName                                |
| Vassago alias |       `1876` | XIVAPI BNpcName; used so targeting the actual lane enemy advances the guide |
| King Behemoth |        `727` | BossMod CFC module `NameID`; XIVAPI BNpcName                                |
| Phlegethon    |        `732` | BossMod CFC module `NameID`; XIVAPI BNpcName                                |

Only two action IDs are published because they are both verified and reaction-critical:

- King Behemoth `Ecliptic Meteor`: action `1756`.
- Phlegethon `Ancient Flare` cast: action `1730` (`1748` is the resolving event and is not used as a cast trigger).

## Duty Information objectives

Current ConsoleGamesWiki and Gamer Escape data expose the following rendered order:

1. Activate the Allagan teleporters.
2. Clear the Pools of Oblivion.
3. Defeat the Bone Dragon.
4. Clear the Walk of Lament (Atomos).
5. Defeat Thanatos.
6. Clear the Walk of Fire (Allagan Bomb/Vassago).
7. Defeat King Behemoth.
8. Defeat Phlegethon.

The guide maps the six encounter surfaces to objective indices 2–7. This ordering is corroborated by
two current structured guide pages, but has not yet been captured from Agent Bridge during a live
run. A live alliance-raid test should confirm that `_ToDoList` renders all eight rows and that the
bridge keeps the same zero-based order.

## Reaction-first evidence matrix

| Surface               | Tell                                | Command                                     | Consequence                                                                   | Evidence                                                           | Confidence                |
| --------------------- | ----------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------- |
| Lane splits           | A/B/C lanes and purple start line   | Follow your alliance; wait to cross         | Early pull can teleport late players left and starve another lane             | ConsoleGamesWiki; Late to the Party Finder                         | High                      |
| Bone Dragon           | Poison covers low floor             | Stay on raised safe ground                  | Sustained poison/death                                                        | ConsoleGamesWiki; Late to the Party Finder; BossMod map states     | High                      |
| Bone Dragon support   | Dragon collapses and Platinals move | Kill skeletons before they reach the corpse | Alliance-wide damage per arrival                                              | ConsoleGamesWiki; Late to the Party Finder                         | Medium editorial priority |
| Atomos                | Rear pad/barrier remains active     | Keep four on the lane's rear pad            | Another lane cannot damage its Atomos; alliance stalls                        | ConsoleGamesWiki; Late to the Party Finder; BossMod requires four  | High                      |
| Thanatos              | Astral Realignment status           | Buffed hit boss; unbuffed kill adds         | Unbuffed damage is impossible and pots can be lost                            | ConsoleGamesWiki; Late to the Party Finder; BossMod status gate    | High                      |
| Allagan Bomb          | Napalms move toward center          | Kill Napalms before they arrive             | Explosions and potential raid damage; bomb remains immune while Vassago lives | ConsoleGamesWiki; Late to the Party Finder; BossMod priority gate  | High                      |
| King Behemoth         | Long Ecliptic Meteor cast           | Hide behind a valid outer comet             | Lethal line-of-sight attack                                                   | ConsoleGamesWiki; Late to the Party Finder; BossMod action/LoS     | High                      |
| King Behemoth support | Green comet marker                  | Drop outside the boss's targeting ring      | Inner comet does not block Meteor                                             | ConsoleGamesWiki; Late to the Party Finder; BossMod blocker filter | High                      |
| Phlegethon            | Ancient Flare cast                  | Run to your alliance's outer pad            | Missing pad barrier wipes the alliance                                        | ConsoleGamesWiki; Late to the Party Finder; BossMod tower/action   | High                      |

## Editorial decisions and uncertainty

- Atomos and Allagan Bomb are represented as boss sections even though the Duty Information calls
  their areas “Clear” objectives. They are targetable, sequential encounter surfaces with advice that
  is more consequential than several named bosses; treating them as trash would exclude them from the
  current one-time encounter watcher and fight selector.
- No arena diagrams are authored. The raid has rotated branch rooms and lane-specific frames, and the
  required orientation gate has not been verified against current video.
- Bone Dragon's poison floor is the lead; Platinal handling is support. Current high-item-level groups
  often survive imperfect skeleton handling, but the floor remains an immediate personal reaction.
- Ecliptic Meteor and Ancient Flare remain the two unmistakable modern wipe/death checks. Comet
  placement is deliberately separate from the Meteor reaction so one card does not merge two timings.
- Grok 4.5 independently recommended the same priority order and caught two wording risks: Thanatos
  advice must be status-gated rather than a fixed alliance assignment, and “party pad” is ambiguous in
  24-player content. Grok was used only as an editorial critic, not as evidence.
- Objective indices and tracking aliases still require a live Agent Bridge pass. In particular, test
  whether a typical player targets the central Allagan Bomb early enough; Vassago ID `1876` is included
  as the defensive encounter alias.

## Sources

- [Square Enix Lodestone duty entry](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d9f4e986d0e/)
- [XIVAPI ContentFinderCondition 92](https://v2.xivapi.com/api/sheet/ContentFinderCondition/92?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType)
- [ConsoleGamesWiki: The Labyrinth of the Ancients](https://ffxiv.consolegameswiki.com/wiki/The_Labyrinth_of_the_Ancients)
- [Late to the Party Finder: First Timers Guide](https://latetothepartyfinder.com/ffxiv-labyrinth-of-the-ancients-guide/)
- [Gamer Escape: Labyrinth of the Ancients](https://ffxiv.gamerescape.com/wiki/Labyrinth_of_the_Ancients)
- [BossMod ARR alliance modules at `9892d8`](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Alliance)
