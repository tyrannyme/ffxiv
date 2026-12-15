# Castrum Meridianum

Research date: 2026-08-09

## Scope and version gate

This note covers the current four-player version of Castrum Meridianum introduced by the patch 6.1 rework. The guide deliberately rejects legacy descriptions of an eight-player instance, searchlight and ceruleum-pipe routing, vehicle turrets, artillery cannons, the Magitek Colossus Rubricatus encounter, and Livia's former magitek-armor/cannon phase. Those mechanics no longer exist in the current duty.

The current Console Games Wiki page, Thonky's post-rework walkthrough, the current four-player Eorzea Tavern guide, and BossMod's current encounter modules all describe the three-boss sequence used here. Older pages that still say to operate cannons or list only one boss were treated as obsolete and were not used as mechanic evidence.

## Stable identity

Current XIVAPI v2 game data (`version c3f948214b90e498`) verifies:

| Field                          | Value              |
| ------------------------------ | ------------------ |
| Content Finder Condition       | 15                 |
| Name                           | Castrum Meridianum |
| Content type                   | Dungeon            |
| Territory                      | 1043               |
| Required level                 | 50                 |
| Minimum item level             | 42                 |
| `ContentFinderCondition.Image` | 112016             |

Verified `BNpcName` target identities:

| Encounter            | `BNpcName` row | Sheet singular         |
| -------------------- | -------------: | ---------------------- |
| The Black Eft        |            557 | `the Black Eft`        |
| Magitek Vanguard F-1 |           2116 | `magitek vanguard F-1` |
| Livia sas Junius     |           2118 | `Livia sas Junius`     |

These are `BNpcName` row IDs, not BossMod OIDs. BossMod independently associates the same name IDs with CFC group 15. Defensive English target names preserve the display capitalization used by current guides.

## Tracking

Tracking mode is `sequence`. The current Duty Information list has six objectives:

1. Arrive at the central crossing.
2. Clear the central crossing.
3. Arrive at Area V.
4. Clear Area V.
5. Arrive at the parade ground.
6. Defeat Livia sas Junius.

The three boss sections therefore map to objective indexes 1, 3, and 5. Target triggers remain the navigation signal; objective rows drive progress display.

Live bridge verification was not available. A test in the game still needs to confirm that the
rendered Duty Information indexes match this published order and that targeting each boss advances
once.

## Evidence matrix and editorial decisions

| Encounter / claim                                                                | Player-visible tell                                                        | Reaction                                                 | Consequence                                                                     | Evidence                                                                                              | Confidence / decision                                                            |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Black Eft: High-powered Magitek Ray is an untelegraphed frontal line             | Boss glows, faces forward, and casts for 5.0s; no floor telegraph          | Leave its front before the cast ends                     | Heavy line damage, especially dangerous to non-tanks                            | Console Games Wiki, Thonky, Eorzea Tavern, Action 28773, BossMod                                      | Verified; lead because the cast and facing replace the usual floor marker        |
| Black Eft: Request Assistance calls waves of soldiers and later colossi          | `Request Assistance` 4.0s cast and adds entering the arena                 | Tank collects; party uses AoE                            | Uncontrolled adds compound the three-hit raidwide                               | Console Games Wiki, Thonky, Eorzea Tavern, Action 28774, BossMod add-wave comments                    | Verified; support                                                                |
| Black Eft: Incendiary Support hits three times                                   | `Incendiary Support` 3.0s cast                                             | Mitigate and heal the full sequence                      | A healer reacting only to hit one can fall behind                               | Console Games Wiki, Eorzea Tavern, Action 29268, BossMod                                              | Verified; reference                                                              |
| Vanguard: Hypercharge leaves only a narrow safe ring                             | Boss repositions center and casts while inner circle plus outer donut form | Stand in the narrow ring around it                       | Wrong layer takes the overlapping arena attack                                  | Console Games Wiki, Thonky, Eorzea Tavern, Actions 28780–28782, BossMod                               | Verified; lead and a current community-reported death point                      |
| Vanguard: Thermobaric Strike places a corner proximity flare                     | Standard proximity flare appears in one corner during cast                 | Run to the opposite corner                               | Proximity damage increases close to the flare                                   | Console Games Wiki, Thonky, Eorzea Tavern, Actions 28778–28779, BossMod                               | Verified; support                                                                |
| Livia: Infinite Reach telegraphs four sets and resolves them in appearance order | Line-and-circle sets appear sequentially                                   | Wait on a later set, then follow each cleared set        | Overlaps punish trying to find one static safe spot                             | Console Games Wiki, Thonky, Eorzea Tavern, Actions 28791/28793/28794, BossMod                         | Verified; lead because it has the largest memory and movement burden             |
| Livia: Roundhouse is out, then in                                                | Center circle appears before delayed edge circles                          | Leave center, then return after the first circle         | Remaining outside is hit by the delayed border pattern                          | Console Games Wiki, Thonky, Eorzea Tavern, Actions 28786/29163/28787, BossMod                         | Verified; support                                                                |
| Livia: Thermobaric Strike combines with Stunning Sweep or Angry Salamander       | Two or four outer flares plus circle or line patterns                      | Take the initial gap, then move inward after it resolves | Staying in the first safe area places the player beside the proximity follow-up | Console Games Wiki, Thonky, Eorzea Tavern, Actions 29357/29356/28789/29164/28790/28795/28797, BossMod | Verified; combined support card avoids two repetitive cards                      |
| Livia: Artificial Boost begins repeated multi-hit Artificial Plasma casts        | Low-health defense boost, followed by repeated 5.0s raidwide casts         | Burst while healing and mitigating every pulse           | Attrition rises until the boss dies                                             | Console Games Wiki, Thonky, Eorzea Tavern, Actions 29354/29352/29353, BossMod                         | Verified; reference because it is a resource check rather than a movement puzzle |

