# Alexander - The Arm of the Son

Researched 2026-08-09 for **Alexander - The Arm of the Son** / A7N only.
This is normal mode, not Alexander - The Arm of the Son (Savage).

## Stable identity and tracking

- CFC 138: level 60 normal raid, minimum item level 200, territory 522, and
  `ContentFinderCondition.Image` 112130.
- The authoring packet identifies Quickthinx Allthoughts as BNpcName 3376. The AutoDuty route has
  one Boss stop, so tracking is `single-boss` and enters on that uniquely identified target. No Duty
  Information objective index is claimed.
- The packet found neither a CFC-specific BossMod module nor parsed, safely
  attributable Action rows.

## Prioritized reaction claims

| Priority | Visible tell                                   | Player action                                                                                   | Consequence                                                                                                                                               | Evidence / confidence                                    |
| -------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Lead     | Zoomdoom sends a player to a colored cage      | Red: no movement/actions; Purple: kill Alarum; White: avoid the wall; Green: stand on the vent. | Red Pyretic rapidly kills the prisoner; Purple Throttle kills them on expiry; White wall contact Deep Freezes; an uncovered green vent poisons the party. | ConsoleGamesWiki, Gamer Escape, Raven's Reminders; high. |
| Support  | Panzer-Doll and Sturm-Doll spawn during cages  | Kill them before their self-destruction; interrupt/stop Kugelblitz when possible.               | Their explosion is heavy raidwide damage while the group is already split.                                                                                | ConsoleGamesWiki, Eorzean Tavern; high.                  |
| Support  | Shanoa releases a True Heart toward Quickthinx | Kill the heart before it arrives; tanks keep the boss away.                                     | Arrival heals the boss and grants stacking damage up.                                                                                                     | ConsoleGamesWiki, Gamer Escape, Raven's Reminders; high. |

The guide deliberately omits routine Sizzlebeam, the visible floor AoEs,
Uplander Doom, Weight of the World, and low-DPS Bomb. They are either plainly
telegraphed or insufficiently distinct from the three high-consequence
reaction cards above for this sparse guide.

## Cast audit and geometry

- No card publishes `castBar` or `castActionIds`: the authoring packet has no safely attributable
  A7N Action rows, and practitioner evidence does not establish any exact cast as a useful
  player-facing cue. The primary cage cue is the player being carried into a colored cage, not a
  cast.
- No arena visual: neither entry frame nor absolute orientation of cage colors,
  wall hazards, or rolling-ball path was verified. All published positioning is
  relative to the player, cage, or boss.

## Conflicts and checks left

- Confirm the live normal-mode target consistently exposes NameID 3376 and
  advances this section exactly once.
- Confirm which cages occur in current unsynced and minimum-item-level clears,
  and whether modern damage commonly skips the Purple Alarum cage.
- Verify any A7N Action IDs and cast-bar visibility before adding cast metadata.
- Verify cage colors and wall/vent behavior in a live clear before adding an
  arena visual or absolute orientation.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 138 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [Alexander - The Arm of the Son](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Son),
   ConsoleGamesWiki, retrieved 2026-08-09. Detailed current normal-mode cage,
   doll, and True Heart behavior.
3. [Alexander - The Arm of the Son](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Arm_of_the_Son),
   Gamer Escape, retrieved 2026-08-09. Independent normal-mode phase and
   objective summary.
4. [Alexander – The Arm of the Son (A7)](https://ravensreminders.com/tldrguide/alexander-the-arm-of-the-son/),
   Raven's Reminders, retrieved 2026-08-09. Independent concise cage and True
   Heart strategy.
5. [A7N - Quickthinx Allthoughts Guide](https://eorzeantavern.com/a7n-quickthinx-allthoughts/),
   Eorzean Tavern, retrieved 2026-08-09. Independent current doll/add and
   True Heart priority summary.
