# Sastasha

**Research date:** 2026-08-09  
**Artifact status:** Generated, unreviewed guide  
**Scope:** Current normal Sastasha only; CFC 4 / territory 1036

## Identity

Current `ContentFinderCondition` row 4 resolves to **Sastasha**, dungeon, level 15, territory 1036,
banner image 112001, and minimum item level 0 (represented as no authored minimum). The current
territory's internal name is `s1d1_re`. The official Eorzea Database lists Sastasha in Patch 7.55,
and the Patch 6.1 notes establish its Duty Support-era current version.

| Identity                   | Verified value            | Evidence                                                                   |
| -------------------------- | ------------------------- | -------------------------------------------------------------------------- |
| Content Finder Condition   | 4                         | Current XIVAPI `ContentFinderCondition` row                                |
| Territory                  | 1036                      | Same CFC row and nested `TerritoryType` row                                |
| Name / type                | Sastasha / dungeon        | Same CFC row; official Eorzea Database                                     |
| Level / minimum item level | 15 / none (sheet value 0) | Same CFC row                                                               |
| Banner                     | 112001                    | `ContentFinderCondition.Image` on row 4                                    |
| Chopper                    | BNpcName 1204             | Current English `BNpcName` sheet                                           |
| Captain Madison            | BNpcName 1382             | Current English `BNpcName` sheet; row 3015 is the level-50 hard-mode actor |
| Denn the Orcatoothed       | BNpcName 1206             | Current English `BNpcName` sheet                                           |

Garland's current mob index independently associates Chopper 1204, Captain Madison 1382, and Denn
1206 with their level-15 Sastasha BNpcBase variants. This is used only as a cross-check; the guide
triggers use the `BNpcName` rows above.

## Current-version findings

Patch 6.1 added Sastasha to Duty Support and moved the current CFC to the `_re` territory. Current
practitioner pages still agree on the same encounter actions: Chopper's avoidable Charged Whisker,
Madison's two appearances and second-fight dogs, and Denn's bubbling grates. No legacy mechanic was
included merely because it appears in an old action list.

The guide deliberately combines both Captain Madison appearances in one boss section. Both actors
report BNpcName 1382, and no verified target or cast signal distinguishes the second appearance.
Two consecutive sections with the same target trigger would cause the current tracker to advance to
the second section while the first Captain is still targeted.

The Duty Information list currently has five rows:

1. Activate the coral trigger.
2. Open the hidden door.
3. Discover the pirate captain.
4. Obtain the Waverider Gate key.
5. Defeat Denn the Orcatoothed.

Only Denn is mapped to `objectiveIndex: 4`. The other rows describe progression rather than stable
boss completion and are therefore not attached to Chopper or Madison.

## Evidence matrix and editorial decisions

| Candidate                | Player-visible tell                                                | Action                                       | Consequence                                              | Evidence                                                                     | Confidence / disposition                                                       |
| ------------------------ | ------------------------------------------------------------------ | -------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Coral trigger            | Bloody Memo names red, green, or blue; three matching corals later | Use the memo color, then the revealed switch | Wrong color adds a weak Aurelia and delays progress      | Console Games Wiki, Gamer Escape, Thonky, BossMod                            | High; prep lead                                                                |
| Charged Whisker          | Named cast plus large orange point-blank circle                    | Leave the circle                             | Paralysis can interrupt actions                          | Current game Action row, Console Games Wiki, Thonky, 2024 player observation | High; Chopper lead                                                             |
| Madison first encounter  | Two Shallowtail Reavers beside Madison                             | Kill the Reavers, then attack Madison        | Extra targets prolong the pull; Madison escapes normally | Console Games Wiki, Gamer Escape, Pocket Guide                               | High; support                                                                  |
| Madison second encounter | Several Scurvy Dogs enter around half health                       | Tank and burn the adds                       | Loose dogs pressure healer/casters                       | Console Games Wiki, Gamer Escape, Pocket Guide                               | High; Madison lead                                                             |
| Sandslinger              | Tank receives Accuracy Down                                        | Esuna if useful                              | Low consequence in current level-15 duty                 | Console Games Wiki, Gamer Escape                                             | High fact confidence; omitted as low-value reaction advice                     |
| Denn's grates            | Water bubbles over corner grates                                   | Close them or kill spawned Baleen Guards     | Multiple loose adds can pressure the tank and back line  | Console Games Wiki, Gamer Escape, Pocket Guide                               | High; Denn lead                                                                |
| Hydroball                | Frontal cone aimed at the tank                                     | Leave the cone / face away                   | Silence if hit                                           | Console Games Wiki                                                           | Mechanic retained in research; omitted as self-explanatory and low consequence |
| Giant Clams              | Clams open and spawn Shade Seekers                                 | Experienced groups may skip them             | Detour and extra trash, not a lethal pull                | Console Games Wiki                                                           | Omitted; route optimization is not a reaction card                             |

