# Battle in the Big Keep

Generated 2026-08-09 for CFC 85. This is an unreviewed, sparse, reaction-first guide.

## Stable identity and tracking

- `ContentFinderCondition` 85: **Battle in the Big Keep**; territory 396; normal trial; level 50;
  item level 90; image 112080. local revisions: ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Gilgamesh `BNpcName` candidates from the current local sheet: 2665, 7573, and 7577. Enkidu candidates are 2666 and 3304. The packet has no exact combined-name row, action IDs, or BossMod CFC module.
- **Tracking: `single-boss`.** Enkidu's defeat moves the party inside and resets Gilgamesh, but Gilgamesh remains the sole stable target identity across both stages. No objective rows or verified phase-transition cast/action ID are available, so a phased watch would be speculative.

## Prioritized claims

| Priority | Claim / player cue                                                                                           | Action                                         | Evidence                              | Confidence |
| -------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------- | ---------- |
| Lead     | The open-air stage has Gilgamesh and Enkidu; Enkidu can heal Gilgamesh and its defeat starts the next stage. | Tanks separate them; party kills Enkidu first. | Console Games Wiki; Mrhappy1227 video | High       |
| High     | Two tethered players receive Minimum and can remove it by meeting.                                           | Tethered players move together.                | Console Games Wiki; Mrhappy1227 video | High       |
| High     | Chicken blocks actions but is immune to Mini Tornado damage; tornadoes linger.                               | Chickened players clear the puddles.           | Console Games Wiki; Mrhappy1227 video | High       |
| High     | Iron Chain immobilizes and bleeds one player; a targetable chain frees them.                                 | Kill the chain promptly; keep Gilgamesh away.  | Console Games Wiki; Mrhappy1227 video | High       |
| High     | Dragon's Heads cause an escalating delayed raidwide when left alive.                                         | Burn at least three heads.                     | Console Games Wiki; Mrhappy1227 video | High       |

`Moonlight` is excluded: the current wiki itself marks its raised-floor avoidance claim as needing confirmation. Giga Jump → Masamune and other generic cleaves, circles, roomwide hits, and unverified exact geometry are omitted to keep the surface focused on failure/control mechanics.

## Cast audit

- No card publishes `castBar`. The packet found no action IDs or BossMod module, and the available practitioner material establishes mechanics but not reliable, current, exact player-visible cast-bar cues.
- `Bitter End`, `Sword Dance`, `Icewind`, `Bloomshower`, `Whirlwind Slash`, `Lightning Orbs`, and `Dragonstrike` remain documented evidence but are omitted as straightforward telegraphs or because their exact live cue/timing was not independently verified.

## Sources

1. [Console Games Wiki — Battle in the Big Keep](https://ffxiv.consolegameswiki.com/wiki/Battle_in_the_Big_Keep), oldid 1435316, retrieved 2026-08-09. Current detailed strategy; it was last edited 2026-07-01.
2. [Mrhappy1227 — FFXIV ARR: Battle in the Big Keep Trial Guide](https://www.youtube.com/watch?v=ChhvGna7t2I), published 2015-01-24, retrieved 2026-08-09. Independent encounter video used to corroborate the major stage mechanics.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC and BNpcName identity.
4. Local AutoDuty route revision `b0547001a582587ded977d08cb4c54fce7d42df7`: route records `Gilgamesh & Enkidu`, then `Gilgamesh`.

## Conflicts and checks left

- The current wiki calls the encounter two phases; AutoDuty represents two boss route entries. Both are consistent with one UI surface, because no reliable watcher distinguishes the two Gilgamesh stages.
- Validate in live synced Duty Finder which of the three Gilgamesh BNpcName candidates occurs in each stage, whether target watching remains stable through the move inside, and whether Enkidu rows 2666 or 3304 appear.
- Verify the Chicken/Mini Tornado interaction, Iron Chain targeting and distance behavior, Dragon's Head kill threshold, and Giga Jump/Masamune positioning against a current synced run. No arena visual is published: room orientation and line geometry are not sufficiently verified.
