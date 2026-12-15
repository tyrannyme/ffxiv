# Amdapor Keep

Research date: 2026-08-09

Artifact: `lib/raid-mode/guides/amdapor-keep.ts`

Scope: current English normal duty, CFC 14; explicitly not Amdapor Keep (Hard), CFC 29

## Stable identity

| Field                     | Value            | Evidence                                                               |
| ------------------------- | ---------------- | ---------------------------------------------------------------------- |
| Content Finder Condition  | `14`             | XIVAPI `ContentFinderCondition/14`; BossMod CFC group `14`             |
| Exact English name        | Amdapor Keep     | CFC row and Lodestone duty page                                        |
| Territory                 | `167`            | CFC `TerritoryType`                                                    |
| Content type / difficulty | dungeon / normal | CFC `ContentType`; name has no Hard suffix                             |
| Required level            | `50`             | CFC and Lodestone                                                      |
| Minimum item level        | `45`             | CFC and Lodestone                                                      |
| Banner image              | `112015`         | `ContentFinderCondition.Image` on CFC row `14`                         |
| Tracking mode             | `sequence`       | Three ordered dungeon encounters and three Duty Information objectives |

The separate remix is **Amdapor Keep (Hard)**, CFC `29`, territory `189`, banner `112077`, minimum
item level `90`. None of its Anchag, Boogyman, or Ferdiad mechanics were used here.

Verified current `BNpcName` rows, not BossMod OIDs or `BNpcBase` IDs:

| Encounter actor | BNpcName row | Verification and trigger use                                    |
| --------------- | -----------: | --------------------------------------------------------------- |
| Lunatic Priest  |       `1690` | Current English `BNpcName` sheet; first-target alias            |
| Psycheflayer    |       `1689` | Current sheet; BossMod module `NameID = 1689`; section identity |
| Demon Wall      |       `1694` | Current sheet; BossMod module `NameID = 1694`                   |
| Anantaboga      |       `1696` | Current sheet; BossMod module `NameID = 1696`                   |

The current objective list is Clear the Gier Hall, Clear the Bloody Transept, and Defeat Anantaboga.
That maps the boss sections to zero-based `objectiveIndex` values `0`, `1`, and `2`. The first watch
accepts either Lunatic Priest or Psycheflayer so targeting the opening actor advances immediately;
target triggers remain authoritative for one-time navigation.

## Current-version gate

The current community-wiki revision was edited in July 2026, the official database reports Patch
7.55, and current BossMod revision `9892d815` still implements the same normal-duty actor and action
set. Older practitioner pages were retained only where they agree with both that current wiki and
current encounter code/game data.

- Old launch-era claims about Demon Wall's former severity or required Limit Break usage are not in
  the artifact. The guide keeps only the still-current floor sequence, fall risk, and add interrupt.
- The current wiki calls Mind Melt instant, but current Action row `1078` has `Cast100ms = 30` and
  BossMod implements it as a casted, interruptible raidwide. It was omitted rather than reproducing
  the conflict on the player surface.
- Launch-era fixed-corner positioning for Psycheflayer and Anantaboga was omitted. The useful actions
  do not require committing to unverified arena orientation.
- No advice from CFC 29 / territory 189 was admitted.

## Evidence matrix and editorial priority

