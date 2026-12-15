# Cutter's Cry

Research date: 2026-08-09. This is a current-version, generated/unreviewed guide for the
post-Patch 7.3 duty. Older walkthroughs are used only where current observation or structured data
shows that the mechanic survived the rework.

## Stable identity

Current XIVAPI game version `c3f948214b90e498` verifies the assigned identity:

| Field                     | Value            | Evidence                                                                                |
| ------------------------- | ---------------- | --------------------------------------------------------------------------------------- |
| Content Finder Condition  | `12` (`cfc:12`)  | `ContentFinderCondition[12]`                                                            |
| English name              | Cutter's Cry     | `ContentFinderCondition[12].Name`; Lodestone                                            |
| Territory                 | `1303`           | `ContentFinderCondition[12].TerritoryType`; `TerritoryType[1303]` points back to CFC 12 |
| Content type / difficulty | Dungeon / normal | CFC content type; no hard/extreme suffix                                                |
| Required level            | 38               | CFC and Lodestone                                                                       |
| Minimum item level        | 0 / none         | `ContentFinderCondition[12].ItemLevelRequired`                                          |
| Banner image              | `112011`         | Exact CFC row's `Image`                                                                 |

Verified `BNpcName` trigger rows:

| Encounter         | BNpcName row | Verification                                                  |
| ----------------- | ------------ | ------------------------------------------------------------- |
| Myrmidon Princess | `1585`       | XIVAPI `BNpcName[1585].Singular`                              |
| Giant Tunnel Worm | `1589`       | XIVAPI `BNpcName[1589].Singular`; BossMod CFC module `NameID` |
| Chimera           | `1590`       | XIVAPI `BNpcName[1590].Singular`; BossMod CFC module `NameID` |

The current Duty Information list has five rows: two initial enemy-count objectives, then Feeding
Pit, Sunken Antechamber, and Chimera. The guide therefore maps the three boss sections to zero-based
`objectiveIndex` values `2`, `3`, and `4`. Tracking mode is `sequence`.

## Current-version change boundary

Square Enix explicitly says Patch 7.3 adjusted all three boss battles and made the progression sands
appear only after enough enemies die. The post-patch practitioner audit supplies the important
specifics:

- Myrmidon Princess add waves are timer-based. A wave is soldiers, a guard, or a Marshal; the Marshal
  gives the Princess temporary Vulnerability Down.
- Giant Tunnel Worm had no observed meaningful change. It still alternates a traveling sand-burst
  eruption with a center draw-in followed by an eruption.
- Chimera's two Voices remain untelegraphed on the floor. Cacophony now recenters the boss and marks
  its target. Ram's Keeper puddles were replaced by non-persistent Lightning Storm circles.
- Each of the two circular rooms after the first boss now requires two of its three packs before the
  Shifting Sands appears. The old full skip is obsolete.

The ConsoleGamesWiki boss prose still labels its embedded video/guide as outdated, so it is not used
alone to assert reworked behavior. Its Patch 7.3 history and retained mechanics are corroboration,
not the version boundary.

## Evidence matrix

| Candidate               | Recognizable tell                                            | Reaction                                    | Consequence                                                    | Evidence                                                                      | Confidence / decision                                               |
| ----------------------- | ------------------------------------------------------------ | ------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Shrapnel Self-destruct  | Short visible `Self-destruct` cast                           | Leave the blast; stun only to gain time     | Current Game8 calls the hit lethal-level damage                | Game8 JP, Pocket Guide action `0x151` / `337`, XIVAPI cast time               | High; trash lead                                                    |
| Wet Sands progression   | Three packs in each circular room                            | Kill any two packs                          | Portal does not appear if the party attempts the old full skip | Patch 7.3 notes, post-patch audit, current wiki                               | High; reference                                                     |
| Princess Marshal        | Large Marshal and Cover-style tether to Princess             | Switch to Marshal                           | Princess gains temporary Vulnerability Down                    | post-patch audit, current wiki Patch 7.3 history                              | High; boss lead                                                     |
| Other Princess adds     | Soldiers or Guard wave                                       | Cleave; tank collects if healer is attacked | Primarily healer pressure                                      | post-patch audit; Game8 says ordinary groups can often burn boss              | Medium; detail only                                                 |
| Worm traveling eruption | Worm submerges; moving sand bursts track a player            | Keep moving away from the trail             | Earthbreak heavily damages near the emergence                  | post-patch audit, Game8 JP, wiki, BossMod geometry                            | High; combined lead                                                 |
| Worm center draw-in     | Center vortex pulls party inward                             | Sprint out as the pull ends                 | Eruption follows at center                                     | same as above                                                                 | High; combined lead                                                 |
| Sand Cyclone / Sludge   | Cleansable Sludge debuff appears                             | Healer uses Esuna                           | Long damage-over-time pressure at level                        | post-patch audit, Game8 JP, wiki                                              | High; support                                                       |
| Chimera Voices          | Cast name; blue ram-eye or violet dragon-eye message         | Ram/blue out; Dragon/violet in              | Heavy untelegraphed circle or donut plus status                | XIVAPI actions, BossMod, post-patch audit, Game8 JP, wiki, practitioner forum | High; final-boss lead                                               |
| Cacophony               | Boss recenters; orange marker and purple orb select a player | Marked player kites orb away                | Contact triggers point-blank damage and Paralysis              | Patch 7.3 notes/history, post-patch audit, wiki, BossMod                      | High; support                                                       |
| Lightning Storm         | Ordinary ground circles                                      | Leave telegraphs                            | Non-persistent replacement for Ram's Keeper                    | post-patch audit and wiki history                                             | High fact, low editorial value; omitted                             |
| 1000 Needles trash      | Sabotender Desertor casts `1000 Needles`                     | Stun or leave                               | Fixed damage can kill a low-level player                       | current enemy/action references, weaker CC evidence                           | Medium; omitted from sparse guide pending live CC confirmation |

