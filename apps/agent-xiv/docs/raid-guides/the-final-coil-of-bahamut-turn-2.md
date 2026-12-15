# The Final Coil of Bahamut - Turn 2

## Stable identity and tracking

- CFC 108 is **The Final Coil of Bahamut - Turn 2**: normal raid, level 50,
  minimum item level 115, territory 194, banner image 112070. Local source:
  `ContentFinderCondition` in ffxiv-datamining revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The only verified boss target identity is **Kaliya**, `BNpcName` 3197. The
  local AutoDuty route also ends at its Kaliya boss stop.
- Tracking is `single-boss` through target name and `nameIds: [3197]`. There
  are no verified Duty Information objective indexes or phase-entry action IDs,
  so no cast or objective signal is emitted for progress tracking.

## Published, synced mechanics

| Priority | Visible tell                                             | Action                                                                        | Evidence                                                                                                                                                                    |
| -------- | -------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Kaliya becomes untargetable at centre; three Nodes spawn | Keep Nodes apart; bring Weapons and Gravity low together, then kill Electric. | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_2), [FFXIV Info](https://www.ffxivinfo.com/raids/final-coil-of-bahamut-turn2) |
| High     | Damaging field around Kaliya                             | Never cross the hitbox to dodge.                                              | Same two sources                                                                                                                                                            |
| High     | Middle blue head or outer red heads fire first           | Blue-middle is stack then spread; red-outer is spread then stack.             | Same two sources                                                                                                                                                            |
| High     | `Secondary Head` cast                                    | Off-tank Provoke during this cast for `Primary Head`.                         | Same two sources                                                                                                                                                            |
| High     | First `Nerve Cloud` after Nodes                          | Use party mitigation and heal through the critical raidwide.                  | Same two sources                                                                                                                                                            |
| High     | Two close player tethers                                 | Keep each pair close and the two pairs separated.                             | Same two sources                                                                                                                                                            |
| Support  | Successive arena-covering cones                          | Move through the open sector without crossing Kaliya.                         | Same two sources                                                                                                                                                            |

The priority is an editorial synthesis for a synced/minimum-item-level group.
The detailed mechanics agree between the two independent encounter guides. The
Console Games Wiki page was checked on 2026-08-09; FFXIV Info is historical,
so the artifact remains unreviewed until a current synced run confirms them.

## Cast and geometry audit

- `Secondary Head` is published as an exact, visible reaction cast: the off-tank
  must Provoke during its cast, and `Primary Head` is the fatal follow-up. It is
  the first `castBar`, with `Primary Head` recorded as a follow-up name.
- `Nerve Cloud` is also a published cast and a high-consequence mitigation cue,
  so it receives a `castBar`.
- No action IDs are emitted. The local CFC packet found no duty-matched action
  data or BossMod module; Action-sheet name matches alone cannot safely bind an
  ID to Kaliya.
- Barofield, head-fire order, node transition, Nerve Gas, and tethers are
  represented by their player-visible fields, heads, cones, or tethers—not an
  inferred cast bar.
- No arena visual is emitted. The packet cannot establish entry/north or
  boss-facing orientation, and the phase-three safe movement changes with the
  random tethers. No video/screenshot geometry audit was completed.

## Unsynced separation and checks left

The guide has a separate unsynced prep reference card. High unsynced damage can
skip the 60% transition and later tether combinations; the mechanic cards make
no fixed-order unsynced claim.

Still to verify live: target observation for `BNpcName` 3197; duty objective rows; exact current
English cast labels and cast-bar visibility; node merge and simultaneous-kill behavior; phase-three
tethers; boss-facing/entry orientation; single-boss tracking advance;. Confirm that the `Secondary
Head` and `Nerve Cloud` cast bars are visible in the current client before promoting this guide from
unreviewed.
