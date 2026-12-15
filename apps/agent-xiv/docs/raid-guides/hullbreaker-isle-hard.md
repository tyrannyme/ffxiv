# Hullbreaker Isle (Hard)

Research date: 2026-08-09. This is a sparse, AI-authored current-version pass for CFC 172.

## Stable identity

| Field                      | Verified value          |
| -------------------------- | ----------------------- |
| Content Finder Condition   | 172                     |
| Territory                  | 557                     |
| English name               | Hullbreaker Isle (Hard) |
| Content / difficulty       | Dungeon / hard          |
| Level / minimum item level | 60 / 200                |
| Duty banner                | 112164                  |
| Tracking                   | `sequence`              |

`ContentFinderCondition.csv` at xivapi/ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` verifies the identity. Current practitioner references list six Duty Information objectives, but their live zero-based indexes were not verified, so none are published.

## Tracking identities

`BNpcName.csv` at that revision supplies the rows below; these are name rows, not BossMod OIDs or BNpcBase IDs.

| Encounter / actor     | Tracking identity                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Sanguine Sirens waves | `Sanguine Sirens targirl` 4907; `Sanguine Sirens lodeswoman` 4908; `Sanguine Sirens gunner` 4909; `battle coeurl` 4910 |
| Ymir                  | `Ymir` 4911                                                                                                            |
| Final encounter       | Exact target-name fallbacks: `Grand Storm Marshal Slafyrsyn`, `Mistbeard`                                              |

The packet found three possible BNpcName rows for Grand Storm Marshal Slafyrsyn (4155, 4913, 9872) and did not establish which appears in territory 557. The guide therefore deliberately does not publish an uncertain final-boss name ID. AutoDuty confirms the encounter order Sanguine Sirens → Ymir → Grand Storm Marshal Slafyrsyn, but is route evidence only.

## Evidence matrix

| Claim / tell                                                                                               | Player action                                            | Evidence                                    | Confidence / decision                                                              |
| ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------- |
| A Battle Coeurl tethers to the healer in later Sanguine Sirens waves, impairing healing and gaining damage | Kill it before returning to the wave                     | CGWiki; Eorzean Tavern; local BNpcName rows | Corroborated; included as the first-fight lead.                                    |
| Red flag during Megavolt is survived by becoming fettered in a slime patch                                 | Enter slime only when marked                             | CGWiki; Eorzean Tavern; Action 6118         | Corroborated; included as Ymir's lead because the safe action is counterintuitive. |
| Flash Freeze makes the floor slippery, then creates delayed Iceberg explosions                             | Place ice circles close without overlap, then slide away | CGWiki; Eorzean Tavern; Action 6119         | Corroborated; included as support.                                                 |
| Grenado Shot applies severe Heavy to the crosshair target before a damaging hit                            | Healer Esunas immediately; target runs out               | CGWiki; Eorzean Tavern; Action 6135         | Corroborated; included as final-fight lead.                                        |
| Poison Mist gives un-Esunable poison and presents potion/bomb chests                                       | Split for blue potion chests; do not open bomb chests    | CGWiki; Eorzean Tavern; Action 6136         | Corroborated; included as support.                                                 |

## Cast audit

Action data is from `Action.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

| Included mechanic | Action ID | `Cast100ms` | Presentation decision                                                                                                          |
| ----------------- | --------: | ----------: | ------------------------------------------------------------------------------------------------------------------------------ |
| Megavolt          |      6118 |          70 | Plain card. The corroborated reaction cue is the red player marker; no source confirms the cast bar as the useful visible cue. |
| Flash Freeze      |      6119 |          40 | Plain card. React to the slippery floor and circle markers, not an assumed cast-bar presentation.                              |
| Grenado Shot      |      6135 |          50 | Plain card. The crosshair and Heavy are the corroborated actionable cue.                                                       |
| Poison Mist       |      6136 |           0 | Plain card. No timed cast exists in the data; react to the poison and chests.                                                  |

No `castBar` is published. A positive `Cast100ms` proves a timed action, not that the client presents that exact cast bar or that it is the best reaction signal.

## Exclusions and checks left

- No arena visual: no orientation or coordinate frame was verified against live footage.
- No objective indexes: the six-objective order is corroborated, but zero-based Duty Information behavior is not live-verified.
- First-fight generic line and cannon AoEs, Ymir's Blanket Thunder tether, and final-boss raidwides/kegs are omitted as lower-value than the selected failure/control mechanics.
- Confirm every target trigger advances once in a synced duty, especially the Sanguine Sirens wave aliases and final exact-name fallbacks.
- Confirm which Grand Storm Marshal Slafyrsyn BNpcName row is instantiated in territory 557 before adding an ID.
- Confirm live cast-bar presentation before adding any `castBar` field.

## Sources

- [Hullbreaker Isle (Hard), CGWiki](https://ffxiv.consolegameswiki.com/wiki/Hullbreaker_Isle_%28Hard%29)
- [Hullbreaker Isle (Hard) Dungeon Guide, Eorzean Tavern](https://eorzeantavern.com/dungeons/heavensward/hullbreaker-isle-hard/)
- [xivapi/ffxiv-datamining English sheets at 76998d6](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [AutoDuty Hullbreaker Isle (Hard) path at b054700](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28557%29%20Hullbreaker%20Isle%20%28Hard%29.json)
