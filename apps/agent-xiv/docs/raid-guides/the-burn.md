# The Burn

Retrieved 2026-08-09. This is a sparse, reaction-first generated/unreviewed guide for the current
Stormblood dungeon **The Burn** only (CFC 585).

## Stable identity and tracking

| Field                      | Value             | Local evidence                            |
| -------------------------- | ----------------- | ----------------------------------------- |
| Content Finder Condition   | `585` (`cfc:585`) | generated duty catalog / authoring packet |
| Territory                  | `1173`            | exact CFC row / packet                    |
| Type / difficulty          | dungeon / normal  | exact CFC row / packet                    |
| Level / minimum item level | 70 / 340          | exact CFC row / packet                    |
| Banner image               | `112311`          | exact CFC `Image` / packet                |

Verified `BNpcName` rows—not BossMod OIDs or BNpcBase IDs—are Hedetet `7667`, defective drone
`7669`, and mist dragon `7672`. The AutoDuty territory-1173 route and the local BossMod CFC module
agree on that boss order. Tracking uses `sequence` target watches; objective indexes are deliberately
omitted because the packet cannot establish live Duty Information behavior.

## Evidence matrix

| Priority | Tell                                                       | Reaction                                                                    | Consequence                                                                                   | Evidence                           | Decision               |
| -------- | ---------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------- | ---------------------- |
| 1        | Hedetet's `Shardfall`, with crystals present               | Hide behind a crystal, then immediately move under Hedetet for `Dissonance` | The first attack needs crystal line of sight; the immediate donut punishes staying there      | Eorzean Tavern, Nyacchi, BossMod   | First-boss lead; high  |
| 2        | Hailfire marker                                            | Marked player uses a crystal; avoid destroying crystals with Shardstrike    | Lost cover makes the following crystal checks harder                                          | Eorzean Tavern, Nyacchi, BossMod   | Support; high          |
| 3        | Drone moves to edge; perimeter machines show charge counts | Move to an uncharged lane                                                   | Charged machines/drones dash through their lanes; later sequence layers line and add pressure | ConsoleGamesWiki, Nyacchi, BossMod | Second-boss lead; high |
| 4        | Sludge marker                                              | Place puddle at edge and leave it                                           | Puddle inflicts Sludge and movement impairment, constraining lanes                            | Gamer Escape, BossMod              | Support; high          |
| 5        | Dragon becomes central mist; three tethered Regards spawn  | Kill Regards; do not attack the mist                                        | Cold Fog expands until adds die; attacking mist can ice-block the player                      | ConsoleGamesWiki, Nyacchi, BossMod | Final-boss lead; high  |
| 6        | Arena turns foggy and dragon leaves                        | Circle edge and react once its telegraph appears                            | Two wide passes can freeze hit players                                                        | ConsoleGamesWiki, Nyacchi, BossMod | Support; high          |
| 7        | Ground proximity marker after fog                          | Free ice-blocked allies and move opposite the landing                       | Touchdown is a large proximity impact                                                         | ConsoleGamesWiki, BossMod          | Support; medium        |

No trash card is published. Local route data establishes the route, but focused current sources did
not establish a uniquely costly, reaction-specific trash interrupt, CC opportunity, or role trap.

## Cast and visual audit

Local Action data confirms the exact names and timed casts: Hedetet `Shardfall` `12689` (5s),
`Dissonance` `12690` (5s), and `Hailfire` `12692` (6s); defective drone `Full Throttle` `11637`
(3s), `Throttle` `11638` (3s), and `Adit Driver` `11640` (6s); Mist Dragon `Vaporize` `12608` (4s),
`Deep Fog` `12615` (4s), and `Touchdown` `12618` (6s). Timed action data is not proof that the
English cast bar is the reliable player-visible cue, so the guide publishes no `castBar` fields.
Every card instead keys off a visible marker, boss state, charged lane, or telegraph.

No arena visual was authored: neither north/entry orientation nor every randomized lane arrangement
was independently verified. The cards describe local, on-screen safe-state recognition instead.

## Sources

- Local `.repos/ffxiv-datamining` `ContentFinderCondition`, `BNpcName`, and `Action` sheets,
  revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — stable CFC identity, target rows, English
  action names, and cast durations.
- Local [AutoDuty territory-1173 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281173%29%20The%20Burn.json), revision
  `b0547001a582587ded977d08cb4c54fce7d42df7` — current boss route order.
- Local [BossMod The Burn modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D13TheBurn), revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — actor/action association, shapes, crystals,
  charge lanes, add priority, and mist/ice interactions.
- [The Burn — ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/The_Burn), retrieved
  2026-08-09 — current duty objectives and final-boss behavior.
- [The Burn Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/the-burn/), retrieved
  2026-08-09 — first-boss crystal sequence and resource consequence.
- [The Burn guide — Nyacchi](https://www.nyacchi.com/the-burn/), retrieved 2026-08-09 — independent
  current walkthrough for all three encounter reactions.
- [The Burn — Gamer Escape](https://ffxiv.gamerescape.com/wiki/The_Burn), retrieved 2026-08-09 —
  defective-drone Aetherochemical Residue and puddle status consequence.

## Still to check in the game

- Verify in the live bridge that the exact three `BNpcName` target rows advance once each, in order.
- Verify Duty Information objective ordering before adding `objectiveIndex` values.
- Confirm current-client marker presentation and exact capitalization for the Hailfire and sludge
  markers; no cast-bar cue is claimed.
- Test whether full-throttle charge indicators remain readable when the later Rock Biter and
  Repurposed Dreadnaught sequence overlaps.
