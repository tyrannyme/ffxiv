# The Copied Factory

## Stable identity

- CFC 700: **The Copied Factory** — normal alliance raid, level 80, minimum item level 435, territory 882, banner 112375.
- Tracking mode: `sequence`. Objective indexes are intentionally omitted: the authoring packet
  cannot establish the live Duty Information rows or their progression behavior.
- Verified BNpcName identities: serial-jointed command model 9141, Hobbes 9143, Engels 9147, and 9S-operated walking fortress 9153. The guide uses these IDs with display-name fallbacks; they are not BossMod OIDs.

## Prioritized claims

| Encounter     | Player-visible cue                                   | Command                                      | Consequence                                                      | Confidence |
| ------------- | ---------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------- | ---------- |
| Command Model | Edge machines launch slow energy balls               | Follow 2P to the clear edge; dodge balls     | Repeated hits and vulnerability stacks                           | High       |
| Hobbes        | Laser Sight targets a player on a separated platform | Stack on the target                          | Shared line otherwise overwhelms a player                        | High       |
| Engels        | Purple towers cover the platform                     | One player per tower                         | Uncovered towers cause severe alliance damage                    | High       |
| Engels        | Three Reverse-jointed Goliaths / charge              | Tanks split them; burn all adds              | Charge completion fails the phase                                | High       |
| Engels        | Marx arms close across the remaining safe space      | Kill both arms before they meet              | The arms reaching center wipe the alliance                       | High       |
| 9S            | One Goliath Tank is hacked; another is standing      | Hide behind the standing tank, then leave it | First blast is lethal without cover; second kills nearby players | High       |
| 9S            | Hacking meter and three Service Models               | Kill models; enter 2P's barrier              | A completed hack wipes the alliance                              | High       |

## Cast audit

- No `castBar` is published. Local Action and BossMod data confirm timed actions, but neither establishes which English cast bars are visibly useful reaction cues in the current client.
- The retained cards use stronger event cues: visible towers, add spawns, 2P's position/barrier, the hacking meter, and an active Goliath Tank.
- Routine cones, ground telegraphs, tankbusters, and raidwides are omitted. Hobbes is represented only by its platform-local stack to keep tracking continuous without filling the guide with ordinary damage avoidance.

## Sources and conflicts

- [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Copied_Factory), retrieved 2026-08-09, is the current detailed mechanic source for the final phase and Marx Crush wipe.
- [PC Gamer's guide](https://www.pcgamer.com/ffxiv-nier-raid-guide-unlock-gear-the-copied-factory/), retrieved 2026-08-09, independently corroborates towers, the Engels add check, Marx Crush, Goliath cover, and 9S's service-model phase.
- [Cavendish Quests](https://cavendishquests.wordpress.com/instances/alliance-raids/yorha-dark-apocalypse/), retrieved 2026-08-09, independently supports Engels' tower, add-split, and chainsaw priorities.
- Local `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv` at datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, plus BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, verify identity and support the retained actor/action relationships. They do not establish editorial priority or UI cast-bar presentation.
- Sources agree on the required actions and failure conditions. This guide deliberately gives no platform direction, tower arrangement, add assignment, or cast-bar certainty where the evidence does not support it.

## Still to check in the game

- Confirm target acquisition and Raid Mode progression for all four name-ID triggers, particularly the 9S name capitalization displayed by the live target bar.
- Confirm the exact current penalty for an uncovered Engels tower and whether full party coverage remains required at current sync.
- Confirm current split/add assignment behavior during Engels' Reverse-jointed Goliath phase and the handling of 9S's three Service Models.
- Confirm the Goliath self-destruct cover timing and barrier timing after the Hacking meter in a live alliance run.
- No arena visuals: entry orientation, north, and safe-space geometry were not independently verified.
