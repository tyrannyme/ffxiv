# Alphascape V1.0

## Stable identity

- **Duty:** CFC 587, _Alphascape V1.0_; normal raid, level 70, minimum item level 355.
- **Territory:** 798 (`z3oc`); its CFC field is 587. The CFC banner is 112312.
- **Encounter:** one boss surface, Chaos. This is a `single-boss` guide; no Duty Information
  objective index or live `BNpcName` row was locally verified, so tracking defensively uses the
  exact English target name rather than inventing an ID.
- **Data basis:** local `ContentFinderCondition`, `TerritoryType`, `BNpcName`, `BNpcBase`, and
  `Action` sheets at ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized claims

| Placement | Tell                                                                              | Action                                                                               | Consequence                                                 | Evidence                                           | Confidence |
| --------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------- | -------------------------------------------------- | ---------- |
| Lead      | Longitudinal/Latitudinal Implosion marks two opposing halves, then the other pair | Start in the unmarked half; cross after the first blast                              | Remaining in the original safe half takes the delayed blast | Console Games Wiki, MTQcapture, Action 12625/12626 | High       |
| Support   | Inferno leaves a small center safe circle; Cyclone makes a central tornado        | Stay center for Inferno; hug the tornado edge and aim for a corner for its knockback | Fire field damage or an arena fall                          | Console Games Wiki, MTQcapture, Action 12645/12647 | High       |
| Support   | Bowels of Agony sets everyone to 1 HP and applies role-based debuffs              | Heal immediately; tanks/healers stack donuts, DPS spread circles                     | Unhealed follow-up or overlapping AoEs                      | Console Games Wiki, MTQcapture, Action 12649       | High       |
| Support   | Chaos departs and a targetable Dark Crystal appears                               | Kill the crystal before Dark Aether fills                                            | Soul of Chaos wipes at full gauge                           | Console Games Wiki, MTQcapture                     | High       |
| Reference | Chaos pulls back an arm at the main target                                        | Tank mitigates Chaotic Dispersion                                                    | Heavy tankbuster damage                                     | Console Games Wiki, MTQcapture, Action 12623       | Medium     |

## Cast audit

The local English Action sheet records positive cast times for `Chaotic Dispersion` (12623,
5.0s), `Longitudinal Implosion` (12625, 4.0s), `Latitudinal Implosion` (12626, 4.0s),
`Inferno` (12645, 5.0s), `Cyclone` (12647, 5.0s), and `Bowels of Agony` (12649, 5.0s).
Console Games Wiki presents each as a recognizable mechanic and describes its player action;
the normal-mode MTQcapture guide is independent corroboration. Therefore the guide uses these
exact names as cast-bar recognition aids. `Dark Crystal` remains plain text: the practical cue is
Chaos leaving and the crystal appearing, not a verified player-visible cast.

## Sources

- [Console Games Wiki: Alphascape V1.0](https://ffxiv.consolegameswiki.com/wiki/Alphascape_V1.0),
  retrieved 2026-08-09. Explicitly distinguishes normal mode and documents the arena, implosion
  sequence, elemental phases, Bowels of Agony, tankbuster, and Dark Crystal check.
- [MTQcapture: Alphascape V1.0 (Normal) Raid Guide](https://www.youtube.com/watch?v=KkHXEFD21bw),
  published 2018-09-22, retrieved 2026-08-09. Independent normal-mode mechanic walkthrough.
- Local game sheets from
  [ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en),
  revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, retrieved 2026-08-09.

## Conflicts and checks left

- Do not import O9S advice: this artifact is strictly CFC 587 normal mode, where the cited source
  documents orange ground telegraphs.
- The elemental branch is conditional (Damning Edict selects Tsunami/Earthquake; the other opening
  selects Inferno/Cyclone). The guide only surfaces the two high-value Inferno/Cyclone reactions;
  validate their current normal-mode cadence in a live run.
- A live test still needs to verify Chaos's live `BNpcName` row, the exact visible cast strings, no
  objective rows, and safe knockback positioning on the current arena. No arena visual is published
  because north, entry edge, and coordinate orientation were not independently checked.
