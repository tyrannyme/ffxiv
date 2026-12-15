# The Akh Afah Amphitheatre (Extreme)

**Scope:** unreviewed guide for exactly CFC 80, _The Akh Afah Amphitheatre (Extreme)_. It does not apply to CFC 79 (_Hard_) or Shiva (Unreal). Researched 2026-08-09.

## Stable identity

| Field                            | Value                           | Evidence                                              |
| -------------------------------- | ------------------------------- | ----------------------------------------------------- |
| Content Finder Condition         | 80                              | local `ContentFinderCondition.csv`                    |
| Territory                        | 378                             | local CFC row; packet                                 |
| Type / difficulty / level / iLvl | trial / extreme / 50 / 95       | local CFC row; CGWiki                                 |
| Banner image                     | 112074                          | local CFC row; packet                                 |
| Encounter identity               | Shiva: `BNpcName` 2994 and 9353 | packet; local `BNpcName.csv`                          |
| Tracking                         | `single-boss`                   | one targetable encounter; no verified live objectives |

The packet was generated with `pnpm guides:packet -- --cfc 80 --format md`. It found no BossMod CFC module and no Action rows tied directly to the CFC, so it is used for identity only. Action IDs below are independently resolved from the local `Action` sheet.

## Prioritized evidence matrix

| Claim / tell                                                                                                               | Reaction                                                                                                                         | Consequence                                                                         | Evidence / confidence                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Shiva visibly changes Sword, Staff, and later Bow; Sword and Staff autos put opposite resistance-down effects on the tank. | Assign tanks per Sword/Staff or swap on every change.                                                                            | Tank becomes vulnerable when Shiva uses the opposite form.                          | CGWiki, AkhMorning, FFXIV Info; high corroborated.   |
| Sword opens with shared frontal Icebrand, followed by a casted Glacier Bash that stuns targets hit.                        | Tank briefly turns Icebrand to the group to share it, then faces Shiva out and runs through during Glacier Bash.                 | Unshared Icebrand kills the tank; Glacier Bash damages/stuns the bait.              | CGWiki, AkhMorning, FFXIV Info; high corroborated.   |
| Staff opens with Hailstorm markers.                                                                                        | Spread before circles resolve, including when paired with Icicle Impact.                                                         | Overlap is lethal/costly to multiple players.                                       | CGWiki, AkhMorning, FFXIV Info; high corroborated.   |
| Four Ice Soldiers spawn in a timed add phase; remaining adds at Diamond Dust wipe.                                         | Group and kill all four before the transition; heal after successful Diamond Dust.                                               | Wipe.                                                                               | CGWiki, AkhMorning, FFXIV Info; high corroborated.   |
| Bow opens Glass Dance (safe directly behind), then marks one player for Avalanche knockback.                               | Get behind; marked player aims knockback away from a wall and party clears their line.                                           | Glass Dance is fatal; wall contact becomes an Ice Boulder.                          | CGWiki, AkhMorning, FFXIV Info; high corroborated.   |
| Permafrost applies Thin Ice; moving slides the player into walls.                                                          | Stop moving until Thin Ice expires; destroy a frozen ally's Ice Boulder.                                                         | Wall freeze often converts into death/failed mechanics.                             | CGWiki, AkhMorning, FFXIV Info; high corroborated.   |
| Icicle Impact has two cardinal/intercardinal waves before Sword/Staff and a nine-circle sequence before Bow.               | Use the opposite set after the first wave; for Bow sequence, start beside first outer circle then enter center after its impact. | Incorrect sequencing is high damage/death; exact party markers are strat-dependent. | FFXIV Info, AkhMorning, CGWiki; medium corroborated. |

## Cast audit

The local `Action.csv` verifies these exact action rows and cast values; this alone does **not** establish cast-bar display.

| Action        |   ID | `Cast100ms` | Card decision                                                                                                     |
| ------------- | ---: | ----------: | ----------------------------------------------------------------------------------------------------------------- |
| Icebrand      | 2454 |           0 | Plain-text stance/visual cue; no cast bar.                                                                        |
| Hailstorm     | 2455 |          30 | `castBar` included: FFXIV Info and AkhMorning explicitly place Hailstorm after Staff stance; a useful spread cue. |
| Glacier Bash  | 2465 |          30 | `castBar` included: sources explicitly direct the tank to move through Shiva during its cast.                     |
| Permafrost    | 2457 |          10 | No `castBar`: the reaction cue is frozen floor + Thin Ice, not a safely verified visible cast.                    |
| Glass Dance   | 3039 |           0 | No `castBar`; reaction cue is Bow draw/position behind.                                                           |
| Avalanche     | 3040 |           0 | No `castBar`; reaction cue is target's blue arrow.                                                                |
| Icicle Impact | 2462 |           0 | No `castBar`; reaction cue is ground-circle order.                                                                |

## Sources

1. [Console Games Wiki — The Akh Afah Amphitheatre (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Akh_Afah_Amphitheatre_(Extreme)>), oldid 1439229, retrieved 2026-08-09. Current duty identity and core stance/add/Thin Ice mechanics.
2. [AkhMorning — Shiva (Unreal)](https://www.akhmorning.com/raids/shiva-unreal/), retrieved 2026-08-09. It explicitly states Unreal is mechanically unchanged from the original Extreme, then documents stance responses, add wipe, bow, and Permafrost.
3. [FFXIV Info — Shiva (Extreme) Trial](https://www.ffxivinfo.com/trials/shiva-extreme), retrieved 2026-08-09. Independent stance actions, Icicle sequencing, add timing, and bow knockback handling.
4. Local [`ffxiv-datamining`](https://github.com/xivapi/ffxiv-datamining), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Conflicts and checks left

- Some older sources describe a one-tank composition; this guide follows the safer two-tank stance assignment endorsed by current practitioner references because it directly addresses resistance-down autos.
- “Phase 2” versus “Phase 3” labels differ by source. The guide intentionally uses reaction cues, not percentage names.
- No live Agent Bridge test: confirm which Shiva `BNpcName` (2994 or 9353) appears at engagement and that target tracking advances once.
- No verified Duty Information objective rows; no `objectiveIndex` is authored.
- No arena visual: north/boss-facing convention and wall-safe geometry were not live-video verified.
- Verify in-game whether the listed Action variants are the exact emitted IDs; names and timing are corroborated, while the packet had no CFC-specific action map.
