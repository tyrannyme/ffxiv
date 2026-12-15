# Eden's Promise: Umbra

## Stable identity

- CFC 749: **Eden's Promise: Umbra**; territory 942; normal level 80 raid; minimum item level 485; banner image 112407.
- Local `BNpcName` row 9764 is **Cloud of Darkness**; nearby rows 9765–9768 identify this encounter's clone, hypercharged cloud, tendrils, and arbor. The target trigger uses 9764 rather than an OID or BNpcBase ID.
- Tracking is `single-boss`. The packet has no AutoDuty route, BossMod CFC module, or verified Duty Information objective data; no objective index is emitted.

## Prioritized claims

| Mechanic                  | Tell                                     | Reaction                                       | Consequence                                  | Evidence                              |
| ------------------------- | ---------------------------------------- | ---------------------------------------------- | -------------------------------------------- | ------------------------------------- |
| Empty Plane               | Grid tile gains a purple fence           | Move to a fresh tile                           | Remaining too long makes the tile unsafe     | ConsoleGamesWiki; Gamepur; HungryChad |
| Particle Concentration    | Four towers and descending meteors       | Cover every tower                              | Empty tower damages the raid                 | ConsoleGamesWiki; Prima; Gamepur      |
| Flood of Obscurity        | Edge circles plus center knockback       | Land in an uncovered edge space                | Knockback lands in an AoE or off a safe tile | Gamepur; HungryChad; Prima            |
| Rejuvenating Balm         | Purple tethers to opposite walls         | Stand midway between them                      | Tethered sides explode                       | ConsoleGamesWiki; Gamepur; Prima      |
| Hypercharged Condensation | Tethered clouds advance from arena edges | Slow them by standing on them and destroy them | Clouds reach the boss and give her a buff    | Gamepur; Prima                        |

## Cast audit

- Local Action rows associate this encounter with named casts including `Empty Plane`, `Flood of Emptiness`, `Flood of Obscurity`, `Rejuvenating Balm`, `Hypercharged Condensation`, and `Particle Concentration`; the packet does not establish IDs because it found no matched encounter module.
- No `castBar` is published. The selected reaction cues are floor borders, towers, tethers, edge circles, and adds, and no current source verifies a particular English cast bar as the useful player-facing cue.
- `Ground-razing Particle Beam`, `The Art of Darkness`, `Wide-angle Particle Beam`, and `Zero-form Particle Beam` are routine damage/telegraph mechanics in normal mode and are intentionally omitted in favor of the less self-explanatory, higher-failure arena interactions.

## Sources and conflicts

- Local authority: `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Practitioner sources: [ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Umbra), [Gamepur](https://www.gamepur.com/guides/how-to-beat-edens-promise-umbra-normal-in-final-fantasy-xiv), [HungryChad](https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-umbra-e9-guide.html), and [Prima Games](https://primagames.com/gaming/final-fantasy-xiv-edens-promise-umbra-guide).
- Source phrasing varies for the Empty Plane tile state (purple fence versus red border), but all agree that players must leave a tile after remaining on it. The guide uses the earliest clearly reported border cue and avoids a fixed grid route.

## Still to check in the game

- Confirm target row 9764 is the live boss's BNpcName in territory 942 and that target tracking enters once.
- Verify exact English cast-bar visibility and timing for the selected mechanics before adding any `castBar` or cast trigger.
- Confirm the live floor-state timing, collision and damage behavior for Hypercharged Clouds, and whether an unsoaked Particle Concentration tower is merely raid damage or a wipe at current item levels.
- No arena visual is emitted: entry orientation, north, and all safe-tile geometry were not video-verified.
