# The Sunken Temple of Qarn

Research date: 2026-08-09  
Artifact: `lib/raid-mode/guides/the-sunken-temple-of-qarn.ts`  
Scope: current English duty after the patch 7.2 Duty Support rework, checked against Patch 7.51 game data and current local encounter code

## Stable identity

| Field                     | Value                          | Evidence                                                             |
| ------------------------- | ------------------------------ | -------------------------------------------------------------------- |
| Content Finder Condition  | `9`                            | XIVAPI `ContentFinderCondition/9`; BossMod modules use CFC group `9` |
| Exact English name        | The Sunken Temple of Qarn      | CFC row and Lodestone duty page                                      |
| Territory                 | `1267`                         | CFC `TerritoryType`                                                  |
| Content type / difficulty | dungeon / normal               | CFC `ContentType` and Duty Finder classification                     |
| Required level            | `35` (sync `37`)               | CFC and Lodestone                                                    |
| Minimum item level        | none (`ItemLevelRequired = 0`) | CFC row; omit `itemLevel` from the catalog row                       |
| Banner image              | `112009`                       | `ContentFinderCondition.Image` on CFC row `9`                        |
| Tracking mode             | `sequence`                     | Three dungeon encounters plus intervening progress objectives        |

Verified `BNpcName` rows, not BossMod OIDs or BNpcBase identities:

| Encounter       | BNpcName row | Verification                                           |
| --------------- | ------------ | ------------------------------------------------------ |
| Teratotaur      | `1567`       | XIVAPI `BNpcName/1567`; BossMod module `NameID = 1567` |
| Temple Guardian | `1569`       | XIVAPI `BNpcName/1569`; BossMod module `NameID = 1569` |
| Adjudicator     | `1570`       | XIVAPI `BNpcName/1570`; BossMod module `NameID = 1570` |

The current objective list is: clear the Oratory of Tatamefu II, clear the Rosarium of Lalafuto I,
clear the Adytum of Lalafuto IV, tip the Scales of Judgment, and defeat the adjudicator. That maps the
three boss sections to zero-based `objectiveIndex` values `0`, `1`, and `4`. Target triggers remain
the navigation authority.

## Current-version conflict audit

Patch 7.2 added Duty Support and changed this dungeon. Advice from older guides must not be copied
without a current corroboration.

- Avoirdupois are now immobile on their required plates. Tanks no longer drag or kill them at a
  precise position.
- Teratotaur now centers for a casted Mortal Ray, gives the party 12 seconds of Doom, and presents a
  red combat warning. The active orange plate still removes Doom. Mortal Ray remains stunnable.
- Adjudicator was overhauled. Sun Jurors, self-selection boxes around Verges, and the interruptible
  paralysis attack are gone. Current advice instead covers free-standing line Verges and the
  tether/bind Verge Pulse sequence.
- The relic/pedestal route is optional. Empty scales spawn three Condemned; killing them opens normal
  progression. Flame-left and Fruit-right also open the extra treasure room, which most Duty Finder
  groups skip.
- Icy Veins (2023) remains useful corroboration for Final Sting, Mortal Ray, the Soulstone loop, and
  the optional relic route, but its Avoirdupois positioning and Adjudicator sections are stale and
  were excluded from the artifact.

## Evidence matrix and editorial priority

| Candidate                 | Player-visible tell                               | Command                                                       | Consequence                                            | Evidence                                                                 | Decision        |
| ------------------------- | ------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------ | --------------- |
| Temple Bee Final Sting    | Bee stops for `Final Sting` cast                  | Focus bee; stun cast if needed                                | Massive single-target hit; overlapping stings can kill | Current wiki, current practitioner discussion, Action row 919            | Trash lead      |
| Teratotaur Mortal Ray     | `Mortal Ray` cast, then Doom and one orange plate | Stun cast or stand well inside orange plate until Doom clears | Doom expiration kills                                  | Current wiki, 7.2 practitioner replay, BossMod, Action row 42229         | Boss lead       |
| Dung Wespes               | Red add warning; `Final Sting` cast               | Kill both; Doom cleanse takes priority                        | Massive targeted hits                                  | Current wiki, 7.2 practitioner replay, BossMod                           | Boss support    |
| Temple Guardian Soulstone | Targetable Soulstone on the boss                  | Destroy it every time, then damage boss                       | Boss otherwise resists nearly all damage               | Current wiki, 7.2 practitioner replay, BossMod vulnerability-down status | Boss lead       |
| Scales                    | Empty pans and interaction                        | Tip empty scales; kill three adds                             | Progress gate, not combat danger                       | Current wiki and 7.2 practitioner discussion                             | Note lead       |
| Chained Verge Pulse       | Tether, pull, bind, long line cast                | Kill tethered Verge; dodge; free allies                       | Player remains trapped in lethal line if add survives  | Current wiki, 7.2 practitioner replay, BossMod, Action row 42241         | Final-boss lead |
| Free-standing Verges      | Two or four adds; blue `Verge Line` telegraphs    | Kill adds while dodging lines                                 | Haste accelerates casts; eventual party damage         | Current wiki, 7.2 practitioner replay, BossMod, Action row 42244         | Support         |

