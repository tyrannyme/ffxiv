# Storm's Crown (Extreme)

## Stable identity

- **Duty:** Storm's Crown (Extreme) — CFC 871; territory 1072; Endwalker trial; Extreme; level 90; minimum item level 600; banner image 112483.
- **Encounter:** Barbariccia. The CFC packet has no exact BNpcName candidate, despite two `Barbariccia` rows in the local sheet (10298 and 11398). The guide deliberately uses only the defensive target-name trigger (`Barbariccia`): no `bossNameId`, `nameIds`, or `objectiveIndex`.
- **Difficulty boundary:** All published advice is for CFC 871 only. The adjacent Normal duty is CFC 870 / territory 1071 and is not evidence for this guide.
- **Tracking:** `single-boss`. BossMod’s phase sequence is useful research but is not promoted to cast-phase tracking; live signal behavior remains unverified.

## Prioritized claims

| Mechanic                                       | Player-visible tell                                                 | Reaction-first guidance                                                                                                 | Evidence                        | Confidence |
| ---------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------- |
| Savage Barbery → Hair Raid                     | Thrown sword; raised/lowered sword; floating/crouching pose         | Resolve the line or donut, then the sword-relative Hair Raid safe spot; finish with spread or healer-light-party stacks | The Balance, Icy Veins, BossMod | High       |
| Void Aero III                                  | Named cast after a raidwide                                         | Tanks swap during the cast; mitigate the hit                                                                            | The Balance, Icy Veins, BossMod | High       |
| Teasing Tangles → Secret Breeze                | Support/DPS pairs tethered to cardinal circles, then cardinal cones | Do not leave the tangle; separate Hair Flay, pair Upbraid with unmarked players, then fan for invisible cones           | The Balance, Icy Veins, BossMod | High       |
| Winding Gale → Boulder Break → Brittle Boulder | Crossing wind lanes, then rocks and spread markers                  | Tanks share the buster; bait rocks center after lanes clear, then spread                                                | The Balance, Icy Veins, BossMod | High       |
| Blow Away → Impact → Bold Boulder              | Bait puddles/rushes, center knockback, tank flare markers           | Bait as a group, survive the knockback, then tanks take flares apart                                                    | The Balance, Icy Veins, BossMod | Medium     |
| Entanglement → Secret Breeze                   | Matching-symbol support/DPS tether pairs, then cones                | Stay at the pair’s intercardinal inside the circle, then separate for player cones                                      | The Balance, Icy Veins, BossMod | High       |
| Maelstrom                                      | Named final cast                                                    | Kill before the nine-second enrage resolves                                                                             | The Balance, BossMod            | High       |

## Cast audit

The following are published with `castBar`: `Savage Barbery` → `Hair Raid`; `Void Aero III`; `Teasing Tangles` → `Hair Flay` / `Upbraid` / `Secret Breeze`; `Entanglement` → `Secret Breeze`; and `Maelstrom`. The Balance and Icy Veins identify these exact names as encounter events and describe the player response; local Action data and BossMod corroborate exact names, IDs, and cast timing.

`Winding Gale`, `Boulder Break`, `Brittle Boulder`, `Blow Away`, `Impact`, `Bold Boulder`, and `Trample` are intentionally not given a `castBar`. Their combined visual state is the reaction cue, while several component signals are helpers, instant events, or have no player-facing cast in local code. This avoids falsely presenting an action ID as a boss cast-bar cue.

## Geometry and conflicts

- No arena visual: although sources agree it is a circular, fall-off arena, this guide did not verify north/boss-facing orientation and every lane/hazard coordinate against footage.
- Savage Barbery’s opening safe spot is source-consistent: raised sword is side-safe; lowered sword is hitbox-safe. Hair Raid’s crouch response is sword-wall-safe; floating is hitbox-safe.
- Party Finder placements (clock positions, left/right pairing, exact bait rotation) vary by region and group. The guide retains only invariant reactions and defers party-specific assignments to the group.

## Sources

- [Storm's Crown (Extreme) — The Balance](https://www.thebalanceffxiv.com/encounters/extreme/ex4/), retrieved 2026-08-09. Primary practitioner strategy: mechanic tells, sequence, and responses.
- [Storm's Crown Extreme Trial Guide — Icy Veins](https://www.icy-veins.com/ffxiv/storms-crown-extreme-trial-guide), Lyra, retrieved 2026-08-09. Independent mechanic and phase-strategy corroboration.
- [BossMod Ex4Barbariccia module](https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex4Barbariccia), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Local read-only encounter code for action IDs, casts, shapes, and sequencing; not editorial authority.
- [FFXIV datamining sheets](https://github.com/xivapi/ffxiv-datamining), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Local `ContentFinderCondition`, `BNpcName`, and `Action` identity checks.

## Still to check in the game

- Verify the live Barbariccia actor’s exact `BNpcName` row before replacing the defensive name trigger.
- Confirm target acquisition and duty-completion behavior in Agent Bridge for territory 1072.
- Verify the exact player-facing cast-bar presentation for every published cast on a synced run.
