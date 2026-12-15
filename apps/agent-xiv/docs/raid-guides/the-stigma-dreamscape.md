# The Stigma Dreamscape

Status: generated guide, unreviewed. Researched 2026-08-09.

## Stable identity

- CFC 784: **The Stigma Dreamscape**; territory 986; normal level-90 dungeon;
  minimum item level 540; CFC banner image 112442.
- Sequence tracking uses exact `BNpcName` rows: Proto-Omega 10401, Arch-Lambda
  10403, and Stigma-4 10404. The local AutoDuty route confirms this order.
- Duty Information has six rows, but their live `objectiveIndex` association was
  not established. The guide therefore has no objective indices.

## Prioritized evidence matrix

| Encounter   | Tell                                                | Reaction                                          | Consequence                                       | Confidence | Evidence                                         |
| ----------- | --------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- | ---------- | ------------------------------------------------ |
| Proto-Omega | Arrows on its side, front, or rear                  | Move to the uncovered side                        | Directional arena cleave                          | High       | Console Games Wiki; Eorzean Tavern               |
| Arch-Lambda | Four marked charge paths                            | Use an untouched lane, then move behind it        | Charges, then Wave Cannon from its final position | High       | Console Games Wiki; Eorzean Tavern               |
| Stigma-4    | Direction debuff and its spiral/ring transformation | Face for the forced march to end in the safe area | Forced into the point-blank or donut hit          | High       | Console Games Wiki; Eorzean Tavern; Pocket Guide |
| Stigma-4    | Rocket Punches at the edge                          | Commit to an open lane                            | Crossing rockets hit occupied lanes               | High       | Console Games Wiki; Eorzean Tavern               |

## Cast and geometry audit

- No `castBar` fields were published. The sources establish ability names, but
  the research did not verify that an exact cast bar is a useful reaction cue in the
  current duty. No cast action IDs were inferred from action names.
- No arena visual was published. The orientation and safe lanes for Arch-Lambda
  depend on the random displayed route; Stigma-4's safe direction depends on
  each player's debuff. A static diagram would be more misleading than useful.
- No trash cards: local route data does not establish a high-consequence,
  player-actionable pull-specific claim.

## Sources

1. [The Stigma Dreamscape — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Stigma_Dreamscape), current page retrieved 2026-08-09.
2. [The Stigma Dreamscape Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/the-stigma-dreamscape/), published 2026-03, retrieved 2026-08-09.
3. [The Stigma Dreamscape (Normal) — FFXIV Pocket Guide](https://ffxivguide.akurosia.org/ew/the-stigma-dreamscape.html), last updated 2025-06-24.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 784 and `BNpcName` 10401/10403/10404.
5. Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7`: territory 986 route.

## Still to check in the game

- Confirm target detection and one-time sequence advancement for all three exact
  `BNpcName` IDs in Raid Mode.
- Confirm Duty Information objective-to-encounter mapping before adding indices.
- Verify the cast bars and player-facing visual presentation before adding any
  `castBar`, action IDs, or diagrams.
