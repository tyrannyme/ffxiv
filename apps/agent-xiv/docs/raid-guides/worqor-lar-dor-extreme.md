# Worqor Lar Dor (Extreme)

Retrieved 2026-08-09. This note is scoped strictly to synced CFC 833, `Worqor Lar Dor (Extreme)`;
it does not cover CFC 832 (the level 93 Normal trial).

## Identity and tracking

- Local `ContentFinderCondition` data identifies CFC 833 as an Extreme trial in territory 1196,
  level 100, minimum item level 690, with banner image 112563.
- `BNpcName` row 12854 is `Valigarmanda`. BossMod's CFC 833 module independently uses `NameID` 12854. Use this ID plus the defensive name fallback for the target watch.
- Use `phased-single-boss` tracking. The same boss remains the encounter surface. `Skyruin` 38340
  reliably enters Flame; the next two phases are selected in either Ice/Lightning order by casts
  36817 and 38339, so their shared tracking phase deliberately avoids a false fixed order. No Duty
  Information objective index is published without live bridge verification.

## Prioritized evidence matrix

| Priority  | Tell                                            | Reaction                                                        | Consequence                                                                     | Evidence                                                 | Confidence |
| --------- | ----------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------- | ---------- |
| Lead      | `Mountain Fire` cast; front tower               | Tanks alternate mitigated soaks; party uses the space behind it | Unsoaked or poorly mitigated towers and the following frontal cone are lethal   | Icy Veins, Game8, BossMod AID 36876 / tower 36889        | High       |
| Support   | `Triscourge` after a Skyruin; elemental icons   | Resolve assigned fire/ice/lightning job using the changed floor | Incorrect stack/spread, movement, or levitation state kills or disables players | Icy Veins, Game8, BossMod AID 36839 and phase components | High       |
| Support   | `Thunderous Breath`; Arcane Spheres             | Levitate and use an empty lane                                  | The breath is arena-wide; sphere lines remove most lanes                        | Icy Veins, Game8, BossMod AIDs 36834/39002               | High       |
| Support   | `Hail of Feathers`; six feathers                | Kill at least one feather before `Blighted Bolt`                | Feather proximity hits and blasts compound with later movement checks           | Icy Veins, Game8, BossMod AIDs 36829/36831-33            | High       |
| Support   | `Ruinfall`; two center towers and south circles | Tanks share center; take knockback north                        | The tower and displacement can kill tanks or land players in south circles      | Icy Veins, Game8, BossMod AIDs 36860-63/39130            | High       |
| Reference | `Ice Talon`; markers on both tanks              | Tanks split; party leaves both circles                          | Overlapping circular tankbusters kill or heavily punish the group               | Icy Veins, Game8, BossMod AIDs 36858-59                  | High       |

## Cast audit and editorial decisions

- Published cast bars are exact English `Action` names and have visible timed boss casts in local
  data: `Mountain Fire` (36876), `Triscourge` (36839), `Thunderous Breath` (36834), `Hail of
Feathers` (36829), `Ruinfall` (36860), and `Ice Talon` (36858). Icy Veins and Game8 both use
  them as player-facing mechanic names; BossMod confirms the action-to-resolution mapping.
- `Blighted Bolt` is presented as a sequential follow-up cast to `Hail of Feathers`; it is not
  claimed as the initial reaction cue.
- Mountain Fire leads because it imposes immediate, differentiated tank responsibility while also
  determining the party's safe wedge. Triscourge is kept concise because its specific role/timer
  assignment is party-strategy dependent.
- No arena visual is authored. The local module establishes a 40-by-30 rectangular arena and
  mechanics' relative geometry, but no reviewed source establishes the UI coordinate frame,
  player entry direction, and every combined safe lane.

## Conflicts and checks left

- The second and third Skyruin elements may occur in either Lightning/Ice order in a live pull.
  The shared phase recognizes either first cast; the written mechanic cards are order independent.
- Confirm live Agent Bridge behavior for target tracking during the Beacon add check, phase
  transitions after a wipe, Duty Information objectives, and duty completion.
- Confirm current Party Finder role/timer assignments for Triscourge before adding position-specific
  instructions. This guide intentionally describes only universal state requirements.

## Sources

- [Icy Veins: Worqor Lar Dor (Extreme) Trial Guide](https://www.icy-veins.com/ffxiv/worqor-lar-dor-extreme-trial-guide)
- [Game8: Worqor Lar Dor (Extreme) Trial Guide](https://game8.co/games/Final-Fantasy-XIV/archives/462908)
- [BossMod: Ex1 Valigarmanda](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex1Valigarmanda)
- Local [ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/ContentFinderCondition.csv),
  `BNpcName.csv`, and `Action.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`
