# Copperbell Mines (Hard)

Research date: 2026-08-09. Scope is the current level-50 **Copperbell Mines (Hard)** duty, CFC 18.
It is not the level-17 normal Copperbell Mines, whose bosses and encounters were reworked. This is a
generated/unreviewed, reaction-first guide.

## Stable identity

Current XIVAPI game version `c3f948214b90e498` verifies the assigned identity:

| Field                     | Value                   | Evidence                                                                          |
| ------------------------- | ----------------------- | --------------------------------------------------------------------------------- |
| Content Finder Condition  | `18` (`cfc:18`)         | `ContentFinderCondition[18]`                                                      |
| English name              | Copperbell Mines (Hard) | Exact CFC row and Lodestone                                                       |
| Territory                 | `349`                   | `ContentFinderCondition[18].TerritoryType`; exact territory points back to CFC 18 |
| Content type / difficulty | Dungeon / hard          | CFC content type and exact `(Hard)` suffix                                        |
| Required level            | 50                      | CFC and Lodestone                                                                 |
| Minimum item level        | 48                      | CFC and Lodestone                                                                 |
| Banner image              | `112025`                | Exact CFC row's `Image`                                                           |

Verified `BNpcName` rows, not BNpcBase IDs or encounter OIDs:

| Encounter actor         | BNpcName row | Tracking use                                    |
| ----------------------- | -----------: | ----------------------------------------------- |
| Hecatoncheir Mastermind |       `2282` | First boss                                      |
| Gogmagolem              |       `2285` | Second-boss primary target                      |
| Biggy                   |       `2286` | Second-boss fallback after the rock suit breaks |
| Ouranos                 |       `2289` | Final boss                                      |

The Duty Information list has three rows: `Clear the Screaming Dark`, `Clear the Crying Dark`, and
`Defeat Ouranos`. The guide maps the encounters to zero-based `objectiveIndex` values `0`, `1`, and
`2`, respectively, and uses `sequence` tracking. The current AutoDuty territory-349 path independently
preserves Hecatoncheir Mastermind, Gogmagolem, then Ouranos in that order and waits for Biggy during
the second encounter.

## Current-version boundary

Current normal Copperbell Mines is not encounter evidence for this duty. Its Kottos, Ichorous Ire,
and Gyges guide, IDs, and post-rework mechanics are excluded. Copperbell Mines (Hard) remains a
separate CFC, territory, boss cast, and objective set.

The most recent ConsoleGamesWiki revision (2026-07-24), current Pocket Guide action inventory, and a
July 2026 practitioner discussion all retain the Hard duty's unusual mechanics. In particular, the
recent player correction says a Crystallized Rock left on the rocky rim does not feed the worm; the
rock must be placed in the sand. Older launch-era guides are therefore used for encounter detail only
where those current sources or current action data still corroborate it.

## Evidence matrix

