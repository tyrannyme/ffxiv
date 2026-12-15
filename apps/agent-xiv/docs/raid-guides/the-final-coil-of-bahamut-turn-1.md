# The Final Coil of Bahamut - Turn 1

## Stable identity and tracking

- CFC 107 is **The Final Coil of Bahamut - Turn 1**: normal raid, level 50,
  minimum item level 110, territory 193, banner image 112069. Local source:
  `ContentFinderCondition` in ffxiv-datamining revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The only verified boss target identity is **Imdugud**, `BNpcName` 3192. The
  local AutoDuty route also identifies its single boss stop as Imdugud.
- Tracking is `single-boss` via target name plus `nameIds: [3192]`. There are no
  verified Duty Information objective indexes, action IDs, or phase-entry casts,
  so none are emitted as runtime tracking signals.

## Published, synced mechanics

| Priority  | Visible tell                                         | Action                                                            | Evidence                                                                                                                                                                            |
| --------- | ---------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead      | Blue circle on a player; lightning puddle under boss | Make a boss-to-target line; off-tank is closest to boss.          | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_1), [FFXIV Guild](https://ffxivguild.com/ffxiv-imdugud-turn-10-fcob1-strategy-guide/) |
| High      | Red orb / Prey                                       | Barrier the marked player before the initial hit.                 | Same two sources                                                                                                                                                                    |
| High      | Electrocharge / invulnerable boss and adds           | Separate equal add types; kill Daughters before Sons.             | Same two sources                                                                                                                                                                    |
| High      | `Heat Lightning` cast                                | Spread; players with Vulnerability Up do not join the next stack. | Same two sources                                                                                                                                                                    |
| Reference | Electric tether in final phase                       | Stack clean players on its target and do not double-hit a player. | Same two sources                                                                                                                                                                    |

The priority is an editorial synthesis. The detailed claims agree across the two
independent encounter guides. The newer Console Games Wiki page was checked on
2026-08-09; FFXIV Guild is historical (2014), so all player-facing details stay
unreviewed pending a current synced run.

## Cast and geometry audit

- `Heat Lightning` is the only published `castBar`: Console Games Wiki explicitly
  identifies it as a four-second cast and says to spread when the cast begins.
  The cue is both visible and reaction-relevant.
- No action IDs are emitted: the authoring packet found no Action data or BossMod CFC module for CFC
  107. A timed cast must not be inferred from an unsupported ID.
- Wild Charge, Erratic Blaster, add spawns, and Cyclonic Chaos use visible markers
  or tethers rather than a published cast bar.
- No arena visual: safe geometry depends on player setup, the encroaching electric
  ring, and phase combinations; no orientation has been live/video verified.

## Unsynced separation and checks left

The guide places unsynced behavior in a distinct prep reference card. It does not
claim a fixed unsynced order: high damage can skip the add transitions and late
combination mechanics. The boss cards are for the synced encounter.

Still to verify live: target observation for BNpcName 3192, duty objective rows, all marker/cast
presentation, boss-facing / entry orientation, whether the guide advances once on target
acquisition. Confirm that the exact current-client English cast label remains `Heat Lightning`
before promoting this guide from unreviewed.
