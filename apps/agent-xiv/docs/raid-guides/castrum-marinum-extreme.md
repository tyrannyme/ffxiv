# Castrum Marinum (Extreme)

**Scope:** CFC 763 only: the synced, level 80 Extreme trial. This generated guide is unreviewed and excludes normal Castrum Marinum and unsynced-farm advice.

## Stable identity and tracking

- `ContentFinderCondition` 763 is **Castrum Marinum (Extreme)**: territory 935; trial/extreme; level 80; minimum iLvl 500; banner image 112420. Local game-data revision: `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The local `BNpcName` row for **the Emerald Weapon** is 9696. This is a sheet-row identity, not an OID or BNpcBase ID.
- Tracking is `single-boss`, entering on target name/ID `the Emerald Weapon` / 9696. The packet contains no verified phase target, cast signal, or Duty Information objective index, so this guide does not manufacture one.

## Synced-Extreme priorities

| Card                    | Player-facing tell → action                                                                                         | Evidence                                                                                                                                                                                               | Confidence |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| Aetheroplasm Production | Blue and yellow edge orbs → use the party's assigned pairs/light parties and alternate colors.                      | Console Games Wiki and Gamepur agree that all orbs must be soaked, each player must alternate colors, and an unmatched orb is wipe-risk. XIV JP Raids independently records the 2:2:2:2 PF convention. | High       |
| Magitek Magnetism       | Mines with polarity signs → read attraction/repulsion and take the resulting gap; bait a line away first if marked. | Console Games Wiki and Gamepur describe the movement rule and the Pulse Laser overlap.                                                                                                                 | High       |
| Divide Et Impera        | Red shared tank marker → tanks stack and mitigate; the party spreads.                                               | Console Games Wiki and Gamepur agree on the shared tank hit plus simultaneous party personal damage. XIV JP Raids records a common spread plan.                                                        | High       |
| Primus Terminus Est     | Blue directional arrows → put the arrow at an edge and aim the lane safely across.                                  | Console Games Wiki and Gamepur agree about the line/knockback, edges, and the need to preserve separate lanes.                                                                                         | High       |
| Tertius Terminus Est    | Three ordered plus/x sword waves → read their landing order and move into cleared space.                            | Console Games Wiki and Gamepur describe the ordered detonations; the independent player guide corroborates the visual priority and repeated danger.                                                    | High       |
| Sidescathe              | One wing glows after a split → move to the other half before resolving swords.                                      | Console Games Wiki and the player guide agree that the wing glow, rather than a floor telegraph, identifies the dangerous half.                                                                        | High       |

## Cast-bar audit

- No `castBar` is published. Useful reactions come from orb colors, mine polarity, player markers, directional arrows, sword landing order, and the wing glow rather than a verified useful visible cast bar.
- Local `Action` rows establish action identities retained as `castActionIds` (Aetheroplasm Production 21930/21931, Magitek Magnetism 21908/21909, Primus Terminus Est 21957, Tertius Terminus Est 21964, and Sidescathe 21972/21973). IDs alone do not establish cast-bar presentation.

## Conflict and geometry handling

- Practitioner sources differ on exact marker positions, partner assignments, and sword-routing shortcuts. The guide preserves the stable reaction and directs players to follow the party's declared assignment instead of inventing a cardinal plan.
- No arena visual is published: entry orientation and every safe-region coordinate have not been verified against current footage or live play.

## Sources

1. [FFXIV Online Wiki — Castrum Marinum (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Castrum_Marinum_(Extreme)>), retrieved 2026-08-09.
2. [Gamepur — How to beat Emerald Weapon (Extreme)](https://www.gamepur.com/guides/how-to-beat-emerald-weapon-extreme-in-final-fantasy-xiv), retrieved 2026-08-09.
3. [XIV JP Raids — Emerald Weapon EX](https://xivjpraids.com/5.0_shadowbringers/extreme_trials/emerald_weapon/), retrieved 2026-08-09.
4. [r/ffxiv — Emerald Weapon (Extreme) Full Guide with Clear PoVs](https://www.reddit.com/r/ffxiv/comments/k94952/emerald_weapon_extreme_full_guide_with_clear_povs/), retrieved 2026-08-09.
5. Local `.repos/ffxiv-datamining/csv/en/` sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm Agent Bridge observes `the Emerald Weapon` as BNpcName 9696 for CFC 763 and that the section activates once.
- Establish a stable phase-two target or cast signal before changing tracking to `phased-single-boss`.
- Confirm every compact cue and consequence against current-client synced footage, especially Magnetism with Pulse Laser and the overlapping Split/sword patterns.
