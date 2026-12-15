# Tender Valley

## Stable identity

- **Duty:** Tender Valley — Content Finder Condition **834**; normal level 100 dungeon, item level 670, territory 1203, banner image 112560. `ContentFinderCondition.csv` is the authority.
- **Tracking:** `sequence`, target triggers only. No Duty Information objective indexes were verified.
- **Boss identities:** barreltender — `BNpcName` 12889; Anthracite — 12853; greatest serpent of Tural — 12709.
- The authoring packet has no AutoDuty route or BossMod CFC module for CFC 834. That absence is
  recorded; it is not used as encounter evidence.

## Prioritized evidence matrix

| Encounter        | Claim / player-visible tell                                                        | Command                                        | Consequence                                                           | Evidence                                   | Confidence |
| ---------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------ | ---------- |
| Barreltender     | Heavyweight Needles leaves unequal cone gaps which expand; arena edge spines bleed | Stand in the largest gap                       | Smaller gaps close; edge punishes over-movement                       | Icy Veins; FFXIV Wiki; Action 37384        | High       |
| Barreltender     | Tender Drop creates flowered and bare cacti before Barrel Breaker                  | Get knocked toward a bare cactus               | Flowered cacti have the larger delayed point-blank blast              | Icy Veins; FFXIV Wiki; Actions 37387/37390 | High       |
| Anthracite       | Carniflagration repeats two grey bombs plus one yellow, shape-linked pipe bomb     | Clear grey bombs, then dodge the matching pipe | Overlapping bomb and wall-line damage                                 | Icy Veins; FFXIV Wiki; Game8; Action 36547 | High       |
| Greatest Serpent | Greatest Labyrinth gives a timed curse, arrow tiles, X corners, and one blue O     | Trace arrows backward from the blue O          | Curse expiry kills; X tiles apply heavy damage-over-time              | Icy Veins; FFXIV Wiki; Action 36745        | High       |
| Greatest Serpent | Bouncy Council clones display directional or spinning arrows                       | Read all clones; use the empty safe corner     | Directional clones are lines; spinning clones are point-blank attacks | Icy Veins; FFXIV Wiki; Game8               | High       |

## Cast audit

Published cast bars are limited to casts that have a named timed action in current game data and are also used by practitioner sources as a player reaction cue: Heavyweight Needles (37384), Tender Drop (37387), Barrel Breaker (37390), Carniflagration (36547), and Greatest Labyrinth (36745). Bouncy Council is intentionally a plain card: the useful cue is its spawned clones and their arrows, not its cast bar. No cast-bar assertion is derived from action IDs alone.

## Geometry and conflicts

- No arena visuals are published. Evidence verifies local safe-space rules but not a durable player-entry orientation or normalized arena frame.
- No objective indexes are published: the duty packet cannot establish them.
- Icy Veins says circle wells connect to east pipes and square wells to west pipes; the FFXIV Wiki describes matching wall holes without relying on a fixed compass edge. The guide deliberately uses the shape match, not an orientation-dependent shortcut.
- The first-trash 100,000 Needles stun advice and the Yok Huy Attestant line-of-sight pull are corroborated by Icy Veins and the Wiki, but are omitted from this sparse guide because their live timing, interrupt eligibility, and tracking identities were not independently verified.

## Sources

- Game data: `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`.
- [Icy Veins — Tender Valley Full Dungeon Guide](https://www.icy-veins.com/ffxiv/tender-valley-full-dungeon-guide), retrieved 2026-08-09.
- [Final Fantasy XIV Online Wiki — Tender Valley](https://ffxiv.consolegameswiki.com/wiki/Tender_Valley), retrieved 2026-08-09.
- [Game8 — Tender Valley Dungeon Guide](https://game8.co/games/Final-Fantasy-XIV/archives/464080), retrieved 2026-08-09.
- [MTQcapture — Tender Valley Dungeon Guide](https://www.youtube.com/watch?v=_FzqRrBvqfs), viewed as an independent visual-reference lead; not relied upon for unsupported exact claims.

## Still to check in the game

- Verify target trigger behavior and Duty Information objective order in the live Agent Bridge.
- Verify cast-bar presentation in a current live run, including whether all published casts remain useful before mechanic telegraphs appear.
- Verify first-trash stun eligibility and the Yok Huy Attestant's Ancient Wrath timing before adding a trash card.
