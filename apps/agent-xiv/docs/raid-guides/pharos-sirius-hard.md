# Pharos Sirius (Hard)

Research date: 2026-08-09. Current-version, generated/unreviewed guide for the level-60
Heavensward dungeon, not the original level-50 Pharos Sirius.

## Stable identity and tracking

| Field                            | Value                                                                 | Evidence                                                        |
| -------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------- |
| Content Finder Condition         | `40` (`cfc:40`)                                                       | Local `ContentFinderCondition` sheet and generated duty catalog |
| Territory                        | `510`                                                                 | Exact CFC row                                                   |
| Type / difficulty / level / iLvl | Dungeon / hard / 60 / 170                                             | Exact CFC row                                                   |
| Banner                           | `112117`                                                              | Exact CFC row's image                                           |
| Encounter order                  | Ghrah Luminary → 8th Order Patriarch Be Gu → Progenitrix → Progenitor | Territory-510 AutoDuty route and current practitioner sources   |

Tracking uses `sequence`, with defensive target names plus verified current `BNpcName` identities:

| Encounter                 | BNpcName row |
| ------------------------- | -----------: |
| ghrah luminary            |       `4567` |
| 8th Order Patriarch Be Gu |       `4571` |
| Progenitrix               |       `4575` |
| Progenitor phase          |       `4576` |

The current Duty Information list has six rows, interleaving arrivals and boss completions. No
`objectiveIndex` is authored: the list alone does not demonstrate live bridge timing, whereas the
target identities safely advance the sequence.

## Prioritized evidence matrix

| Encounter                | Visible cue                                                 | Player reaction                                       | Failure prevented                           | Confidence                     |
| ------------------------ | ----------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------- | ------------------------------ |
| Ghrah Luminary           | Corruption tether, Prey marker, and `Aetheric Mimicry` cast | Touch a passive circling mob before the cast resolves | Prey resolves on the player                 | High corroborated              |
| Ghrah Luminary           | Spider Corruption has been moved away from the group        | Kill it at the edge                                   | Poison pool restricts later transfer routes | High corroborated; detail only |
| Be Gu                    | Room-wide hit leaves a leaking plume                        | Pull a Corrupted Gel onto it and kill the Gel         | Ongoing fissure damage compounds            | High corroborated              |
| Be Gu                    | Purple Alchemy Engines tether to boss                       | Kill Engines before other adds                        | Boss tether buff persists                   | High corroborated              |
| Progenitrix / Progenitor | Grey Bombs at arena edge                                    | Leave boss and kill Greys                             | Bomb-management failure                     | High corroborated              |
| Progenitor               | Blue Remedy Bomb tethers to Grey Bomb and moves toward it   | Hit Remedy away while killing Grey                    | Pair meets before Grey dies                 | High corroborated              |

No trash card or arena visual is included. The available sources identify no additional
high-consequence, player-visible response with enough current corroboration, and no orientation
pass verifies arena geometry.

## Visible-cast audit

| Cue                           | Treatment                                                                                                                                                                           |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Aetheric Mimicry`            | Included as the only `castBar`: two current sources explicitly say the tethered Corruption casts it and that Prey must be transferred before it finishes. No action ID is asserted. |
| Be Gu fissure event           | No exact, verified player-visible cast name in the evidence; card keys off the leaking plume.                                                                                       |
| Bomb spawns and Remedy tether | No exact, verified player-visible cast name in the evidence; cards key off the spawned actors and tether.                                                                           |

## Sources

- Local game sheets: `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` and
  `.repos/ffxiv-datamining/csv/en/BNpcName.csv`, revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — duty and target identity.
- Local AutoDuty route: `.repos/AutoDuty/AutoDuty/Paths/(510) Pharos Sirius (Hard).json`, revision
  `b0547001a582587ded977d08cb4c54fce7d42df7` — encounter sequence only.
- [Pharos Sirius (Hard) — ConsoleGamesWiki](<https://ffxiv.consolegameswiki.com/wiki/Pharos_Sirius_(Hard)>)
  — current objectives and concise mechanics.
- [Pharos Sirius (Hard) — Eorzean Tavern](https://eorzeantavern.com/pharos-sirius-hard/) — current
  independent discussion of transfer, fissure, engine, and bomb failures.
- [FFXIV 3.1 Dungeons: Arboretum, Pharos (Hard)](https://ffxivguild.com/ffxiv-3-1-dungeons-mociannes-pharos-hard/)
  — contemporaneous independent corroboration of the major controls.

## Still to check in the game

- Verify the target-name fallback capitalization for sheet singular `ghrah luminary` in the current
  client; tracking also has the exact row ID.
- Observe a synced run to confirm target tracking advances once per encounter and that the
  Progenitor phase transition is detected reliably.
- Confirm that `Aetheric Mimicry` presents as a visible enemy cast bar in the current client; remove
  the cast-bar metadata if it does not.
