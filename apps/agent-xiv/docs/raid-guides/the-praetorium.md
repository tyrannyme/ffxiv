# The Praetorium

Research date: 2026-08-09. Scope: the current four-player version of the normal level 50 dungeon,
reworked in Patch 6.1. Legacy eight-player mechanics are excluded.

## Stable identity

| Field                    | Verified value                                  | Evidence                             |
| ------------------------ | ----------------------------------------------- | ------------------------------------ |
| Content Finder Condition | `16`                                            | Current `ContentFinderCondition` row |
| Duty name                | `The Praetorium`                                | Current CFC row and Lodestone        |
| Territory                | `1044`                                          | CFC `TerritoryType` relationship     |
| Banner                   | `112017`                                        | CFC `Image` relationship             |
| Content                  | Normal dungeon, level 50, minimum item level 42 | CFC row and Lodestone                |
| Party / item-level sync  | Four players; item-level sync 60                | Current Lodestone                    |
| Expansion                | A Realm Reborn                                  | CFC/Lodestone game data              |

Verified `BNpcName` target identities:

| Encounter                | BNpcName row | English singular           |
| ------------------------ | ------------ | -------------------------- |
| Mark II Magitek Colossus | `2134`       | `Mark II magitek colossus` |
| Nero tol Scaeva          | `2135`       | `Nero tol Scaeva`          |
| Gaius van Baelsar        | `2136`       | `Gaius van Baelsar`        |

These are current `BNpcName` rows, not BossMod OIDs (`0x3872`, `0x3873`, `0x3875`) or
`BNpcBase` IDs. BossMod independently declares the same three `NameID` values for CFC 16, and
AutoDuty's current territory-1044 route confirms their names and encounter order.

Tracking uses `sequence`. The current Duty Information objectives are:

1. Secure the command chamber.
2. Make for the Laboratorium Primum.
3. Power and board magitek armor.
4. Defeat Nero tol Scaeva.
5. Defeat Gaius van Baelsar.

This maps the Mark II Magitek Colossus to `objectiveIndex: 0`, Nero to `objectiveIndex: 3`, and
Gaius to `objectiveIndex: 4`. The first row is phrased as a room objective rather than a boss name,
but both current practitioner sources place the colossus at its completion. The rendered objective
mapping has not yet been observed through the live Agent Bridge.

## Current-version boundary

Official Patch 6.1 notes establish the exact break from legacy Praetorium guides:

- Maximum party size changed from eight to four.
- The Mark II Magitek Colossus, Nero, and Gaius encounters were adjusted.
- The Ultima Weapon battle was removed and made the separate four-player trial The Porta Decumana.
- The Lahabrea battle was removed and made a separate solo instanced battle.
- General progression was extensively changed.

The artifact therefore ends when Gaius is defeated. It contains no Ultima Weapon, primal-aspect,
Ultima, Lahabrea, or solo-duty advice. The Console Games Wiki's `/Old` page and Gamer Escape's
legacy Colossus action list were identified as pre-rework material and rejected.

## Evidence matrix

