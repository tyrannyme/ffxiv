# The Aurum Vale

Research date: 2026-08-09. Scope: the current normal level 47 dungeon after its Patch 7.4 Duty
Support rework. Legacy territory `172`, pre-7.4 fruit behavior, Nether Nix pull-ins, and
untelegraphed Coincounter advice are historical and are not authored as current mechanics.

## Stable identity

| Field                    | Verified value                                           | Evidence                                                      |
| ------------------------ | -------------------------------------------------------- | ------------------------------------------------------------- |
| Content Finder Condition | `5` (`cfc:5`)                                            | Current English `ContentFinderCondition` row                  |
| Duty name                | `The Aurum Vale`                                         | CFC row (`the Aurum Vale`) and Patch 7.55 Lodestone duty page |
| Territory                | `1331`                                                   | CFC `TerritoryType`; current AutoDuty route                   |
| Banner                   | `112014`                                                 | `ContentFinderCondition.Image` on CFC 5                       |
| Content                  | Normal dungeon, level 47, sync 49, no minimum item level | CFC row (`ContentType` 2, `ItemLevelRequired` 0)              |
| Expansion                | A Realm Reborn                                           | CFC/Lodestone game data                                       |

Verified current `BNpcName` target identities:

| Encounter        | BNpcName row | English singular   |
| ---------------- | ------------ | ------------------ |
| Locksmith        | `1534`       | `Locksmith`        |
| Coincounter      | `1533`       | `Coincounter`      |
| Miser's Mistress | `1532`       | `Miser's Mistress` |

These are current `BNpcName` rows, not BossMod OIDs or `BNpcBase` IDs. The current territory-1331
AutoDuty route independently confirms the encounter names and order.

Tracking uses `sequence`. The current published Duty Information list is:

1. Breach the Lock.
2. Defeat the morbol bed keeper.
3. Clear the Coincounter's Chest.
4. Defeat the morbol bed keepers.

Locksmith maps to `objectiveIndex: 0` and Coincounter to `objectiveIndex: 2`. The two morbol-bed
rows are route objectives rather than reliable boss labels, so Miser's Mistress deliberately has no
authored `objectiveIndex`. This list has not yet been observed through the live Agent Bridge.

## Current-version boundary

Official Patch 7.4 notes say mechanics, monster positioning, and the Locksmith battle were adjusted
when Duty Support was added. Current wiki history and two immediate post-patch field reports resolve
the consequential changes:

- The reworked duty uses territory `1331`; the old `172` AutoDuty path is rejected.
- Most goldbile pools were removed from traffic lanes. Steam vents still animate but no longer
  damage or knock players away.
- Nether Nix no longer uses Sticky Tongue. The old warning that aggro instantly drags a player
  through the room is obsolete.
- The first room remains open and retains a roaming Vale wasp pack. It is safer than the historic
  version, but current guide and player evidence still support controlled pulls for inexperienced
  or poorly geared synced parties.
- Morbol Fruit is no longer consumed or placed on a respawn timer. Eating applies `Morbid Meal`,
  which blocks that player from another fruit for 20 seconds while leaving the fruit available to
  everyone else. Gold Lung clears when Locksmith dies.
- Coincounter's current AoEs all display orange ground indicators. Its attack loop now places
  `100-tonze Swing` directly after `Eye of the Beholder`; the old random-facing pause/emote was
  removed.
- Miser's Mistress centers before `Sow`. The same 20-second fruit lockout applies in the final
  arena.

The local BossMod Aurum Vale module at revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d` is stale for this rework. It still assigns Locksmith
actions `1031`-`1033`, Coincounter actions `628`-`631` / `1034`-`1035`, and Miser's Mistress actions
`1036`-`1039` / `1081`. It even marks old `Hundred Lashings` action `1031` as instant, while the
current encounter's action `45742` has a 5.0-second cast. The module is retained only as rejected
legacy evidence, not as current guide truth.

## Evidence matrix

