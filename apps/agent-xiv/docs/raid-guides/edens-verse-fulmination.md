# Eden's Verse: Fulmination

Researched 2026-08-09 for the level-80 **normal** raid only (E5N). This is not
Eden's Verse: Fulmination (Savage).

## Stable identity and tracking

- CFC 715: **Eden's Verse: Fulmination**; raid, normal, level 80, minimum item
  level 455; territory 902; `ContentFinderCondition.Image` 112385.
- The authoring packet found no CFC-scoped BNpcName candidate or BossMod module. The guide uses the
  independently corroborated display name `Ramuh` as a defensive target trigger and omits an
  uncertain name ID.
- `single-boss` is appropriate: this is one Ramuh encounter, and no verified
  live signal separates its mechanic loop into useful tracking phases.

## Prioritized claims

| Priority | Visible tell                                                  | Player action                                         | Evidence / confidence                                                                                                                                                                                                                                   |
| -------- | ------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Lightning rods land, with one short rod                       | Move to the short-spear side or corner.               | Console Games Wiki gives the two- and four-spear safe-side rules; Lodestone independently condenses this as "stand near the shortest spear." High.                                                                                                      |
| Support  | Rod-created ground orbs; later three purple orbs circle Ramuh | Take and retain one Surge Protection stack.           | Console Games Wiki explains one stack prevents fatal Divine Judgment Volts and the >3 penalty; Lodestone independently says to retain at least one and not exceed three. Local Status data confirms Surge Protection's lightning-defense purpose. High. |
| Support  | Purple overhead marker                                        | Place your cloud on an outer edge away from everyone. | Console Games Wiki specifies the merge consequence and recurring damage; Lodestone independently tells marked players to separate from party and each other. High.                                                                                      |
| Support  | Will of Ramuh and a central red charge line                   | Stand beside the line, not far from it.               | Console Games Wiki specifies the charge path, outward knockback, and fall risk; Lodestone independently says to stand near the central red AoE. High.                                                                                                   |
| Support  | Three Ixions at an arena side                                 | Take a lane they will not charge through.             | Console Games Wiki explains the lane telegraphs and later combination; Lodestone independently calls out the side adds. High.                                                                                                                           |

## Cast audit and deliberate omissions

- No `castBar` is published. Local Action data contains CFC-era names including
  `Stratospear Summons`, `Fury's Bolt`, `Tribunal Summons`, `Judgment Volts`,
  and `Stormcloud Summons`, but the packet cannot map these actions to CFC 715
  or establish live cast-bar presentation. The useful reaction cues above are
  visual state changes, so cast text would not improve reaction speed.
- Action IDs are omitted for the same identity reason. The packet reports no
  parsed action mapping; an adjacent Action-sheet row is not a safe duty trigger.
- The ordinary tankbuster, Thunderstorm ground circles, and generic raidwide
  are omitted from this sparse surface. Their responses are lower consequence
  or self-evident beside the orb, spear, cloud, and charge interactions.
- No arena visual is included: sources establish relative lane behavior but not
  a verified coordinate frame and orientation for a reusable diagram.

## Conflicts and checks left

- Console Games Wiki uses both `Judgement` and `Judgment` in ability prose;
  current local Action data uses `Judgment`. This is not published as a cast
  cue pending live verification.
- In a synced run, verify that the display-name trigger advances exactly once,
  then identify Ramuh's actual BNpcName row for a future ID-based trigger.
- Verify normal-mode orb-stack behavior and wording in the current client, and
  combined Tribunal timing before adding sequencing or an arena visual.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 715 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. [Eden's Verse: Fulmination — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Fulmination), oldid 1436164, retrieved 2026-08-09.
3. [Condensed Raid Guides VIII: YoRHa + Eden — Lodestone](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4293081), Tiercel Noire, retrieved 2026-08-09.
