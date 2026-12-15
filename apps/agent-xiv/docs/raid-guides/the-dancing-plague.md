# The Dancing Plague

## Stable identity

- CFC 657 — **The Dancing Plague**; normal trial, level 73, item level 300, territory 845, banner
  image 112358. The current English CFC sheet spells the duty name `the Dancing Plague`.
- Single-boss tracking: the local AutoDuty route contains one Titania encounter. No Duty Information
  objective index is published because the authoring packet cannot establish one.
- The tracked target is `BNpcName` 8361, Titania. The local Blue Mage source associates it with
  territory 845 and level 73. Rows 9491 and 14268 are not used: the packet identifies them as
  same-name candidates but does not tie them to this normal CFC.

## Prioritized reaction claims

| Mechanic                | Tell and action                                                                          | Evidence / confidence                                                                                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Water Rune → Flame Rune | Fill all four timed water puddles, then stack the Flame Rune marker inside one puddle.   | Console Games Wiki and Thonky agree that empty puddles spawn adds, standing in water grants the resistance needed for Flame Rune, and Flame Rune is shared. High.       |
| Phantom Rune            | Read the floor pattern: move under Titania for the donut, away for the circle.           | Console Games Wiki and Thonky agree on the two forms and safe spaces. Local Action rows 15692–15693 identify 5.0 s Phantom Rune casts. High.                            |
| Frost Rune → Mist Rune  | Move into ice spaces as they clear in creation order; then spread the Mist Rune markers. | Console Games Wiki describes the delayed ice order and the follow-up spreads. Local Action rows 15658 and 15685 identify the named casts. High.                         |
| Add gauge               | Kill both waves of Puck, Peaseblossom, and Mustardseed before Titania's Power fills.     | Console Games Wiki and Gamer Escape agree on the two add scenes, power gauge, and lethal Being Mortal outcome. Current local `BNpcName` rows name all three adds. High. |
| Puck's Rebuke           | Stand just outside the lethal center circle so the outward push is short.                | Console Games Wiki and Gamer Escape agree on the center instant-kill circle and outward push. Local Action rows 15683–15684 identify Puck's Rebuke. High.               |

## Cast audit

`Action.Cast100ms` establishes a positive duration for Flame Rune (3.0 s), both Phantom Rune forms
(5.0 s), Frost Rune (3.0 s), and Mist Rune (3.0 s). Current practitioner sources use Flame Rune,
Phantom Rune, and Frost Rune as player-readable reaction cues, so those cards publish `castBar`.
Mist Rune is a verified named follow-up in the Frost card. Water Rune and Puck's Rebuke remain
plain: the useful cues are their ground objects and arrows, not a confirmed cast-bar reaction.

## Geometry and tracking limits

No arena visual is included. The available sources establish local safe-space relationships but not a
stable north, entry edge, or a complete oriented layout for every overlap. Live tracking should verify
that name ID 8361 enters once and continues to work across the untargetable add phase.

## Sources

- [Console Games Wiki: The Dancing Plague](https://ffxiv.consolegameswiki.com/wiki/The_Dancing_Plague)
  — normal-mode reaction details; revision `oldid=1439267`, accessed 2026-08-09.
- [Thonky: The Dancing Plague — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-dancing-plague)
  — independent normal-mode descriptions of Phantom Rune, Divination Rune, and early rune actions;
  accessed 2026-08-09.
- [Gamer Escape: The Dancing Plague](https://ffxiv.gamerescape.com/wiki/The_Dancing_Plague) —
  independent add-scene and gauge description; accessed 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC,
  TerritoryType, BNpcName, and Action identity/cast duration.
- Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7` — one-encounter route in
  `(845) The Dancing Plague.json`.
- Local BlueMageHelper source — territory-845, level-73 Titania source record tied to `BNpcName`
  8361 for Divination Rune and Being Mortal.

## Still to check in the game

- Verify the target string and `nameId: 8361` when Titania returns after each untargetable add scene.
- Confirm the normal-mode Water Rune action identity. The current Action sheet has no row named
  `Water Rune`, so the guide deliberately does not attach an inferred action ID to that cue.
- Confirm whether the normal client exposes a useful Mist Rune cast bar; it is retained only as a
  Frost Rune follow-up, not as an independent cast-bar cue.
- Verify Puck's Rebuke's safe starting radius in a synced run, especially if add abilities overlap.
