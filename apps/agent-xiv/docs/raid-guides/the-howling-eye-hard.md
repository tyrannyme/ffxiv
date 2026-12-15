# The Howling Eye (Hard)

Scope: **The Howling Eye (Hard)** only—CFC 61, level 50 eight-player trial. This excludes CFC 58
(Normal) and CFC 65 (Extreme).

## Stable identity and tracking

- Authoring packet: CFC 61 is The Howling Eye (Hard), territory 294, trial/hard, level 50, minimum
  iLvl 52, banner 112023. Garuda's confirmed BNpcName is **1644**.
- Tracking is `phased-single-boss`: Garuda target acquisition begins the monolith phase; Garuda's
  confirmed Aerial Blast action (1385) begins the storm-phase surface. Objective indexes are unknown.
- Local encounter code confirms the relevant actions: Slipstream 1382 (2.5s), Mistral Shriek 1384
  (3s), Aerial Blast 1385 (4s), Eye of the Storm 1387 (3s), Mistral Song 1390 (3s), and the add
  priorities represented by its AI hints.

## Prioritized claims

| Placement | Visible cue                                                | Player action                                           | Consequence                                            | Evidence                                | Confidence |
| --------- | ---------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------- | ---------- |
| Lead      | Central monolith stacks                                    | Keep Garuda, Friction splash, and Razor Plumes off them | Damaged / destroyed monoliths make Aerial Blast lethal | Console Games Wiki, FFXIV Info, BossMod | High       |
| Support   | Garuda relocates and begins Mistral Shriek or Mistral Song | Hide behind a monolith to break line of sight           | Heavy line-of-sight blast                              | Console Games Wiki, FFXIV Info, BossMod | High       |
| Support   | Satin Plume appears                                        | Kill it before Razor Plumes                             | Party-wide sleep                                       | Console Games Wiki, FFXIV Info, BossMod | High       |
| Support   | Chirada and Suparna have green / red tethers               | Burn green tether first; tanks separate the other add   | Green heals Garuda; red raises her damage              | Console Games Wiki, FFXIV Info, BossMod | High       |

## Cast-bar audit

| Card                   |    Actions | Published cast bar?                | Rationale                                                                                                                                  |
| ---------------------- | ---------: | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Mistral cover          | 1384, 1390 | Yes: Mistral Shriek / Mistral Song | Both are confirmed timed casts and the exact cast is a useful cue to take cover.                                                           |
| Aerial Blast           |       1385 | No                                 | It drives tracking, but its damage has already been determined by monolith preservation; no immediate positional instruction is published. |
| Plume and tether cards |          — | No                                 | Their useful cues are visible target/add state, not a reliable player-visible cast.                                                        |

Eye of the Storm's visible outer ring and ordinary Slipstream facing remain verified but are omitted
from the surface as familiar reactions that do not outrank monolith, cover, sleep, or clone priority.

## Source and conflict notes

- [Console Games Wiki: The Howling Eye (Hard)](<https://ffxiv.consolegameswiki.com/wiki/The_Howling_Eye_(Hard)>)
  was retrieved 2026-08-09. It distinguishes this trial from Normal and Extreme and supplies the
  current strategy, add priorities, and phase transition summary.
- [FFXIV Info: Garuda (Hard) Trial](https://www.ffxivinfo.com/trials/garuda-hard) was retrieved
  2026-08-09. It independently corroborates monolith preservation, green-tether priority, Satin
  Plume sleep, and the tornado/center transitions.
- Local [BossMod T06GarudaH](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T06GarudaH/T06GarudaH.cs)
  at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` confirms cast durations, shapes, line of
  sight behavior, target IDs, and add identities. Local game-data revision:
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Sources differ on exact legacy positioning (north/west arrangements and rotation routes), so the
  guide intentionally omits fixed arena geometry and a visual.

## Still to check in the game

- Confirm Raid Mode receives Garuda's Aerial Blast 1385 early enough that the storm phase advances
  only once and without obscuring the lead card beforehand.
- Confirm both Mistral cast bars are player-visible in the current client at level sync.
- Confirm whether rapid unsynced damage can skip the add / storm transitions; retain target and cast
  tracking even when cards are skipped.
