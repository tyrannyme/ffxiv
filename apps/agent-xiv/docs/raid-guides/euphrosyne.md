# Euphrosyne

## Stable identity

- CFC 911 — Euphrosyne; territory 1118; normal alliance raid; level 90; minimum item level 595; banner image 112505.
- Tracking mode: `sequence`. Duty Information objective indexes were not verified, so each section advances by its boss target instead.
- Verified local `BNpcName` IDs: Nophica 12065; Althyk & Nymeia 12244; Halone 12064; Menphina 12063. The pair's target-name fallback uses both in-world names; only the combined BNpcName row was available in the packet.

## Prioritized claims

| Encounter       | Tell / cast                                    | Player action                                                          | Consequence                                                              | Evidence                                                |
| --------------- | ---------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------- |
| Nophica         | Matron's Breath: closing circle/triangle rings | Match the next closing ring's shape at its tower.                      | Wrong tower is a lethal avoidable hit.                                   | Console Games Wiki, GameSpot, BossMod 31775             |
| Nophica         | Floral Haze during The Giving Land             | Pre-position the forced-march destination.                             | Marching into the wrong flower/grass band causes avoidable damage/death. | Console Games Wiki, GameSpot, BossMod 32235/32792/32794 |
| Althyk & Nymeia | Hydrostasis numbered puddles                   | Aim each push at the next puddle; apply Time and Tide's changed order. | A bad push can throw players off.                                        | Console Games Wiki, GameSpot, BossMod 31290/31289       |
| Althyk & Nymeia | Inexorable Pull after Axioma                   | Stand in a dark streak.                                                | Outside the streaks, the roomwide pull launches players.                 | Console Games Wiki, BossMod 31298                       |
| Halone          | Doom Spear: three alliance towers              | Stack with the matching alliance marker, one alliance per tower.       | An undermanned tower creates a large shared failure.                     | Console Games Wiki, GameSpot, BossMod 32941             |
| Halone          | Add phase / Fury's Aegis                       | Kill all Glacial Spears, then heal the multi-hit raidwide.             | This is the phase's damage check.                                        | Console Games Wiki, BossMod 32110                       |
| Menphina        | Selenain Mysteria: pillars and Lover's Power   | Kill all four Ceremonial Pillars.                                      | Lover's Power reaching 100 wipes the alliance.                           | Console Games Wiki, GameSpot, BossMod 31420             |
| Menphina        | Mounted Midnight Frost + raised claw           | Take the quarter missed by both cleaves.                               | Overlap leaves a single safe quarter.                                    | Console Games Wiki, GameSpot, BossMod 31703–31706       |

## Cast audit

- `Matron's Breath` (31775), `Floral Haze` (32235), `The Giving Land` (32792/32794), `Hydrostasis` (31290), `Time and Tide` (31289), `Inexorable Pull` (31298), `Petrai` (31304), `Doom Spear` (32941), `Lochos` (32090), `Selenain Mysteria` (31420), `Midnight Frost` (31691/31692 and mounted variants), `Winter Solstice` (31725), and `Winter Halo` have timed boss casts in the local BossMod action table.
- Cast bars are published only where the named cast is also a useful reaction cue confirmed by practitioner sources. `Fury's Aegis` is not presented as a cast-bar card: the useful cue is the targetable Glacial Spear phase, and the local code marks its timing uncertain.
- No arena visual: safe locations depend on live numbered order, selected shapes, and overlapping lane/cleave tells; cardinal orientation was not independently verified.

## Sources

1. [Console Games Wiki — Euphrosyne](https://ffxiv.consolegameswiki.com/wiki/Euphrosyne), retrieved 2026-08-09. Current mechanic explanations, including the add-phase wipe condition.
2. [GameSpot — Euphrosyne guide](https://www.gamespot.com/articles/final-fantasy-xiv-6-3-alliance-raid-guide-how-to-unlock-and-beat-euphrosyne/1100-6510502/), retrieved 2026-08-09. Independent player-facing tell and geometry descriptions.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC, territory, banner, and BNpcName rows.
4. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `Modules/Endwalker/Alliance/A21Nophica` through `A24Menphina`: action IDs, cast durations, and sequence/shape implementation.

## Conflicts and checks left

- GameSpot's Doom Spear paragraph says both Alliance A and C go west; this is evidently a directional typo. The guide deliberately uses the unambiguous alliance-specific markers and avoids fixed cardinal assignments.
- Confirm with live Agent Bridge that CFC 911 reports the exact combined `Althyk & Nymeia` BNpcName row for target tracking; retain name fallbacks either way.
- Confirm Matron's Breath tower failure severity and any current patch behavior, the specific Time and Tide Hydrostasis ordering, and whether the Selenain pillar damage check remains lethal at minimum item level.