Omitted as self-explanatory or lower value: Magitek Cannon ground circles, Targeted Support player circles, Overcharge's telegraphed frontal cone, and the marked tankbusters Cermet Drill and Aglaea Climb. No trash card cleared the evidence threshold for a duty-specific lethal pull, interrupt, stun, sleep, or role trap.

## Strict cast audit

Action names and `Cast100ms` values below come from the current English Action sheet. `castBar` is present for every included card because each card uses a real cast as a useful recognition cue. Instant or uncast helper actions remain only in `castActionIds` and never justify cast-bar treatment.

| Card                           | Reaction cast(s) shown                                 | Action ID(s) and cast time                                         | Audit result                                                                                                        |
| ------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| High-powered Magitek Ray       | High-powered Magitek Ray                               | 28773 — 5.0s                                                       | Exact English name; cast bar required                                                                               |
| Request Assistance             | Request Assistance                                     | 28774 — 4.0s                                                       | Exact English name; cast bar required                                                                               |
| Incendiary Support             | Incendiary Support                                     | 29268 — 3.0s; follow-up 29269 — instant                            | Only the boss's visible 29268 cast is shown                                                                         |
| Hypercharge                    | Hypercharge                                            | 28780 — 4.1s; helpers 28781/28782 — 5.0s                           | Exact shared English name; one cast-bar label                                                                       |
| Vanguard Thermobaric Strike    | Thermobaric Strike → Thermobaric Charge                | 28778 — 4.0s; 28779 — 7.0s                                         | Exact sequential names shown                                                                                        |
| Infinite Reach                 | Infinite Reach                                         | 28791 — 4.9s; 28793 — 7.2s; Discharge 28794 — 7.2s                 | Primary boss cast shown; helper `Discharge` omitted from cast-bar copy because it is not the useful recognition cue |
| Roundhouse                     | Roundhouse                                             | 28786 — 4.4s; helper 29163 — 5.0s; helper `Discharge` 28787 — 7.0s | Only the useful boss cast is shown; helper casts remain IDs                                                         |
| Livia Thermobaric combinations | Thermobaric Strike → Stunning Sweep / Angry Salamander | 29357 — 4.0s; 28789 — 3.3s; 28795 — 1.5s; related helpers all cast | Exact boss cast names shown; helper actions remain IDs only                                                         |
| Artificial Boost               | Artificial Boost → Artificial Plasma                   | 29354 — 4.0s; 29352 — 5.0s; repeat 29353 — instant                 | The visible opener and first visible raidwide name are shown; the instant repeat does not create a second cast bar  |

Additional audited included helper IDs: 29164 `Stunning Sweep` 4.0s, 28790 `Discharge` 4.0s, 29356 `Thermobaric Charge` 7.0s, and 28797 `Angry Salamander` 2.5s.

## Visual gate

No arena visual is published. BossMod verifies shapes and arena bounds, while current practitioner descriptions verify the relative movements. However, a diagram would add orientation assumptions without improving the short reactions: front, opposite corner, narrow ring, out-then-in, and ordered cleared space are all readable directly from live telegraphs.

## Sources

- [XIVAPI v2 ContentFinderCondition row 15](https://v2.xivapi.com/api/sheet/ContentFinderCondition/15?fields=Name,ContentType.Name,ClassJobLevelRequired,ItemLevelRequired,Image,TerritoryType)
- [XIVAPI v2 BNpcName rows 557, 2116, and 2118](https://v2.xivapi.com/api/sheet/BNpcName?rows=557,2116,2118&fields=Singular)
- [XIVAPI v2 included Action rows](https://v2.xivapi.com/api/sheet/Action?rows=28033,28773,28774,28778,28779,28780,28781,28782,28786,28787,28789,28790,28791,28793,28794,28795,28797,29163,29164,29268,29269,29352,29353,29354,29356,29357&fields=Name,Cast100ms)
- [Console Games Wiki: Castrum Meridianum](https://ffxiv.consolegameswiki.com/wiki/Castrum_Meridianum), oldid 1435561
- [Thonky: Castrum Meridianum dungeon guide](https://www.thonky.com/final-fantasy-xiv/duties/castrum-meridianum)
- [Eorzea Tavern: Castrum Meridianum dungeon guide](https://eorzeantavern.com/castrum-meridianum/)
- [BossMod Castrum Meridianum modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D13CastrumMeridianum), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`

## Still to check in the game

- Confirm target-trigger entry for `BNpcName` 557, 2116, and 2118 in a live duty.
- Confirm objective indexes 1, 3, and 5 from bridge-rendered Duty Information.
- Confirm target-trigger navigation advances each section exactly once.
