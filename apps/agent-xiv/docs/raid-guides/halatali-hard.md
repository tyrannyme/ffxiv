# Halatali (Hard)

Research date: 2026-08-09. This is a current-version, generated/unreviewed guide for the
level-50 **Halatali (Hard)** duty. It is not the level-20 normal Halatali reworked in Patch 7.1.

## Stable identity

Current XIVAPI game version `c3f948214b90e498` verifies the assigned identity:

| Field                     | Value           | Evidence                         |
| ------------------------- | --------------- | -------------------------------- |
| Content Finder Condition  | `21` (`cfc:21`) | `ContentFinderCondition[21]`     |
| English name              | Halatali (Hard) | CFC and Lodestone                |
| Territory                 | `360`           | Exact CFC row's `TerritoryType`  |
| Content type / difficulty | Dungeon / hard  | CFC content type and duty suffix |
| Required level            | `50`            | CFC and Lodestone                |
| Minimum item level        | `55`            | CFC and Lodestone                |
| Item-level sync           | `110`           | CFC and Lodestone                |
| Banner image              | `112049`        | Exact CFC row's `Image`          |
| Time limit                | 90 minutes      | Lodestone                        |

Verified `BNpcName` trigger rows (not `BNpcBase` IDs or model/object IDs):

| Encounter actor            | BNpcName row | Tracking use                                                  |
| -------------------------- | -----------: | ------------------------------------------------------------- |
| Pyracmon                   |       `2597` | First boss                                                    |
| catoblepas                 |       `2598` | Second boss; guide title-cases the sheet's lowercase singular |
| Mumuepo the Beholden       |       `2602` | Final test primary identity                                   |
| Narasimha                  |       `2603` | Final test alias                                              |
| Franz the Fair             |       `2604` | Final test opening-wave alias                                 |
| Langloisiert the Lionheart |       `2605` | Final test opening-wave alias                                 |
| U'linbho the Sand Devil    |       `2606` | Final test opening-wave alias                                 |
| Silent Moss the Solemn     |       `2607` | Final test opening-wave alias                                 |

The current Duty Information list has six rows: defeat the mammets, Pyracmon, caged beasts,
catoblepas, gladiators, and the final test. Boss sections therefore use zero-based `objectiveIndex`
values `1`, `3`, and `5`. The final section accepts every verified opening-gladiator and final-pair
target so Raid Mode can advance before the two-stage encounter begins. Tracking mode is `sequence`.

## Current-version boundary

Square Enix's Patch 7.1 notes name only **Halatali**, with Firemane, Thunderclap Guivre, and Tangata
adjustments. Those are normal-mode bosses in CFC 7 / territory 1245, not this duty's Pyracmon,
catoblepas, and Mumuepo/Narasimha encounters in CFC 21 / territory 360. No normal-mode rework evidence
was used for this guide.

The current Lodestone page, current XIVAPI identities, a current Game8 guide updated 2025-11-20, and
multiple current or maintained practitioner pages all retain the Hard-mode interaction mechanics.
Older launch-era pages are used only as additional corroboration where their advice agrees with
those current sources and structured data.

## Evidence matrix