## Cast-bar audit

- **Charged Whisker — cast bar included.** Current player evidence explicitly describes Chopper
  casting the named ability while a large orange circle is visible. Current Action row 26709 is
  `Charged Whisker` with `Cast100ms = 25`, confirming that this exact English action name has a cast.
  The Action sheet also contains older/duplicate rows, so the guide does not emit a `castActionIds`
  value until the live bridge confirms which row territory 1036 reports.
- **Madison weapon skills — no cast bar.** Fast Blade, Heavy Swing, and Sandslinger are instant in the
  relevant game-data rows and are not useful reaction cues.
- **Hydroball — no card and no cast bar.** Practitioner sources describe the cone, but the current
  Action sheet has several same-name rows and no reviewed encounter module ties one unambiguously to
  Denn in territory 1036. Because the cone is low consequence and visually self-explanatory, it was
  omitted instead of presenting uncertain cast metadata.
- **Unnatural Ripples — plain text.** The useful cue is bubbling water over an interactable grate,
  not a selected enemy cast.

No cast action IDs or cast triggers are used by this guide.

## Visual gate

No arena visual is included. The sources establish four corner grates but do not verify a normalized
coordinate frame, player-entry edge, or a stable north-facing orientation. Text and the `adds` cue
are sufficient for the selected advice.

## Sources

### Primary and current game data

- [Eorzea Database: Sastasha](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b229b89b3a8/)
  (official, Patch 7.55).
- [Patch 6.1 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4)
  (official; Sastasha added to Duty Support).
- [XIVAPI ContentFinderCondition 4](https://v2.xivapi.com/api/sheet/ContentFinderCondition/4?fields=Name,Image,TerritoryType,ContentType,ClassJobLevelRequired,ItemLevelRequired)
  (current client-sheet projection; game version `c3f948214b90e498`).
- [`BNpcName.csv` at 76998d66](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv)
  (boss trigger identities).
- [XIVAPI Action 26709](https://v2.xivapi.com/api/sheet/Action/26709?fields=Name,Cast100ms,CastType,EffectRange,Range,Omen)
  (Charged Whisker name, cast time, and point-blank telegraph data).

### Practitioner sources

- [Console Games Wiki: Sastasha](https://ffxiv.consolegameswiki.com/wiki/Sastasha), revision
  `1489668`. This current page documents objectives, all three bosses, visual tells, debuffs, adds,
  and the common current choice to ignore Denn's grates and focus the boss.
- [Gamer Escape: Sastasha](https://ffxiv.gamerescape.com/wiki/Sastasha). Independent thresholds and
  add/grate behavior: Madison's dogs at 50% and Denn's increasing ripple waves.
- [Thonky: Sastasha Guide](https://www.thonky.com/final-fantasy-xiv/duties/sastasha).
  Independent puzzle and Charged Whisker recognition/action guidance.
- [FFXIV Pocket Guide: Sastasha](https://ffxiv.guide/arr/sastasha). Independent role-oriented advice
  for Madison's dogs and Denn's bubbling grates.
- [2024 Charged Whisker player observation](https://www.reddit.com/r/ShitpostXIV/comments/1cel1nk/how_the_hell_do_i_do_the_charged_whisker_phase/).
  Despite the humorous framing, its firsthand description verifies the named cast, slow charge, large
  orange circle, and Paralysis in the Duty Support-era instance.

### Code cross-checks

- [BossMod Sastasha zone module](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D01Sastasha/D01Sastasha.cs)
  verifies CFC 4 and the randomized memo/coral puzzle. It does not model the bosses, so it was not
  used to infer casts.
- AutoDuty path revision `b0547001a582587ded977d08cb4c54fce7d42df7` independently confirms the
  current territory-1036 route and encounter order: Chopper, Madison, Madison, Denn. Its boss labels
  are not BNpcName evidence.

## Still to check in the game

- Confirm the bridge reports BNpcName 1204, 1382, and 1206 from hard targets in territory 1036.
- Confirm one combined Madison section remains selected through both appearances and does not create
  an unwanted navigation transition between them.
- Confirm current Duty Information still exposes the five rows above and Denn maps to zero-based row
  4 in both Duty Finder and Duty Support.
- Record the live `castActionId` for Chopper's Charged Whisker. If it is 26709, add that ID in a
  reviewed follow-up; do not infer it from the Action name alone.
