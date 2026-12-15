# The Stone Vigil

Research date: 2026-08-09

Guide scope: current normal dungeon only; CFC 11

Artifact state: schema v3, generated, unreviewed

## Current-version gate

This guide targets the post-Patch 6.1 normal duty, not The Stone Vigil (Hard). Square Enix's Patch
6.1 notes explicitly say that Koshchei's battle was adjusted and some Isgebind mechanics were eased.
Current practitioner guides, current game data, and current BossMod modules agree on the replacement
mechanics.

The following legacy advice was rejected:

- **Operating cannons during Koshchei:** removed from the normal-duty fight. Current Koshchei stays
  in the arena and uses the Typhoon moving-whirlwind sequence.
- **Baiting or preserving room around persistent Sheet of Ice puddles:** obsolete. In the post-6.1
  fight, the circles expire rather than leaving the old persistent hazards.
- **Old arena descriptions and add priorities:** not used. Koshchei's current arena and encounter
  were rebuilt, and no current evidence supports retaining the old advice.

The old embedded video on Console Games Wiki was not used as mechanic evidence because its revision
could not be established as post-rework.

## Stable identity

| Field                    | Verified value  | Evidence                                                        |
| ------------------------ | --------------- | --------------------------------------------------------------- |
| Content Finder Condition | 11 (`cfc:11`)   | Current `ContentFinderCondition` game row                       |
| English duty name        | The Stone Vigil | Lodestone and CFC row (`the Stone Vigil` in sheet casing)       |
| Territory                | 1042            | Same CFC row                                                    |
| Content type             | Dungeon         | Same CFC row (`ContentType` 2, Dungeons)                        |
| Difficulty               | Normal          | Duty Finder categorization and no difficulty suffix             |
| Required level           | 41 (sync 43)    | Same CFC row and Lodestone                                      |
| Minimum item level       | None            | `ItemLevelRequired` is 0; omit `itemLevel` from the catalog row |
| Banner image             | 112012          | `ContentFinderCondition.Image` on CFC 11                        |
| Expansion                | A Realm Reborn  | Duty Finder category and official database                      |
| Time limit               | 90 minutes      | CFC/InstanceContent game data and Lodestone                     |

### Encounter triggers

The IDs below are `BNpcName` row IDs, not BossMod OIDs or `BNpcBase` IDs.

| Order | Encounter  | `BNpcName` row | Duty Information objective    |
| ----- | ---------- | -------------: | ----------------------------- |
| 1     | Chudo-Yudo |           1677 | 0 — Secure the barbican       |
| 2     | Koshchei   |           1678 | 1 — Retake the right brattice |
| 3     | Isgebind   |           1680 | 2 — Defeat Isgebind           |

The names and row IDs are verified in current BNpcName game data and independently match the
`NameID` values in the current BossMod CFC 11 modules. Console Games Wiki's current objective list
confirms the three objective indices and their encounter order. AutoDuty's current territory-1042
route independently has the same boss sequence.

Tracking mode is `sequence`. Target triggers remain the navigation signal; objective indices are
only the progress-rail mapping.

## Evidence matrix and editorial result

| Claim / tell                                                                                                               | Player action                                                           | Consequence                                                       | Evidence                                                                    | Confidence           | Placement    |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------- | ------------ |
| Long level-41 pulls, especially Aevises and Ice Sprites, can overwhelm limited tank/healer kits before a casted heal lands | Mitigate before the pack settles; shorten pulls after a severe HP spike | Trash wipe                                                        | Two post-rework practitioner discussions                                    | Corroborated, medium | Trash lead   |
| Chudo-Yudo relocates and casts Swinge, a large frontal cone with no floor telegraph; it may repeat                         | Stay close and cross behind during the cast                             | Damage plus Silence/Pacification                                  | Console Games Wiki, Icy Veins, Thonky, Action sheet, BossMod                | Verified, high       | Boss lead    |
| First Typhoon has three whirlwinds and an open lane; later casts have four that move as two randomly ordered pairs         | Take the first gap; later move behind the pair that already passed      | Repeated lane hits / launch                                       | Patch 6.1 current-version gate; three current guides; Action sheet; BossMod | Verified, high       | Boss lead    |
| Cauterize illuminates one third of the floor while Isgebind is airborne; Touchdown is an instant center landing afterward  | Leave each blue lane, then clear center                                 | Potentially lethal hit plus Frostbite, followed by landing damage | Three current guides, Action sheet, BossMod                                 | Verified, high       | Boss lead    |
| After the third flyover, all-player Sheet of Ice circles occur twice                                                       | Spread and keep moving through both circles                             | Overlap and avoidable damage during the airborne sequence         | Console Games Wiki, Icy Veins, Action sheet, BossMod                        | Verified, high       | Boss support |

### Deliberate omissions

- Chudo-Yudo's the Lion's Breath is a visible 1-second cast, but ordinary behind-the-boss
  positioning already resolves it and Swinge is the more ambiguous, higher-value cue.
- Koshchei's Spiked Tail is a conventional marked tankbuster and Sonic Storm has a standard floor
  telegraph. Neither earns space over Typhoon in this sparse guide.