| Claim                                                                                           | Player-visible tell                                    | Player action                                              | Consequence                                                                                            | Evidence                                                                         | Confidence                     |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------ |
| The current first room is safer but can still chain a patrol into an open-room pull             | Multiple packs and a roaming Vale wasp share one room  | Pull in stages and fight on clear ground                   | An accidental multi-pack join can overwhelm a synced group                                             | Current wiki; two post-7.4 field threads                                         | High                           |
| Gold Lung is not Esuna-removable; current fruit behavior adds a 20-second personal lockout      | Gold Lung reaches 2 stacks                             | Eat one fruit at 2 stacks                                  | Stacking damage taxes the healer; eating too early can leave Morbid Meal active for the next threshold | Current wiki; current practitioner guide; post-7.4 field test                    | High                           |
| Goldvine Bad Breath remains a stunnable, sleep-compatible trash-control opportunity             | Goldvine begins a wide frontal `Bad Breath` cast       | Stun the cast; Sleep/Repose extra enemies if a pull spills | Bad Breath applies several disabling statuses; loose enemies continue hitting the tank                 | Mined enemy mapping; Action row 604; current enemy list; practitioner CC reports | Medium; live recheck requested |
| Current Coincounter shows orange telegraphs and follows Eye with Swing                          | C-shaped Eye telegraph, then a full point-blank circle | Move inside/behind for Eye, then outside for Swing         | Eye applies Electrocution; Swing remains capable of killing a non-tank                                 | Current wiki; post-7.4 field correction; current Action/Omen rows                | High                           |
| `Sow` spawns five targetable fruits and surviving fruit germinates into Burr-applying seedlings | Boss centers; five fruits appear                       | Kill every fruit before Germinate                          | Seedlings rapidly add Burrs and can overwhelm the group                                                | Current wiki; post-7.4 field report; Action rows 46000/46001                     | High                           |
| Final-boss fruit clears Burrs and the full Bad Breath status bundle                             | Burrs reaches 2-3, or Bad Breath debuffs land          | Eat at 2-3; eat immediately after a Bad Breath hit         | Higher Burrs amplify damage; healer Silence can prevent recovery                                       | Two practitioner guides; current wiki; post-7.4 fruit behavior                   | High                           |

There is a current-source conflict about the opening room's severity. One post-7.4 Duty Support run
reports a full-room pull with bots surviving comfortably, while the current wiki and another current
guide still call patrol overpulls a common failure. The card does not repeat the historic “never
wall-to-wall” rule; it gives conservative pacing advice specifically for an unknown synced Duty
Finder group.

## Exact current game IDs

The English game version is `c3f948214b90e498`; the matching xivapi datamining revision is
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

| Actor or action                 | ID                       | Current English data                                                         |
| ------------------------------- | ------------------------ | ---------------------------------------------------------------------------- |
| Locksmith                       | BNpcName `1534`          | Verified target trigger                                                      |
| Coincounter                     | BNpcName `1533`          | Verified target trigger                                                      |
| Miser's Mistress                | BNpcName `1532`          | Verified target trigger                                                      |
| Goldvine                        | BNpcName `1538`          | Current trash identity                                                       |
| Morbol fruit / seedling         | BNpcName `1536` / `1535` | Current environmental/add identities                                         |
| Goldvine Bad Breath             | Action `604`             | 3.0s cast, frontal cone; binding to Goldvine comes from mined encounter data |
| Locksmith Gold Dust             | Action `45741`           | 3.5s targeted circle                                                         |
| Locksmith Hundred Lashings      | Action `45742`           | 5.0s single-target cast                                                      |
| Coincounter Glower              | Action `45743`           | 3.0s line; orange rectangular omen                                           |
| Coincounter 100-tonze Swipe     | Action `45744`           | 3.0s frontal cone; orange cone omen                                          |
| Coincounter 10-tonze Swipe      | Action `45745`           | 5.0s frontal cone; orange cone omen                                          |
| Coincounter 100-tonze Swing     | Action `45746`           | 4.0s point-blank circle; orange circle omen                                  |
| Coincounter Eye of the Beholder | Action `45747`           | 2.5s partial donut; C-shaped omen                                            |
| Miser's Mistress Bad Breath     | Action `45996`           | 4.0s frontal cone                                                            |
| Miser's Mistress Vine Probe     | Action `45997`           | 5.0s single-target cast                                                      |
| Miser's Mistress Burr Burrow    | Action `45998`           | 3.0s room-wide cast                                                          |
| Miser's Mistress Hooked Burrs   | Action `45999`           | Instant; no cast bar                                                         |
| Miser's Mistress Sow            | Action `46000`           | 3.0s cast                                                                    |
| Spawned fruit Germinate         | Action `46001`           | 15.0s cast                                                                   |

