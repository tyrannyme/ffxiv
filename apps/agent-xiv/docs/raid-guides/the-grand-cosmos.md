# The Grand Cosmos

**Scope:** CFC 692 only. First-pass Raid Mode guide; generated and unreviewed on 2026-08-09.

## Stable identity

| Field         | Value                                                             | Evidence                                             |
| ------------- | ----------------------------------------------------------------- | ---------------------------------------------------- |
| Duty          | The Grand Cosmos                                                  | `ContentFinderCondition` 692                         |
| Content       | Normal level 80 dungeon; item level 430                           | local CFC packet                                     |
| Territory     | 884                                                               | local CFC packet / AutoDuty route                    |
| Boss tracking | Seeker of Solitude `BNpcName` 9041; leannan sith 9044; Lugus 9046 | local `BNpcName.csv`, BossMod modules                |
| Tracking mode | `sequence`                                                        | three independently targetable bosses in local route |

Objective indices are intentionally omitted. The current wiki lists arrival and clear objectives
between the bosses, but their bridge ordering and transition timing have not been live-tested.

## Prioritized claims

| Encounter | Tell                               | Player action                                      | Consequence                                                     | Confidence / evidence                     |
| --------- | ---------------------------------- | -------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------- |
| Seeker    | Puddles and edge brooms            | Move through the clean lane behind a passing broom | Broom path knocks back; puddle cleanup becomes a large AoE      | High; Console Games Wiki, Thonky, BossMod |
| Seeker    | Stack marker then personal circles | Stack, then fan out                                | Unshared stack or overlapping circles damage the party          | High; Console Games Wiki, Thonky, BossMod |
| Leannan   | Green tiles and seeds              | Carry every seed to dry ground                     | Green-tile seeds become adds that can self-destruct             | High; Console Games Wiki, Thonky, BossMod |
| Leannan   | Later seed phase with edge djinn   | Plan for a one-tile push away from it              | The push moves seeds before they resolve                        | High; Console Games Wiki, Thonky, BossMod |
| Lugus     | Mortal Flame debuff                | Transfer it to unused named furniture              | The escalating debuff is fatal at expiry                        | High; Console Games Wiki, Thonky, BossMod |
| Lugus     | Red markers / dropped crosses      | Put them away from furniture                       | Destroyed furniture cannot clear Mortal Flame                   | High; Console Games Wiki, BossMod         |
| Lugus     | Ordered tethers                    | Stretch and aim each charge away                   | Short tether and charge line inflict vulnerability / hit allies | High; Console Games Wiki, Thonky, BossMod |

## Cast-bar audit

| Card                             | Action IDs          | Cast-bar result                                                                                          |
| -------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------- |
| Broom sweep                      | Tribulation 18852   | No cast bar. The reaction cue is the puddle-and-broom layout, not Tribulation itself.                    |
| Dark Pulse → Dark Well           | 18282, 18285        | Published: both are timed casts and current guides identify the stack-then-spread sequence.              |
| Direct Seeding → Gardener's Hymn | 18205, 18206        | Published: the cast establishes the visible seed task; both sources describe the resolution.             |
| Ireful Wind                      | 18209               | Published: BossMod verifies its 13s cast/knockback and practitioner guides describe the later seed push. |
| Mortal Flame                     | status 2136         | No cast bar: useful cue is the debuff, not a cast.                                                       |
| Otherworldly Heat / Black Flame  | 18268, 18269        | No cast bar: useful cue is the red player marker and floor-cross sequence; Black Flame has no cast.      |
| Fire's Domain                    | 18271, 18272, 18273 | No cast bar: the numbered tether is the useful cue and the charges are uncast.                           |

## Geometry and checks left

No arena visual is published. The local encounter code establishes bounds but not a player-facing
north/entry orientation, and the broom/seed mechanics need orientation-specific live verification.

- Verify target tracking and the exact Duty Information objective indices in a live run.
- Confirm the in-client capitalization shown for `leannan sith`; its `BNpcName` row is lowercase,
  while common English guides title it `Leannan Sith`.
- Confirm whether an early wipe/run reset can re-arm each target transition only once.
- Re-check the exact safe movement route for Seeker's brooms at live arena scale; this guide keeps
  the two-source "behind the passing broom" instruction and deliberately omits a diagram.

## Sources

- [Console Games Wiki — The Grand Cosmos](https://ffxiv.consolegameswiki.com/wiki/The_Grand_Cosmos), retrieved 2026-08-09. Current mechanic and objective summary.
- [Thonky — The Grand Cosmos dungeon guide](https://www.thonky.com/final-fantasy-xiv/duties/the-grand-cosmos), retrieved 2026-08-09. Independent player-action account, especially brooms and seed carrying.
- Local [BossMod Grand Cosmos modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D09GrandCosmos) at `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Action IDs, casts, shapes, status, and encounter bounds.
- Local `ffxiv-datamining` `BNpcName.csv` and `Action.csv` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. CFC, target-name, and English action identity.
