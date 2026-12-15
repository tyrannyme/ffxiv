# The Tower of Babil

Research date: 2026-08-09

Guide scope: current The Tower of Babil only; CFC 785

Artifact state: schema v3, generated, unreviewed

## Stable identity

| Field                      | Verified value     | Evidence                                |
| -------------------------- | ------------------ | --------------------------------------- |
| Content Finder Condition   | 785 (`cfc:785`)    | Local CFC row and duty packet           |
| English duty name          | The Tower of Babil | CFC row / packet                        |
| Territory                  | 969                | CFC row / packet                        |
| Content type / difficulty  | Dungeon / Normal   | CFC row / packet                        |
| Level / minimum item level | 83 / 505           | CFC row / packet                        |
| Banner image               | 112436             | `ContentFinderCondition.Image` / packet |

### Tracking identities

The guide uses `sequence` tracking with target watches only. Objective indices are deliberately
omitted: the visible objective list has arrival and clear rows, but its live Agent Bridge mapping was
not verified.

| Order | Encounter | `BNpcName` row |
| ----- | --------- | -------------: |
| 1     | Barnabas  |          10279 |
| 2     | Lugae     |   10281, 10282 |
| 3     | Anima     |   10285, 10288 |

The IDs are verified `BNpcName` rows, never BossMod OIDs or BNpcBase IDs. The route lists the same
three encounters in this order. AutoDuty's spelling `Barunaba` is not a BNpcName match and was not
used as a tracking identity.

## Evidence matrix and editorial result

| Claim / tell | Player action | Consequence | Evidence | Confidence | Placement |
| --- | --- | --- | --- | --- |
| Barnabas's polarity line pushes matching signs and pulls opposite signs | Stand close for push, far for pull | Line AoE or electric rim | Console Games Wiki; Thonky; BossMod | Verified, high | Barnabas lead |
| Dynamic Scrapline repeats polarity around a point-blank circle | Stand in to be pushed, edge to be pulled | Circle or electric rim | Console Games Wiki; Thonky; BossMod | Verified, high | Barnabas support |
| Lugae's purple plate grants Minimum for Chakram; green plate grants Toad to clear Downpour's Breathless | Use the matching plate | Arena-wide Chakrams / accumulating fatal Breathless | Console Games Wiki; Thonky; Icy Veins; BossMod | Verified, high | Lugae lead |
| Lunar Nail links enclose unsafe quadrants for Phantom Pain | Move to an incomplete quadrant | Large square AoE | Console Games Wiki; Thonky; Icy Veins; BossMod | Verified, high | Anima lead |
| Aetherial Pull tethers each player to a corner orb after the center line | Wait for the line, then run from your orb | Heavy hit and Vulnerability Up | Console Games Wiki; Thonky; Icy Veins; BossMod | Verified, high | Anima support |
| Two sequential sets of Obliviating Claws cross the arena | Take the first gap, then turn for the second | Line AoEs | Console Games Wiki; Thonky; Icy Veins; BossMod | Verified, high | Anima support |

## Strict visible-cast audit

The listed cards use a cast bar only where current practitioner sources describe the named cast as a
reaction cue and BossMod confirms its timed action. `Aetherial Pull` and `Obliviating Claw` remain
plain: their useful cues are the tether and spawned claws, not their cast names.

| Included card              | Usable player-visible cue                    | Cast-bar decision                                                                                |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Dynamic Pound              | Cast plus the visible polarity line          | `Dynamic Pound`; timed 7.0s cast and cue corroborated                                            |
| Dynamic Scrapline          | Cast plus boss polarity / point-blank circle | `Dynamic Scrapline`; timed 7.0s cast and cue corroborated                                        |
| Magitek Chakram / Downpour | Their casts and activated colored plates     | `Magitek Chakram`, alternate `Downpour`; timed 5.0s casts and direct panel response corroborated |
| Lunar Nail                 | Cast and linked nails                        | `Lunar Nail`, followed by `Phantom Pain`; timed actions and reaction geometry corroborated       |
| Aetherial Pull             | Orb tether after Pater Patriae               | No cast bar: tether is the actionable cue                                                        |
| Obliviating Claw           | Spawn order and facing of claws              | No cast bar: spawned geometry is the actionable cue                                              |

## Deliberate omissions

- No arena visual: player entry, north/boss-facing edge, and every hazard orientation were not
  verified against current footage or a screenshot.
- No objective indices: live Duty Information mapping requires Agent Bridge verification.
- Routine stack, line, raidwide, and chasing-AoE handling: these did not outrank the selected
  reaction-critical mechanics in a sparse guide.
- Anima's Imperatum damage check and Oblivion: mechanically important but less useful as immediate
  universal movement advice than the selected phase-two claw response.

## Sources

- [Console Games Wiki: The Tower of Babil](https://ffxiv.consolegameswiki.com/wiki/Tower_of_Babil),
  retrieved 2026-08-09. Current duty page supplies encounter order, mechanic resolution, objective
  wording, and the Anima phase sequence.
- [Thonky: The Tower of Babil - Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-tower-of-babil),
  retrieved 2026-08-09. Independent mechanic account corroborating polarity positions, plates,
  nails, tether timing, and sequential claws.
- [Icy Veins: The Tower of Babil Quick Dungeon Tips and Guide](https://www.icy-veins.com/ffxiv/the-tower-of-babil-quick-dungeon-tips-and-guide),
  retrieved 2026-08-09. Independent quick-guide corroboration for panels, nails, orb tethers, and
  final-phase nail lines.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC identity,
  territory, banner, BNpcName rows, and English action names/cast durations.
- Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7`: route order only.
- Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: action IDs, cast durations,
  shapes, pull distance, and phase mechanics; used to verify facts, not editorial priority.

## Still to check in the game

1. Confirm CFC 785 and territory 969 in a live duty snapshot.
2. Confirm each target watch exposes the listed BNpcName row and advances once.
3. Confirm the six live Duty Information rows map to the observed bosses before assigning any
   `objectiveIndex`.
4. Observe each published cast in the live target UI; retain its `castBar` only if exact English text
   and practical visibility are confirmed.
5. Verify polarity timing, plate usability during overlapping attacks, and Anima's lower-arena claw
   ordering in a synced run.
