# Alexander - The Fist of the Son

Researched 2026-08-09 for **Alexander - The Fist of the Son** / A5N only.
This is normal mode, not Alexander - The Fist of the Son (Savage).

## Stable identity and tracking

- CFC 136: level 60 normal raid, minimum item level 200, territory 520, and
  `ContentFinderCondition.Image` 112128.
- Local game data identifies Hummelfaust as BNpcName 4709 and Ratfinx
  Twinkledinks as BNpcName 4687. The AutoDuty route has a Boss stop for each;
  use those two targets as the reliable sequence signals. No Duty Information
  objective index is claimed.
- The deterministic packet found no CFC-specific BossMod module and no parsed,
  safely attributable action IDs. `Bomb's Away`, `Boost`, and `Glupgloop` name
  matches in the global Action sheet are not published as action IDs.

## Prioritized synced claims

| Priority  | Visible tell                               | Player action                                                                   | Evidence / confidence                                                          |
| --------- | ------------------------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Lead      | Bomb's Away summons bombs                  | Use the center device, become a gorilla, and punch bombs into an unused corner. | Two normal-mode guides agree; high.                                            |
| Support   | Boost after Ratfinx's giant transformation | Everyone becomes a bird in the purple pool to avoid the ground-pound.           | Two normal-mode guides agree; high.                                            |
| Support   | Glupgloop target marker                    | Put its lasting puddle away from players, device pools, and the bomb corner.    | Two normal-mode guides agree; high.                                            |
| Reference | Tank reaches four Headache stacks          | Off-tank provokes before Concussion and the large punch.                        | Detailed normal-mode walkthrough plus game status data; high.                  |
| Prep      | Pulsing marker after the two Fausts        | Leave it before Hummelfaust lands.                                              | Detailed normal-mode walkthrough; corroborated by target/route identity; high. |

The guide is intentionally sparse. It omits routine add handling, exact tanking
corner assignments, all geometry, and any precise group location: the sources
do not establish a reliable arena frame or a single current positioning plan.

## Cast audit and deliberate omissions

- No card publishes `castBar` or `castActionIds`. The sources call Bomb's Away and Boost casts, but
  neither live cast-bar presentation nor their exact A5N action IDs is established by the authoring
  packet. Timed global Action rows alone do not meet the visible-cast rule.
- No arena visual: north, player entry, and the orientation of the published
  bomb and puddle locations were not verified.

## Conflicts and checks left

- Verify the normal-mode targets consistently expose NameIDs 4709 and 4687 and
  advance the two sequence sections once.
- Verify whether the two opening Fausts need their own target signal before
  adding one; the current guide begins at the uniquely identified Hummelfaust.
- Verify live cast bars and A5N-specific IDs for Bomb's Away, Boost, and
  Glupgloop before adding cast metadata.
- Verify safe bomb, puddle, and tank positions against the arena's actual entry
  orientation before adding an arena visual or named corners.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 136 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [The Fist of the Son and The Cuff of the Son](https://imnotdoctorwho.moegamer.net/2016/02/26/2229-the-fist-of-the-son-and-the-cuff-of-the-son/),
   Pete Davison, retrieved 2026-08-09. Detailed A5 normal walkthrough.
3. [Alexander – Normal](https://cavendishquests.wordpress.com/instances/raids/alexander-normal/),
   Cavendish Quests, retrieved 2026-08-09. Independent concise A5 normal
   mechanic summary.
