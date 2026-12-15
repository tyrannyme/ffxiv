# The Lost City of Amdapor

Research date: 2026-08-09. This is a current-version, generated/unreviewed guide for the
original level-50 dungeon, not The Lost City of Amdapor (Hard).

## Stable identity

Current XIVAPI game version `c3f948214b90e498` verifies the assignment:

| Field                     | Value                    | Evidence                                     |
| ------------------------- | ------------------------ | -------------------------------------------- |
| Content Finder Condition  | `22` (`cfc:22`)          | Current English `ContentFinderCondition[22]` |
| English name              | The Lost City of Amdapor | CFC row and current Lodestone duty page      |
| Territory                 | `363`                    | `ContentFinderCondition[22].TerritoryType`   |
| Content type / difficulty | Dungeon / normal         | CFC content type; no hard-mode suffix        |
| Required level            | 50                       | CFC and Lodestone                            |
| Minimum item level        | 55                       | CFC and Lodestone                            |
| Banner image              | `112042`                 | Exact CFC row's `Image`                      |

Verified target identities are current `BNpcName` rows, not OIDs or `BNpcBase` rows:

| Encounter actor   | BNpcName row | Current English singular |
| ----------------- | -----------: | ------------------------ |
| Decaying Gourmand |       `2556` | decaying gourmand        |
| Voracious Maw     |       `2557` | voracious maw            |
| Arioch            |       `2560` | Arioch                   |
| Ranch Wamoura     |       `2561` | ranch wamoura            |
| Diabolos          |       `2564` | Diabolos                 |

The local AutoDuty route for territory 363 independently confirms the three-boss sequence. The
current Duty Information page exposes exactly three rows: clear the Halcyon Court, clear the Tower
of White, and defeat Diabolos. These map monotonically to objective indexes `0`, `1`, and `2`.

## Current-version boundary

No current source or official patch search found a rework of the original duty. Current game data,
the current Console Games Wiki page, a current 2026 encounter archive, and the present AutoDuty
route all retain the same actors and core interactions. Older sources are used only where those
current anchors still corroborate the mechanic.

BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` has no Lost City of Amdapor module. It
was not used to invent actor bindings, action IDs, or geometry.

## Evidence matrix

| Candidate                   | Recognizable tell                                          | Reaction                                                            | Consequence                                                               | Evidence                                                                                              | Confidence / decision                              |
| --------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Gremlin Misery              | A party member gains Misery after `Bad-mouth`              | Target them nearby and use `/comfort`                               | Damage dealt remains reduced while Misery persists                        | Current Gremlin page; current ARR interaction discussion; Action row 1909 establishes exact cast text | High corroborated; trash lead                      |
| Decaying Gourmand `Devour`  | Prey marker, tether/pull, then a Voracious Maw on the boss | Everyone outside swaps to the Maw                                   | Swallowed player cannot act and is killed if not freed                    | Current wiki, FFXIV Info, Eorzea Tavern, current BNpcName rows                                        | High corroborated; boss lead                       |
| Gourmand puddles and poison | Moldy Phlegm circles; Spore Cloud poison                   | Leave puddles and cleanse pressure                                  | Damage-over-time and reduced immunity                                     | Same three practitioner sources                                                                       | High fact, low editorial value; omitted            |
| Arioch Scale Flakes         | A Ranch Wamoura death cone applies stacks                  | Tank takes the cone; everyone else avoids it; refresh before expiry | Highest-stack player owns the boss; no stacks makes it untargetable       | Current wiki, FFXIV Info, Eorzea Tavern, Action row 1896                                              | High corroborated; boss lead                       |
| Arioch ordinary attacks     | Plague Swipe cone and Eerie Soundwave raidwide             | Face away; heal                                                     | Routine avoidable and party damage                                        | Current wiki and Action rows 1902/1903                                                                | Verified but self-explanatory; omitted             |
| Diabolos door pair          | Four matching symbol pairs flash briefly at pull           | Mark a pair; open one early and its twin late in Ruinous Omen       | Teleport grants Voidbound and avoids the lethal blast/curse stacks        | Current wiki, FFXIV Info, Eorzea Tavern, Action row 1893                                              | High verified; final-boss lead                     |
| Diabolos Graviball          | Crosshairs and a short cast on a player                    | Place orb away from doors and party                                 | Repeated proximity detonations, damage, and Heavy obstruct the door route | Current wiki, Eorzea Tavern, Action row 1890                                                          | High verified; support                             |
| Ultimate Terror             | Four-second donut cast                                     | Move near the boss                                                  | Avoidable damage                                                          | Current wiki and Action row 1894                                                                      | Verified but familiar/self-explanatory; omitted    |
| Nightmare                   | Four-second roomwide sleep cast                            | Stun when practical; cleanse/recover otherwise                      | Brief party sleep                                                         | Current wiki, FFXIV Info, Action row 1884                                                             | Current stun susceptibility lacks a test in the game; omitted |

## Editorial choices

- The rescue add is the first-boss lead because a swallowed player cannot solve the mechanic and
  dies if the other three players ignore it. Puddles and cleanseable poison are routine support
  pressure and do not compete for the primary surface.
- Arioch's lead tells every role where to stand relative to the Wamoura death cone. Saying only
  “kill adds” would hide the actual targeting system and can move the boss onto a random DPS.
- The door command separates the two interactions: opening both immediately can teleport the party
  before Ruinous Omen resolves, while waiting to discover a pair during the cast is too late. The
  exact arena orientation is irrelevant, so no geometry visual was authored.
- Modern gear can sometimes survive or skip an early Ruinous Omen. The guide teaches the intended
  safe solution because it remains correct at minimum item level and prevents curse accumulation.
- Gremlin Misery is low severity but unusually discoverable only through game-specific knowledge;
  it earns one compact trash card. Routine trash priority claims from launch-era guides were omitted.

## Strict visible-cast audit

Current English `Action.Cast100ms` values come from XIVAPI game version
`c3f948214b90e498`:

| Included or audited action | Action ID | `Cast100ms` | Guide treatment                                                                     |
| -------------------------- | --------: | ----------: | ----------------------------------------------------------------------------------- |
| Gremlin `Bad-mouth`        |    `1909` |        `10` | Real one-second cast, but the useful cue is the resulting Misery status; plain text |
| Gourmand `Devour`          |    `1846` |         `0` | Instant/uncast; lead remains plain                                                  |
| Gourmand `Dirty Sneeze`    |    `1847` |         `0` | Instant tank damage; omitted                                                        |
| Gourmand `Spore Cloud`     |    `1849` |         `0` | Instant raidwide; omitted                                                           |
| Arioch `Scale Flakes`      |    `1896` |         `0` | Uncast death-cone effect; lead remains plain                                        |
| Arioch `Eerie Soundwave`   |    `1902` |        `35` | Real cast with no special player reaction; omitted                                  |
| Arioch `Plague Swipe`      |    `1903` |        `30` | Real familiar cone; omitted                                                         |
| Diabolos `Camisado`        |    `1883` |         `0` | Instant tankbuster; omitted                                                         |
| Diabolos `Nightmare`       |    `1884` |        `40` | Real cast; card omitted pending live CC confirmation                                |
| Diabolos `Graviball`       |    `1890` |        `20` | Useful placement warning; exact cast-bar treatment included                         |
| Diabolos `Ruinous Omen`    |    `1893` |       `150` | Core reaction cue; exact cast-bar treatment included                                |
| Diabolos `Ultimate Terror` |    `1894` |        `40` | Real familiar donut; omitted                                                        |
| Diabolos `Night Terror`    |    `1895` |        `30` | Real targeted circle; omitted                                                       |

The `1845`–`1909` action block aligns with this duty's actor sequence, but the guide does not attach
an action ID where actor binding or reaction value is uncertain. A positive cast time alone never
creates cast-bar presentation.

## Sources

- [Eorzea Database: The Lost City of Amdapor](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/87d3b951d3d/)
  — official current duty name, requirements, and presence.
- [XIVAPI ContentFinderCondition 22](https://v2.xivapi.com/api/sheet/ContentFinderCondition/22?fields=Name%2CImage%2CClassJobLevelRequired%2CItemLevelRequired%2CContentType.Name%2CTerritoryType.Name&language=en)
  — exact current CFC, territory, level, item level, and banner.
- [XIVAPI Lost City BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=2556%2C2557%2C2560%2C2561%2C2564&fields=Singular&language=en)
  — stable live target identities.
- [XIVAPI Lost City Action rows](https://v2.xivapi.com/api/sheet/Action?rows=1846%2C1847%2C1849%2C1883%2C1884%2C1890%2C1893%2C1894%2C1895%2C1896%2C1902%2C1903%2C1909&fields=Name%2CCast100ms%2CCastType%2CEffectRange%2CRange%2COmen&language=en)
  — exact English action names, IDs, and cast times.
- [The Lost City of Amdapor — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Lost_City_of_Amdapor)
  — current objectives and detailed boss interactions.
- [Gremlin — Console Games Wiki](<https://ffxiv.consolegameswiki.com/wiki/Gremlin_(Enemy)>) — current
  confirmation that `/comfort` removes the Gremlin's Misery.
- [The Lost City of Amdapor Dungeon — FFXIV Info](https://www.ffxivinfo.com/dungeons/the-lost-city-of-amdapor)
  — independent detailed walkthrough of Devour, Scale Flakes, and door timing.
- [Lost City of Amdapor Dungeon Guide — Eorzea Tavern](https://eorzeantavern.com/dungeons/a-realm-reborn/the-lost-city-of-amdapor/)
  — current 2026 encounter archive corroborating all three boss priorities.
- [ARR dungeon mechanics and unique interactions](https://www.reddit.com/r/ffxiv/comments/1arev8g/arr_dungeon_mechanics_or_how_arr_dungeons_had_a/)
  — community corroboration of the Gremlin `/comfort` interaction.
- Local read-only AutoDuty route
  `.repos/AutoDuty/AutoDuty/Paths/(363) The Lost City of Amdapor.json` — territory-specific boss
  sequence only; it is not used as mechanic or identity evidence.

## Still to check in the game

- Confirm CFC 22 enters territory 363 through the bridge and hard-targeting `BNpcName` rows `2556`,
  `2560`, and `2564` advances each section exactly once.
- Confirm the three rendered Duty Information rows map to objective indexes `0`, `1`, and `2` in a
  live run.
- Observe the current client spelling/capitalization of all three boss names and `Bad-mouth`.
- Verify door interaction timing at minimum item level, including how late the second door can be
  opened without missing Voidbound during Ruinous Omen.
- Confirm whether Nightmare remains stunnable in the current duty and whether its bar is ever
  interruptible; the unreviewed surface deliberately omits this advice.
