# The Aetherfont

Research date: 2026-08-09

Guide scope: current normal dungeon only; CFC 822

Artifact state: schema v3, generated, unreviewed

## Stable identity and tracking

| Field                               | Verified value   | Evidence                                  |
| ----------------------------------- | ---------------- | ----------------------------------------- |
| Content Finder Condition            | 822 (`cfc:822`)  | Current `ContentFinderCondition` game row |
| English duty name                   | The Aetherfont   | Current CFC row                           |
| Territory                           | 1126             | Current CFC row                           |
| Content type / difficulty           | Dungeon / normal | Current CFC row                           |
| Required level / minimum item level | 90 / 605         | Current CFC row                           |
| Banner image                        | 112521           | `ContentFinderCondition.Image` on CFC 822 |

Tracking mode is `sequence`; objective indexes are deliberately omitted pending a live Duty Information
check. The target identities are verified current `BNpcName` rows, independently matching pinned
BossMod CFC modules:

| Order | Encounter   | `BNpcName` row |
| ----- | ----------- | -------------: |
| 1     | Lyngbakr    |          12336 |
| 2     | Arkas       |          12337 |
| 3     | Octomammoth |          12334 |

## Prioritized claims

| Tell                                              | Player action                                             | Consequence                                                            | Evidence                            | Confidence |
| ------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------- | ---------- |
| Lyngbakr leaves short and tall crystals           | Let short crystals resolve, then use their cleared ground | The tall crystal explosions cover much more arena                      | Icy Veins, Thonky, BossMod          | High       |
| Floodstide marks all players, then a stack marker | Spread, then stack                                        | Avoid overlapping personal circles before the shared hit               | Icy Veins, Thonky, BossMod          | High       |
| Arkas jumps and leaves lightning trails           | Move between trails after each landing resolves           | Expanding lightning lanes deal avoidable damage                        | Icy Veins, Thonky, BossMod          | High       |
| Lightning Claw stack marker                       | Stack, then leave the impact                              | Its impact location becomes a delayed danger circle                    | Thonky, Console Games Wiki, BossMod | High       |
| Octomammoth tentacles appear on platforms         | Take the platform with no tentacles facing it             | Tentacle cones and subsequent Wallop lines cover unsafe platforms      | Icy Veins, Thonky, BossMod          | High       |
| Breathstroke begins                               | Use the rear platform's tentacle-free edge                | The frontal breath and tentacle sequence otherwise cover the platforms | Icy Veins, PCGamesN, BossMod        | High       |

## Strict visible-cast audit

Positive `Cast100ms` only establishes a timed cast. A `castBar` is published only when practitioner
sources identify the named cast as a useful reaction cue.

|     Action ID | Exact English action    |         Cast | Decision                                                                                |
| ------------: | ----------------------- | -----------: | --------------------------------------------------------------------------------------- |
| 33335 / 33338 | Body Slam / Upsweep     |  3.0s / 5.0s | Included together; the casts establish the crystal explosion sequence.                  |
| 33341 / 33343 | Floodstide / Tidalspout |  3.0s / 5.0s | No cast bar; party markers, rather than cast text, are the actionable cue.              |
|         33344 | Tidal Breath            |         5.0s | Omitted; conventional frontal, lower priority.                                          |
| 33358 / 33359 | Lightning Leap          |  4.0s / 5.0s | Included; current guides explicitly name the cast/jump as the lightning-path cue.       |
| 34318 / 34321 | Lightning Rampage       |  4.0s / 5.0s | Included as alternate cast name for the repeated Leap pattern.                          |
|         34712 | Lightning Claw          |         5.0s | No cast bar; the stack marker and resulting ground circle are the useful cues.          |
|         33347 | Octostroke              |        16.0s | Included; guides describe this cast as the tentacle-platform decision point.            |
|         34551 | Breathstroke            |        16.5s | Included; guides describe its combined tentacle/breath geometry.                        |
|         33354 | Tidal Breath            |        10.0s | Omitted; conventional frontal, lower priority.                                          |
| 33352 / 33353 | Saline Spit             |  3.0s / 6.0s | Omitted; visible platform orbs are the reaction cue and the mechanic is lower priority. |
| 33349 / 33351 | Telekinesis             | 5.0s / 10.0s | Omitted; tethered pillars, not cast text, are the useful cue.                           |

No cast-bar treatment is inferred from action IDs alone. BossMod verifies identities, durations, and
shapes; practitioner sources corroborate player-visible advice.

## Deliberate omissions

- No trash cards: current guides identify no high-consequence trash mechanics requiring a lead card.
- Lyngbakr's Tidal Breath and Sonic Bloop, Arkas's Ripper/Spinning Claw, and Octomammoth's ordinary
  raidwides and spread markers are conventional or lower priority than the selected reaction cards.
- No arena visual: no current video/screenshot verification establishes a stable north/entry frame and
  every platform hazard orientation.
- No objective indexes: published objective text does not establish the in-game `objectiveIndex` mapping
  to each boss without live Duty Information validation.

## Sources

- [Icy Veins — The Aetherfont Full Dungeon Guide](https://www.icy-veins.com/ffxiv/the-aetherfont-full-dungeon-guide), retrieved 2026-08-09, provides encounter sequence and player reactions.
- [Thonky — The Aetherfont dungeon guide](https://www.thonky.com/final-fantasy-xiv/duties/the-aetherfont), retrieved 2026-08-09, independently corroborates the selected casts, markers, and safe positions.
- [Console Games Wiki — The Aetherfont](https://ffxiv.consolegameswiki.com/wiki/The_Aetherfont), retrieved 2026-08-09, provides current duty metadata, objectives, and Arkas marker behavior.
- [PCGamesN — The Aetherfont mechanics](https://www.pcgamesn.com/final-fantasy-xiv-a-realm-reborn/the-aetherfont), retrieved 2026-08-09, independently corroborates Lightning Leap/Rampage and Breathstroke positioning.
- [BossMod The Aetherfont modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D12Aetherfont), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, verifies `NameID`s, action IDs, casts, and hazard shapes.
- Local game-data local revisions: FFXIV datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

1. Confirm CFC 822 / territory 1126 and the target rows 12336, 12337, and 12334 in a live bridge duty snapshot.
2. Confirm the rendered progress rail and exact Duty Information objective-to-boss mapping before adding any `objectiveIndex` values.
3. Confirm Body Slam, Upsweep, Lightning Leap, Lightning Rampage, Octostroke, and Breathstroke display those exact English casts on the live player surface.
4. Confirm the Breathstroke rear-platform safe edge and all platform/tentacle orientation against live video or a current duty run before adding an arena visual.
