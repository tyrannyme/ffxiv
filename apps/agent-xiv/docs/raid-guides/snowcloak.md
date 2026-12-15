# Snowcloak

Research date: 2026-08-09

Guide scope: current normal dungeon only; CFC 27

Artifact state: schema v3, generated, unreviewed

## Current-version gate

This is the post-Patch 6.2 normal duty. Console Games Wiki records that Snowcloak's progression and
bosses were changed when Duty Support was added in Patch 6.2. In particular, the old Yeti snowball
damage puzzle is not used: current sources describe the spawned snowballs as hazards to avoid.

## Stable identity and tracking

| Field                               | Verified value   | Evidence                                  |
| ----------------------------------- | ---------------- | ----------------------------------------- |
| Content Finder Condition            | 27 (`cfc:27`)    | Current `ContentFinderCondition` game row |
| English duty name                   | Snowcloak        | Current CFC row                           |
| Territory                           | 1062             | Current CFC row                           |
| Content type / difficulty           | Dungeon / normal | Current CFC row                           |
| Required level / minimum item level | 50 / 80          | Current CFC row                           |
| Banner image                        | 112066           | `ContentFinderCondition.Image` on CFC 27  |

Tracking mode is `sequence`; objective indices are deliberately omitted pending live Duty Information
verification. The target identities are current `BNpcName` rows, independently matching the pinned
BossMod modules:

| Order | Encounter | `BNpcName` row |
| ----- | --------- | -------------: |
| 1     | Wandil    |           3038 |
| 2     | Yeti      |           3040 |
| 3     | Fenrir    |           3044 |

## Prioritized claims

| Tell                                      | Player action                                     | Consequence                           | Evidence                            | Confidence |
| ----------------------------------------- | ------------------------------------------------- | ------------------------------------- | ----------------------------------- | ---------- |
| Wandil casts Snow Drift                   | Keep moving through its delayed hit               | Frozen stacks; four cause Deep Freeze | Console Games Wiki, Thonky, BossMod | High       |
| Frost Bombs appear                        | Kill them before self-destruction                 | Party damage and Frozen stack         | Console Games Wiki, Thonky, BossMod | High       |
| Yeti casts Spin                           | Leave the center, then return for the donut       | Repeated avoidable AoE                | Console Games Wiki, Thonky, BossMod | High       |
| Ice markers appear over all players       | Spread circles                                    | Overlapping player AoEs               | Console Games Wiki, Thonky, BossMod | High       |
| Fenrir casts Lunar Cry after icicles land | Line-of-sight behind a safe icicle, then leave it | Instant kill / Deep Freeze sequence   | Console Games Wiki, Thonky, BossMod | High       |
| Fenrir casts Heavensward Roar             | Move to flank or rear                             | Untelegraphed long frontal cone       | Console Games Wiki, Thonky, BossMod | Medium     |

## Strict visible-cast audit

Positive `Cast100ms` only establishes a timed cast. A `castBar` is published only when current
practitioner sources explicitly describe the named boss cast as the reaction cue.

|     Action ID | Exact English action   |        Cast | Decision                                                                                  |
| ------------: | ---------------------- | ----------: | ----------------------------------------------------------------------------------------- |
|          3080 | Snow Drift             |        5.0s | Included; current guides call out the cast and delayed movement response.                 |
|   3083 / 3111 | Cold Wave              | 3.0s / 4.0s | Omitted; ordinary visible circle AoEs are lower priority.                                 |
|          3082 | Tundra                 |        3.0s | Omitted; outer-ring hazard is conventional and lower priority.                            |
|          3085 | Hypothermal Combustion |        3.0s | No cast bar; the actionable cue is a Frost Bomb add, not the detonating cast.             |
|         29582 | Northerlies            |        5.0s | Omitted; card would be keyed to spawned snowball ground hazards, not this cast.           |
|         29586 | Spin                   |        5.0s | Included; named cast is the useful circle-to-donut sequence cue.                          |
| 25583 / 29592 | Frozen Spike           | 4.5s / 5.0s | No cast bar; the useful cue is each player's ice marker.                                  |
|         29593 | Heavensward Roar       |        5.0s | Included; current sources identify its cast as the cue for an untelegraphed frontal cone. |
|         29599 | Lunar Cry              |        8.0s | Included; current sources identify its cast as the line-of-sight deadline.                |
|         29596 | Ecliptic Bite          |        5.0s | Omitted; conventional tankbuster.                                                         |

No cast-bar treatment is inferred from an action ID alone. The four cast-bar cards cite both current
practitioner sources; BossMod independently verifies the action identities and shapes.

## Deliberate omissions

- The post-Wandil windy hall Frostbite, Yeti's snowball hazards, and ordinary Wandil/Yeti frontals
  are useful but lower priority than the chosen reaction cards.
- No arena visual: entry direction, north, and every relative hazard orientation were not verified
  against current video or screenshots.
- No objective indexes: the current objective list does not map unambiguously to the three bosses
  without a live Duty Information check.

## Sources

- [Console Games Wiki — Snowcloak, oldid 1438977](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Snowcloak&oldid=1438977), retrieved 2026-08-09, provides current-post-6.2 mechanics, current objectives, and the Duty Support rework note.
- [Thonky — Snowcloak dungeon guide](https://www.thonky.com/final-fantasy-xiv/duties/snowcloak), retrieved 2026-08-09, independently describes all selected player reactions.
- [BossMod Snowcloak modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D26Snowcloak), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, verifies current `NameID`s, action IDs, casts, and hazard shapes.
- Local game-data local revisions: FFXIV datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

1. Confirm CFC 27 / territory 1062 and the target rows 3038, 3040, and 3044 in a live bridge duty snapshot.
2. Confirm the rendered progress rail and exact Duty Information objective-to-boss mapping before adding any `objectiveIndex` values.
3. Confirm Snow Drift, Spin, Heavensward Roar, and Lunar Cry display those exact English casts on the live player surface.
4. Confirm the repeat Lunar Cry safe icicle's blue/pink presentation and post-cast explosion timing at current level sync.
