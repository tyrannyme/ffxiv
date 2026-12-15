# Paglth'an

**Scope:** CFC 777 guide; researched 2026-08-09. This is a sparse,
reaction-first artifact, not a walkthrough.

## Stable identity

- CFC 777 — **Paglth'an**; normal dungeon, level 80, minimum iLvl 490.
- Territory: 938. `ContentFinderCondition.Image` is 112428 (integration owns catalog/banner work).
- Tracking mode: `sequence`. No `objectiveIndex` is published: the authoring packet cannot verify
  bridge indices, while the current wiki shows six route/progress objectives rather than one per
  boss.
- Verified target identity: Amhuluk `BNpcName` 10075; Magitek Core 10076; Lunar Bahamut 10077.
  BossMod also exposes nonselected candidates for the latter two (9601 and 10109); do not use them
  without a live target check.

## Prioritized claims

| Encounter     | Reaction cue → command                                                           | Why surfaced                                                         | Evidence / confidence                            |
| ------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------ |
| Amhuluk       | `Lightning Bolt`: player circles and active rods → pass to a free rod            | Unique hand-off; the vulnerability makes the next raidwide costly    | Console Games Wiki, Thonky, Prima, BossMod; high |
| Amhuluk       | `Wide Blaster` → `Spike Flail`: front then rear cones → move to the side         | The rear cone has nearly no separate reaction window                 | Console Games Wiki, Thonky, Prima, BossMod; high |
| Magitek Core  | Two blue-charged cannons → use the unlit lane                                    | Recurs during add waves and combines with a knockback                | Console Games Wiki, Thonky, Prima, BossMod; high |
| Magitek Core  | `Ground-to-ground Ballistic` center knockback → land in the safe lane            | Wrong knockback destination overlaps a cannon lane                   | Console Games Wiki, Thonky, Prima, BossMod; high |
| Lunar Bahamut | `Twisted Scream`: staggered nail pairs → wait at late nails, cross cleared space | Highest-consequence sequential movement and later gains a third pair | Console Games Wiki, Thonky, Prima, BossMod; high |
| Lunar Bahamut | Shrinking `Lunar Flare` circles → take center or edge pocket                     | The layout has only one of those safe regions                        | Console Games Wiki, Thonky, Prima, BossMod; high |
| Lunar Bahamut | Cross marker (`Kan Rhai`) → take it to an edge, then leave it                    | It fixes a damaging lingering cross after the initial hit            | Console Games Wiki, Thonky, Prima, BossMod; high |

## Cast and geometry audit

- Cast-bar cards only: `Lightning Bolt` (AID 23627, 10.0s), `Wide Blaster` (24773, 4.0s) then
  `Spike Flail` (23631, 1.0s), `Ground-to-ground Ballistic` (23703, 5.0s), and `Twisted Scream`
  (23367, 3.0s). Practitioner sources make each a usable reaction cue; BossMod corroborates names,
  cast duration, and sequence/shape.
- `Lunar Flare` stays plain text even though helper actions 23370/23371 have 10.0s casts: the
  player-recognizable cue is the shrinking floor pattern, not a boss cast bar. `Kan Rhai` stays plain
  text because its cross marker, rather than its cast, drives the safe action.
- No arena visual: local code supplies absolute coordinates and shapes, but no verified player-facing
  north/entry orientation. The guide intentionally uses text plus semantic cues.

## Sources

1. [Console Games Wiki: Paglth'an](https://ffxiv.consolegameswiki.com/wiki/Paglth%27an), current page retrieved 2026-08-09 — current mechanic descriptions and Duty Information list.
2. [Thonky: Paglth'an — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/paglthan), retrieved 2026-08-09 — independent player actions and visual tells.
3. [Prima Games: Paglth'an Dungeon Guide](https://primagames.com/gaming/final-fantasy-xiv-paglth-an-dungeon-guide), 2021-04-14 — independent mechanic corroboration.
4. Local `.repos/BossMod` revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `D13Paglthan` modules — target `NameID`s, action IDs, cast times, shapes, and safe-destination logic.
5. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC/territory/action-sheet packet data.

## Still to check in the game

- Confirm the live `BNpcName` used for the actual Magitek Core target and whether Lunar Bahamut 10109
  ever appears targetable; the published watch deliberately uses the BossMod-confirmed 10076/10077.
- Confirm Duty Information row semantics in Agent Bridge before assigning objective indices.
