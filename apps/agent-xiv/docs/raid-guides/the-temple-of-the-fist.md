# The Temple of the Fist

Research date: 2026-08-09
Guide scope: current Duty Finder version only; generated, unreviewed schema-v3 guide

## Stable identity

| Field                               | Verified value                                                     | Evidence                                  |
| ----------------------------------- | ------------------------------------------------------------------ | ----------------------------------------- |
| Content Finder Condition            | `236`                                                              | Current `ContentFinderCondition` data     |
| Territory                           | `663`                                                              | `ContentFinderCondition.TerritoryType`    |
| Localized duty title                | `the Temple of the Fist` (product title: `The Temple of the Fist`) | Current English CFC data                  |
| Content type / difficulty           | Dungeon / normal                                                   | CFC row                                   |
| Required level / minimum item level | `70` / `280`                                                       | CFC row                                   |
| Banner image                        | `112233`                                                           | `ContentFinderCondition.Image` on CFC 236 |

The local `xivapi/ffxiv-datamining` revision is
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`; the local AutoDuty revision is
`b0547001a582587ded977d08cb4c54fce7d42df7`. The territory-663 AutoDuty path
has three boss stops, corroborating the current three-encounter sequence.

Verified target identities are `BNpcName` rows, never OIDs or BNpcBase IDs:

| Encounter       | BNpcName row |
| --------------- | -----------: |
| Coeurl Sruti    |       `6119` |
| Coeurl Smriti   |       `6120` |
| Arbuda          |       `6118` |
| Ivon Coeurlfist |       `6117` |

The current Duty Information text rows enumerate six steps: Clear Rhalgr's Shoulder,
defeat the coeurls, arrive at Harmony, defeat Arbuda, clear the Closed Fist, and
defeat Ivon Coeurlfist. The first, third, and fifth are route gates. No objective
indexes are published: a live bridge run must verify both the rendered rows and
their zero-based ordering before assigning them to tracking. Target triggers are
stable enough to advance the three encounter sections in sequence.

## Prioritized evidence matrix

| Encounter / mechanic                           | Player-visible tell                              | Reaction                            | Consequence                                            | Evidence                                      | Decision                                                                             |
| ---------------------------------------------- | ------------------------------------------------ | ----------------------------------- | ------------------------------------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| Sruti & Smriti marked attacks                  | Cone and circle telegraphs                       | Dodge them                          | Avoidable damage                                       | Console Games Wiki, Pocket Guide              | Lead, but deliberately generic: the sources differ on finer damage/kill-order detail |
| Arbuda: Port and Star / Fore and Aft           | Exact cast name                                  | Front/back for Port; sides for Fore | Knockback and Vulnerability Up                         | Console Games Wiki, Pocket Guide, Action data | Lead with cast bar                                                                   |
| Arbuda: Hellseal                               | Sun/moon player marker and matching floor symbol | Go to the matching symbol           | Damage and Vulnerability Up                            | Console Games Wiki, Pocket Guide, Action data | Support with cast bar                                                                |
| Ivon: Furious Fists                            | Exact cast and glowing tethered chakra orbs      | Collect the orbs                    | Uncollected orbs heal Ivon and strengthen the raidwide | Console Games Wiki, Pocket Guide, Action data | Lead with cast bar                                                                   |
| Ivon: Rhalgr's Piece → the Rose of Destruction | Center cast, then stack marker                   | Corner first, then stack            | Proximity damage followed by shared damage             | Console Games Wiki, Pocket Guide, Action data | Support with sequential cast bar                                                     |
| Ivon: Touch of Slaughter                       | Green player marker                              | Heal the target immediately         | Target is reduced to single-digit HP                   | Console Games Wiki, Pocket Guide              | Support; marker, not cast bar, is the useful reaction cue                            |

## Cast-bar audit

Action data is pinned to `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. A positive
cast duration proves only that the action is cast; the practitioner sources supply
the player-facing reaction evidence.

| Ability                 | Action ID | `Cast100ms` | Guide treatment                                                                                          |
| ----------------------- | --------: | ----------: | -------------------------------------------------------------------------------------------------------- |
| Port and Star           |    `8156` |        `38` | Primary cast bar; exact cast directs a side-safe response                                                |
| Fore and Aft            |    `8155` |        `38` | Alternate cast name on the Port and Star card                                                            |
| Hellseal                |    `8161` |        `45` | Cast bar; marker-to-floor match is the reaction                                                          |
| Furious Fists           |    `8175` |       `150` | Primary cast bar; orb collection must finish during the cast                                             |
| Rhalgr's Piece          |    `8173` |        `45` | Primary cast bar for the proximity/stack sequence                                                        |
| the Rose of Destruction |    `8174` |        `50` | Follow-up cast name                                                                                      |
| Touch of Slaughter      |    `8166` |        `40` | No cast bar: the green player marker, rather than the cast text, is the selected cue                     |
| Coeurl Whisper          |    `8169` |         `0` | No cast bar; sources use both this name and “Dragonwall,” so no action identity is asserted in the guide |

## Conflicts and omissions

- The sources disagree on Coeurl Sruti/Smriti damage priority around `Basic Instinct`.
  The guide does not prescribe a kill order or claim a threshold.
- Console Games Wiki calls Ivon's moving dragon-head wall `Coeurl Whisper`; Pocket
  Guide calls the same described wall `Dragonwall`. It is omitted rather than
  presenting an uncertain exact cast name or action ID.
- No local BossMod CFC-236 module exists in the pinned checkout. Action names and
  cast durations are verified from game data; mechanic priority remains based on
  the two independent practitioner sources.
- No unusual interrupt, stun, sleep, or lethal-pull advice cleared the evidence
  threshold. The sources mention marked pistons, moss, and Spirit Flames as ordinary
  route hazards; none is promoted to a reaction card.

## Geometry gate

No arena visual is included. The research does not independently establish north,
player entry, or a complete coordinate frame for Arbuda's directional attacks or
Ivon's dragon-head lanes. Text cues do not require an unverified diagram.

## Sources

- [FFXIV data sheets, pinned revision](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [Console Games Wiki: The Temple of the Fist](https://ffxiv.consolegameswiki.com/wiki/The_Temple_of_the_Fist)
- [FFXIV Pocket Guide: Temple of the Fist (Normal)](https://ffxiv.guide/sb/temple-of-the-fist)
- Local read-only route evidence: `.repos/AutoDuty/AutoDuty/Paths/(663) The Temple of the Fist.json`

Grok 4.5 was not invoked. No external model edited the worktree.

## Still to check in the game

- Confirm each `BNpcName` target trigger advances its sequence section exactly once;
  confirm Sruti/Smriti's shared first section does not advance twice.
- Confirm the live Duty Information rows and whether the three boss completion rows
  can safely map to zero-based indexes `1`, `3`, and `5`.
- Confirm the listed English cast labels display in the player's cast UI, especially
  `the Rose of Destruction` capitalization.