| Candidate                         | Recognizable tell                               | Reaction                                                                          | Consequence                                                   | Evidence                                                            | Confidence / decision                      |
| --------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------ |
| Opening falling iron ball         | Suspended ball drops over the pull              | Tank parks enemies beneath it; players leave before impact                        | Vulnerability Up affects enemies and players                  | Game8 JP, FF14 Beginner                                             | High; trash lead                           |
| Pyracmon `1000-tonze Swing`       | Arena tints blue; 16-second cast                | Activate the mammet, stand in its blue aura until Manawall applies                | Unprotected hit is lethal or near-lethal                      | XIVAPI Action 2075, wiki, Game8 JP, FF14 Beginner, Eorzea Tavern    | High, verified; boss lead                  |
| Pyracmon ordinary cyclops attacks | Mace animation or cast names                    | Leave swings; sidestep lines/cones                                                | Moderate damage/knockback                                     | same practitioner set and Action sheet                              | High fact, lower editorial value; omitted  |
| Catoblepas `Demon Eye`            | Eight-second cast; four Shadowy Orb pedestals   | Each player uses a different orb during the cast                                  | Missing Gloam causes petrification and vulnerability          | XIVAPI Action 2099, wiki, Game8 JP, FF14 Beginner, Eorzea Tavern    | High, verified; boss lead                  |
| Tainted Eye                       | Boss's eye becomes targetable and changes color | Swap and destroy it                                                               | Red phase repeats Bestial Roar and stacks party vulnerability | wiki, Game8 JP, FF14 Beginner, Eorzea Tavern                        | High, corroborated; support                |
| Opening gladiators                | Four named humanoids enter                      | Kill Silent Moss first; random-targeted player brings Langloisiert into group AoE | Heals extend the wave; lancer ignores normal enmity           | wiki, FF14 Beginner, FFXIV Info, Eorzea Tavern                      | High, corroborated; final support          |
| `Standstill` into `Thal's Fury`   | Players are chained to Thal's Scepters          | Free players interact with scepters, then everyone leaves the large circle        | Bound players cannot escape the high-damage cast              | XIVAPI Actions 2127/2128, wiki, Game8 JP, FF14 Beginner, FFXIV Info | High, verified; final lead                 |
| Mumuepo priority                  | Final pair appears                              | Focus Mumuepo first                                                               | Stops repeated bind/rescue checks                             | wiki, Game8 JP, FF14 Beginner, FFXIV Info                           | High; folded into lead detail              |
| Orange field after Silent Moss    | Orange field remains where the healer dies      | Tank keeps the final pair out                                                     | Enemies standing in it gain a damage buff                     | FF14 Beginner only                                                  | Medium; omitted pending live corroboration |

## Trash and crowd-control audit

- Current practitioner sources do not identify a Hard-mode trash cast that must be interrupted,
  stunned, slept, or silenced. No generic "trash can be stunned" assumption was promoted to a card.
- The useful opening interaction is the periodic iron ball: its Vulnerability Up can accelerate the
  pull, but the same hit punishes players. This is included as a sparse trash card because two current
  sources independently give the same tank advice.
- Progression requires the opening mammets and later caged beasts to die. This is route knowledge,
  not a reaction card; the objective rail already communicates it.
- Langloisiert's random targeting is an enmity exception rather than crowd control. The targeted
  player should remain near the tank so party AoE reaches him.

## Cast-bar audit

The current English Action sheet (`c3f948214b90e498`) was checked directly. `Cast100ms > 0` confirms
a cast exists; only reaction-useful casts receive `castBar` treatment.

| Actor / action                   |       Action ID | `Cast100ms` | Treatment                                                      |
| -------------------------------- | --------------: | ----------: | -------------------------------------------------------------- |
| Pyracmon — `1000-tonze Swing`    |          `2075` |       `160` | Long cast is the lever/Manawall cue; `castBar` included        |
| Pyracmon — `Piercing Glower`     |          `2077` |        `23` | Real cast, but ordinary line dodge omitted from sparse surface |
| Pyracmon — `100-tonze Swipe`     |          `2079` |        `25` | Real cast, ordinary cone omitted                               |
| Pyracmon — `100-tonze Swing`     |          `2080` |        `40` | Real cast, ordinary point-blank dodge omitted                  |
| Pyracmon — `Eye of the Beholder` |          `2081` |        `10` | Real cast, lower-priority directional attack omitted           |
| catoblepas — `Demon Eye`         |          `2099` |        `80` | Exact current English cast name; `castBar` included            |
| catoblepas — `Cold Stare`        |          `2102` |        `25` | Real cast, broad cone omitted from sparse surface              |
| catoblepas — `Jettatura`         | `2103` / `2104` | `20` / `40` | Real variants, ordinary ground-target reaction omitted         |
| catoblepas — `Bestial Roar`      |          `2105` |         `0` | No cast; Tainted Eye's targetability is the useful cue         |
| Mumuepo — `Standstill`           |          `2127` |        `40` | Primary bind/rescue cue; `castBar` included                    |
| Mumuepo — `Thal's Fury`          |          `2128` |       `120` | Sequential escape cast; included as follow-up name             |
| Narasimha — `Fireball`           |          `2130` |        `25` | Real cast, ordinary targeted circle omitted                    |
| Narasimha — `Heat Breath`        |          `2131` |        `20` | Real cast, ordinary cone omitted                               |
| Narasimha — `Tail Smash`         |          `2132` |        `20` | Real cast, ordinary positional attack omitted                  |

