# The Fell Court of Troia

## Stable identity

- **CFC 869** — The Fell Court of Troia; normal Endwalker dungeon, level 90, item level 575; territory 1070; banner image 112481.
- BossMod's current CFC modules map the encounters to BNpcName IDs **11382** (Evil Dreamer), **11384** (Beatrice), and **11372** (Scarmiglione). These are target fallbacks; no OID or BNpcBase ID was substituted.
- Tracking is `sequence`. Objective indexes are deliberately omitted: the local duty packet does not verify Duty Information rows or Agent Bridge behavior.

## Prioritized reaction claims

| Encounter     | Tell                                             | Action                                                    | Consequence                              | Evidence / confidence             |
| ------------- | ------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------- | --------------------------------- |
| Evil Dreamers | Overlapping Unite Mare circles fill the arena    | Kill a Dreamer to create a safe space                     | Otherwise no safe floor                  | CGWiki, Icy Veins, BossMod — high |
| Evil Dreamers | Large fused add begins Endless Nightmare         | Kill it before the cast completes                         | Party wipe                               | CGWiki, Icy Veins, BossMod — high |
| Beatrice      | Eye rings shrink to their resolving point        | Face away when they meet                                  | Doom; removable with Esuna               | CGWiki, Icy Veins, BossMod — high |
| Beatrice      | Beatific Scorn floor lines appear in sequence    | Start at the last line, move to the first after it bursts | Heavy circle AoEs                        | CGWiki, Icy Veins, BossMod — high |
| Scarmiglione  | Arena-wide knockback with poison outside         | Align with an intact wall                                 | Poison / lethal knockback                | CGWiki, Icy Veins, BossMod — high |
| Scarmiglione  | Rotten Rampage circles and player markers        | Spread and preserve the walls                             | Brain Rot; destroys knockback protection | CGWiki, Icy Veins, BossMod — high |
| Scarmiglione  | Boss vanishes; Necroserfs and power meter appear | Kill every add before the charge completes                | Lethal Corruptor's Pitch finale          | CGWiki, Icy Veins, BossMod — high |

## Cast audit

- `Endless Nightmare` (29630) has a 60-second cast in current action data and is explicitly described as a wipe cast; it is published as a cast-bar cue.
- `Eye of Troia` (29818) and `Beatific Scorn` (29817) are timed casts in local action data and are named, visible reaction cues in both practitioner sources; both are published as cast-bar cues.
- `Rotten Rampage` actions (30232/30233) are timed and named in practitioner sources; it is published as a cast-bar cue.
- `Unite Mare` and `Vacuum Wave` are reaction cards but do **not** use a cast bar: the player-visible geometry, respectively the packed circles and the knockback setup, is the safer cue. Action IDs identify their underlying timed effects only.
- No arena visual is published. The exact orientation and intact-wall layout have not been validated against video or a live screenshot.

## Conflicts and checks left

- Icy Veins calls the final-boss knockback `Blighted Bedevilment`, while the current BossMod module models the 30-yalm knockback as `Vacuum Wave` (30236). The player card uses the unambiguous mechanic name **Vacuum Wave** and visual instruction; verify displayed cast naming live.
- Verify the name-ID mapping and target acquisition in Agent Bridge, whether each named cast bar is visible in the live client, and Duty Information objective ordering before assigning `objectiveIndex` values.
- Check whether surviving or broken wall segments follow an invariant pattern; until then, the guide intentionally carries no arena diagram or directional claim.

## Sources

1. [The Fell Court of Troia (Duty) — FFXIV Console Games Wiki](<https://ffxiv.consolegameswiki.com/wiki/The_Fell_Court_of_Troia_(Duty)>), retrieved 2026-08-09.
2. [The Fell Court of Troia Full Dungeon Guide — Icy Veins](https://www.icy-veins.com/ffxiv/the-fell-court-of-troia-full-dungeon-guide), Lyra, 2022-08-24; retrieved 2026-08-09.
3. Local `.repos/BossMod/BossMod/Modules/Endwalker/Dungeon/D10Troia/`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; parsed local action data from `ffxiv-datamining`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
4. Local `pnpm guides:packet -- --cfc 869 --format md`, generated 2026-08-09.