## Conflicts and editorial choices

- Current Game8 recommends ignoring Princess adds and burning the low-health boss, while the
  post-Patch 7.3 audit and wiki history establish that the Marshal now supplies temporary
  Vulnerability Down. Switching to the visibly tethered Marshal is the more robust reaction-first
  command; ordinary soldiers remain detail rather than a blanket "kill all adds" rule.
- Older guides describe Ram's Keeper ice puddles. Patch 7.3 replaced that attack with Lightning
  Storm, so no puddle advice appears in the guide.
- Some older guides emphasize the eye-color text, but practitioner evidence notes that the cast bar
  appears earlier. The card teaches both: cast names generalize to later chimeras, while blue/violet
  remains a recognizable Cutter's Cry fallback.
- No current source justifies an interrupt command for Chimera's Voices. The guide tells players to
  move rather than gamble on crowd control.
- No arena visual was authored. The reaction does not need geometry, and no current screenshot/video
  orientation pass was completed.

## Cast-bar audit

| Card / action                | Action ID | Current `Cast100ms` | Treatment                                                                |
| ---------------------------- | --------: | ------------------: | ------------------------------------------------------------------------ |
| Shrapnel — Self-destruct     |     `337` |                `30` | Visible three-second cast is the useful escape cue; `castBar` included   |
| Sabotender — 1000 Needles    |     `503` |                `25` | Real cast, but the card was omitted pending stronger current CC evidence |
| Worm — Sandstorm             |     `529` |                 `0` | No cast; omitted from card surface                                       |
| Worm — Earthbreak            |     `531` |                 `0` | No cast; submerge/trail is the useful cue, so the card stays plain       |
| Chimera — The Ram's Voice    |    `1104` |                `30` | Useful visible cast; primary `castBar` name                              |
| Chimera — The Dragon's Voice |    `1442` |                `45` | Useful visible cast; alternate ability name on the same reaction card    |
| Chimera — Cacophony          |    `1107` |                 `0` | No cast; marker/orb cue stays plain                                      |

BossMod confirms Ram's Voice as a 9.7-yalm point-blank circle and Dragon's Voice as a 7-to-30-yalm
donut. The guide deliberately avoids a diagram because the cast-name reaction is faster and does not
depend on arena orientation.

## Sources

- [Eorzea Database: Cutter's Cry](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d601f85dc1e/)
  — official duty name, level, party, and current duty presence.
- [Patch 7.3 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/c04405c6cbe8519a0b6c8aa5e4d88a5d447419c9)
  — official confirmation of progression and boss adjustments.
- [XIVAPI CFC 12](https://v2.xivapi.com/api/sheet/ContentFinderCondition/12?fields=Name,Image,ClassJobLevelRequired,ItemLevelRequired,ContentType.Name,TerritoryType.Name)
  — current structured duty identity.
- [XIVAPI boss BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=1585%2C1589%2C1590&fields=Singular&language=en)
  — trigger identities.
- [XIVAPI action rows](https://v2.xivapi.com/api/sheet/Action?rows=337%2C503%2C529%2C531%2C1104%2C1107%2C1442&fields=Name%2CCast100ms%2CEffectRange&language=en)
  — exact action names and cast times.
- [BossMod Cutter's Cry modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D09Cutter)
  — action IDs and retained Worm/Chimera shapes. Revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Legacy Dungeon Changes — 7.3 Edition](https://www.reddit.com/r/ffxivdiscussion/comments/1mi43ie/legacy_dungeon_changes_73_edition/)
  — post-patch practitioner observation of timelines and route changes.
- [Cutter's Cry — ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/Cutter%27s_Cry)
  — current objectives, enemy inventory, retained mechanic explanations, and Patch 7.3 history.
- [Game8 Cutter's Cry guide](https://game8.jp/ff14/307005) — updated 2025-11-20; current practitioner
  advice for Self-destruct, Worm movement/Sludge, and recognizable Chimera Voice reactions.
- [FFXIV Pocket Guide action reference](https://ffxivguide.akurosia.org/arr/cutters-cry.html) — enemy
  action identities used to cross-check Self-destruct and 1000 Needles.
- [Square Enix forum: Cutter's Cry cast timing](https://forum.square-enix.com/ffxiv/threads/417871)
  — practitioner correction that the Voice cast bar is earlier and more reusable than the eye text.

## Still to check in the game

- Confirm CFC 12 enters territory 1303 through the live bridge and hard-targeting `BNpcName` rows
  `1585`, `1589`, and `1590` advances each section exactly once.
- Confirm rendered Duty Information rows map the bosses to objective indexes `2`, `3`, and `4` in a
  live run.
- Verify whether killing the Marshal removes the Princess's Vulnerability Down immediately, and
  whether ignoring it remains faster at current sync with an average Duty Finder group.
- Confirm exact English cast-bar capitalization for `The Ram's Voice` / `The Dragon's Voice` and
  `Self-destruct` in the current client.
- Test Shrapnel stun susceptibility and Sabotender Desertor CC in the current duty before promoting a
  stronger crowd-control instruction.
