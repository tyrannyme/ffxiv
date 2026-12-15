# The Minstrel's Ballad: Nidhogg's Rage

## Stable identity and tracking

- CFC 170 — The Minstrel's Ballad: Nidhogg's Rage; territory 566; Extreme trial; level 60; minimum item level 220; banner 112161. This is not CFC 169, the normal story trial The Final Steps of Faith.
- The guide uses `single-boss` tracking. Local `BNpcName` row 3458 is `Nidhogg`; it and the display-name fallback are the only stable published encounter entry signal. No Duty Information objective index is asserted.
- Local action rows 6037–6077 form the duty's contiguous action set. Published cast action IDs are `6044` Hot Wing, `6046` Hot Tail, and `6072` Akh Morn. This association is supported by the unique contiguous local action block, but live casts still need confirmation.

## Run-mode separation

- **Normal story trial:** CFC 169 has a separate guide and must not be used as this Extreme's strategy. The Extreme adds tether, tower, and expanded final-phase checks absent from a normal-trial plan.
- **Synced / minimum item level:** all boss cards are written for this progression and need pre-agreed tower, tether, and Flame Blast assignments.
- **Unrestricted / unsynced:** modern damage can skip thresholds and later mechanics. The guide marks it separately so a farming pull is not treated as a fixed rehearsal timeline.

## Prioritized reactions

| Priority  | Player-visible tell                                      | Command                                                      | Consequence / evidence                                                                                                                | Confidence |
| --------- | -------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Lead      | Four Darkdragon Dive towers appear with High Jump marks. | Fill your assigned tower; drop High Jump at the edge.        | Unfilled towers and failed follow-up tether/tower assignments are wipe-critical. Console Games Wiki; Eorzean Tavern.                  | High       |
| Support   | Shadow Brobinyak, Shadow Falak, and Shadow Dragon spawn. | Tank the side adds apart; kill every add before Chorus.      | A surviving add at Final Chorus wipes. Console Games Wiki; Eorzean Tavern; Aspects of Love.                                           | High       |
| Support   | Blue Fang and red Claw tethers appear.                   | Fangbound avoid damage; Clawbound pop your orbs.             | Damage heals Fang; Claw needs tethered orb damage. Console Games Wiki; Eorzean Tavern; Aspects of Love.                               | High       |
| Support   | Nidhogg appears at an edge with Horrid Roar markers.     | Find his lane, then spread in the safe half.                 | Cauterize covers half the arena; floor Roar inflicts Hysteria. Console Games Wiki; Eorzean Tavern; CleeS.                             | High       |
| Support   | `Hot Wing` or `Hot Tail` cast begins.                    | Wing: use his body line. Tail: move to his sides.            | The cast order changes, so the cast bar is the reaction cue. Console Games Wiki; CleeS; local Action.                                 | High       |
| Support   | `Akh Morn` starts on its marked target.                  | Stack and mitigate every Akh Morn; swap before eight stacks. | It begins at four hits and grows; Bitter Hate at eight is lethal. Console Games Wiki; Eorzean Tavern; CleeS.                          | High       |
| Reference | Flame Blast clusters appear with a Hot cast.             | Read the Hot cast and move after each Flame Blast explodes.  | The alternating patterns combine ground/sky Roars, line attacks, and sequenced explosions. Console Games Wiki; CleeS; Eorzean Tavern. | High       |

## Cast audit

|   Action ID | Exact English name  | Timed local cast | Published as a useful player cue                                                                                           | Treatment                                    |
| ----------: | ------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
|        6039 | Cauterize           | 4.5 s            | The visible edge position and charge lane, not a target-bar cast, are the reliable cue.                                    | No `castBar`; no tracking cast trigger.      |
|        6042 | Horrid Roar         | 3.5 s            | Markers and floor circles are the actionable cues.                                                                         | No `castBar`.                                |
| 6044 / 6046 | Hot Wing / Hot Tail | 4.0 s / 4.0 s    | Current guides explicitly tell players to read the cast, and local data confirms timed casts.                              | One `castBar`: Wing primary, Tail alternate. |
|        6049 | Darkdragon Dive     | 6.0 s            | Towers and High Jump markers, not the name, drive player assignment.                                                       | No `castBar`.                                |
|        6061 | Eye of the Tyrant   | 5.0 s            | It supports the Fang/Claw sequence, but sources do not establish a standalone fast reaction for the card.                  | Omitted as a cast cue.                       |
|        6068 | Ala Morn            | 4.0 s            | Routine tank mitigation; lower priority than shared wipe checks.                                                           | Omitted.                                     |
|        6072 | Akh Morn            | 5.0 s            | CleeS explicitly identifies the cast; current sources identify the multi-hit stack and local data confirms its timed cast. | `castBar` present.                           |
|        6075 | Flame Blast         | 10.5 s           | The orbs and accompanying Hot cast determine the movement pattern.                                                         | No `castBar`; no unverified geometry visual. |

## Geometry and exclusions

- No arena visual is published. North, player entry, coordinate frame, and the exact orientation of the final Flame Blast patterns have not been verified against current video or a screenshot.
- The guide intentionally omits routine Scarlet Whisper / Deafening Bellow coverage. It also does not publish unverified cast-based phase tracking. The target signal remains Nidhogg and duty completion remains the bridge completion event.

## Conflicts and checks left

- CleeS describes the final phase as a separate sixth phase, while current sources consolidate it as the Heart of the Dragon final phase. The guide is reaction-led and makes no numbered-phase promise.
- Verify that BNpcName 3458 is reported across dragon and humanoid forms, and that Raid Mode advances from Prep exactly once.
- Verify 6039/6044/6046/6072 against live casts before relying on those IDs for display or tracking; action IDs are never used as tracking triggers in this guide.
- Confirm the current assignment convention and safe paths for both Flame Blast patterns at minimum item level. Add an arena visual only after orientation is proven.
- Confirm add kill timing and the exact live Bitter Hate cadence under current sync.

## Sources

- Local `ContentFinderCondition`, `BNpcName`, and `Action` sheets from `.repos/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; retrieved 2026-08-09.
- [Console Games Wiki — The Minstrel's Ballad: Nidhogg's Rage](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Nidhogg%27s_Rage); retrieved 2026-08-09.
- [Eorzean Tavern — Nidhogg's Rage guide](https://eorzeantavern.com/nidhoggs-rage/); retrieved 2026-08-09.
- [CleeS — Nidhogg EX guide](https://clees.me/guides/nidhogg-ex/1000/); retrieved 2026-08-09.
- [Aspects of Love — Heavensward Extremes](https://aspectsof.love/docs/ffxiv/extremes/heavens/); retrieved 2026-08-09.