| Candidate                 | Player-visible tell                              | Command                                  | Consequence                                                     | Evidence                                                                                                                            | Decision                                                                       |
| ------------------------- | ------------------------------------------------ | ---------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Trash summoner            | Staff-bearing Lunatic Follower casts `Void Call` | Kill first; stun the cast                | Extra Soul Collector joins pull                                 | Current wiki says the trash summon can be prevented; Lodestone practitioner and official-forum reports agree on stun and staff tell | Trash lead; medium confidence because actor-specific action ID is not verified |
| Small versus giant golems | Megalith starts `Plaincracker`                   | Ignore giant, leave its AoE, burn boss   | Massive avoidable hit; wasted damage if group attacks the giant | Current wiki, FFXIVInfo, BossMod target priority and Action row 1087                                                                | First-boss lead                                                                |
| Marble Marionette         | `Obliterate` cast                                | Stun and kill Marble                     | Avoidable room-wide damage                                      | Current wiki, practitioner report, BossMod and Action row 1088                                                                      | First-boss support                                                             |
| Demon Wall loop           | Center and side `Liquefy` lanes, then `Repel`    | Alternate lane gaps; center before push  | Heavy/Slow plus falling off platform                            | Three practitioner guides, BossMod and Action rows 1045–1047                                                                        | Boss lead                                                                      |
| Bloodlappers              | Two adds after second Repel cast `Thunderstorm`  | Stun cast and kill both                  | Paralysis during shrinking-arena pressure                       | Current wiki, Raven, FFXIVGuild                                                                                                     | Boss support; no action ID emitted                                             |
| Imminent Catastrophe      | Long cast and center orb                         | Break line of sight behind intact statue | Heavy room-wide damage; statues are finite cover                | Three practitioner guides, BossMod line-of-sight component and Action row 1074                                                      | Final-boss lead                                                                |
| Plague Dance              | Purple tether to non-tank                        | Drop orb away from party and statues     | Persistent danger zone can cover players or required cover      | Three practitioner guides; BossMod tether and persistent-voidzone components                                                        | Final-boss support                                                             |

Ordinary cones, puddles, single-target casts, and low-damage attacks were omitted. No arena visual was
authored: BossMod supplies bounds and coordinates, but its Anantaboga pillar coordinates carry a TODO
and the player-entry/orientation frame was not verified from current video.

## Trash hazards and crowd control audit

- The only trash card that cleared the confidence threshold is the staff-bearing Lunatic Follower's
  `Void Call`. Two practitioner reports agree it is stunnable and not silenced; the current wiki
  independently confirms the trash summon can be prevented. The card recommends killing first and
  stunning only when the cast will complete.
- Old practitioner notes say Dullahans hit hard, Hound Lights are sleep-vulnerable, Brontotaur-type
  enemies are not, Smolenkos use a frontal gaze, and Succubi can cast hard-hitting magic while being
  pulled. Those claims lack a current actor-level implementation or second current-version source,
  so none became player-facing advice.
- Psycheflayer's `Void Thunder III`, `Mind Melt`, and `Canker` are marked interruptible in current
  BossMod. They remain omitted because the add priorities and Megalith inversion are more useful on a
  sparse reaction surface.
- Current wiki and practitioner evidence agree that Marble Marionette `Obliterate` and Bloodlapper
  `Thunderstorm` can be stopped. The guide says stun rather than claiming a flashing interrupt bar
  where current structured data does not verify one.

## Strict cast-bar audit