| Candidate                       | Recognizable tell                                                               | Reaction                                                      | Consequence                                                            | Evidence                                                                              | Confidence / decision                       |
| ------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------- |
| Fulminator Self-destruct        | Three-second `Self-destruct` cast                                               | Leave or stun                                                 | Bomb AoE during a pull                                                 | Pocket Guide action `0x151` / 337; XIVAPI cast time                                   | Verified fact, low editorial value; omitted |
| Collapsed Rock / Spriggan Miner | Route is blocked while Spriggans throw rocks                                    | Break the obstruction and continue                            | Progress delay and incidental damage                                   | current enemy inventory; current route; practitioner walkthrough                      | High, routine; omitted                      |
| Flambeau                        | Fire advances; Flambeau runs toward the burning track and casts `Self-destruct` | Kill immediately; stun to buy time                            | Reaching the fire or finishing the cast can wipe the party             | current wiki, FFXIV Info, GameSkinny, Pocket Guide ID `0x690` / 1680, XIVAPI          | High; first-boss lead                       |
| Remaining first-boss adds       | Mining Dross and Hecatoncheir adds join the pull                                | Tank collects; cleave after Flambeau                          | Ordinary pressure                                                      | current wiki, FFXIV Info, GameSkinny                                                  | High fact, lower priority; detail only      |
| Waymaker Bomb                   | Improved Blasting Device; direct attacks barely move Gogmagolem                 | Spawn, carry, and place bomb ahead of moving golem            | The encounter does not progress efficiently without bomb hits          | current wiki, Gamer Escape, FFXIV Info, GameSkinny                                    | High; second-boss lead                      |
| Kindling Sprites                | Sprites spawn around the edge                                                   | Non-carrier players kill them                                 | Uncontrolled ranged pressure                                           | same sources                                                                          | High; second-boss detail                    |
| Shattering Cap Self-destruct    | Large bomb begins four-second `Self-destruct`                                   | Leave the blast                                               | Large-radius damage while killing Biggy                                | Pocket Guide ID `0x694` / 1684, XIVAPI, GameSkinny                                    | High, self-explanatory; omitted             |
| Abyss Worm fodder               | Chat says `The abyss worm is searching for fodder`                              | Carry one Crystallized Rock onto the sand, drop it, and leave | Missing the feed triggers Bottomless Desert's draw-in and heavy damage | current wiki, Gamer Escape, FFXIV Info, current practitioner correction, Pocket Guide | High; final-boss lead                       |
| Impact Roar                     | Four-second `Impact Roar` cast                                                  | Stun if add pressure matters                                  | Roar summons fixating Hecatoncheir adds                                | Gamer Escape, Square Enix forum practitioners, Pocket Guide ID `0x698` / 1688, XIVAPI | High; support                               |
| Power Attack Slow               | Targeted ground AoE; cleansable Slow on failure                                 | Leave; healer cleanses if hit                                 | Movement penalty during worm/add pressure                              | Gamer Escape, Pocket Guide ID `0x697` / 1687, XIVAPI                                  | High fact, ordinary telegraph; omitted      |

The trash search found no current high-consequence pull deserving a Raid Mode lead. FFXIV Info calls
the between-boss trash straightforward, and the current route treats it as ordinary combat stops.
Fulminator's verified cast and the miner-defense sequence remain lookup notes rather than cards. The
encounter-specific CC advice promoted to the surface is Flambeau stun as a recovery tool and Impact
Roar stun when final-boss add pressure is relevant.

## Cast-bar audit

All action names and `Cast100ms` values below are from the current English Action sheet. Pocket Guide
ties the duty actors to the same numeric action IDs.

| Actor / action                 |        Action ID | `Cast100ms` | Treatment                                                              |
| ------------------------------ | ---------------: | ----------: | ---------------------------------------------------------------------- |
| Fulminator — Self-destruct     |            `337` |        `30` | Real three-second cast; trash card omitted as low priority             |
| Mastermind — Dark Fire III     |           `1679` |        `35` | Real cast; fire/Flambeau appearance is the more useful cue, so no card |
| Flambeau — Self-destruct       |           `1680` |       `100` | Useful ten-second wipe countdown; exact `castBar` included             |
| Gogmagolem — Rockslide         |           `1681` |         `0` | No cast; omitted                                                       |
| Gogmagolem — Plaincracker      |           `1682` |        `10` | Real one-second cast; self-explanatory point-blank AoE, omitted        |
| Gogmagolem — Earthen Heart     |           `1683` |        `25` | Real cast; not needed for the environmental lead                       |
| Shattering Cap — Self-destruct |           `1684` |        `40` | Real four-second cast; obvious blast, omitted from sparse surface      |
| Ouranos — Mercurial Strike     |           `1686` |        `30` | Real cast; ordinary point-blank AoE, omitted                           |
| Ouranos — Power Attack         |           `1687` |        `20` | Real cast; ordinary ground telegraph, omitted                          |
| Ouranos — Impact Roar          |           `1688` |        `40` | Useful interrupt cue; exact `castBar` included                         |
| Abyss Worm — Sand Pillar       |           `1689` |         `0` | No cast; omitted                                                       |
| Abyss Worm — Bottomless Desert | `1838` (`0x72E`) |         `0` | No cast; worm-feed card correctly stays plain                          |

The Waymaker Bomb card is keyed to the device, carried bomb, and moving golem—not an ability cast.
The Abyss Worm card is keyed to exact duty text, not Bottomless Desert. No `castBar` is used for
either. The guide does not infer cast presentation from action identity alone.

## Editorial choices and conflicts

- The first-boss lead says to kill or stun Flambeau rather than merely move with the fire. Multiple
  sources identify the bomb as the only wipe-level priority, while the other adds are ordinary.