No current action ID is asserted for `Gold Rush`. The old action `1032` and a newer same-name row
`45214` are both instant, but no current encounter module or live log available here binds either
row to territory 1331. The guide reacts to the visible Gold Lung status count and therefore does not
need an uncertain action ID.

## Fruit and debuff breakpoints

- **Locksmith:** eat at **2 Gold Lung**. Both current practitioner guides publish this threshold.
  Morbid Meal lasts 20 seconds, so eating at 1 risks being locked out when the next useful threshold
  arrives. Gold Lung is not removed by Esuna.
- **Miser's Mistress:** eat at **2-3 Burrs**. This range is supported by the current wiki and current
  practitioner guide. Eat immediately if Bad Breath lands, because one fruit clears the whole
  disabling bundle while Esuna removes statuses individually and Silence may prevent the healer
  from casting.
- Current post-7.4 players report that stack damage was reduced. That lowers urgency but does not
  invalidate the published thresholds, especially for level-synced groups with unknown gear.
- Fruits are now shared indefinitely; one player cannot steal another's fruit. The constraint is
  the eater's personal 20-second Morbid Meal status.

## Trash and crowd-control audit

- The opening room's former two signature hazards are gone: Nether Nix no longer uses Sticky Tongue
  and most center-lane goldbile has been removed. The remaining risk is ordinary but real patrol
  aggro across an unusually open room.
- Goldvine is the only trash cast that clears the reaction-value threshold. Its Bad Breath is a
  broad disabling cone. Mined encounter data binds it to Action `604`; current English Action data
  verifies the exact name and 3.0-second cast. Current sources still list Goldvine in the reworked
  duty, and the post-7.4 route retains the morbol-bed packs.
- Practitioner reports consistently use stun on dangerous casts and Sleep/Repose to stabilize loose
  Aurum Vale trash. Sleep is recovery control, not an AoE default: damage wakes affected enemies.
- Because no current territory-1331 combat log was available, Goldvine's action binding and specific
  sleep immunities remain open questions. The guide marks the CC card medium confidence and does not
  claim that every trash actor is sleepable.
- Coincounter is also stunnable. Current wiki evidence specifically names `100-tonze Swipe`,
  `100-tonze Swing`, and `Eye of the Beholder`; a post-7.4 player independently reports routinely
  stopping Swing. The guide limits that advice to a role note rather than making CC mandatory.

## Cast-bar audit

Every included reaction was checked against the current English `Action.Cast100ms` field and the
current player-facing tell.

| Included card or audited mechanic | Action ID                       | Cast time          | Cast-bar decision                                                                                                                                       |
| --------------------------------- | ------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening patrol pacing             | None                            | N/A                | Plain; route/patrol cue, not an ability                                                                                                                 |
| Goldvine Bad Breath               | `604`                           | 3.0s               | Present; exact cast is the useful stun/dodge cue                                                                                                        |
| Gold Lung / fruit                 | Unbound instant Gold Rush       | No cast            | Plain; react to debuff stacks, not an inferred action                                                                                                   |
| Gold Dust                         | `45741`                         | 3.5s               | Omitted; ordinary visible circle and not part of a retained card                                                                                        |
| Hundred Lashings                  | `45742`                         | 5.0s               | Omitted; single-target tank hit does not alter the published fruit response                                                                             |
| Eye of the Beholder               | `45747`                         | 2.5s               | Present; exact cast and C-shaped telegraph cue the inside movement                                                                                      |
| 100-tonze Swing                   | `45746`                         | 4.0s               | Present as Eye's follow-up; exact cast cues the immediate opposite movement                                                                             |
| Glower / both Swipes              | `45743` / `45744` / `45745`     | 3.0s / 3.0s / 5.0s | Omitted; all now have self-explanatory orange line/cone telegraphs                                                                                      |
| Sow                               | `46000`                         | 3.0s               | Present; exact cast cues the add priority                                                                                                               |
| Germinate                         | `46001`                         | 15.0s              | Present as Sow's follow-up and the visible failure timer                                                                                                |
| Burr-stack fruit response         | Hooked Burrs `45999` is instant | No useful cast     | Plain; react to the visible stack count or received Bad Breath statuses                                                                                 |
| Miser's Mistress Bad Breath       | `45996`                         | 4.0s               | Omitted from the fruit card because its cue is being hit and receiving statuses, not watching the cast; the standard cone is otherwise self-explanatory |