Checked against current English Action data (`Cast100ms`) and BossMod revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d`:

| Card cue                  | Action ID | Exact English name   |                                                                                                     Cast100ms | Presentation                                                            |
| ------------------------- | --------: | -------------------- | ------------------------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------- |
| Trash summon              |   unknown | Void Call            |      Practitioner-visible long cast; row `1082` is 7.0s but is only tied by BossMod to the boss-opening actor | `castBar` included; no action ID inferred                               |
| Megalith giant AoE        |    `1087` | Plaincracker         |                                                                                                   `70` (7.0s) | `castBar` and action ID included                                        |
| Marble raidwide           |    `1088` | Obliterate           |                                                                                                   `30` (3.0s) | `castBar` and action ID included                                        |
| Center lane               |    `1045` | Liquefy              |                                                                                                   `30` (3.0s) | Primary `castBar`; ID included                                          |
| Side lanes                |    `1046` | Liquefy              |                                                                                                   `20` (2.0s) | Same exact cast name; ID included, not duplicated as alternate name     |
| Knockback                 |    `1047` | Repel                |                                                                                                   `30` (3.0s) | Sequential `followupAbilityNames`; ID included                          |
| Bloodlapper paralysis AoE |   unknown | Thunderstorm         | Current Action sheet has multiple positive-cast rows; no current actor mapping identifies the Bloodlapper row | `castBar` included from two practitioner sources; no action ID inferred |
| Line-of-sight raidwide    |    `1074` | Imminent Catastrophe |                                                                                                   `70` (7.0s) | `castBar` and action ID included                                        |

Plain-text exceptions are intentional:

- Plague Dance action `1075` has `Cast100ms = 0`; the useful cue is the purple tether. No `castBar` or
  `castActionIds` were emitted.
- The Megalith/Marble target-priority language is actor state, while the associated useful casts are
  presented explicitly.
- Dark Helot appearance and persistent Dark Nova zones are add/tether consequences, not casts.

## Sources

- [Eorzea Database: Amdapor Keep](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ae8a92122ec/) — official Patch 7.55 identity, level, item level, party requirements, and timer.
- [XIVAPI ContentFinderCondition 14](https://v2.xivapi.com/api/sheet/ContentFinderCondition/14?fields=Name%2CImage%2CTerritoryType%2CContentType%2CClassJobLevelRequired%2CClassJobLevelSync%2CItemLevelRequired) — CFC identity, territory, banner, level, and minimum item level.
- [XIVAPI BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=1689%2C1690%2C1694%2C1696&fields=Singular&language=en) — exact live target identities.
- [XIVAPI reaction-cue actions](https://v2.xivapi.com/api/sheet/Action?rows=1045%2C1046%2C1047%2C1074%2C1075%2C1087%2C1088&fields=Name%2CCast100ms%2CCastType%2CEffectRange&language=en) — exact names and cast times; schema revision `cf037c37`.
- [Amdapor Keep, current community-wiki revision](https://ffxiv.consolegameswiki.com/wiki/Amdapor_Keep?oldid=1485571) — current objectives, enemy list, trash summon distinction, and all three boss walkthroughs; last edited 2026-07-08.
- [Raven's Reminders: Amdapor Keep](https://ravensreminders.com/tldrguide/amdapor-keep/) — independent reaction-first practitioner summary.
- [FFXIVInfo: Amdapor Keep Dungeon](https://www.ffxivinfo.com/dungeons/amdapor-keep) — independent full practitioner walkthrough used only where current sources agree.
- [FFXIVGuild: Amdapor Keep](https://ffxivguild.com/ff14-arr-amdapor-keep-guide/) — independent corroboration for golem, wall, and tether priorities.
- [Lodestone community: Amdapor Keep Trash Mobs](https://na.finalfantasyxiv.com/lodestone/character/1849108/blog/202461/) and [official forum tank discussion](https://forum.square-enix.com/ffxiv/threads/100075-Fellow-Tanks-a-few-things-to-consider-in-Amdapor?mode=hybrid) — practitioner trash/CC evidence, conservatively scoped because both are launch-era.
- [BossMod Amdapor Keep modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D16Amdapor) — current actor IDs, action IDs, cast durations, shapes, LoS blockers, tether logic, and add priorities.
- [AutoDuty territory-167 route](https://github.com/ffxivcode/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28167%29%20Amdapor%20Keep.json) — current read-only route corroborating boss order and territory, not mechanic truth.

## Still to check in the game

- No live Agent Bridge run in territory `167` was available. Confirm the bridge reports CFC `14`,
  the three objective rows in the documented order, and hard-target `BNpcName` values `1690` / `1689`,
  `1694`, and `1696`.
- Confirm targeting either opening actor advances the first boss section once, target loss or later
  retarget does not replay it, and objective indexes `0` / `1` / `2` update without overriding manual
  browsing.
- Verify the trash Lunatic Follower and Bloodlapper cast identities live; add action IDs only after
  actor-specific mapping is captured.
- Confirm stun behavior for trash Void Call, Obliterate, and Thunderstorm in a synced run.
- Confirm duty completion closes the final objective and first-run spoiler discovery reveals each
  boss only after its verified target is observed.
