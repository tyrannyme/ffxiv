# Copperbell Mines

Research date: 2026-08-09

Guide status: generated, unreviewed guide

Scope: current normal Copperbell Mines only (CFC 3), not Copperbell Mines (Hard)

## Stable identity

| Field                     | Verified value                 | Evidence                                                     |
| ------------------------- | ------------------------------ | ------------------------------------------------------------ |
| Content Finder Condition  | 3                              | Current `ContentFinderCondition.csv` row 3                   |
| English name              | Copperbell Mines               | Current `ContentFinderCondition.csv` row 3                   |
| Territory                 | 1038                           | Current `ContentFinderCondition.csv` row 3                   |
| Content type / difficulty | Dungeon / normal               | CFC row and normal duty name                                 |
| Required / sync level     | 17 / 20                        | Current `ContentFinderCondition.csv` row 3                   |
| Minimum item level        | None (`ItemLevelRequired = 0`) | Current `ContentFinderCondition.csv` row 3                   |
| Banner image              | 112003                         | `ContentFinderCondition.Image` on row 3                      |
| Tracking                  | `sequence`                     | Three distinct dungeon bosses; target transitions are stable |

The current game-data revisions used were `c142b1269a76e9e3fffc42f984a5f193ba565ddc`
for CFC and BNpcName data and `f433485f751081deb760824e42607bc0be72f47c` for Action data.

### Encounter trigger identities

| Encounter       | BNpcName row ID | Verification                                          |
| --------------- | --------------: | ----------------------------------------------------- |
| Kottos          |             548 | Current `BNpcName.csv`; BossMod module `NameID = 548` |
| Ichorous Ire    |             554 | Current `BNpcName.csv`; BossMod module `NameID = 554` |
| Gyges the Great |             101 | Current `BNpcName.csv`; BossMod module `NameID = 101` |

These are BNpcName row IDs, not BossMod OIDs. BossMod's corresponding OIDs are deliberately not
used as Raid Mode target triggers.

The rendered Duty Information objective order is currently documented as:

1. Clear Shaft B4 of rubble.
2. Clear Shaft E1 of rubble.
3. Arrive in Shaft E2.
4. Defeat Gyges the Great.

Those rows do not map one-to-one to the three boss sections, so this guide does not assign
`objectiveIndex` to any boss. Target IDs and names drive one-time sequence navigation. Live objective
capture is still required before mapping progress rows.

## Current-version boundary

Square Enix's Patch 6.1 notes explicitly say the battles with Kottos, Ichorous Ire, and Gyges the
Great, plus certain dungeon mechanics, were adjusted. Current practitioner sources and current
BossMod encounter modules agree on the replacement fights.

The following legacy advice was rejected:

- Kottos as an add-wave encounter before the boss appears.
- Feeding Blasting Caps to Ichorous Ire and detonating bombs to split it.
- Ignoring Gyges while burning Stone Servants that break a wall.

The current fights instead use Kottos's three landing circles, Ichorous Ire's automatic Divide/Burst
sequence, and Gyges's donut and circle patterns. Raven's Reminders independently labels its page as
updated for Patch 6.1 and explicitly strikes out the former slime and Gyges instructions; it was used
as a stale-content cross-check, not as the sole mechanic source.

## Evidence matrix and editorial priority

| Candidate                         | Player-visible tell                                  | Reaction                                                          | Consequence / priority                                                           | Evidence                                                    | Confidence         |
| --------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------ |
| Firesand progression              | Powder Chamber and Blasting Device at blocked rubble | Collect nearby Firesand, load chamber, activate device            | Progress stalls; prep lead                                                       | ConsoleGamesWiki, Icy Veins, Thonky                         | High, corroborated |
| Kottos: Lumbering Leap            | Named cast and three very large landing circles      | Move to the small edge safe area and keep re-reading each landing | Most commonly cited Kottos mistake; boss lead                                    | ConsoleGamesWiki, Icy Veins, Thonky, BossMod, Action sheet  | High, verified     |
| Kottos: Grand Slam                | Named cast and red tankbuster marker                 | Tank mitigates; healer prepares                                   | Teaches a standard marker, but low lethality here; omitted for sparse guide | Icy Veins, ConsoleGamesWiki, Japanese novice guide, BossMod | High, verified     |
| Ichorous Ire: Divide/Burst        | Divide cast, drips appear, then each casts Burst     | Move away from drips and into a gap                               | Only distinctive boss sequence; boss lead                                        | ConsoleGamesWiki, Icy Veins, Thonky, BossMod, Action sheet  | High, verified     |
| Ichorous Ire: Syrup               | Ground circles under players                         | Leave telegraphs                                                  | Self-explanatory and low consequence; omitted                                    | ConsoleGamesWiki, Thonky, BossMod                           | High, verified     |
| Gyges: Gigantic Swing             | Named donut cast                                     | Move under Gyges                                                  | Donut inversion is the clearest common failure; boss lead                        | ConsoleGamesWiki, Icy Veins, Thonky, BossMod, Action sheet  | High, verified     |
| Gyges: Gigantic Smash             | Named cast followed by center/outer circles          | Leave the center and take a gap between outer circles             | Distinct follow-up movement; support                                             | ConsoleGamesWiki, Icy Veins, Thonky, BossMod, Action sheet  | High, verified     |
| Gyges: Grand Slam / Colossal Slam | Tankbuster marker / cone telegraph                   | Mitigate / leave cone                                             | Repeats standard Kottos lessons; omitted                                         | ConsoleGamesWiki, Icy Veins, Thonky, BossMod                | High, verified     |

