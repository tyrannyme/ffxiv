# Eden's Gate: Sepulture

Researched 2026-08-09 for a sparse, unreviewed normal-mode guide. This note excludes Eden's Gate: Sepulture (Savage).

## Stable identity and tracking

- Content Finder Condition 689: **Eden's Gate: Sepulture**; territory 852; normal raid; level 80; minimum item level 425; banner image 112356. Local source: `ContentFinderCondition.csv` row 689.
- The duty packet found no exact `BNpcName` candidate or matching BossMod CFC module. Tracking consequently uses the defensive target name **Titan** only; no name ID, action ID, objective index, or phase trigger is emitted.
- Tracking: `single-boss`. No arena visual: the sources confirm tile mechanics but not a stable normalized coordinate frame, north/boss-facing edge, or orientation for every hazard.

## Prioritized evidence matrix

| Priority  | Tell                                            | Player action                                      | Consequence                                                                    | Evidence                                  | Confidence |
| --------- | ----------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------- | ---------- |
| Lead      | One tile pulses orange, then nearby tiles light | Let the first explode; step onto it                | The explosion wave expands across the tiled platform                           | Console Games Wiki, Game8, Eorzean Tavern | High       |
| Support   | One boulder remains after two land              | Put it between Titan and you                       | Seismic Wave is lethal in the open                                             | Game8, Eorzean Tavern                     | High       |
| Support   | Titan jumps to a marked landing point           | Move close or prevent knockback                    | The landing can throw players off                                              | Game8, Eorzean Tavern                     | High       |
| Support   | Titan's fists enlarge                           | Front first, then sides                            | The safe region reverses in the follow-up                                      | Game8, Eorzean Tavern                     | High       |
| Support   | Titan changes into wheels                       | Stay beside charges; enter hitbox after final dash | Charges and knockback kill at the platform edge; the final donut hits at range | Console Games Wiki, Game8, Eorzean Tavern | High       |
| Reference | Main tank receives a heavy stomp                | Mitigate and do not share                          | Stonecrusher is a small AoE tankbuster                                         | Console Games Wiki, Game8, Eorzean Tavern | High       |
| Reference | Bomb pattern lands; one bomb may grow           | Use cleared space and avoid the large bomb         | Bombs explode in drop order                                                    | Console Games Wiki, Game8, Eorzean Tavern | High       |

## Cast audit

No `castBar` fields are published. Local `Action.csv` contains same-name action variants for this encounter (including Evil Earth, Seismic Wave, Stonecrusher, Massive Landslide, Fault Zone, and Magnitude 5.0), while the duty packet provides neither a live encounter module nor an unambiguous action mapping. The practitioner sources describe the mechanics but do not independently verify that an exact English cast bar is the useful reaction cue. Each card therefore uses its visible animation, tile, boulder, or landing tell instead. No `castActionIds` are emitted.

## Sources

1. Console Games Wiki, [Eden's Gate: Sepulture](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Sepulture), retrieved 2026-08-09.
2. Game8, [E4 Raid Guide (Normal)](https://game8.co/games/Final-Fantasy-XIV/archives/468583), updated 2024-08-27, retrieved 2026-08-09.
3. Eorzean Tavern, [E4N Titan Raid Guide – Eden's Gate: Sepulture](https://eorzeantavern.com/e4n-titan/), retrieved 2026-08-09.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`.

## Still to check in the game

- Verify the target's exact live `BNpcName` row and whether the display name `Titan` is stable across the entire fight.
- Verify the absence or usefulness of English cast bars for every published mechanic before adding any `castBar` or action ID.
- Verify the exact player-facing landing tell and knockback timing for Geocrush under current client visuals.
- Verify the Wheels follow-up sequence and the safe timing to enter Titan's hitbox for Magnitude 5.0.
