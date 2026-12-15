# Castrum Fluminis

**Scope:** Current normal-mode CFC 537 only, not The Minstrel's Ballad: Tsukuyomi's Pain.
**Researched:** 2026-08-09

## Stable identity

| Field                    | Evidence                           | Value                                         |
| ------------------------ | ---------------------------------- | --------------------------------------------- |
| Content Finder Condition | local `ContentFinderCondition.csv` | 537 — Castrum Fluminis                        |
| Territory                | local `TerritoryType.csv`          | 778                                           |
| Content                  | local CFC row / Console Games Wiki | normal level 70, iLvl 335, eight-player trial |
| Banner                   | local CFC row                      | 112291                                        |
| Boss tracking identity   | local `BNpcName.csv`               | Tsukuyomi — 7225                              |

Tsukuyomi is one encounter with a distinct Specter/Suffering intermission, so the artifact uses
`phased-single-boss`. The first target trigger is the verified Tsukuyomi BNpcName. The two
Nightbloom casts (`Action` 11207 then 11246) are ordered phase signals; confirm them against a
live bridge capture before treating them as fully stable tracking identities.

## Prioritized claims

| Claim and cue                                       | Player action                                         | Consequence                                      | Evidence                                                  | Confidence |
| --------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------- | ---------- |
| Zashiki-asobi; center fan then edge fans            | Wait by a late edge fan; enter center after its blast | Heavy AoE / vulnerability                        | Console Games Wiki, Thonky, `Action` 11205 (4.0s)         | High       |
| Midnight Haze; tethered cloud pair                  | Damage both and kill before they meet / To Ashes      | Arena-wide damage and Damage Down                | Console Games Wiki, Thonky, `Action` 11201 / 11204        | High       |
| Nightbloom begins the Specter phase                 | Kill all Specters quickly                             | Suffering reaches 100% = wipe; end damage scales | Console Games Wiki, Thonky, `Action` 11207 (6.0s)         | High       |
| Selenomancy; light/dark halves and moon stack ticks | Cross before five stacks; remain for next tick        | Doom and bleed at five stacks                    | Console Games Wiki, Thonky, `Action` 11213 (4.0s)         | High       |
| Lunacy stack marker                                 | Stack through the full multi-hit sequence             | Split damage / repeated hits                     | Console Games Wiki, Thonky, `Action` 11228 (5.0s)         | High       |
| Dark Blade / Bright Blade sword telegraph           | Leave the cleaving side                               | More-than-half arena cleave                      | Console Games Wiki, Thonky, `Action` 11226 / 11227 (5.0s) | High       |

## Cast audit

The Action sheet verifies a positive cast duration for all cards that use `castBar`: Zashiki-asobi
(11205), Midnight Haze (11201), Nightbloom (11207), Selenomancy (11213), Lunacy (11228), Dark Blade
(11226), and Bright Blade (11227). The two independent practitioner guides make each an actionable,
visible reaction cue. `To Ashes` is a sequential follow-up rather than the card's primary cue.

Omitted despite being real mechanics: unmarked frontal cones, routine raidwides, the line stack, and
Lunar Halo. They are lower priority for a sparse normal-mode guide; the exact safe positioning for
overlapping Moonlight donuts was not independently verified.

## Sources

1. Console Games Wiki, [Castrum Fluminis](https://ffxiv.consolegameswiki.com/wiki/Castrum_Fluminis), oldid 1435558, retrieved 2026-08-09.
2. Thonky, [Castrum Fluminis — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/castrum-fluminis), retrieved 2026-08-09.
3. Local snapshot of [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining/tree/master/csv/en), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `TerritoryType.csv`, `BNpcName.csv`, `Action.csv`.

## Still to check in the game

1. Capture normal-mode Action IDs for both Nightbloom transition casts and confirm their ordered
   watcher behavior; do not assume the two local IDs are equivalent across client revisions.
2. Confirm the first observed target reports BNpcName 7225 and that no Duty Information objective
   row should be mapped for the trial.
3. Confirm every named cast is visible in the current normal-mode player cast bar, especially
   Midnight Haze and the Dark/Bright Blade pair.
4. Verify Lunar Halo overlap geometry if it is added later. No arena visual is published: north,
   entry edge, and all hazard orientation are unverified.
