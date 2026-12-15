# Haukke Manor

**Research date:** August 9, 2026  
**Scope:** Current normal-mode Haukke Manor only; CFC 6 / territory 1040

## Stable identity

| Field                    | Verified value | Evidence                                                        |
| ------------------------ | -------------- | --------------------------------------------------------------- |
| Content Finder Condition | 6              | Current XIVAPI `ContentFinderCondition` row 6                   |
| Territory                | 1040           | `ContentFinderCondition.TerritoryType`                          |
| Name                     | Haukke Manor   | XIVAPI and Lodestone                                            |
| Content type             | Dungeon        | `ContentType` row 2 (`Dungeons`)                                |
| Difficulty               | Normal         | Duty name/CFC classification; no hard/extreme suffix            |
| Required level           | 28             | `ClassJobLevelRequired`; Lodestone also says level 28           |
| Level sync               | 31             | Current CFC row and Lodestone                                   |
| Minimum item level       | None           | `ItemLevelRequired` is 0; omit `itemLevel` from the catalog row |
| Banner image             | 112006         | `ContentFinderCondition.Image` on CFC row 6                     |

The XIVAPI response used game version `c3f948214b90e498` and schema revision
`cf037c37eff351db4d1ca5952e10cc08c131b828`.

### Encounter identities

These are `BNpcName` row IDs, not BNpcBase IDs or BossMod OIDs:

| Encounter      | `BNpcName` ID | Trigger treatment                     |
| -------------- | ------------: | ------------------------------------- |
| Manor Claviger |           423 | One target trigger                    |
| Manor Jester   |           426 | Alias for the paired second encounter |
| Manor Steward  |           427 | Alias for the paired second encounter |
| Lady Amandine  |           422 | One target trigger                    |

BossMod independently maps CFC group 6 to name IDs 423 and 422 for the first and final bosses. The
current AutoDuty route names all three encounters, including the paired Jester and Steward room.

## Current-version boundary

Patch 6.1 changed the final boss and added an `Aetherial Flow` after the second encounter. Current
post-rework guides from Console Games Wiki, Icy Veins, and Thonky all describe the new Amandine
sequence: untargetable Sentry gaze, targetable Handmaiden, Beguiling Mist overlap, and interruptible
Void Thunder III. BossMod's current module uses the same post-rework action set (`28640`-`28649`).

The old instruction to cast the player action **Return** after the Jester/Steward fight is stale.
Current sources say to take the Bloody Parchment and interact with **Aetherial Flow**, which returns
the party to the foyer. The current AutoDuty path performs exactly that interaction before opening
the Sealed Barrier. Current 2025 practitioner reports also explicitly distinguish the portal from the
old Return shortcut.

## Route and trash findings

- Manor Maidservants are roaming patrols rather than neatly attached pack members. Current Thonky
  guidance prioritizes them and confirms that Dark Mist inflicts Terror; practitioner reports show
  patrols joining an established pull as the recurring trash trap. Interrupt the flashing cast or
  leave its point-blank circle.
- The first mandatory progression key is not an invitation to continue through a nearby side room.
  After Manor Claviger, take the Green Key and backtrack to the Ivy Door.
- In the cellarage, take the Tiny Key near the bottom of the stairs. Use it on the mandatory locked
  room to reach the Yellow Key, then open the Carnation Door. Other Tiny Keys and locked rooms are
  optional treasure branches.
- After the paired second encounter: take the Bloody Parchment, interact with Aetherial Flow, use the
  parchment on the foyer's Sealed Barrier, and continue upstairs.
- The upper-floor side corridor and its locked treasure room are optional. The mandatory Manor
  Sentry at the top of the stairs retreats around half health and opens final-boss access.

## Evidence matrix

| Claim / cue                                     | Player action                                 | Consequence                                                    | Sources                                                                                | Confidence / conflict                                                                                                              |
| ----------------------------------------------- | --------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Roaming Manor Maidservant casts Dark Mist       | Focus it; interrupt or leave the circle       | Terror can disable a key party member while the pack is active | Console Games Wiki, Thonky, XIVAPI Action sheet; practitioner reports for patrol joins | Corroborated, high                                                                                                                 |
| Manor Claviger casts Dark Mist                  | Interrupt/stun or leave the point-blank AoE   | Avoidable control/damage                                       | BossMod, Console Games Wiki, Icy Veins, XIVAPI                                         | Verified, high                                                                                                                     |
| Manor Jester casts Ice Spikes                   | Kill Jester first and interrupt               | Attacking the buff returns damage and can apply Slow           | Console Games Wiki, Gamer Escape, Icy Veins, XIVAPI                                    | Corroborated, high. Icy Veins calls it “Blizzard Spikes”; the current English Action sheet and two other sources use “Ice Spikes.” |
| Manor Steward casts Soul Drain                  | Leave the point-blank circle or stun          | Avoidable drain/damage                                         | Console Games Wiki, Icy Veins, Thonky                                                  | Corroborated; kept in detail rather than a separate card                                                                           |
| Petrifying Eye from untargetable Manor Sentry   | Face away before completion                   | Petrification                                                  | BossMod, Console Games Wiki, Icy Veins, Thonky, XIVAPI                                 | Verified, high                                                                                                                     |
| Beguiling Mist overlaps a later Sentry gaze     | Turn away as soon as Seduced releases control | Forced movement can make the gaze timing surprising            | BossMod plus all three current practitioner guides                                     | Verified, high                                                                                                                     |
| Lady's Handmaiden casts Stoneskin on Amandine   | Swap and kill the add before cast completion  | Boss receives a damage-absorbing shield                        | BossMod, Console Games Wiki, Icy Veins, Thonky, XIVAPI                                 | Verified, high                                                                                                                     |
| Void Thunder III is an interruptible tankbuster | Interject/Head Graze; otherwise mitigate      | High single-target tank damage                                 | BossMod, Console Games Wiki, Icy Veins, Thonky, XIVAPI                                 | Verified, high                                                                                                                     |
| Aetherial Flow replaces the old Return shortcut | Use parchment, then flow                      | Party otherwise loses the intended route back to the foyer     | Console Games Wiki, Icy Veins, Thonky, current AutoDuty route                          | Corroborated, high                                                                                                                 |