Practitioner pages often label Catoblepas's signature attack "Demonic Eye," but the current English
Action sheet's exact cast text is **`Demon Eye`**. The guide uses the sheet spelling in
`mechanicName`, `castBar.abilityName`, and `castActionIds`.

## Editorial and geometry decisions

- Pyracmon's lead starts with the lever because merely entering the aura before activation does
  nothing. The detail says to wait for Manawall because activating the lever alone does not protect
  the player.
- Catoblepas's lead assigns one orb per player before the pull. This avoids two players racing for
  the same pedestal during an eight-second cast.
- The final lead addresses free players first: bound players cannot solve their own movement problem.
  Mumuepo priority is secondary detail because the immediate rescue has the shorter reaction window.
- No arena visual was authored. The commands need interactions and target swaps, not compass-relative
  geometry, and no video/screenshot orientation pass established a safe normalized diagram.

## Sources

- [Eorzea Database: Halatali (Hard)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d536b8f0cc8/)
  — official current duty name, level, item level, sync, party, and time limit.
- [Patch 7.1 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/4ae80e9471306053afa281e8704dd0ed13ce530a/)
  — official evidence that the 7.1 adjustments name normal Halatali and its three normal-mode bosses.
- [XIVAPI ContentFinderCondition 21](https://v2.xivapi.com/api/sheet/ContentFinderCondition/21?fields=Name%2CImage%2CClassJobLevelRequired%2CItemLevelRequired%2CTerritoryType%2CContentType)
  — current duty identity and banner, game version `c3f948214b90e498`.
- [XIVAPI Halatali (Hard) BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=2597%2C2598%2C2602%2C2603%2C2604%2C2605%2C2606%2C2607&fields=Singular&language=en)
  — exact target-trigger identities.
- [XIVAPI reaction-cue Action rows](https://v2.xivapi.com/api/sheet/Action?rows=2075%2C2099%2C2127%2C2128&fields=Name%2CCast100ms%2CCastType%2CEffectRange&language=en)
  — exact included cast names, IDs, cast times, and ranges.
- [FFXIV datamining English Action sheet](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv)
  — full contiguous encounter action block used for the strict omitted-cast audit.
- [Halatali (Hard) — ConsoleGamesWiki, oldid 1487919](<https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Halatali_(Hard)&oldid=1487919>)
  — current objectives and mechanic explanations.
- [Game8 Halatali (Hard) guide](https://game8.jp/ff14/328230) — updated 2025-11-20;
  current practitioner advice for the iron ball, boss interactions, and final rescue.
- [FF14 Beginner Halatali (Hard) guide](https://ff14beginnersite.com/dungeons-halatali-hard/)
  — current pull notes and independently matching interaction advice.
- [Eorzea Tavern Halatali (Hard) guide](https://eorzeantavern.com/dungeons/a-realm-reborn/halatali-hard/)
  — current English practitioner synthesis of priorities and interaction timing.
- [FFXIV Info Halatali (Hard) guide](https://www.ffxivinfo.com/dungeons/halatali-hard)
  — independent English corroboration for the final-wave enmity exception and rescue mechanic.
- [AutoDuty territory-360 route](https://github.com/erdelf/AutoDuty/blob/master/AutoDuty/Paths/%28360%29%20Halatali%20%28Hard%29.json)
  — local read-only route corroboration for boss order and territory separation.

## Still to check in the game

- Confirm CFC 21 enters territory 360 through the live bridge and that hard-targeting BNpcName rows
  `2597`, `2598`, and any of `2604`-`2607` advances the three encounter sections exactly once.
- Confirm the rendered Duty Information rows map the bosses to objective indexes `1`, `3`, and `5`.
- Confirm exact current-client capitalization for all cast bars, especially sheet-lowercase
  `1000-tonze Swing`, and verify that each remains player-visible with the expected timing.
- Verify whether each chained player creates a separate Thal's Scepter and whether one interaction
  releases one or all chains; the command remains safe because it tells free players to click the
  visible scepters until everyone can move.
- Test the opening iron ball's current player/enemy Vulnerability Up behavior and current trash CC
  susceptibility before strengthening the route advice.
- Verify whether the orange field left by Silent Moss still buffs the final pair before promoting it
  to a tank note.
