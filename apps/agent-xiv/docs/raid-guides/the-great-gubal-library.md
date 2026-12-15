# The Great Gubal Library

Research date: 2026-08-09

Guide scope: current normal dungeon only; CFC 31

Artifact state: schema v3, generated, unreviewed

## Stable identity

| Field                               | Verified value          | Evidence                                  |
| ----------------------------------- | ----------------------- | ----------------------------------------- |
| Content Finder Condition            | 31 (`cfc:31`)           | Current `ContentFinderCondition` game row |
| English duty name                   | The Great Gubal Library | CFC row and current practitioner guides   |
| Territory                           | 1109                    | Same CFC row and AutoDuty route           |
| Content type / difficulty           | Dungeon / normal        | CFC row and Duty Finder category          |
| Required level / minimum item level | 59 / 120                | Same CFC row                              |
| Banner image                        | 112091                  | `ContentFinderCondition.Image` on CFC 31  |
| Expansion                           | Heavensward             | CFC row and current guide metadata        |

### Encounter triggers

These are `BNpcName` rows, not BossMod OIDs or BNpcBase IDs. Name IDs are confirmed by the current
`BNpcName` sheet and match the `NameID` values in pinned BossMod CFC 31 modules.

| Order | Encounter                 | `BNpcName` row | Duty Information objective           |
| ----- | ------------------------- | -------------: | ------------------------------------ |
| 1     | demon tome                |           3923 | 0 — Defeat the demon tome            |
| 2     | Byblos                    |           3925 | 1 — Defeat Byblos                    |
| 3     | the Everliving Bibliotaph |           3930 | 2 — Defeat the Everliving Bibliotaph |

Tracking mode is `sequence`. The current Console Games Wiki objective list and AutoDuty's territory
1109 route corroborate this order. Target triggers remain the navigation signal; objective indices
only map the progress rail.

## Evidence matrix and editorial result

| Claim / tell                                                                       | Player action                                                     | Consequence                                        | Evidence                                          | Confidence           | Placement    |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------- | -------------------- | ------------ |
| Spandule applies Misery, an increased-damage-taken status that Esuna cannot remove | Use `/comfort` within 10 yalms of the affected player             | Avoids carrying increased damage through the pull  | Thonky; current Status row confirms Misery effect | Corroborated, medium | Trash lead   |
| Demon Tome glows and casts Disclosure; after Words of Winter movement slides       | Route around the Tome to its back, using controlled slides        | Instant death on the front side                    | Console Games Wiki, Thonky, BossMod, Action sheet | Verified, high       | Boss lead    |
| Byblos becomes invulnerable; dead Page 64s make tethered orbs                      | Kill adds and route every orb through Byblos, avoiding oil clouds | Invulnerability persists; oil destroys an orb      | Console Games Wiki, Thonky, BossMod               | Verified, high       | Boss lead    |
| Byblos marks a player with casted Head Down                                        | Target moves close to boss so party can share the charge          | Avoidable concentrated line damage                 | Console Games Wiki, Thonky, BossMod, Action sheet | Verified, high       | Boss support |
| Void Call lights floor platforms with one to three columns                         | Match the number of players to each platform                      | Uncovered platforms summon adds                    | Console Games Wiki, Thonky, BossMod, Action sheet | Verified, high       | Boss lead    |
| Bibliotaph target markers leave persistent, pulsing Void Sparks                    | Bait between platforms; do not revisit                            | Platform obstruction and stacking Vulnerability Up | Console Games Wiki, Thonky, BossMod               | Corroborated, high   | Boss support |

### Deliberate omissions

- Demon Tome's middle/side Liquefy lanes, Dark Blizzard III, and Repel are normal telegraphs. Their
  important contribution—avoiding Slow before Disclosure—is retained in the Disclosure detail.
- Byblos's Gale Cut and Tail Smash are conventional front/rear positioning checks. The Page 64/orb
  control and Head Down damage sharing are more distinctive failure points.
- Bibliotaph's Deep Darkness → Magic Burst is a normal donut/center alternation. Void Call and
  Void Spark placement are more consequential, persistent, and coordination-sensitive.
- No generic pull advice is included. The `/comfort` Misery removal is a uniquely useful control
  mechanic rather than routine trash damage advice.

## Strict visible-cast audit

Cast times are from the current English Action rows (`Cast100ms`) and checked against BossMod at
`9892d815b520f0f9501ac4fee2d3241b7d13e31d`. A timed action alone does not justify a cast bar.

|   Action ID | Exact English action        |        Cast | Decision                                                                                 |
| ----------: | --------------------------- | ----------: | ---------------------------------------------------------------------------------------- |
| 3518 / 4818 | Disclosure                  | 8.0s / 8.0s | Included: guides directly identify its cast/glow as the reaction cue; `castBar` present. |
|        3961 | Words of Winter             |        4.5s | Referenced as the prior floor-freeze context; no independent card.                       |
|        3519 | Repel                       |        3.0s | Omitted: conventional knockback and lower priority.                                      |
| 3520 / 3521 | Liquefy                     | 3.0s / 3.0s | Omitted: standard floor lanes; Slow relevance is in Disclosure detail.                   |
|        4163 | Head Down                   |        4.0s | Included: exact player-visible cast is a useful timing cue; `castBar` present.           |
|        4158 | Gale Cut                    |        3.0s | Omitted: routine frontal tank hit.                                                       |
|        3524 | Void Call                   |       18.0s | Included: cast starts the platform-control event; `castBar` present.                     |
| 3528 / 3529 | Deep Darkness / Magic Burst | 3.0s / 4.0s | Omitted: standard donut/center sequence.                                                 |
|        3535 | Void Blizzard III           |        3.0s | Omitted: conventional targeted ground circle.                                            |

The Page 64-orb and Void Spark cards deliberately have no cast bar: their useful cues are add/orb
spawns and target markers, respectively, rather than a selected cast. No card treats an action ID as
proof that its cast UI is the player-facing cue.

## Geometry decision

No arena visual is included. Local BossMod confirms arena bounds and shapes, but player entry,
north/boss-facing edge, and every platform's orientation were not verified against current footage.
The guide deliberately uses relative wording only.

## Sources and conflicts

- The local CFC, BNpcName, Status, and Action sheets from `ffxiv-datamining` revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc` establish duty identity, target IDs, the Misery
  status effect, exact action names, and cast durations.
- [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Great_Gubal_Library) and
  [Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-great-gubal-library) independently
  support the player-visible reactions and the current three-objective order.
- Pinned [BossMod CFC 31 modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D05GreatGubalLibrary)
  verify boss NameIDs, action associations, and control mechanics at revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- The sources agree on the selected cards. One minor wording conflict remains: current summaries
  alternately call the third-boss platform event “Void Call” and “Void Summon.” The current Action
  sheet and BossMod name its 18-second cast `Void Call`, which is the guide's cast-bar label.

## Still to check in the game

No current CFC 31 run was available. A live test still needs to confirm:

1. The bridge reports CFC 31 with territory 1109 and exposes the three target `BNpcName` rows.
2. Targeting IDs 3923, 3925, and 3930 advances the sequence exactly once; Duty Information maps
   objectives 0, 1, and 2 as documented.
3. Disclosure, Head Down, and Void Call appear with those exact English names in the live cast UI.
4. `/comfort` still removes Spandule-applied Misery within the documented range in the current duty.
5. Page 64 orb collision with oil and platform-count resolution behave as worded in a live party.