## Cast-bar audit

Only visible casts that provide a useful reaction cue are presented as cast bars.

| Card                   | Exact cast text  |                   Action ID | Verification                                                                                                                                                                                |
| ---------------------- | ---------------- | --------------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Maidservant patrol     | Dark Mist        | Not asserted for this actor | Exact current mechanic/cast corroborated by practitioner sources; positive-cast Action rows exist                                                                                           |
| Manor Claviger         | Dark Mist        |                         705 | BossMod actor mapping; current Action sheet has a 4.0s cast                                                                                                                                 |
| Manor Jester           | Ice Spikes       |                Not asserted | Gamer Escape exposes it as a cast; Console Games Wiki calls it interruptible; Action sheet confirms exact name and positive cast time. The guide deliberately omits an uncertain action ID. |
| Lady Amandine / Sentry | Petrifying Eye   |                       28648 | BossMod actor mapping; current Action sheet has a 5.0s cast                                                                                                                                 |
| Lady's Handmaiden      | Stoneskin        |                       28641 | BossMod actor mapping; current Action sheet has a 5.0s cast                                                                                                                                 |
| Lady Amandine          | Void Thunder III |                       28645 | BossMod actor mapping; current Action sheet has a 5.0s cast                                                                                                                                 |

No cast bar is used for the route, targetable add appearance, or forced movement itself. Beguiling
Mist is visible and casted (`28649`), but Petrifying Eye is the precise action-ending cue; presenting
two concurrent cast bars would weaken the reaction instruction. Void Fire II and the telegraphed
Dark Mist repetition on Amandine are mechanically straightforward and omitted from the sparse card
set. Current Action rows also confirm that Interject is available to tanks at level 18 and Head
Graze to physical ranged at level 24, so both role actions are available at Haukke Manor's level 28.

## Tracking and geometry decisions

- Tracking mode is `sequence` with three boss sections.
- The paired Jester/Steward encounter accepts either verified `BNpcName` ID, so the guide advances
  regardless of which enemy the player targets first.
- `objectiveIndex` is omitted. The likely three-row boss order is obvious, but no live Duty
  Information snapshot was available to verify the exact zero-based rows.
- No arena geometry is published. BossMod supplies approximate bounds for Claviger and a square
  Amandine arena, but the assignment requires fully verified orientation, entry edge, and coordinate
  frame; those were not established.

## Exclusions and checks left

- Manor Claviger's uncast Sweet Steel cleave and telegraphed Void Fire II ground circles are omitted
  as low-consequence, self-explanatory mechanics.
- Soul Drain is retained only as second-boss detail; a separate card would displace more surprising
  Ice Spikes advice.
- Optional treasure rooms are documented as optional but not surfaced as cards.
- Still to check live: Duty Information objective indexes, one-time target advancement for both
  members of the paired second encounter, and confirmation that the watcher observes name IDs
  423/426/427/422 in this territory.

## Sources

- [Eorzea Database: Haukke Manor](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e9740dde26c/)
- [XIVAPI v2: ContentFinderCondition row 6](https://v2.xivapi.com/api/sheet/ContentFinderCondition/6?fields=Name%2CImage%2CClassJobLevelRequired%2CClassJobLevelSync%2CItemLevelRequired%2CTerritoryType%2CContentType)
- [XIVAPI v2: verified BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=422%2C423%2C426%2C427&fields=Singular)
- [XIVAPI v2: reaction-cue Action rows](https://v2.xivapi.com/api/sheet/Action?rows=705%2C859%2C28641%2C28645%2C28648%2C28649&fields=Name%2CCast100ms)
- [Console Games Wiki: Haukke Manor](https://ffxiv.consolegameswiki.com/wiki/Haukke_Manor)
- [Icy Veins: Haukke Manor Dungeon Guide](https://www.icy-veins.com/ffxiv/haukke-manor-dungeon-guide)
- [Thonky: Haukke Manor — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/haukke-manor)
- [Gamer Escape: Manor Jester](https://ffxiv.gamerescape.com/wiki/Manor_Jester)
- [BossMod Haukke modules at `9892d8`](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D06Haukke)
- [AutoDuty Haukke path at `b054700`](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281040%29%20Haukke%20Manor.json)
