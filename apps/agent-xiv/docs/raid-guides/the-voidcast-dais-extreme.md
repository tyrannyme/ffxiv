# The Voidcast Dais (Extreme)

## Stable identity

- Content Finder Condition: **950**, _The Voidcast Dais (Extreme)_.
- Territory: **1141**; trial / extreme; level 90; minimum item level 630; banner image 112523.
- Target: **Golbez**, `BNpcName` 12365. BossMod's CFC 950 module uses `NameID = 12365`; the normal-mode guide and local data corroborate it as the `BNpcName` identity, rather than treating the BossMod OID as an ID.
- Tracking: `single-boss`, entered by Golbez name and BNpcName ID. No Duty Information objective index was found or asserted.
- Scope: synced Extreme only. No arena visual is included: the exact live coordinate frame and orientation were not verified.

## Prioritized claims and cast audit

| Card                                          | Player-visible cue and command                                                                                                                                           | Evidence / confidence                                                                                                                                                                                                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead — Azdaja's Shadow → Phases of the Shadow | Read the circling dragon: wide rings = donut then spreads; small ring/orbs = point-blank then healer stacks. Retain that result for the subsequent Phases of the Shadow. | Icy Veins and community wiki describe both variants and deferred resolution; BossMod maps the two eight-second casts and the following Shadow sequence. Corroborated / high. `Azdaja's Shadow` and `Phases of the Shadow` are publishable cast-bar cues.                                     |
| Gale Sphere                                   | Record the edge-shadow order and move through the open row/column for each line; Arctic Assault can constrain the second dodge.                                          | Icy Veins and community wiki describe the ordered edge lines; BossMod verifies four ordered line-AOE casts. Corroborated / high. `Gale Sphere` is a publishable cast-bar cue.                                                                                                                |
| Flames of Eventide                            | Tanks swap after the second of three line cleaves; everyone clears the line.                                                                                             | Icy Veins and community wiki describe three hits and the swap; BossMod verifies stack tracking and the lethal third stack. Corroborated / high. **No castBar:** the actual Flames line ability has no cast in local encounter code; Azdaja's Shadow is already represented by the lead card. |
| Void Stardust                                 | Stand beside the first blast but outside its path, then move into its cleared spot.                                                                                      | Icy Veins and community wiki describe the trailing edge AoEs; BossMod verifies first and follow-up Stardust casts. Corroborated / high. `Void Stardust` is a publishable cast-bar cue.                                                                                                       |
| Void Meteor                                   | Both tanks mitigate and separate from each other and the party through the repeated hits.                                                                                | Icy Veins and community wiki describe the five-hit double tankbuster; BossMod verifies a five-second cast followed by repeated target hits. Corroborated / high. `Void Meteor` is a publishable cast-bar cue.                                                                                |

## Deliberate omissions

- Double Meteor is high consequence but its knockback, tower, flare, and bait resolution depends on a pre-agreed positioning system. It is omitted rather than publishing unverified coordinate geometry.
- Eventide Fall/Triad and the later overlaps are omitted from this sparse pass: they are source-supported, but require party-assignment conventions not yet encoded as a stable player reaction card.
- Binding Cold and Black Fang are mitigated raidwides; they are not included in the primary surface.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 950 --format md` (2026-08-09); local game data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` and BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [Icy Veins — The Voidcast Dais Extreme Trial Guide](https://www.icy-veins.com/ffxiv/the-voidcast-dais-extreme-trial-guide), Lyra, updated 2023-05-25; retrieved 2026-08-09.
3. [FFXIV Console Games Wiki — The Voidcast Dais (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Voidcast_Dais_(Extreme)>); retrieved 2026-08-09.
4. [Lodestone — The Voidcast Dais (Extreme)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ea1daa24090/); retrieved 2026-08-09. Confirms official duty name, level, role composition, and item level 630.
5. Local [BossMod Ex6Golbez module](https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex6Golbez), revision above. It verifies cast/action sequencing and shapes but is not the editorial source of priority.

## Still to check in the game

- Confirm target acquisition and completion behavior against Agent Bridge in a synced CFC 950 instance.
- Confirm the exact cast-bar display names for published cues in the current client, particularly the apostrophe in `Azdaja's Shadow`.
- If expanding the guide, verify a party-finder-neutral Double Meteor geometry before adding a visual or coordinate-specific command.