Self-explanatory tankbusters, ordinary telegraphed cones/circles, and raidwides were omitted. No arena
visual was authored: structured code exposes arena bounds and shapes, but the player-entry frame and
verified orientation of every plate/line were not established from a current recording.

## Crowd control and role traps

- BossMod explicitly marks Mortal Ray as not interruptible but stunnable. Tank `Low Blow` and melee
  `Leg Sweep` are therefore useful; `Interject` is not.
- Current practitioners continue to recommend stunning Final Sting if a Temple Bee or Dung Wespe
  survives long enough to cast. Killing the enemy remains the primary response because it may cast
  again after a stun ends.
- Adjudicator is stunnable, including its `Summon` casts, according to current 7.2 practitioner tests.
  This can skip a Verge set, but it was left out of the primary card because the repeated identical
  `Summon` name does not tell a first-time player which configuration is next.
- Temple Guardian chooses several random targets. The important nonstandard response is still the
  repeated Soulstone target swap; ordinary AoE movement does not justify another card.

## Strict cast-bar audit

Checked against the current XIVAPI English `Action` sheet (`Cast100ms`) and BossMod revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d`:

| Card cue                            | Action ID | Exact English name |     Cast100ms | Presentation                    |
| ----------------------------------- | --------: | ------------------ | ------------: | ------------------------------- |
| Temple Bee / Dung Wespe lethal cast |     `919` | Final Sting        |   `30` (3.0s) | `castBar` required and included |
| Teratotaur Doom                     |   `42229` | Mortal Ray         |   `30` (3.0s) | `castBar` required and included |
| Bound-player line                   |   `42241` | Verge Pulse        | `200` (20.0s) | `castBar` required and included |
| Free-standing add line              |   `42244` | Verge Line         |   `40` (4.0s) | `castBar` required and included |

Plain-text exceptions are intentional:

- Golem Soulstone is a spawned target and vulnerability-state cue, not an ability cast.
- The Scales of Judgment is an interaction/progress cue.
- Mythril Chains (`42240`) and its initial Stun (`30506`) are instant; the useful cast recognition is
  the following Verge Pulse.
- Red add announcements and Doom status appearance are useful secondary tells, not casts.

## Sources

- [Eorzea Database: The Sunken Temple of Qarn](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b7a48152df9/) — official Patch 7.51 duty identity, level, and party requirements.
- [XIVAPI ContentFinderCondition 9](https://v2.xivapi.com/api/sheet/ContentFinderCondition/9?fields=Name,Image,ClassJobLevelRequired,ItemLevelRequired,TerritoryType,ContentType) — current CFC identity and banner.
- [XIVAPI BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=1567,1569,1570&fields=Singular) — target trigger identities.
- [XIVAPI Qarn Action rows](https://v2.xivapi.com/api/sheet/Action?rows=919,42229,42241,42244&fields=Name,Cast100ms) — exact English cast names and cast times; game version `c3f948214b90e498`.
- [The Sunken Temple of Qarn, current community wiki revision](https://ffxiv.consolegameswiki.com/wiki/The_Sunken_Temple_of_Qarn?oldid=1490646) — objective list, patch 7.2 history, current walkthrough and mechanics.
- [Legacy Dungeon Changes — 7.2 Edition](https://www.reddit.com/r/ffxivdiscussion/comments/1jjkm7u/legacy_dungeon_changes_72_edition/) — current practitioner replay, mechanic changes, stun tests, and Duty Support observations.
- [BossMod Qarn modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D08Qarn) — action IDs, casts, statuses, target priorities, and BNpcName module IDs.
- [Icy Veins: Sunken Temple of Qarn](https://www.icy-veins.com/ffxiv/sunken-temple-of-qarn-dungeon-guide) — pre-rework corroboration used only where current evidence agrees.
- [FFXIV Simplified — Patch 7.2 Updated](https://www.youtube.com/watch?v=IcRbObSGxus) — current
  practitioner video embedded by the community wiki; retained as a visual lead, not used for
  unobserved geometry.

## Still to check in the game

- No live Agent Bridge run in territory `1267` was available. Confirm the bridge reports CFC `9`,
  hard-target `BNpcName` rows `1567` / `1569` / `1570`, and the five objective rows in the recorded
  order.
- Confirm hard-targeting each boss advances the sequence exactly once and that objective indexes
  `0`, `1`, and `4` update the progress rail without overriding manual browsing.
- Confirm the active Doom plate's practical hitbox and the Verge Pulse escape timing in a synced run.
- Confirm the duty-complete event closes the final objective and that first-run spoiler discovery
  reveals boss names only after each verified target is observed.