No trash-specific lethal pull, interrupt, stun, sleep, or role trap cleared the evidence threshold for
inclusion. Current sources describe unusually long-distance enemy de-aggro in early corridors, but
that is a route optimization rather than safe universal Raid Mode advice.

## Visible-cast audit

`Action.csv` uses `Cast100ms`; positive values verify that an action is cast. BossMod establishes the
actor and shape context. Practitioner sources establish that each selected cast is a useful cue.

| Card              | Action ID | Exact English action | Cast100ms | Cast-bar treatment |
| ----------------- | --------: | -------------------- | --------: | ------------------ |
| Kottos lead       |     28543 | Lumbering Leap       |        80 | Primary cast cue   |
| Ichorous Ire lead |     28463 | Divide               |        30 | Primary cast cue   |
| Gyges lead        |     28762 | Gigantic Swing       |        60 | Primary cast cue   |
| Gyges support     |     28760 | Gigantic Smash       |        60 | Primary cast cue   |

Additional related actions intentionally excluded from the cards' cast IDs and cast-bar metadata:

- Kottos action 28544 is a nine-second helper cast also named Lumbering Leap; the selected-boss cast
  cue is action 28543.
- Kottos action 28549 is an instant, same-name follow-up teleport (`Cast100ms = 0`).
- Ichorous Ire action 28464 is an unnamed instant appearance action (`Cast100ms = 0`).
- Ichorous Ire action 28465, Burst, is a six-second cast by the drips. Thonky identifies the drips as
  untargetable, so the visible circles—not a selected-target cast bar—are the reliable follow-up cue.
- Gyges action 28761, Gigantic Blast, is a six-second helper cast that resolves the outer circles;
  the player-facing boss cue is Gigantic Smash, so the helper name is not used as a recognition cue.

Every exact cast name exposed by `castBar` therefore has a positive game-data cast time, current
encounter-code context, and practitioner evidence that it cues the stated action.

## Geometry decision

No arena visual is included. BossMod verifies circular arena bounds and mechanic shapes, but the
research did not independently verify entry edge, north, or a stable orientation for the random
landing and circle layouts. The mechanics scan clearly without publishing unverified geometry.

## Sources

- Square Enix, [Patch 6.1 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4).
- xivapi datamining, [ContentFinderCondition.csv](https://github.com/xivapi/ffxiv-datamining/blob/c142b1269a76e9e3fffc42f984a5f193ba565ddc/csv/en/ContentFinderCondition.csv).
- xivapi datamining, [BNpcName.csv](https://github.com/xivapi/ffxiv-datamining/blob/c142b1269a76e9e3fffc42f984a5f193ba565ddc/csv/en/BNpcName.csv).
- xivapi datamining, [Action.csv](https://github.com/xivapi/ffxiv-datamining/blob/f433485f751081deb760824e42607bc0be72f47c/csv/en/Action.csv).
- BossMod contributors, [Copperbell Mines modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D03Copperbell).
- [Copperbell Mines](https://ffxiv.consolegameswiki.com/wiki/Copperbell_Mines), ConsoleGamesWiki.
- Hana, [Copperbell Mines Dungeon Guide and Loot List](https://www.icy-veins.com/ffxiv/copperbell-mines-dungeon-guide), Icy Veins, 2022-04-21.
- [Copperbell Mines - Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/copperbell-mines), Thonky.
- [Copperbell Mines](https://ravensreminders.com/tldrguide/copperbell-mines/), Raven's Reminders, explicitly updated for Patch 6.1.
- [カッパーベル銅山｜初心者でも安心の攻略ガイド](https://ru-eka.com/archives/489), FF14予習室, 2022-10-04.

## Still to check in the game

- A live test must verify CFC 3 / territory 1038, the three BNpcName triggers, one-time sequence
  advances, rendered objective rows/order, exact selected-target cast visibility, wipe/recommence
  behavior, and duty completion.
