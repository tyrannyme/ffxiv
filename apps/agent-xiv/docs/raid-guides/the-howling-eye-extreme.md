# The Howling Eye (Extreme)

Scope: **The Howling Eye (Extreme)** only—CFC 65, level 50 eight-player Extreme trial. This excludes
CFC 58 (Normal), CFC 61 (Hard), Unreal, and The Weapon's Refrain (Ultimate).

## Stable identity and tracking

- Authoring packet: CFC 65 is The Howling Eye (Extreme), territory 297, trial/extreme, level 50,
  minimum iLvl 65, banner 112030. Garuda's confirmed BNpcName is **1644**.
- Tracking is `single-boss`: target acquisition of Garuda / BNpcName 1644 opens the sole encounter
  surface. Objective indexes and a robust phase-entry signal are unknown, so no phase tracking is
  published.
- Local BossMod identifies this exact CFC module as `Ex2Garuda` (GroupID 65, NameID 1644). It confirms
  the Spiny Plume's Thermal Low / Super Cyclone interaction, delayed Gigastorm shield, sister adds,
  and the relevant early monolith / Aerial Blast structure.

## Prioritized claims

| Placement | Visible cue | Player action | Consequence | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| Lead | Spiny Plume appears with Razor Plumes; Garuda vanishes | Leave Spiny alive, then kill it and enter its shield only after Garuda vanishes | An early death provides no shield; missing the later shield wipes to Garuda's return attack | Console Games Wiki, Eorzean Tavern, BossMod | High |
| Support | Spiny's target reaches two Thermal Low stacks | Tanks swap its enmity | A third stack triggers lethal Super Cyclone | Console Games Wiki, Eorzean Tavern, FFXIV Info, BossMod | High |
| Support | Chirada and Suparna arrive | Tanks separate them; party focuses one at a time | They take less damage while close together; unresolved adds are dangerous | Console Games Wiki, Eorzean Tavern, FFXIV Info, BossMod | High |
| Support | Satin Plume appears | Kill it before other plumes | Its party-wide sleep causes collapse / wipes | Console Games Wiki, Eorzean Tavern, BossMod | High |
| Reference | Early stone pillars | Keep plumes and splash damage off them | Too few pillars make the unavoidable Reckoning wipe | Console Games Wiki, Eorzean Tavern, FFXIV Info, BossMod | High |

## Cast-bar audit

| Card                  |                 Relevant action IDs | Published cast bar? | Rationale                                                                                                                                                                                    |
| --------------------- | ----------------------------------: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spiny timing / shield | Gigastorm 1555; Mistral Shriek 1384 | No                  | Local code confirms timed casts but practitioner evidence does not establish the exact client cast as the useful reaction cue. The visible add state and Garuda's disappearance are clearer. |
| Thermal Low           |    Cyclone 1556; Super Cyclone 1557 | No                  | Both are uncast in local code; the stack count is the reaction cue.                                                                                                                          |
| Sisters and Satin     | Thermal Tumult 1551; sister attacks | No                  | Their useful cues are target/add state rather than a confirmed useful cast-bar reaction.                                                                                                     |
| Monoliths             |                   Aerial Blast 1554 | No                  | It is a timed cast, but monolith preservation must happen beforehand and no immediate reaction card is published.                                                                            |

## Source and conflict notes

- [Console Games Wiki: The Howling Eye (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Howling_Eye_(Extreme)>)
  retrieved 2026-08-09 distinguishes this CFC 65 Extreme trial from Normal, Hard, and Ultimate, and
  corroborates Spiny timing, two-stack swaps, shield use, sister separation, Satin priority, and
  monolith risk.
- [Eorzean Tavern: Garuda Extreme Guide](https://eorzeantavern.com/the-howling-eye-extreme/)
  retrieved 2026-08-09 independently corroborates the Spiny shield / Thermal Low wipe loop, sister
  separation, Satin priority, and early pillar consequence.
- [FFXIV Info: Garuda (Extreme) Trial](https://www.ffxivinfo.com/trials/garuda-extreme) retrieved
  2026-08-09 corroborates Spiny's third-stack wipe and the need to keep the sisters apart, but differs
  from other current sources on which sister is the conventional first kill. The guide therefore gives
  no fixed order.
- Local [BossMod Ex2Garuda](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex2Garuda) at
  revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` confirms CFC/BNpc identity, cast durations,
  the Spiny shield behavior, and action consequences. Local game-data revision:
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- No source reviewed for this exact Extreme fight establishes an add tether as a reaction cue. The
  guide intentionally states the corroborated separation mechanic only, rather than importing the
  Hard-mode green/red tether advice.
- Fixed clockwise/cardinal strategies and an arena visual are omitted: sources differ on positions,
  and their geometry was not independently verified.

## Still to check in the game

- Confirm that the Garuda target trigger does not duplicate or reset within Raid Mode through her
  disappear / reappear cycles.
- Verify at level sync that killing Spiny after Garuda vanishes consistently gives players enough time
  to leave Gigastorm and enter the shield before the return attack.
- Confirm whether rapid unsynced damage can skip add loops; tracking should remain on Garuda even when
  cards are skipped.
