# Thaleia

## Stable identity

- **Duty:** Thaleia — CFC 962; territory 1178; Endwalker normal alliance raid; level 90; minimum item level 625; banner 112546.
- **Tracking:** `sequence`; deliberately no `objectiveIndex` values. The game exposes six route objectives, but their exact zero-based bridge mapping was not live-verified.
- **Boss BNpcName rows:** Thaliak 11298, Llymlaen 11299, Oschon 11300, Eulogia 11301. These are `NameID` values from the CFC 962 BossMod modules and match local `BNpcName` rows—not OIDs.
- **No arena visuals:** orientation, entry direction, and camera-to-coordinate mapping were not verified against a recording.

## Prioritized claims

| Encounter               | Tell and player action                                                                                     | Consequence                                                                  | Confidence / evidence                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------- |
| Way of the Wise         | **Pelagic Cleaver:** interrupt Tritons; otherwise keep the frontal cone away.                              | Stacked trash damage.                                                        | Medium; Console Games Wiki, Action sheet, BossMod. |
| Thaliak                 | **Rheognosis / Rheognosis Petrine:** move to the clone-side wall or use knockback immunity.                | Knocked off; Petrine also adds damaging rows.                                | High; Console Games Wiki, ESTNN, BossMod.          |
| Thaliak                 | **Hieroglyphika:** pre-position for the shown tile rotation and do not move once Inscribed binds.          | Widespread avoidable damage / vulnerability.                                 | High; Console Games Wiki, ESTNN, BossMod.          |
| Llymlaen                | **Surging Wave:** use the narrow green lane, land in the side passage, and sprint back ahead of the water. | Purple source and closing torrent kill.                                      | High; Console Games Wiki, Gamer Escape, BossMod.   |
| Llymlaen                | **Torrential Tridents:** begin at the final spawned trident and follow the explosions.                     | Repeated large point-blank hits.                                             | High; Console Games Wiki, BossMod.                 |
| Oschon                  | **Wandering Volley + Downhill:** aim the knockback through a puddle gap, outside the blue danger circle.   | Platform fall / overlapping AoEs.                                            | High; Console Games Wiki, BossMod.                 |
| Oschon                  | **Reproduce:** with two avatars, use the corner between their shifted-cone arrows.                         | Overlapping wide cones.                                                      | Medium; Console Games Wiki, BossMod.               |
| Stairway to the Seventh | Interrupt **Ring of Skylight** / **Skylight Cross** on the three Angelos.                                  | Overlaps can leave no safe floor.                                            | High; Console Games Wiki, Action sheet, BossMod.   |
| Eulogia                 | **Eudaimon Eorzea:** mitigate and heal the entire cast.                                                    | Twelve raidwide hits plus the final hit; deathwall remains until completion. | High; Console Games Wiki, Pocket Guide, BossMod.   |
| Eulogia                 | **Matron's Breath:** take and resolve the same color as each numbered beacon.                              | Avoidable damage on every ordered beacon.                                    | High; Console Games Wiki, BossMod.                 |

## Cast-bar audit

The published cast bars are exact English Action names with positive cast durations in the pinned BossMod action enums, and contemporary guides identify them as useful player-facing cues:

- Pelagic Cleaver — AID 35439 / 35852, 5.0s.
- Rheognosis — AID 35012, 5.0s; alternate Rheognosis Petrine 35013, 5.0s.
- Surging Wave — AID 34834, 9.0s.
- Torrential Tridents — AID 34842, 4.0s.
- Wandering Volley — AIDs 35244 / 35245, 10.0s.
- Ring of Skylight — AID 35444, 5.0s; alternate Skylight Cross 35445, 5.0s.
- Eudaimon Eorzea — AID 35372, 22.2s.
- Matron's Breath — AID 35403, 3.0s.

Hieroglyphika and Reproduce remain plain text: their visual tile/arrow tells are the faster practical cue rather than a selected cast bar.

## Conflicts and checks left

- BossMod and practitioner sources agree on the published action shapes and sequences. No source conflict changes player action.
- Confirm in a live CFC 962 run: duty objective index mapping, exact target identity for the two trash sections, one-time transitions after Oschon's phase-two actor change, and cast-bar visibility in the current client locale.
- Confirm whether current player damage makes the selected trash interrupt cards worth keeping prominent; they are included because simultaneous casts can remove safe space, not because they are required to clear the pull.

## Sources

- [FFXIV Console Games Wiki — Thaleia](https://ffxiv.consolegameswiki.com/wiki/Thaleia) (retrieved 2026-08-09).
- [Gamer Escape — FFXIV Endwalker Guide: Thaleia](https://gamerescape.com/2023/10/05/ffxiv-endwalker-guide-thaleia/) (retrieved 2026-08-09; search extract used because direct retrieval returned 403).
- [ESTNN — FFXIV Thaleia Guide](https://estnn.com/ffxiv-thaleia-guide/) (retrieved 2026-08-09).
- [FFXIV Pocket Guide — Thaleia (Normal)](https://ffxivguide.akurosia.org/ew/thaleia.html) (retrieved 2026-08-09).
- Local `.repos/ffxiv-datamining/csv/en/` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Local `.repos/BossMod/` revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