- Isgebind's Rime Wreath, Frost Breath, and ordinary ground-phase Sheet of Ice are conventional
  raidwide, frontal, and floor-circle mechanics. Cauterize and the airborne double circles are more
  consequential and less self-explanatory.
- Hallway dragon breath is not telegraphed, but current practitioner guidance describes its damage
  as minor; it does not outrank the trash-pull survival note.

## Strict visible-cast audit

Cast times are from current English Action rows (`Cast100ms`) and are checked against BossMod's
pinned CFC 11 modules. A positive cast time proves a cast exists, not that it deserves a card or a
cast-bar presentation.

| Action ID | Exact English action |    Cast | Current implementation / presentation decision                                                                |
| --------: | -------------------- | ------: | ------------------------------------------------------------------------------------------------------------- |
|       901 | Rake                 | instant | Omitted; instant tank hit, no cast bar                                                                        |
|       902 | the Lion's Breath    |    1.0s | Visible cast, omitted as lower-value frontal positioning                                                      |
|       903 | Swinge               |    4.0s | Included and useful reaction cue; `castBar` required and present                                              |
|     28730 | Typhoon              |    3.0s | Boss visual cast; included and `castBar` present                                                              |
|     28731 | Typhoon              | instant | Whirlwind-helper hit; related action ID only, not a second cast bar                                           |
|     28732 | Spiked Tail          |    5.0s | Visible cast, omitted as a conventional tankbuster                                                            |
|     29053 | Sonic Storm          |    3.0s | Visible cast, omitted because the ground circle is self-explanatory                                           |
|      1022 | Frost Breath         |    1.0s | Visible cast, omitted as ordinary frontal positioning                                                         |
|      1023 | Sheet of Ice         |    2.5s | Ground-phase boss cast, omitted as a standard floor circle                                                    |
|      1024 | Sheet of Ice         |    3.0s | Helper-to-location cast; airborne card uses the visible floor circles, so it intentionally remains plain text |
|      1025 | Rime Wreath          |    3.0s | Visible cast, omitted as a conventional raidwide                                                              |
|      1026 | Cauterize            |    4.0s | Included and useful reaction cue; `castBar` required and present                                              |
|      1027 | Touchdown            | instant | Included only as follow-through detail; no cast bar                                                           |

No card infers visible-cast treatment solely from `castActionIds`. The three cards whose useful cue
is a selected boss cast—Swinge, Typhoon, and Cauterize—carry the exact English `castBar` name and
game-data/code citations. The airborne Sheet of Ice card is intentionally keyed to floor circles
rather than an untargeted helper's cast.

## Geometry decision

No arena visual is included. BossMod verifies arena centers, bounds, and hazard shapes, and the
practitioner sources describe travel directions. However, a visual is unnecessary for the chosen
reaction wording, and player entry/north plus every screen-relative lane orientation was not checked
against a current screenshot or video. Text avoids asserting east/west or screen-relative direction.

## Source assessment

- [Eorzea Database: The Stone Vigil](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b6491e1b508/)
  confirms official name, level, party requirements, and that no minimum item level is displayed.
- [Patch 6.1 notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4)
  establish the current-version break: Koshchei was adjusted and Isgebind was eased.
- XIVAPI game rows for [CFC 11](https://beta.xivapi.com/api/1/sheet/ContentFinderCondition/11),
  [BNpcName identity](https://beta.xivapi.com/api/1/sheet/BNpcName?rows=1677,1678,1680), and
  [actions/cast times](https://beta.xivapi.com/api/1/sheet/Action?rows=901,902,903,28730,28731,28732,29053,1022,1023,1024,1025,1026,1027&fields=Name,Cast100ms)
  are pinned to game-data version `c3f948214b90e498`.
- [BossMod CFC 11 modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D10StoneVigil)
  verify encounter NameIDs, current action IDs, shapes, and the Typhoon exaflare implementation at
  revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Console Games Wiki oldid 1490635](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Stone_Vigil&oldid=1490635),
  [Icy Veins](https://www.icy-veins.com/ffxiv/the-stone-vigil-dungeon-guide), and
  [Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-stone-vigil) independently describe
  the post-rework player tells and reactions.
- Two practitioner discussions—[2024](https://www.reddit.com/r/ffxiv/comments/1etjc7c/healing_in_stone_vigil/)
  and [2023](https://www.reddit.com/r/ffxiv/comments/11uz9ro/i_cant_believe_how_friendly_ffxiv_community_is_my/)—corroborate
  the unusually sharp trash damage and limited level-41 recovery kits. This claim remains medium
  confidence because it is group- and gear-dependent.

## Still to check in the game

Agent Bridge was reachable during research but reported `Not in a duty`, so no current Stone Vigil
run was available. A live test still needs to confirm:

1. CFC 11 and territory 1042 appear together in the bridge duty snapshot.
2. Hard targets expose BNpcName rows 1677, 1678, and 1680 and advance each section once.
3. Rendered Duty Information uses objective indices 0, 1, and 2 as documented.
4. Swinge, Typhoon, and Cauterize display their exact English casts in the live target UI.
5. The helper-driven airborne Sheet of Ice card reads correctly from its floor circles without a
   cast-bar cue, and Touchdown follows the flyover sequence as worded.
