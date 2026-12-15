# The Mothercrystal

## Scope and stable identity

- Exact assignment: **The Mothercrystal**, normal trial, CFC 790; not _The Minstrel's Ballad: Hydaelyn's Call_ (CFC 791).
- Local `ContentFinderCondition` data: territory 995, level 89, trial / normal, banner image 112445.
- `BNpcName`: Hydaelyn 10453; Crystal of Light 10452. BossMod's CFC 790 module confirms Hydaelyn `NameID` 10453. BossMod OIDs were not used as sheet identities.
- Tracking: `phased-single-boss`. One boss surface with a targetable Crystal of Light intermission. Duty Information objective indexes were not verified, so none are emitted.

## Prioritized claims

| Priority | Tell                                                                   | Player action                                            | Consequence                                        | Evidence                                               | Confidence |
| -------- | ---------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------ | ---------- |
| Lead     | `Dawn Mantle` cast and red chakrams, green staff, or blue sword/shield | Chakrams in; staff out; sword diagonal                   | Untelgraphed weapon AoE clips players              | Icy Veins, Eorzean Tavern, Console Games Wiki, BossMod | High       |
| High     | Six Crystals of Light and Conviction gauge; bright central Ray         | Burn crystals; take the edge far from the Ray            | Full gauge wipes; proximity hit is heavy           | Icy Veins, Eorzean Tavern, Console Games Wiki, BossMod | High       |
| High     | Delayed stack or personal circles after weapon change                  | Resolve weapon first, then stack (earth) or spread (ice) | Early movement loses the weapon-safe spot          | Icy Veins, Eorzean Tavern, Console Games Wiki, BossMod | High       |
| High     | `Parhelion` cast and ordered chakram lanes                             | Wait beside first lane; step into it after it fires      | Later lanes cover the old position                 | Icy Veins, Eorzean Tavern, Console Games Wiki, BossMod | High       |
| High     | `Lightwave` cast, staggered edge waves, then stack marker              | Finish Echoes stacked; then use a wave-safe gap          | Leaving early splits repeated stack or hits a wave | Icy Veins, Eorzean Tavern, Console Games Wiki, BossMod | High       |

## Cast audit

| Published card           | Exact useful cast cue        |    Action ID | Evidence                                                                                                                                   |
| ------------------------ | ---------------------------- | -----------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Dawn Mantle              | `Dawn Mantle`                |        27660 | Local BossMod records a 4.9s cast; practitioner sources describe the resulting weapon read.                                                |
| Crystals of Light        | `Hydaelyn's Ray`             |        26060 | Local BossMod records a 6.0s cast and a rectangular proximity hit; practitioner sources describe the bright center line and edge response. |
| Parhelion + Subparhelion | `Parhelion` → `Subparhelion` | 26032, 27734 | Local BossMod records both casts and lane shapes; practitioner sources corroborate sequential movement.                                    |
| Lightwave + Echoes       | `Lightwave`                  |        26260 | Local BossMod records a 4.0s cast and wave hazards; practitioner sources corroborate Echoes immediately afterward.                         |

`Crystallize` is published from its delayed visible marker rather than a cast bar: the local encounter code lists its trigger as uncast and the data sheet has no English action name. `Echoes` is also an uncast follow-up, so neither is presented as a cast-bar cue.

## Geometry and conflicts

- No arena visual: source descriptions agree on relative geometry but do not establish the required coordinate frame, entry orientation, and lane placement for a normalized diagram.
- The current Console Games Wiki and Eorzean Tavern sources explicitly label the page/encounter normal; Icy Veins is an older 6.0 guide but its normal-mode sequence matches both current sources and local BossMod code.
- The sources differ only in wording for weapon colors and in phase labels. The guide keeps the visible weapon object/color as the cue and does not prescribe fixed clock positions.

## Sources

1. Local `ffxiv-datamining` sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action`.
2. Local BossMod CFC 790 module at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `.repos/BossMod/BossMod/Modules/Endwalker/Trial/T02Hydaelyn/`.
3. [Icy Veins: The Mothercrystal Full Trial Guide](https://www.icy-veins.com/ffxiv/the-mothercrystal-full-trial-guide), retrieved 2026-08-09.
4. [Eorzean Tavern: The Mothercrystal Guide](https://eorzeantavern.com/mothercrystal/), retrieved 2026-08-09.
5. [Console Games Wiki: The Mothercrystal](https://ffxiv.consolegameswiki.com/wiki/The_Mothercrystal), retrieved 2026-08-09, revision `oldid=1439382`.

## Still to check in the game

- Confirm live Raid Mode phase advancement from the Crystal of Light target and the subsequent Hydaelyn re-target; no Agent Bridge capture was available.
- Confirm localized-client cast-bar capitalization and whether `Subparhelion` is displayed as a player-visible cast in the normal encounter.
