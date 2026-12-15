# Castrum Abania

## Stable identity

- Content Finder Condition `242`: **Castrum Abania**; normal dungeon, level 69, minimum item level 260, territory `1145`, and CFC banner image `112230`.
- Tracking mode: `sequence`. No objective indexes are emitted: the public objective order corroborates the boss positions, but live Duty Information indexes were not inspected.
- Target identities: Magna Roader — `BNpcName` `6263`; Subject Number XXIV — `12392`; Inferno — `6268`.
- Subject Number XXIV was renamed from Number XXIV in the post-6.4 Duty Support rework. Current sources, rather than pre-rework guides, drive the artifact.

## Prioritized claims

| Encounter           | Tell                                                     | Reaction                                                                           | Consequence                                                                                 | Evidence                                            | Confidence |
| ------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------- | ---------- |
| Magna Roader        | Wild Speed charges begin; Optios operate side cannons    | Kill Optios; use a cannon only while the Roader pauses                             | A shot during motion misses and Wild Speed continues                                        | Console Games Wiki, Thonky, Eorzean Tavern          | High       |
| Subject Number XXIV | Elemental Overload leaves Fire, Ice, or Lightning Loaded | Select the matching fire/ice/lightning response; explicitly cover lightning towers | Misreading the element or missing a tower causes overlapping damage / high partywide damage | Console Games Wiki, Thonky, Eorzean Tavern, BossMod | High       |
| Inferno             | Death Claw tethers and Packer walk begin together        | Tethered players kite; party kills Packer                                          | A claw incapacitates its target; Quick Charge accelerates empowerment                       | Console Games Wiki, Thonky, Eorzean Tavern, BossMod | High       |
| Inferno             | Empowered Ketu after the rear device                     | Tank mitigates; healer heals and Esunas the bleed                                  | Later variants add Vulnerability Up                                                         | Console Games Wiki, Thonky, BossMod                 | High       |

## Cast and tracking audit

- **Elemental Overload** is the sole cast-bar treatment. BossMod verifies the six current 5.0-second variants (`33448`–`33453`), and three current practitioner guides establish that its visible elemental result is the reaction cue for the following mechanic set.
- **Ketu Slash** has two 2.0-second action variants (`7974`, `8331`) in BossMod, but no cast-bar presentation is published. The useful cue for this card is Inferno's empowered state and its tankbuster result, not an asserted cast-bar cue.
- Wild Speed and Legion Adds are keyed to visible movement, add spawns, tethers, and cannon interaction; no local action IDs or player-visible cast evidence are claimed.
- No arena visual: authoritative orientation, player entry direction, and a video/screenshot geometry comparison were not established.

## Sources

1. Console Games Wiki, [Castrum Abania](https://ffxiv.consolegameswiki.com/wiki/Castrum_Abania), retrieved 2026-08-09. Current objective order and post-6.4 boss mechanics.
2. Thonky, [Castrum Abania — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/castrum-abania), retrieved 2026-08-09. Independent mechanic sequence and player reactions.
3. Eorzean Tavern, [Castrum Abania Dungeon Guide](https://eorzeantavern.com/castrum-abania/), retrieved 2026-08-09. Current rework framing and failure consequences.
4. Local FFXIV datamining checkout, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 242 and `BNpcName` rows 6263, 12392, 6268.
5. Local BossMod checkout, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `D052SubjectNumberXXIV.cs` and `D053Inferno.cs`.

## Still to check in the game

- Confirm each target `BNpcName` is exposed as stated by the Agent Bridge, especially Magna Roader (local encounter code is absent).
- Confirm Duty Information rows are present and that boss objectives map to zero-based indexes 1, 3, and 5 before adding `objectiveIndex` fields.
- Verify the Elemental Overload cast bar is consistently visible in a current live run and that cue timing remains useful at level sync.
- Verify Wild Speed's stationary cannon-hit window and the exact interaction label in live UI.