No card infers cast-bar presentation merely from an action ID. The stale BossMod action set was not
used for current cast metadata.

## Editorial decisions

- The first room remains the only route-level card. Its text explicitly incorporates the Patch 7.4
  reduction in danger and avoids presenting old Sticky Tongue advice.
- Gold Lung at 2 stacks leads Locksmith because the debuff is invisible to conventional AoE-reading
  habits and cannot be healed efficiently if ignored. Gold Dust and Hundred Lashings are omitted.
- The Goldvine CC card is retained at medium confidence because it gives tanks, melee, White Mage,
  and casters a high-value recovery option. Its uncertain live binding is plainly recorded.
- Eye into Swing leads Coincounter because it is the only current sequence that asks for immediate
  opposite movement. Legacy one-hand/two-hand animation memorization is no longer required now that
  every AoE has an orange telegraph.
- Sow leads Miser's Mistress because missed adds can multiply Burr stacks across the group. The
  personal fruit threshold remains support.
- No arena visual is published. The selected reactions scan faster in text, and research did not
  verify north, player entry, and orientation for every arena in current territory 1331.
- Every card is `ai-synthesized`; the generated guide remains `unreviewed`.

## Sources

- [Eorzea Database: The Aurum Vale](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f507633618c/)
- [Patch 7.4 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068/)
- [The Aurum Vale — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Aurum_Vale)
- [FFXIV Aurum Vale Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/dungeons/a-realm-reborn/aurum-vale/)
- [Legacy Dungeon Changes — 7.4 Edition](https://www.reddit.com/r/ffxivdiscussion/comments/1pnzu1y/legacy_dungeon_changes_74_edition/)
- [Aurum Vale and Dzemael Darkhold Patch 7.4 changes](https://www.reddit.com/r/ffxiv/comments/1pqz0be/i_havent_seen_anyone_mention_it_but_here_are_are/)
- [The Aurum Vale (Normal) mined encounter page](https://ffxivguide.akurosia.org/arr/the-aurum-vale.html) — used only for Goldvine Action `604`; its old map and old boss action rows are rejected.
- [Current CFC 5 game row](https://v2.xivapi.com/api/sheet/ContentFinderCondition/5?fields=Name,Image,TerritoryType,ContentType,ClassJobLevelRequired,ClassJobLevelSync,ItemLevelRequired)
- [Current BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=1532,1533,1534,1535,1536,1538&fields=Singular)
- [Current Aurum Vale Action rows](https://v2.xivapi.com/api/sheet/Action?rows=604,45741,45742,45743,45744,45745,45746,45747,45996,45997,45998,45999,46000,46001&fields=Name,Cast100ms,CastType,EffectRange,Range,Omen)
- [Current territory-1331 AutoDuty route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281331%29%20The%20Aurum%20Vale.json)
- [Stale BossMod Aurum Vale module](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D12AurumVale) — rejected for current action identities.

## Still to check in the game

- Confirm CFC 5, territory 1331, 90-minute timer, and BNpcName `1534` / `1533` / `1532` through the
  Agent Bridge.
- Capture the four rendered Duty Information rows. Confirm Locksmith maps to zero-based objective 0,
  Coincounter to 2, and that neither morbol-bed row should be assigned to Miser's Mistress.
- Confirm each hard target advances its boss page exactly once and earlier targets cannot replay a
  transition.
- Confirm the English client displays current Action IDs `45741`-`45747` and `45996`-`46001` in
  territory 1331, including the Eye-to-Swing sequence.
- Verify Goldvine in the reworked territory still casts Action `604`, accepts stun, and which current
  trash actors accept Sleep/Repose before raising the CC card above medium confidence.
- Verify the personal Morbid Meal duration and 2 / 2-3 fruit breakpoints in a level-synced party.