- Some efficient groups pull Hecatoncheir Mastermind to the end of the track to accelerate all
  scripted waves. That practitioner cheese can stack mechanics and is not safe guide advice.
- The second-boss lead does not pretend Gogmagolem follows the tank. Sources consistently describe
  the golem as wandering; the bomb should be placed a few seconds ahead of its path.
- Older guides divide bomb duty and Sprite duty by DPS role. The current card says “one player” and
  “everyone else,” avoiding a dated job-composition prescription.
- Impact Roar stuns eventually build resistance. It is support advice, not a promise that every roar
  can be stopped. No silence claim is made.
- No arena visual was authored. The three crucial reactions are actor/text/object driven, and no
  orientation pass was needed or completed.

## Sources

- [Eorzea Database: Copperbell Mines (Hard)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a780ca9b970/)
  — official duty name, level, minimum item level, party rules, and current presence.
- [XIVAPI CFC 18](https://v2.xivapi.com/api/sheet/ContentFinderCondition/18?fields=Name%2CImage%2CTerritoryType%2CContentType%2CClassJobLevelRequired%2CItemLevelRequired&language=en)
  — exact current CFC, territory, level, item level, content type, and banner.
- [XIVAPI BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=2282%2C2285%2C2286%2C2289&fields=Singular&language=en)
  — stable target trigger identities.
- [XIVAPI Action rows](https://v2.xivapi.com/api/sheet/Action?rows=337%2C1679%2C1680%2C1681%2C1682%2C1683%2C1684%2C1686%2C1687%2C1688%2C1689%2C1838&fields=Name%2CCast100ms%2CCastType%2CEffectRange&language=en)
  — exact current English action names and cast times; game version `c3f948214b90e498`.
- [Copperbell Mines (Hard) — ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/Copperbell_Mines_%28Hard%29)
  — current objectives, enemy inventory, and all three core boss gimmicks; revision `1486356`,
  edited 2026-07-24.
- [Copperbell Mines (Hard) — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Copperbell_Mines_%28Hard%29)
  — actor-specific action inventory, boss mechanics, and Impact Roar/add behavior.
- [Copperbell Mines (Hard) — FFXIV Info](https://www.ffxivinfo.com/dungeons/copperbell-mines-hard)
  — independent walkthrough of the three gimmicks and trash-priority assessment.
- [First-boss guide — GameSkinny](https://www.gameskinny.com/tips/ffxiv-copperbell-mines-hard-guide-first-boss/)
  — Flambeau priority, add sequence, and track fire behavior.
- [Second-boss guide — GameSkinny](https://www.gameskinny.com/tips/ffxiv-copperbell-mines-hard-second-boss/)
  — Waymaker placement, wandering golem, Sprite duty, and bomb hazards.
- [Pocket Guide action reference](https://ffxivguide.akurosia.org/arr/copperbell-mines-hard.html)
  — actor-to-action numeric mapping, including Flambeau `0x690`, Impact Roar `0x698`, and Bottomless
  Desert `0x72E`; site updated 2026-06-02.
- [July 2026 practitioner discussion](https://www.reddit.com/r/ffxiv/comments/1tr3re0/seriously_this_was_the_first_hard_mode_a_cocktail/)
  — current confirmation that the worm rock must be placed in the sand, not on the rocky rim.
- [Square Enix forum practitioner discussion](https://forum.square-enix.com/ffxiv/threads/180485-Copperbell-mines-hard)
  — Impact Roar stun advice and resistance limitation.
- [AutoDuty territory-349 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28349%29%20Copperbell%20Mines%20%28Hard%29.json)
  — current local route order and Biggy wait behavior; revision
  `b0547001a582587ded977d08cb4c54fce7d42df7`.

## Still to check in the game

- Confirm CFC 18 enters territory 349 and the bridge reports exact hard-target `BNpcName` values
  `2282`, `2285`, `2286`, and `2289`.
- Confirm the three rendered Duty Information rows map to objective indexes `0`, `1`, and `2`, and
  each target advances Raid Mode only once.
- Confirm Biggy's target fallback does not cause a duplicate second-encounter transition after
  Gogmagolem has already advanced the guide.
- Verify exact current-client capitalization of `Self-destruct` and `Impact Roar` cast bars.
- Re-test Flambeau and Impact Roar stun susceptibility and resistance in a synced current duty.
