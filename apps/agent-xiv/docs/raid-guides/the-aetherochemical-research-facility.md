# The Aetherochemical Research Facility

## Scope and current identity

- CFC 38 — **The Aetherochemical Research Facility**; territory 1110; normal level-60 dungeon; minimum item level 142; `ContentFinderCondition.Image` 112092.
- Current route has four encounters: Regula van Hydrus (BNpcName 3818), Harmachis (3821), Lahabrea (2143) with Igeyorhm (3822), then Ascian prime (3823). The guide uses `sequence` tracking with target-name/BNpcName triggers only.
- No `objectiveIndex` is published. The current community objective list has five progress rows, including trash gates, so it does not establish a one-to-one boss index. A live test with Agent Bridge must confirm the rendered order before indexes are added.
- No arena visual: no orientation was independently verified.

## Rework boundary

Patch 6.3 added Duty Support and reworked progression and bosses. The current evidence says Lahabrea and Igeyorhm remain targetable until both reach 0.1% HP, then a cutscene leads to a separate Ascian Prime encounter. Older three-boss guides (including the Pocket Guide page labelled Patch 3.0) are not used for mechanic claims. The old portal solution for Universal Manipulation is specifically excluded: the current version has no portals.

## Prioritized claims

| Encounter           | Tell → action                                                                                          | Consequence                                                                  | Evidence                                    | Confidence |
| ------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------- | ---------- |
| Regula              | Turrets spawn/tether players → kill turrets first                                                      | Their self-destruct is room-wide damage; clearing them stops dashes          | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Regula              | `Magitek Spread` cast → move behind boss                                                               | Very wide cone                                                               | Console Games Wiki, BossMod                 | High       |
| Harmachis           | `Weighing of the Heart` → read new form                                                                | The next form changes the required response; return to Sphinx has no warning | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Harmachis           | `Petrifaction` in Anti-Naga → turn away                                                                | Long Petrification                                                           | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Harmachis           | Anti-Machina enumeration → match its count                                                             | An incorrect Ballistic Missile stack heavily damages its target              | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Lahabrea & Igeyorhm | Frozen Stars → stand on them; Burning Stars → avoid them                                               | Tethered ice stars move the usual safe spot                                  | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Lahabrea & Igeyorhm | `End of Days` cast → line up source to target                                                          | Unshared line stack                                                          | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Ascian Prime        | Dualstar tether distance/color → resolve the nearer collision first                                    | Double-hit is commonly lethal                                                | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Ascian Prime        | Universal Manipulation debuff symbols → center-stack donuts, spread circles, stack Frost, break chains | Overlaps and later damage make mistakes costly                               | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Ascian Prime        | Arcane Sphere/power gauge → dodge shade mechanics                                                      | 100% gauge makes Annihilation a wipe                                         | Console Games Wiki, Eorzean Tavern, BossMod | High       |

## Cast-bar audit

| Card                    | Exact cast                  | Action ID / cast duration   | Why it is a reaction cue                                                                    | Evidence                                    |
| ----------------------- | --------------------------- | --------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Regula — Magitek Spread | `Magitek Spread`            | 4316 / 4.5s                 | Current guides explicitly identify the cast and its behind-boss safe side                   | Console Games Wiki, BossMod                 |
| Harmachis — forms       | `Weighing of the Heart`     | 3790, 3792, 4328 / 3.0s     | The cast announces a form-dependent response                                                | Console Games Wiki, Eorzean Tavern, BossMod |
| Harmachis — gaze        | `Petrifaction`              | 4331 / 3.0s                 | Current guides explicitly call out turning away during this cast                            | Console Games Wiki, Eorzean Tavern, BossMod |
| Ascians — stack         | `End of Days`               | 31891 / 5.0s                | It identifies the line-stack setup                                                          | Console Games Wiki, Eorzean Tavern, BossMod |
| Ascian Prime — stars    | `Dualstar` → `Fusion Prime` | 31894 / 4.0s → 31895 / 3.0s | The casts bracket a tether-order read; tether color/distance remains the primary visual cue | Console Games Wiki, Eorzean Tavern, BossMod |
| Ascian Prime — debuffs  | `Universal Manipulation`    | 31900 / 5.0s                | It precedes the expiry-debuff sequence                                                      | Console Games Wiki, Eorzean Tavern, BossMod |

No cast bar is published for turret priority, Ballistic Missile, star positioning, or Arcane Revelation: their useful cue is the spawned add, marker, tether/star state, or power-gauge transition rather than a proven player-facing cast cue.

## Sources

1. [Console Games Wiki — The Aetherochemical Research Facility](https://ffxiv.consolegameswiki.com/wiki/Aetherochemical_Research_Facility), labelled “Updated for 6.3”; retrieved 2026-08-09. Current route, mechanics, and explicit removal of Universal Manipulation portals.
2. [Eorzean Tavern — Aetherochemical Research Facility Dungeon Guide](https://eorzeantavern.com/dungeons/heavensward/the-aetherochemical-research-facility/); retrieved 2026-08-09. Independent current mechanic synthesis and rework boundary.
3. [BossMod module, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D06TheAetherochemicalResearchFacility). Exact CFC module, action IDs, casts, shapes, and target identities.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `BNpcName` and `Action` sheets. Stable BNpcName and cast-duration cross-check.

## Still to check in the game

- Verify all four target triggers and one-time advancement in a current client run, especially simultaneous Lahabrea/Igeyorhm observation.
- Verify Duty Information’s rendered five-objective mapping before adding `objectiveIndex` values.
- Verify cast-bar localization and the exact in-client form-change timing for Harmachis.
