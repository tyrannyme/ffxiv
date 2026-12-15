# The Minstrel's Ballad: Necron's Embrace

## Stable identity

- CFC 1062 — **The Minstrel's Ballad: Necron's Embrace**; Dawntrail Extreme trial, level 100, minimum item level 740, territory 1296, banner 112613.
- Encounter target: Necron, `BNpcName` 14093. This is verified from the local `BNpcName` sheet and BossMod's CFC 1062 module `NameID`; no OID or BNpcBase value was substituted.
- Tracking is `single-boss`, entering on target name/ID Necron/14093. The boss becomes untargetable for both add portions but remains the sole encounter surface. No Duty Information objective index is asserted; no live bridge run was available.
- Scope is the synced Extreme only. This is not normal-mode CFC 1061, _The Ageless Necropolis_.

Local identity comes from `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv` at ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod revision is `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized claims

| Mechanic                    | Player-visible tell                                         | Command                                          | Consequence                                                         | Evidence                   |
| --------------------------- | ----------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------- | -------------------------- |
| Relentless Reaping → Season | Four stored diamond tells, then Crop Rotation               | Memorize the safes and resolve their final order | Four fast sequential AoEs plus a final stack assignment             | Icy Veins; Hector; BossMod |
| Fear of Death               | Eight puddles become arms that bait the nearest player      | Bait outward; take one line                      | Crossing lines causes avoidable damage and vulnerability            | Icy Veins; Hector; BossMod |
| Grand Cross                 | Reduced circular platform, player baits, alternating towers | Marked role avoids towers; unmarked role soaks   | Wrong tower role is vulnerable; proximity requires edge positioning | Icy Veins; Hector; BossMod |
| Abyss recovery              | Solo arena and 50-second Doom                               | Handle the role add, then climb to the light     | Doom kills a player who fails to return                             | Icy Veins; BossMod         |
| Mass Macabre                | Portals display two, three, or four circles                 | Match the displayed occupancy once               | A cleared portal grants vulnerability, constraining the next soak   | Icy Veins; Hector; BossMod |
| Blue Shockwave              | Two-hit named tankbuster cast                               | Mitigate and swap, or invuln                     | Repeated conal magic hits apply vulnerability                       | Icy Veins; BossMod         |

Fear of Death is the lead because it is the first party-wide positioning check and crossed hand lines immediately punish the group. Relentless Reaping remains prominent support for its stored pattern, rotation, sequential resolves, and simultaneous final stack. The rest are the smallest set of recurring, personal-failure, or role-coordination checks; ordinary raidwides and lower-consequence repeats are omitted.

## Cast audit

The local Extreme action data and BossMod module establish positive cast durations for the published cast cues: Blue Shockwave `44592` (6.0s), Fear of Death `44550` (5.0s), Grand Cross `44568` (7.0s), Relentless Reaping `44564` (15.0s), Crop Rotation `44610` (3.0s), The Second Season `45167` (8.0s), The Fourth Season `45168` (8.0s), and Mass Macabre `44595` (4.0s). Icy Veins and Hector's encounter guide independently present these as player-recognizable mechanics, so the cards use `castBar`; timed action data alone was not treated as proof of a useful visual cue.

The abyss recovery is intentionally plain text: its useful cue is the forced solo arena and Doom state, not a boss cast bar. No cast bar was attached to mechanic actors' role-specific casts.

## Geometry and source conflicts

- No arena visual is published. BossMod establishes a rectangular main arena centered at `(100, 100)` with bounds 18×15 and a Grand Cross circle of radius 9, but the practitioner sources do not establish a durable player-facing north/entry frame for a normalized diagram. Text therefore avoids a fixed compass diagram.
- Icy Veins names the arena-restoring raidwide **Neutron Star** in prose, while local Action/BossMod identifies the cast as **Neutron Ring**. The guide uses the exact local cast name only as a cast-bar follow-up and does not rely on either name for player action.
- Icy Veins describes 50-second Doom in the abyss; local BossMod's intermission timeout is also 50 seconds. The add mechanics are role-specific: DPS has an enrage, tanks interrupt Spreading Fear, and healers manage Chilling Fingers/slow.

## Sources

- Square Enix, [Eorzea Database](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/) — official duty identity surface.
- Lyra, [Necron's Embrace (Extreme) Trial Guide](https://www.icy-veins.com/ffxiv/necrons-embrace-extreme-trial-guide) — mechanic tells, player assignments, and phase consequences.
- Hector Hectorson, [Ageless Necropolis Extreme Guide (Dawntrail EX5)](https://www.youtube.com/watch?v=2RsWkk8bxyk) — independent current practitioner guide and mechanic sequence.
- Local FFXIV datamining at the revision above — CFC/territory/banner, `BNpcName`, English action names, and casts.
- Local BossMod `Ex5Necron` at the revision above — CFC association, action IDs, shapes, intermission roles, phase order, and arena bounds.

## Still to check in the game

- Verify live target acquisition reports `BNpcName` 14093 and that an untargetable transition during adds does not reset the selected boss page.
- Verify whether the Extreme Duty Information panel emits any objective rows; do not add an index without that check.
- Confirm each published cast bar appears in the client as written, including the Season names, and check the localized telemetry action IDs.
- Confirm party-finder conventions for Fear of Death bait slots, Grand Cross tower roles, Reaping callouts, and Mass Macabre portals. The guide intentionally explains the invariant mechanic rather than imposing a particular raidplan.
