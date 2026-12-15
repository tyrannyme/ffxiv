# The Drowned City of Skalla

## Stable identity and tracking

- CFC 279: **the Drowned City of Skalla**; normal dungeon, level 70, minimum item level 300; territory 1172; banner image 112255. Local `ContentFinderCondition` data establishes these values.
- Sequence tracking has no objective indexes: the packet explicitly cannot establish live Duty Information rows. Target watches use verified `BNpcName` IDs: Kelpie 6907, the Old One 6908, and Hrodric Poisontongue 6910.
- Local BossMod module ownership and action IDs were checked at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized claims and cast audit

| Encounter   | Claim / player-visible tell                                              | Reaction                                                                    | Evidence / confidence                                                                                                           | Cast audit                                                                                       |
| ----------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Kelpie      | Cast name **Hydro Pull** or **Hydro Push** after Kelpie moves to an edge | Pull: run away; Push: run to Kelpie                                         | Console Games Wiki and Eorzean Tavern agree; BossMod verifies 9809/9810 and 7 s casts. High.                                    | Publish both names in one cast bar. Both guides identify the casts as the reaction cue.          |
| Kelpie      | Two large markers plus water-orb tethers after **Bloody Puddle**         | Spread puddles and kite tethered orbs through open space                    | Console Games Wiki, Eorzean Tavern, and Gamer Escape agree; BossMod verifies cast 9812 and orb burst 9755. High.                | Publish Bloody Puddle only; Bubble Burst is orb resolution, not the primary reaction cue.        |
| the Old One | Invulnerability, Subservients, and **Order to Detonate**                 | Immediately kill every add; use the Spriggan action in the transformed wave | Console Games Wiki and Eorzean Tavern agree; BossMod verifies cast 9819, adds, and transformation support. High.                | Publish Order to Detonate; it is a 20 s cast and the visible phase signal.                       |
| Hrodric     | System text for raised claws / tail, or centre proximity marker          | Leave the front / rear, or run to the edge                                  | Console Games Wiki and Eorzean Tavern agree; local `LogMessage` has both exact tells and BossMod verifies 9825/9827/9828. High. | **No cast bar**: these actions are explicitly uncast in practitioner guides, despite action IDs. |
| Hrodric     | Cross or circle marker                                                   | Cross: freeze; Circle: move away                                            | Console Games Wiki and Eorzean Tavern agree; BossMod verifies cross and circle marker geometry. High.                           | **No cast bar**: both resolve from icons and instant actions.                                    |
| Hrodric     | **Eye of the Fire** cast                                                 | Face away                                                                   | Console Games Wiki and Eorzean Tavern agree; BossMod verifies 9829, a 3 s cast gaze. High.                                      | Publish exact cast name.                                                                         |

## Conflicts and omissions

- Practitioner sources name the Old One's phase “Order to Detonate” and sometimes “Order to Self Destruct.” The current game action sheet and BossMod name it **Order to Detonate**, which is used in the guide.
- No arena visual: orientation, entry edge, and coordinate frame were not video-verified.
- No trash card: local route data did not establish a player-relevant crowd-control or pull trap with sufficient current corroboration.

## Sources

1. [Console Games Wiki — The Drowned City of Skalla](https://ffxiv.consolegameswiki.com/wiki/Skalla), retrieved 2026-08-09.
2. [Eorzean Tavern — The Drowned City of Skalla Dungeon Guide](https://eorzeantavern.com/the-drowned-city-of-skalla/), retrieved 2026-08-09.
3. [Gamer Escape — The Drowned City of Skalla](https://ffxiv.gamerescape.com/wiki/The_Drowned_City_of_Skalla), retrieved 2026-08-09.
4. Local `ffxiv-datamining` sheets and [BossMod Skalla modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D09DrownedCityOfSkalla), revisions recorded above.

## Still to check in the game

- Confirm target watches advance once each in the live Agent Bridge and establish objective indexes only if that data is reliable.
- Verify the current client displays all published cast bars; in particular confirm **Order to Detonate** presentation during both waves.
- Verify bloody-puddle orb pathing and the exact player action label for transformed players in a live or recorded current-client run.
