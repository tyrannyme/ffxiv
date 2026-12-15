# Containment Bay P1T6

Research date: 2026-08-09

Artifact state: schema v3, generated, unreviewed

## Stable identity and tracking

- **Duty:** Containment Bay P1T6; CFC 183; territory 576; trial/normal; level 60; minimum item
  level 220; banner image 112201.
- **Tracking:** `single-boss`, target-driven. Sophia is current `BNpcName` row **5199**. This is a
  sheet row ID, not an OID or BNpcBase ID.
- **Objective indexes:** deliberately omitted. The packet cannot establish live Duty Information
  rows, and a single target trigger is sufficient for this one-boss duty.

## Prioritized claims

| Mechanic           | Tell                                                     | Player action                          | Consequence                                                          | Evidence                                  | Confidence |
| ------------------ | -------------------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------- | ---------- |
| Quasar             | Orange/blue meteor tethers on the scales during its cast | Go to the lighter side before the tilt | The platform slides toward the heavy scale and can carry players off | Gameranbu, Final Fantasy Insider, BossMod | High       |
| Sin and Punishment | Black/white circles on the party                         | Pair black with white; separate pairs  | Failing the pair check applies damaging debuffs                      | Gameranbu, BossMod                        | High       |
| Light Dew          | The daughter appears at an arena edge                    | Leave her broad straight beam lane     | Can overlap scale movement                                           | Gameranbu, Final Fantasy Insider, BossMod | Medium     |
| Demiurges          | Cloudy Heavens, then three adds                          | Healer → lancer → paladin              | The healer heals/confuses; lancer leaves ice                         | Final Fantasy Insider, BossMod            | Medium     |

## Strict useful-visible cast audit

The authoring packet has no CFC-specific action list. Local current BossMod code is an **Unreal**
module, so it corroborates the mechanic implementation but does not substitute for normal-mode
identity or geometry. The local English Action sheet identifies action **32161** as `Quasar`;
BossMod models it as a 3.0-second boss cast. Gameranbu explicitly identifies Quasar's cast and the
tether count as the player's tilt cue. It is the sole published cast bar.

| Exact English ability |                                         Action ID | Decision                                                                                           |
| --------------------- | ------------------------------------------------: | -------------------------------------------------------------------------------------------------- |
| Quasar                |                                             32161 | Included: corroborated, player-visible reaction cue for the lead mechanic.                         |
| Light Dew             |              32185 / 32186 in current Unreal code | Omitted: the daughter appearing, rather than a confirmed normal-mode cast UI, is the reaction cue. |
| Sin and Punishment    | No reliable normal-mode cast identity established | Omitted: the party markers are the cue.                                                            |
| Cloudy Heavens        |                      32184 in current Unreal code | Omitted: it is a transition cue, not needed to react to the add priority card.                     |

No action ID is used for tracking. No cast bar is inferred from an action ID alone.

## Deliberate omissions and checks left

- Routine cone/donut AOEs, raidwide damage, and tank damage are omitted to keep the normal-trial
  guide focused on Sophia's distinctive failures.
- No arena visual is included: neither north/player entry nor exact safe coordinates for the tilt
  and daughter-beam overlap are verified for this normal duty.
- A live test must confirm the target event advances once, Quasar's normal-mode cast-bar
  presentation, all four published reactions in a synced run, and whether the add phase commonly
  appears with current roulette damage. Do not add objectives, phase triggers, or geometry without
  that evidence.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 183 --format md`; local revisions: ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`,
  BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Gameranbu's Sophia Normal guide](https://gameranbu.jp/ff14/e0cfb9fa73ca0c785966), retrieved
  2026-08-09, supports Quasar, pairs, and the daughter beam.
- [Final Fantasy Insider's Warring Triad guide](https://finalfaninsider.com/game-guides/warring-triad-guide/),
  retrieved 2026-08-09, independently supports Quasar's meteor weights and the add priorities.
- Local [BossMod Sophia Unreal implementation](https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Unreal/Un3Sophia)
  corroborates the current action names/cast timing and reaction ordering. It is not treated as
  normal-mode-only evidence.
