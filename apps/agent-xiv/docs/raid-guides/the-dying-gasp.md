# The Dying Gasp

Researched 2026-08-09 for a sparse, unreviewed normal-mode guide.

## Stable identity and tracking

- Content Finder Condition 687: **the Dying Gasp**; territory 847 (`n4fc`); normal trial; level 80; minimum item level 410; banner image 112362. Local source: `ContentFinderCondition.csv` row 687.
- Target identity: `BNpcName` 8352, **Hades**. Local source: `BNpcName.csv` row 8352. Do not substitute any OID or BNpcBase identity.
- Tracking: `single-boss`; enter on the verified Hades target/name ID. There are no verified Duty Information objective rows, phase-transition action IDs, or CFC 687 BossMod module. The guide therefore intentionally does not use phase triggers or `castActionIds`.
- No arena visual: the available sources establish safe regions but not a verified normalized coordinate frame, north/boss-facing edge, or all orientations.

## Prioritized evidence matrix

| Priority  | Tell                                             | Player action                                | Consequence                                                | Evidence                                      | Confidence |
| --------- | ------------------------------------------------ | -------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------- | ---------- |
| Lead      | Doom on all players; five bright floor circles   | Cover every circle                           | Unremoved Doom kills the party                             | Console Games Wiki, Thonky, Raven's Reminders | High       |
| Support   | Two players trapped in Aetherial Gaols           | Kill both before Chorus of the Lost          | Trapped players are executed                               | Console Games Wiki, Thonky                    | High       |
| Support   | Hades raises and extends one arm                 | Move behind that arm                         | The sweep hits the rest of the platform                    | Console Games Wiki, Thonky, Raven's Reminders | High       |
| Support   | Dark face orb / both arms preparing side strikes | Flank for Shadowstream; center for Purgation | The wrong lane is hit                                      | Console Games Wiki, Thonky, Twinfinite        | High       |
| Reference | Walls with sharp sides / arrows                  | Use a wall's blunt side                      | Sharp sides fire line attacks                              | Thonky, Twinfinite, Raven's Reminders         | High       |
| Reference | Party chains and active-time prompt              | Fill the gauge, then burn                    | The final section is persistent damage into Black Cauldron | Thonky, Twinfinite                            | High       |

## Cast audit

Every included named cast has a `castBar` with exact English name and cited corroboration:

| Card                   | Exact cast cue                            | Evidence                                      |
| ---------------------- | ----------------------------------------- | --------------------------------------------- |
| Captivity              | `Captivity` → `Chorus of the Lost`        | Console Games Wiki; Thonky                    |
| Arm sweep              | `Echoes of the Lost`                      | Console Games Wiki; Thonky; Raven's Reminders |
| Lane pair              | `Shadowstream` / `Polydegmon's Purgation` | Console Games Wiki; Thonky; Twinfinite        |
| Wall                   | `Bad Faith`                               | Thonky; Twinfinite; Raven's Reminders         |
| Active-time/final burn | `Life in Captivity` → `Black Cauldron`    | Thonky; Twinfinite                            |

The Doom-circle lead remains cast-bar-free: the useful reaction cue is the Doom debuff plus floor circles; available sources do not establish a player-useful named cast for it. No action IDs are emitted because the local action sheet contains duplicate same-name rows and the duty packet found no encounter module to identify the live cast safely.

## Sources

1. Console Games Wiki, [The Dying Gasp](https://ffxiv.consolegameswiki.com/wiki/The_Dying_Gasp), retrieved 2026-08-09.
2. Thonky, [The Dying Gasp — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-dying-gasp), retrieved 2026-08-09.
3. Raven's Reminders, [Dying Gasp, The](https://ravensreminders.com/tldrguide/dying-gasp-the/), retrieved 2026-08-09.
4. Twinfinite, [FFXIV Shadowbringers: The Dying Gasp Trial Guide](https://twinfinite.net/guides/ffxiv-shadowbringers-the-dying-gasp-trial-guide-spoiler-free/), published 2019-07-08, retrieved 2026-08-09.
5. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `TerritoryType.csv`, `BNpcName.csv`, and `Action.csv`.

## Still to check in the game

- Verify the live target transition, target display name, and whether only BNpcName 8352 is present throughout the entire encounter.
- Verify that each published cast name is visible on the English cast bar in normal mode; the practitioner sources establish a usable named cue but local encounter code is absent.
- Verify Doom-circle timing and whether more than one player on a circle is accepted in the current client.
- Verify the final active-time failure behavior and the point at which Black Cauldron becomes relevant under current sync values.
