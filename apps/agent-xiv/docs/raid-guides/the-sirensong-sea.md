# The Sirensong Sea

## Stable identity

- CFC 238, `The Sirensong Sea`; territory 1142; normal dungeon; level 61; minimum iLvl 240; banner image 112226.
- Tracking is `sequence`, using target identities only. Local data verifies BNpcName 6071 `Lugat`, 6072 `the Governor`, and 6074 `Lorelei`.
- Objective indexes are deliberately omitted: the duty packet cannot establish live Duty Information rows.

## Prioritized, publishable claims

| Encounter    | Tell                                                    | Player action                                                                      | Evidence                                          | Confidence |
| ------------ | ------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------- | ---------- |
| Lugat        | Party pull, then circular ground markers                | Find a gap between the circles.                                                    | Console Games Wiki, Pocket Guide, Thonky, BossMod | High       |
| Lugat        | Stack marker on a party member                          | Stack to share Hydroball.                                                          | Console Games Wiki, Pocket Guide, Thonky, BossMod | High       |
| the Governor | Red target marker, then dark tether                     | The tethered player runs far away to break it.                                     | Console Games Wiki, Pocket Guide, Thonky, BossMod | High       |
| the Governor | Dark cones/circle; later Groveller circles              | Take an open gap and re-check it after Grovellers move.                            | Console Games Wiki, Pocket Guide, Thonky, BossMod | High       |
| Lorelei      | `Morbid Advance` or `Morbid Retreat` after Virgin Tears | Face a clear forced-march route; Advance moves forward and Retreat moves backward. | Console Games Wiki, Pocket Guide, Thonky, BossMod | High       |
| Lorelei      | Large target circle                                     | Leave Void Water III without crossing puddles.                                     | Console Games Wiki, Pocket Guide, Thonky, BossMod | High       |

## Cast audit

- Published cast bar: `Morbid Advance` / `Morbid Retreat` (action IDs 8037/8038). Current practitioner sources explicitly identify the casts and their movement consequence; the cast completion is the reaction deadline.
- No cast bar is published for Hydroball, Concussive Oscillation, Enter Night, Shadowflow, or Void Water III. Local Action cast durations and code identify them but do not, by themselves, prove a useful visible cast-bar cue.
- `Virgin Tears` (8041) and `Somber Melody` (8039) are retained as context, not separate cards; their player actions are covered by the forced march and targeted AoE cards.

## Conflicts and omissions

- Practitioner accounts describe Lugat's knockback follow-up with variant names (`Overflow` / `Overtow`). It is omitted because the exact current action identity was not verified in the packet.
- No trash advice is published: local route data does not establish a distinctive high-consequence pull or crowd-control interaction.
- No arena visual: orientation and normalized geometry were not verified.

## Sources

- Local FFXIV data revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`, `Action.csv`.
- Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `D011Lugat.cs`, `D012TheGovernor.cs`, `D013Lorelei.cs`.
- [Console Games Wiki: The Sirensong Sea](https://ffxiv.consolegameswiki.com/wiki/The_Sirensong_Sea), oldid 1518623, retrieved 2026-08-09.
- [FFXIV Pocket Guide: The Sirensong Sea](https://ffxiv.guide/sb/the-sirensong-sea), retrieved 2026-08-09.
- [Thonky: The Sirensong Sea — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-sirensong-sea), revised 2023-10-01, retrieved 2026-08-09.

## Still to check in the game

- Verify Duty Information objective ordering and whether target tracking advances exactly once on each boss.
- Verify target name presentation and name-ID resolution in the Agent Bridge.
- Confirm visible cast-bar presentation for the non-published timed actions, plus the final-boss forced-march cast timing.
- Test the later Virgin Tears outer ring and forced-march safe routes in the live client before adding an arena visual.