| Claim                                                                                                   | Player-visible tell                                    | Player action                                           | Consequence                            | Evidence                                                               | Confidence |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------- | ---------- |
| Prototype Laser Alpha places an inner circle set followed by an outer set, leaving the corners safe     | `Prototype Laser Alpha`; circles spreading from center | Move to a clear corner and hold through both sets       | Repeated circle hits                   | Current wiki, Thonky, BossMod actions 28468-28470                      | High       |
| Activate summons a Death Claw tethered to one player; its Hand attack knocks the target a long distance | `Activate`, then claw and tether                       | Kill the claw; tethered player kites                    | Knockback into the electrified edge    | Current wiki, Thonky, post-6.1 Nero guide, BossMod actions 28479-28480 | High       |
| Augmented Suffering pushes players 12 yalms from the center                                             | Nero jumps center and casts `Augmented Suffering`      | Move close or use knockback immunity                    | Electrocution from landing at the edge | Current wiki, Thonky, post-6.1 Nero guide, BossMod action 28476        | High       |
| Augmented Shatter is followed by the boss-centered Wheel of Suffering                                   | Stack marker, then `Wheel of Suffering`                | Stack, then leave Nero's circle                         | Follow-up AoE and knockback            | Current wiki, Thonky, BossMod actions 28477/28481                      | High       |
| Four Phantom Gaius adds charge Blade Energy toward a hard enrage                                        | Four targetable phantoms and Blade Energy gauge        | Kill all four quickly                                   | Full gauge causes a party wipe         | Current wiki, Thonky, BossMod actions 28497/28500 and 91-second timer  | High       |
| Phantasmata copies create Terminus Est X-shaped line lanes                                              | Clones on a long side and flaming Xs                   | Stand between the lanes                                 | Heavy line damage                      | Current wiki, Thonky, BossMod actions 28484/28487-28488                | High       |
| Ductus moves the inner row opposite the two outer rows                                                  | Three rows of traveling circles                        | Start at the inner row's destination, then move outside | Sequential circle hits                 | Current wiki, Thonky, BossMod actions 29051-29052                      | High       |

The current wiki describes Wheel of Suffering as centered on the player previously targeted by the
stack, while Thonky and BossMod identify it as centered on Nero. The guide publishes only the
corroborated action—leave Nero after the stack—and does not repeat the disputed target-centered
description.

## Cast-bar audit

