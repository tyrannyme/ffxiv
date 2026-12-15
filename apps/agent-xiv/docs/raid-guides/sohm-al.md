# Sohm Al

## Stable identity

- CFC 37: **Sohm Al**; territory 1064; normal dungeon; level 53; minimum item level 105; CFC image 112088.
- Current `BNpcName` rows: Raskovnik 3791, Myath 3793, Tioman 3798 (`.repos/ffxiv-datamining/csv/en/BNpcName.csv`).
- Tracking is `sequence`, advancing only from those verified target-name IDs. Objective indexes are deliberately omitted: the duty packet does not establish live Duty Information indices.

## Prioritized claims

| Encounter | Recognizable cue                             | Player action                                      | Evidence                           | Confidence |
| --------- | -------------------------------------------- | -------------------------------------------------- | ---------------------------------- | ---------- |
| Raskovnik | Hornets walk toward the boss                 | Kill them before Flower Devour can absorb them     | CGWiki, Eorzean Tavern, BossMod    | High       |
| Myath     | Large green Chyme appears                    | Kill it before **The Last Song** completes         | CGWiki, Eorzean Tavern, BossMod    | High       |
| Myath     | Boss jumps to a red or blue blob             | Red stack; blue spread                             | CGWiki, Eorzean Tavern, BossMod    | High       |
| Tioman    | Green comet marker                           | Drop it at edge, then run away after it disappears | CGWiki, Eorzean Tavern, FF14予習室 | High       |
| Tioman    | Both wings appear while boss is invulnerable | Attack the wings; keep dodging personal circles    | CGWiki, Eorzean Tavern, BossMod    | High       |

## Cast audit

- **The Last Song** (AID 4995): published cast bar. BossMod identifies a 12-second cast and CGWiki says the Chyme immediately casts it and must be killed before completion. It is a direct, useful reaction cue.
- Sweet Scent, Mad Dash, Comet, and Heavensfall have local cast actions, but the published cue is respectively spawned adds, blob color/target marker, green marker, and wing-phase personal circles. No cast bar is presented for them.
- No arena visual: north, entry, and lane geometry were not independently verified.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 37 --format md` (generated 2026-08-09), including
  current datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` and BossMod revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Sohm Al — FFXIV Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sohm_Al_) (retrieved 2026-08-09): current post-Duty Support objectives and mechanics.
- [Sohm Al Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/sohm-al/) (retrieved 2026-08-09): independent current mechanic and failure-point coverage.
- [Sohm Al beginner guide — FF14予習室](https://ru-eka.com/archives/2626) (retrieved 2026-08-09): current Comet marker handling.

## Conflicts and checks left

- No material conflict in the published priority mechanics. Older pre-6.2 walkthroughs were not used as authority.
- Verify live Agent Bridge target detection and section progression. Verify the Duty Information objective indexes before adding them.
- Confirm live cast-bar visibility only for **The Last Song**; it is currently included on corroborated code and guide evidence. Do not infer cast bars for the remaining mechanics from action IDs.
