# Alexander - The Arm of the Father

## Stable identity

- CFC 114; territory 444; level 60 normal raid; minimum item level 170; banner image 112097.
- The packet's local game-data revisions: `ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`, and BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- Tracking is `single-boss`: Living Liquid BNpcName row IDs 3765 and 9211. No Duty Information objective index was published because the packet cannot establish it.

## Prioritized, reaction-first claims

| Priority | Tell                                             | Action                                            | Consequence                                                         | Evidence                                                                       | Confidence |
| -------- | ------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------- |
| Lead     | Gear/Piston Lubricants leave the central tornado | Kill before the rim; stun Piston `Mucilage`       | Reaching the edge inflicts heavy raid damage; Piston accelerates    | ConsoleGamesWiki, Lodestone guide, local Action data (`Mucilage` 3873)         | High       |
| High     | Orange tether                                    | Tank intercepts, then separates                   | Expiry is a hard local hit that can kill non-tanks                  | ConsoleGamesWiki, Lodestone guide                                              | High       |
| High     | Red plus / blue minus icons                      | Opposites separate; matching signs meet centrally | Collision gives damage/Atrophy; bad forced movement reaches hazards | ConsoleGamesWiki, Lodestone guide                                              | High       |
| High     | Giant-hand Wash Away                             | Center or use knockback immunity                  | Random, nearly platform-wide knockback reaches electric edge        | ConsoleGamesWiki; local Action data (`Wash Away` 3847, 3.0 s)                  | High       |
| High     | Split hand / Liquid Limb                         | OT takes clone; both face away                    | Cleaves apply Blunt Resistance Down through the party               | ConsoleGamesWiki, Lodestone guide                                              | High       |
| Support  | Narrow cone telegraphs                           | Sidestep, preserve space from rim                 | Cone knockback can send players into the edge                       | ConsoleGamesWiki, Gamer Escape; local Action data (`Protean Wave` 3829, 3.0 s) | High       |

The normal-mode sources agree on the important actions. Savage/Ultimate material was deliberately excluded: its Living Liquid versions have different mechanics and action identities.

## Cast audit and geometry

- Timed local Action rows exist for Protean Wave (3829), Wash Away (3847), Ferrofluid (3858), and Mucilage (3873), but action timing alone does not prove a visible, useful cast-bar cue. No `castBar` was emitted.
- No arena visual: absolute orientation and entry frame were not verified. The guide uses only relative, player-safe positioning.

## Sources

- [Console Games Wiki — Alexander - The Arm of the Father](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Father), current normal-mode strategy (retrieved 2026-08-09).
- [Gamer Escape — Alexander - The Arm of the Father](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Arm_of_the_Father), independent normal-mode phase and Protean summary (retrieved 2026-08-09).
- [Tiercel Noire — Condensed Raid Guides V: Mhach + Alexander](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/3939753/), independent normal-mode player guidance (retrieved 2026-08-09).
- Local sheets: `ContentFinderCondition.csv`, `TerritoryType.csv`, `BNpcName.csv`, and `Action.csv` in `.repos/ffxiv-datamining/csv/en/`.

## Still to check in the game

- Confirm target-name/BNpcName behavior for both Living Liquid rows in the live bridge.
- Confirm the guide enters on the intended boss rather than an unrelated lowercase fallback.
- Verify cast-bar visibility for the four timed actions before adding any `castBar` fields.
- Verify phase repeat/skip behavior and duty completion tracking in a live normal-mode clear.