Current English `Action` data, game version `c3f948214b90e498`, and BossMod revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d` verify the selected action names and timings:

| Included card or audited mechanic | Action ID         | Cast time        | Cast-bar decision                                                                                                       |
| --------------------------------- | ----------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Prototype Laser Alpha             | `28468`           | 5.0s             | Present; exact boss cast is the useful warning for the two-set circle pattern                                           |
| Inner / outer Iron Kiss circles   | `28469` / `28470` | 7.0s / 9.0s      | Not listed as cast-bar alternates; helper casts share `Iron Kiss`, while the selected boss cast is the recognizable cue |
| Prototype Laser Beta              | `28471`           | 5.0s             | Omitted as a standard spread-marker mechanic                                                                            |
| Grand Sword                       | `28473`           | 5.0s             | Omitted because the large cone telegraph is self-explanatory                                                            |
| Activate                          | `28479`           | 3.0s             | Present; useful advance warning for the tethered add                                                                    |
| the Hand                          | `28480`           | No cast          | Included only as instant knockback detail; no cast-bar treatment                                                        |
| Augmented Suffering               | `28476`           | 5.0s             | Present; exact cast is the useful center/knockback-immunity cue                                                         |
| Augmented Shatter                 | `28477`           | 5.0s             | Present as the start of the stack-follow-up sequence                                                                    |
| Wheel of Suffering                | `28481`           | 3.5s             | Present as the sequential follow-up cast                                                                                |
| Spine Shatter                     | `28483`           | 5.0s             | Omitted as a standard tankbuster                                                                                        |
| Iron Uprising                     | `28482`           | 3.0s             | Omitted because the short cone telegraph is self-explanatory                                                            |
| Augmented Uprising                | `28478`           | 7.0s             | Omitted because the large cone telegraph has ample safe space                                                           |
| Phantom-add phase start           | `28497`           | No cast, unnamed | Lead keys on targetable adds and the Blade Energy gauge; no `castBar`                                                   |
| Veni Vidi Vici                    | `28499` / `28500` | No cast          | Mentioned as the instant consequence of the gauge; no `castBar`                                                         |
| Phantasmata                       | `28484`           | 3.0s             | Present as the setup cast                                                                                               |
| Terminus Est                      | `28487` / `28488` | 3.0s             | Present as the exact sequential follow-up cast                                                                          |
| Ductus                            | `29051` / `29052` | 3.0s / 5.0s      | Present once; the boss and helper actions share the exact English name                                                  |
| Hand of the Empire                | `28491` / `28492` | 3.0s / 5.0s      | Omitted as a standard spread-marker mechanic                                                                            |
| Festina Lente                     | `28493`           | 5.0s             | Omitted as a standard stack-marker mechanic                                                                             |
| Innocence                         | `28494`           | 5.0s             | Omitted as a standard tankbuster                                                                                        |
| Horrida Bella                     | `28495`           | 5.0s             | Omitted as a standard raidwide                                                                                          |
| Heirsbane                         | `28498`           | 5.0s             | Omitted as ordinary add-phase single-target damage                                                                      |

No card infers cast visibility from an action ID. Every reaction-relevant positive-time cast that
remains in the artifact has exact `castBar` metadata. The two included instant mechanics remain
plain and are explicitly keyed to visible actors, tethers, or the duty gauge.

## Trash and crowd-control audit

- Current sources describe ordinary marked AoEs on the opening route and the required magitek-armor
  vehicle sequence, but neither presents a high-consequence reaction worth displacing boss advice.
- AutoDuty confirms current route order and vehicle progression but is not used to invent combat
  strategy.
- No current practitioner source verifies a lethal pull, a must-interrupt cast, or a valuable
  stun/Sleep/Repose target in the four-player version. No crowd-control advice is published.
- Legacy speed-run instructions, old identification-key routing, and pre-6.1 trash identities are
  excluded.

## Editorial decisions

- Prototype Laser Alpha leads the Colossus because it is the only nontrivial sequence; standard
  spread, cone, and raidwide mechanics are omitted.
- The Death Claw leads Nero because the tether changes two players' priorities and its instant
  knockback interacts with the damaging edge. The two boss knockback sequences remain support.
- Phantom Gaius leads the final encounter because ignoring the adds causes a hard enrage, unusual
  for normal-mode dungeon content. Phantasmata and Ductus are retained as the two ambiguous movement
  patterns; standard markers, tankbusters, and raidwides are omitted.
- No arena visual is published. The selected movement is fully expressible in text, and no source
  set verified north, entry edge, and a player-facing coordinate frame for every arena.
- All cards are `ai-synthesized`; the generated artifact remains `unreviewed`.

## Sources

- [Eorzea Database: The Praetorium](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f6de0165484/)
- [Patch 6.1 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4/)
- [The Praetorium — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Praetorium)
- [The Praetorium — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-praetorium)
- [Nero tol Scaeva Guide](https://finalfaninsider.com/game-guides/nero-tol-scaeva-guide/)
- [BossMod current Praetorium modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D14Praetorium)
- [Current CFC 16 game data](https://v2.xivapi.com/api/sheet/ContentFinderCondition/16?fields=Name,ContentType,Content,Image,ClassJobLevelRequired,ItemLevelRequired,TerritoryType)
- [Current BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=2134,2135,2136&fields=Singular)
- [Selected current Action rows](https://v2.xivapi.com/api/sheet/Action?rows=28468,28476,28477,28479,28480,28481,28484,28487,28488,28497,28499,28500,29051,29052&fields=Name,Cast100ms)
- [AutoDuty current territory-1044 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281044%29%20The%20Praetorium.json)

## Still to check in the game

- Confirm CFC 16, territory 1044, and all three `BNpcName` values through the Agent Bridge.
- Confirm the rendered five-objective list and its zero-based mapping, especially the room objective
  used for the first boss.
- Confirm targeting each boss advances exactly once and earlier targets cannot replay transitions.
- Confirm the English client visibly presents every authored cast exactly as written on the target
  or enemy-list cast surface.
- Confirm the Death Claw tether persists predictably enough for the lead card and that its Hand
  knockback still reaches the electrified edge in a normal synced run.
- Confirm the exact Wheel of Suffering position after Augmented Shatter; the card deliberately avoids
  the one disputed source detail.
