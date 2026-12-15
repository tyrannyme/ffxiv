# Recollection (Extreme)

## Stable identity

- **Duty:** Recollection (Extreme), CFC 1031; Dawntrail Extreme trial; level 100; minimum item level 730; territory 1271; banner 112596.
- **Target:** Zelenia — BNpcName 13861. This is the Extreme CFC, not normal-mode Recollection (CFC 1030, territory 1270).
- **Tracking:** `phased-single-boss`. The stable target signal is Zelenia (BNpcName 13861). The phase signals are `Blessed Barricade` (AID 43189) for the Roseblood Drop phase and `Roseblood Bloom` (AID 43193) for the bloom sequence. No Duty Information objective indexes were verified.

## Prioritized claims

| Claim / tell                                                                                                                                   | Player action                                                                                                              | Evidence / confidence                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Roseblood Bloom** divides the arena into inner and outer rose tiles; a mechanic touching a rose tile propagates through adjacent rose tiles. | Use the assigned safe tile, plan rosebud/stack/tower placement before resolving, and never cross the central bleed puddle. | Icy Veins + Hector guide; BossMod tile propagation; high / corroborated.                                      |
| **Shock** gives four circle and four donut countdowns, then four intercardinal towers appear.                                                  | Separate the first markers, avoid a second pulsing puddle hit, then meet the three-player minimum in a tower.              | Icy Veins + Hector guide; BossMod `Shock` and `P1Explosion`; high / corroborated.                             |
| **Blessed Barricade** begins four Roseblood Drop adds; shades tether players and paired towers spawn.                                          | Kill adds, point tethered shade cleaves outward, and leave tethered players out of towers.                                 | Icy Veins + Hector guide; BossMod `AddsExplosion` / `SpearpointBait`; high / corroborated.                    |
| **Escelons' Fall** displays close/far Witch Hunt order then repeats conal hits.                                                                | Assigned nearest/farthest four bait each wave and rotate after a hit.                                                      | Icy Veins + Hector guide; BossMod reads the Witch Hunt order and physical vulnerability; high / corroborated. |

The guide surface intentionally does **not** prescribe Bloom 3–6 tile assignments. Those differ with party marker conventions and need player-reviewed, static-compatible presentation rather than an invented universal position.

## Cast audit

| Cast bar                                        |                                 AID(s) | Publish? | Basis                                                                                                                               |
| ----------------------------------------------- | -------------------------------------: | -------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Roseblood Bloom / 2nd–6th Bloom                 |                     43193, 43540–43544 | Yes      | Named bloom casts and player-facing arena change are corroborated by Icy Veins and Hector; names verified in Action data / BossMod. |
| Shock                                           |                                  43169 | Yes      | Both guides name the cast and immediate markers; Action data and BossMod confirm the 3-second cast.                                 |
| Blessed Barricade                               |                                  43189 | Yes      | Both guides identify it as the adds transition; Action data and BossMod confirm the 3-second cast.                                  |
| Escelons' Fall                                  |                                  43181 | Yes      | Both guides describe the close/far tell; BossMod confirms the long visual cast and ordered conal sequence.                          |
| Tower, cone, and propagation resolution actions | 43226, 43183, 43068, 43187–43188, etc. | No       | These are helper or follow-up actions; do not imply that they produce a useful boss cast bar.                                       |

## Geometry and conflicts

- No arena diagram is included. Although local BossMod fixes the arena center at `(100, 100)` and a 16-unit circular boundary, it does not establish a player-safe north / boss-facing orientation for every Bloom tile pattern.
- The two practitioner sources agree on the Roseblood propagation rule, intro body checks, and adds role split. They teach concrete Bloom 3–6 positions, but strategies rely on pre-agreed clocks, waymarks, color partners, and support/DPS side conventions. Those placements remain deliberately outside this guide.

## Sources

1. [Icy Veins — Recollection (Extreme) Trial Guide](https://www.icy-veins.com/ffxiv/recollection-extreme-trial-guide), Lyra, updated 2025-03-30; retrieved 2026-08-09.
2. [Hector Lectures — Recollection Extreme Guide](https://www.youtube.com/watch?v=AFaiOZK78tM), Hector Hectorson, published 2025-03-26; retrieved 2026-08-09.
3. Local BossMod snapshot `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `BossMod/Modules/Dawntrail/Extreme/Ex4Zelenia/`; used to verify encounter timing, geometry, action roles, and phase order.
4. Local `ffxiv-datamining` snapshot `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, `ContentFinderCondition`, `BNpcName`, and `Action` sheets; used to verify CFC, name, and action identities.

## Still to check in the game

- Confirm Zelenia target acquisition and that the exact BNpcName signal is stable in territory 1271.
- Confirm the three selected phase triggers advance once in a live synced pull, including after the boss untargetable/add transition.
- Confirm the cast bars are visible and localized exactly as listed in English client UI; helper casts are intentionally not used as cast-bar cues.
- Review whether a player-reviewed static assignment card for Bloom 3–6 is worth adding without making Duty Finder guidance assume one marker layout.
