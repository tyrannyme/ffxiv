# The Dead Ends

Research date: 2026-08-09. Scope: the current normal level 90 Endwalker dungeon, CFC 792.

## Stable identity

| Field                    | Verified value                                   | Evidence                                     |
| ------------------------ | ------------------------------------------------ | -------------------------------------------- |
| Content Finder Condition | `792`                                            | Current English `ContentFinderCondition` row |
| Duty name                | `The Dead Ends`                                  | CFC row and Lodestone                        |
| Territory                | `973`                                            | CFC `TerritoryType` relationship             |
| Banner                   | `112440`                                         | CFC `Image` relationship                     |
| Content                  | Normal dungeon, level 90, minimum item level 540 | CFC row and Lodestone                        |

Verified `BNpcName` target identities:

| Encounter   | BNpcName row | English singular    |
| ----------- | ------------ | ------------------- |
| First boss  | `10313`      | `Caustic Grebuloff` |
| Second boss | `10315`      | `Peacekeeper`       |
| Final boss  | `10316`      | `Ra-la`             |

These are current English `BNpcName` rows, not BossMod OIDs or BNpcBase IDs. BossMod's CFC 792
modules and AutoDuty's territory-973 route independently establish the same boss order. Tracking
uses `sequence`; Duty Information objective indexes were not evidenced and are deliberately omitted.

## Evidence matrix

| Claim                                                                              | Player-visible tell                              | Player action                                                          | Consequence                                           | Evidence                                 | Confidence |
| ---------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------- | ---------- |
| Miasmata's orb explosions travel with the announced wind; it can overlap the donut | Wind begins, then Miasmata and moving orb paths  | Find a gap and drift with the wind; briefly go near boss for the donut | A hit gives Necrosis, which needs Esuna               | Icy Veins, Thonky, Gamer Guides, BossMod | High       |
| Cough Up ends in a marked-player pairing check                                     | Three chasing circles, then red triangles        | Keep moving; marked players pair up                                    | Failure causes Hysteria during the next mechanic      | Icy Veins, Thonky, Gamer Guides, BossMod | High       |
| No Future resolves two overlapping sets of circles                                 | Large center-out circle waves                    | Wait through the first rings, then move into their gaps                | The second wave overlaps the first safe pattern       | Thonky, Gamer Guides, BossMod            | High       |
| Eclipsing Exhaust pushes players toward edge circles                               | Center knockback indicator and perimeter circles | Aim for a clear gap or use knockback immunity                          | Landing in a circle is hit                            | Icy Veins, Thonky, BossMod               | High       |
| Lifesbreath butterflies fire in their facing direction and inflict Doom            | North/south-facing butterfly line                | Stand behind a butterfly that faces away                               | A line hit must be healed to full before Doom expires | Icy Veins, Thonky, BossMod               | High       |
| Loving Embrace cleaves the side of its glowing wing                                | Raised white-blue glowing wing                   | Take the unlit-wing side before choosing a butterfly                   | The lit side is cleaved; it can overlap Lifesbreath   | Icy Veins, Thonky, Gamer Guides, BossMod | High       |

## Cast-bar audit

Current English Action data and BossMod confirm these included action IDs and positive casts:

| Included card     | Action IDs                                       | Cast-bar treatment                                                                                                                                               |
| ----------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Miasmata          | `25916`, with `Necrotic Fluid` `25919` follow-up | `Miasmata` is a named, practitioner-confirmed warning; `Necrotic Fluid` is recorded as its sequential follow-up.                                                 |
| Cough Up          | `25917`, `25918`                                 | `Cough Up` is the visible named warning for the chasing-circle sequence.                                                                                         |
| No Future         | `25927`, `25928`                                 | No cast bar is published: both tracked actions belong to helper actors, and current sources establish the pattern but not a reliable player-facing cast-bar cue. |
| Eclipsing Exhaust | `25931`                                          | Exact boss cast; practitioner sources specifically describe the resulting knockback.                                                                             |
| Lifesbreath       | `25940`, with `Lamellar Light` `25951` follow-up | Exact boss cast is the useful warning; the line cast is retained as a follow-up.                                                                                 |
| Loving Embrace    | `25943`, `25944`                                 | Exact boss cast and visible wing tell are corroborated.                                                                                                          |

Other positive casts (tankbusters, raidwides, straightforward stacks/spreads, Peacefire, and Prance's
helper circles) are excluded from this sparse guide. Their standard telegraphs are not worth
displacing the less intuitive reactions above.

## Editorial decisions and boundaries

- Each boss has one lead: wind-pathing Miasmata, overlapping No Future, and butterfly-facing
  Lifesbreath. These carry the clearest wipe/death or difficult-read risk.
- No arena visual is published. Research did not verify a stable north/entry orientation and full
  geometry for every described pattern.
- No trash, Interject, stun, Sleep, or Repose advice is published. The reviewed sources did not
  establish a durable, high-value current opportunity.
- The guide remains `generated` and `unreviewed`; all cards are `ai-synthesized`.

## Sources

- [Eorzea Database: The Dead Ends](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ba59c193b71/)
- [The Dead Ends Quick Dungeon Tips and Guide — Icy Veins](https://www.icy-veins.com/ffxiv/the-dead-ends-quick-dungeon-tips-and-guide)
- [The Dead Ends — Dungeon Guide — Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-dead-ends)
- [Caustic Grebuloff boss guide — Gamer Guides](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/the-dead-ends/caustic-grebuloff-boss-the-dead-ends)
- [Peacekeeper boss guide — Gamer Guides](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/the-dead-ends/peacekeeper-boss-the-dead-ends)
- [Ra-la boss guide — Gamer Guides](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/the-dead-ends/ra-ia-boss-the-dead-ends)
- [FFXIV English game sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [BossMod: The Dead Ends modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D06DeadEnds)
- [AutoDuty territory 973 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28973%29%20The%20Dead%20Ends.json)

## Still to check in the game

- Confirm CFC 792, territory 973, the timer, and all target names/IDs through the live Agent Bridge.
- Observe the Duty Information list before adding objective indexes, and verify each target transition
  advances once.
- Confirm the English client displays every authored cast-bar name exactly as written and that
  Miasmata/Lifesbreath follow-up names are useful UI cues.
- Check whether any trash cast is interruptible or has a meaningful stun/sleep window before adding
  crowd-control advice.
