# The Jade Stoa (Extreme)

## Stable identity and boundary

- Content Finder Condition `291`: **The Jade Stoa (Extreme)**; Stormblood trial/extreme; level 70; minimum item level 340; territory `758`; banner image `112274`.
- The encounter target is **Byakko**, `BNpcName` row `7092`. Hakutei is `BNpcName` `7093`, but it is temporary mechanic state rather than a second tracking surface.
- Tracking is `single-boss`, using Byakko's verified name and name ID. The packet has no objective index, BossMod CFC module, or phase-safe action identity; none are asserted.
- This is **CFC 291 Extreme**, not normal CFC `290` (_The Jade Stoa_). The synced guide deliberately includes Extreme-only double State of Shock handling, Gale Force overlap, and the stricter add check. An unrestricted/unsynced group can bypass intended thresholds; this guide is for level-synced execution.

## Prioritized claims

| Priority | Tell | Player action | Consequence | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| Lead | Byakko grabs a tank; distant stack marker | Split the two soaks and swap tank aggro; then go behind him | First-soak vulnerability makes repeating the group unsafe; the immediate Sweep the Leg heavily punishes staying in front | Console Games Wiki; Eorzean Tavern | High, corroborated |
| Support | Free-fall begins | Dodge projectiles/center line; go center for donuts; avoid edge | The outer ring kills; excess damage can kill at landing Fell Swoop | Console Games Wiki; Eorzean Tavern | High, corroborated |
| Support | Tank, healer, and DPS get expanding puddles in red-orb spiral | Place all three far apart without clipping orbs | Gale Force puddle overlap wipes | Eorzean Tavern; HungryChad | High, corroborated |
| Support | Hakutei appears, then runs center | Tank away; burn him and pop Aramata Orbs | Cleave hits the group; Roar of Thunder scales with remaining HP; orbs heal Hakutei | Eorzean Tavern; HungryChad | High, corroborated |
| Reference | Two outward lightning patterns from center | Step into the first pattern's vacated space | The delayed second pattern and Paralysis catch players who remain still | Console Games Wiki; Eorzean Tavern | High, corroborated |

## Cast and geometry audit

- Local Action rows include similarly named, timed Stormblood-era abilities, but the CFC 291 packet has no BossMod module or action mapping. Timed rows alone do not establish current Extreme cast ownership or player-visible cast bars. The artifact therefore emits **no `castActionIds`, cast triggers, or `castBar` objects**.
- State of Shock, free-fall, puddle markers, Hakutei's center movement, and lightning patterns are more useful immediate visual cues than a cast name for the published cards.
- The packet cannot establish a cardinal frame, safe waymarks, or stable actor orientation. No arena visual is published.

## Omitted material and conflicts

- Routine raidwides, Heavenly Strike, ordinary Unrelenting Anguish movement, Ominous Wind, and Fire
  and Lightning are omitted from this sparse guide.
- Strategy-specific add burns and tank-limit-break skips appear in older unsynced/farm material. They are not instructions for a synced guide.
- Sources agree that State of Shock happens twice and needs separated soaks. The guide uses neutral two-group language rather than prescribing PF markers or an exact provoke timestamp.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 291 --format md`, generated 2026-08-09.
   Establishes CFC/territory identity, absent CFC module/action mapping, and unresolved
   objective/cast/geometry boundaries.
2. Local sheets: `ContentFinderCondition` row `291`, `BNpcName` rows `7092`–`7093`, and the Action sheet in `.repos/ffxiv-datamining/csv/en/`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
3. [Console Games Wiki — The Jade Stoa (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Jade_Stoa_(Extreme)>), retrieved 2026-08-09.
4. [Eorzean Tavern — The Jade Stoa (Extreme) Guide](https://eorzeantavern.com/jade-stoa-extreme/), retrieved 2026-08-09.
5. [HungryChad — Byakko (Extreme) Guide](https://www.hungrychad.com/2020/01/final-fantasy-xiv-byakko-extreme-guide.html), retrieved 2026-08-09.

## Still to check in the game

- Verify that Agent Bridge sees Byakko `7092` at pull and does not advance a second time during Hakutei or free-fall.
- Verify exact current English cast-bar names and ownership before adding any cast IDs or cast bars.
