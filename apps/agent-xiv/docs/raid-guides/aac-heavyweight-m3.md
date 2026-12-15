# AAC Heavyweight M3

## Scope and stable identity

- **Scope:** AAC Heavyweight M3 normal only (M11N); Savage material is excluded.
- **CFC:** 1072 — `AAC Heavyweight M3`; raid / normal; level 100; minimum item level 745; territory 1324; ContentFinderCondition image 112641.
- **Encounter:** the Tyrant; verified `BNpcName` row 14305. Tracking uses `phased-single-boss`: defensive name-and-ID target entry, then the locally verified `Immortal Reign` phase-transition cast (action 46042).
- **Not asserted:** Duty Information objective index, cast-bar presentation, arena orientation, or any Savage-only timings, assignments, or variants.

## Evidence and prioritized cards

| Card                                 | Player-visible tell                 | Reaction                                                           | Consequence / confidence                                             | Evidence                                |
| ------------------------------------ | ----------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------- | --------------------------------------- |
| Draw Steel / Smashdown (lead)        | Drawn scythe, axe, or sword         | Scythe: leave center; axe: leave boss; sword: leave the cross      | Immediate shape AoE; high                                            | Icy Veins normal, Game8 normal, BossMod |
| Void Stardust                        | All players receive circles         | Spread; make compact moves between repeat hits                     | Overlapping personal AoEs and ground hazards; high                   | Icy Veins normal, Game8 normal, BossMod |
| Trophy Weapons                       | Weapon line tethered to the boss    | Read each weapon in tether / spawn order                           | Repeated weapon shapes; final fast sequence adds tornado cones; high | Icy Veins normal, Game8 normal, BossMod |
| Meteorain / Foregone Fatality (lead) | Portal-to-rock tethers after towers | Tanks intercept; keep their circles off rocks                      | Rock destruction removes later cover; high                           | Icy Veins normal, Game8 normal, BossMod |
| Double Tyrannhilation                | Long arena-wide cast with rocks up  | Hide behind one rock, then another                                 | First blast removes cover needed for the second; high                | Icy Veins normal, Game8 normal, BossMod |
| Flatliner / Arcadion Avalanche       | Split platform; boss faces one half | Stay near the boss for knockback; occupy or cross to the safe half | Falling or remaining on destroyed platform is lethal; high           | Icy Veins normal, Game8 normal, BossMod |

## Cast audit

No `castBar` fields are published. Local action data verifies the action names and durations, but does not establish that an English cast bar is the best reaction cue. The two walkthroughs instead support visible weapon, marker, tether, rock, and boss-facing tells. `castActionIds` are used only for encounter identity and phase tracking, not to imply cast-bar visibility.

## Conflicts and exclusions

- The English and Japanese normal-mode guides agree on all selected reactions. Game8 adds the compact-movement detail for Comet Rain / Void Stardust and emphasizes the need to preserve a second rock for the repeated line-of-sight mechanic.
- Phase two naming differs by guide ("enhanced" / transformed), but both describe the shift after `Immortal Reign`; the guide uses the neutral label **Transformed**.
- Savage pages were found during discovery but excluded. Their additional weapon consequences, assigned positions, portal patterns, and DPS/timing requirements are not evidence for normal mode.

## Sources

1. Local `ffxiv-datamining` sheets: `ContentFinderCondition.csv` CFC 1072 and `BNpcName.csv` row 14305, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` (read 2026-08-09).
2. Local BossMod `RM11TheTyrant.cs`, CFC module group 1072 / `NameID = 14305`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (read 2026-08-09).
3. [Icy Veins — AAC Heavyweight M3 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-heavyweight-m3-normal-raid-guide) by Lyra, 2025-12-19 (read 2026-08-09).
4. [Game8 — AAC Heavyweight M3 (Normal) guide](https://game8.jp/ff14/750327), updated 2026-03-12 (read 2026-08-09).

## Still to check in the game

- Confirm target acquisition, transformed-phase transition, and completion behavior in a live normal-duty run.
- Confirm whether an objective index is exposed to Agent Bridge.
- Verify player-facing cast bars before adding `castBar` metadata.
- Verify arena orientation and each platform's safe geometry before adding an arena visual.
