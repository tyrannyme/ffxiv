# Hell on Rails

Research date: 2026-08-09. Scope: **normal mode only**, CFC `1076`; do not apply this note to Hell on Rails (Extreme), CFC `1077`.

## Stable identity and tracking

- Content Finder Condition: `1076` (`Hell on Rails`); territory `1307`; Dawntrail normal trial; level 100; minimum item level 745; banner image `112635`.
- Encounter: Doomtrain, `BNpcName` row `14284`.
- Tracking: `single-boss`, entering on Doomtrain's exact target name/ID. No Duty Information
  `objectiveIndex` is authored: the authoring packet found no verified objective row.
- Cars and the Aether intermission are encounter-state changes, not targetable boss phases. Keep one boss surface and do not infer an Aether BNpcName ID.

The CFC, territory, banner, Doomtrain name ID, and action entries were checked in the local English sheets at `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized evidence matrix

| Claim                                                                       | Player-visible tell                                              | Action                                                                | Consequence                                                                  | Evidence                              | Confidence |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------- | ---------- |
| Lightning Express leaves only high-portal columns safe and then knocks back | High versus low Levin Signal portals in front of Doomtrain       | Use a high-portal column and start near the front                     | A low-portal line hits its column; the ram can send players off the rear     | Thonky, Console Games Wiki, Icy Veins | High       |
| Windpipe pulls toward a lethal front zone                                   | Windpipe plus an incoming-pull marker                            | Start in back; use boxes as cover when available                      | The front two rows detonate after the pull                                   | Thonky, Console Games Wiki, Icy Veins | High       |
| Glowing turrets fire row-wide lines                                         | East or west turret group glows                                  | Break line-of-sight behind a box                                      | Turret lines hit their indicated rows, including after other mechanics       | Thonky, Console Games Wiki, Icy Veins | High       |
| Head-on Emission's glow determines elevation                                | Lightning in jaws versus orange headlamp; associated system text | Jaws = raised platforms; headlamp = ground                            | The indicated elevation is hit arena-wide                                    | Thonky, Console Games Wiki, Icy Veins | High       |
| Aether must die before the duty gauge fills                                 | Aether in the circular arena; Ghost Train circles outside        | Burn Aether; tanks face their cone away and party dodges center cones | Full Doom-engine Power wipes; cones hit the party if aimed through it        | Thonky, Console Games Wiki, Icy Veins | High       |
| Arcane Revelation resolves at the circle's stopped diamond position         | Circle moves around a diamond; Doomtrain's hands close           | Move to the safe side when the hands close                            | A late large AoE explodes at the final circle position; final car repeats it | Thonky, Console Games Wiki, Icy Veins | High       |
| Shared towers require the party for every hit                               | Derailment Siege or Battering Arms tower                         | Soak and remain stacked                                               | Both are three-hit shared damage                                             | Thonky, Console Games Wiki, Icy Veins | High       |
| Derail kills the current car                                                | Derail cast after the first shared tower                         | Take the rear/south teleporter                                        | Remaining on the destroyed car is fatal                                      | Thonky, Console Games Wiki, Icy Veins | High       |

## Cast and geometry audit

Local normal-mode Action entries (`Cast100ms`) are: Lightning Express `45618` (60), Windpipe `45625` (60), Turret Crossing `45628` (30), Head-on Emission `45634`/`45636` (60), Runaway Train `45638` (50), Aether Surge `45642` (60), Derailment Siege `45648` (60), Derail `45653` (101), Arcane Revelation `47527` (20), and Battering Arms `47529` (60).

Cards publish cast bars only where practitioner sources name that cast as a usable reaction cue: Lightning Express, Windpipe, Head-on Emission, Arcane Revelation, Derailment Siege/Battering Arms, and Derail. Turret glow, the Aether/outer train, and the hands/circle geometry are more actionable than their casts, so their cards do not use `castBar`.

No arena visual is published. Every train car uses a different box/platform layout, and the sources describe boss-front, rear/south transport panel, and elevation without verifying a stable north/player-entry coordinate frame. The guide uses relative geometry only.

## Editorial decisions

- Lightning Express is the lead: it combines a four-column visual read, elevation distinction, and a knockback that can kill on the narrow car.
- Head-on Emission, Windpipe, and turret cover are retained because they are quick geometry checks that repeatedly punish a wrong level or lane.
- The Aether burn, Arcane Revelation, shared towers, and Derail cover the mandatory intermission and final-car wipe risks.
- Lightning Burst, Unlimited Express, Shockwave, ordinary raid damage, and the fall-off warning are omitted: their immediate responses are conventional or already implicit in the more consequential calls.

## Sources

- [Hell on Rails — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Hell_on_Rails) (normal-mode guide, oldid `1436837`)
- [Hell on Rails Trial Guide — Icy Veins](https://www.icy-veins.com/ffxiv/hell-on-rails-trial-guide)
- [Hell on Rails — Trial Guide — Thonky](https://www.thonky.com/final-fantasy-xiv/duties/hell-on-rails)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm a hard target on Doomtrain advances tracking once using `BNpcName` `14284`, and confirm there is no usable Duty Information objective index.
- Confirm the current English cast-bar presentation and ordering for all cards carrying `castBar`, particularly Arcane Revelation's short initial cast.
- Confirm the exact first/second final-car Arcane Revelation safe spots and that the rear/south wording remains correct under the player-facing camera.
- Confirm normal-mode Aether's target identity and the exact timing of tanks' alternating Ghost Train cones before adding target or phase triggers.
