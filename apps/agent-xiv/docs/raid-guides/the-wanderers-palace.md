# The Wanderer's Palace

Research date: 2026-08-09. This is a current-version, generated/unreviewed guide for the normal
level 50 duty. Current Patch 7.55 duty data and current encounter code are used to reject conflicting
legacy advice; no hard-mode evidence is mixed into this guide.

## Stable identity

Current XIVAPI game version `c3f948214b90e498` verifies the assigned identity:

| Field                     | Value                 | Evidence                                      |
| ------------------------- | --------------------- | --------------------------------------------- |
| Content Finder Condition  | `10` (`cfc:10`)       | `ContentFinderCondition[10]`                  |
| English name              | The Wanderer's Palace | CFC name; TerritoryType place name; Lodestone |
| Territory                 | `159`                 | Exact CFC row's `TerritoryType`               |
| Content type / difficulty | Dungeon / normal      | CFC content type; no hard/extreme suffix      |
| Required level            | `50`                  | CFC and Lodestone                             |
| Minimum item level        | `45`                  | CFC and Lodestone                             |
| Banner image              | `112010`              | Exact CFC row's `Image`                       |

Verified `BNpcName` trigger rows:

| Encounter         | BNpcName row | Verification                                                  |
| ----------------- | -----------: | ------------------------------------------------------------- |
| Keeper of Halidom |       `1548` | XIVAPI `BNpcName[1548].Singular`; BossMod CFC module `NameID` |
| Giant Bavarois    |       `1549` | XIVAPI `BNpcName[1549].Singular`; BossMod CFC module `NameID` |
| Tonberry King     |       `1547` | XIVAPI `BNpcName[1547].Singular`; BossMod CFC module `NameID` |

Tracking mode is `sequence`. ConsoleGamesWiki currently lists five Duty Information objectives in
route order: Clear Still Waters, unlock the sealed gate, climb the Endless Rise, clear the Final
Ease, and defeat the Tonberry King. The boss-to-row mapping has not been observed through the live
bridge, so this guide deliberately omits `objectiveIndex` instead of presenting inferred row
numbers as verified.

## Current-version boundary and routing

The current official duty page is Patch 7.55, and current BossMod and AutoDuty snapshots still model
the original three encounters and lantern-oil route. Current practitioner sources agree that:

- The Tonberry Stalker is untargetable, ignores enmity, and slowly pursues the party. Its close-range
  Throat Stab is dangerous, but modern players dispute the old "guaranteed one-shot" description.
  The card therefore says to keep moving without making a fixed damage claim.
- Small Tonberries supply Lantern Oil for rusted Nymian Devices. Current AutoDuty route logic checks
  oil counts, revisits missed oil, and explicitly permits device interaction while a Stalker keeps
  the party in combat.
- Leaving Treasure Hunters alive buys time because they engage the Stalker. Oversized pulls are
  possible because this dungeon has fewer walls than later dungeons, but current practitioner advice
  recommends splitting them or committing stronger mitigation.
- The Stalker cannot be selected, so stun, sleep, and interrupt are not answers to the routing danger.

## Evidence matrix

| Candidate                | Recognizable tell                                | Reaction                                         | Consequence                                                                    | Evidence                                                       | Confidence / decision                     |
| ------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------ | -------------------------------------------------------------- | ----------------------------------------- |
| Tonberry Stalker route   | Untargetable giant Tonberry closes from behind   | Keep moving; gather oil and use devices en route | Stopping lets its instant stab reach the group                                 | current wiki, Game8 JP, Nyacchi, AutoDuty                      | High; trash lead                          |
| Treasure Hunters         | Hunters engage the pursuing Stalker              | Leave them alive when practical                  | Their fight delays the chase                                                   | current wiki, current player discussion                        | Medium-high; Stalker detail               |
| Huge trash pulls         | Long stretches have no modern wall               | Split or overmit pulls                           | Packs plus Stalker can overwhelm a party that settles in place                 | current wiki, current player discussion                        | High; Stalker detail                      |
| Trash crowd control      | Ordinary packs, no unique verified cast          | Optional stun/sleep only                         | No current source identifies a trash cast important enough for a reaction card | focused current-source search; Stalker untargetability         | Low editorial value; omitted              |
| Keeper — Inhale          | Visible 2.5-second frontal cast                  | Sidestep; if drawn in, leave melee immediately   | Goobbue's Grief follows and poisons nearby players                             | BossMod, XIVAPI, current wiki, Nyacchi                         | High; boss lead                           |
| Keeper — Moldy Phlegm    | Visible 2.5-second ground circle                 | Leave telegraph                                  | Healing-received debuff                                                        | BossMod, XIVAPI, current wiki                                  | High fact, low surprise; omitted          |
| Giant — fixate           | Target marker / focus message; boss ignores tank | Chosen player kites                              | Instant Amorphic Flail punishes contact                                        | BossMod icon handler, current wiki, Game8 JP, Nyacchi, Raven's | High; boss lead                           |
| Giant — spawned adds     | Several colored Bavarois appear                  | Group and kill them                              | Short elemental casts apply disruptive debuffs                                 | BossMod, XIVAPI, current wiki                                  | High; support                             |
| Giant — Fire             | Visible 3-second single-target cast              | Stun is documented, but not required             | Moderate single-target damage                                                  | BossMod, XIVAPI, current wiki                                  | Verified cast; omitted as low consequence |
| King — Rancor            | Small Tonberries die and boss gains stacks       | Avoid cleaving them; burn boss                   | Everyone's Grudge scales with Rancor                                           | BossMod, current wiki, Game8 JP, Nyacchi, Raven's              | High; boss lead                           |
| King — Everyone's Grudge | Visible 3-second cast                            | Tank mitigates; healer prepares                  | Single-target damage rises with Rancor and consumes stacks                     | BossMod, XIVAPI, current wiki                                  | High; cast-bar cue                        |
| King — Slashers          | Large Tonberries appear at edge and move inward  | Move inward, avoid them, finish boss             | Their dangerous attacks are instant                                            | BossMod, current wiki, Raven's                                 | High; support                             |

## Crowd-control findings

The focused CC pass found one current, encounter-specific claim: ConsoleGamesWiki says Giant
Bavarois's three-second `Fire` cast can be stopped by stunning the boss. BossMod and XIVAPI verify
that `Fire` is a cast, but not the stun susceptibility, and its consequence is only moderate
single-target damage. It does not clear the reaction-first threshold for this sparse guide.

No current practitioner source identified a distinctive trash cast that warrants saving Low Blow,
Leg Sweep, Sleep, or Repose. Ordinary packs may accept generic dungeon control, but presenting that
as duty-specific instruction would overstate the evidence. Most importantly, the untargetable
Tonberry Stalker cannot be crowd-controlled; movement, route completion, and pull sizing are the
reliable answers. This remains a open question rather than an authored card.

## Conflicts and editorial choices

- Older and current secondary guides conflict on Giant Bavarois color priority. One says Blue heals
  the boss, another prioritizes Purple and White for Paralysis and Heavy, and current Game8 describes
  add colors/spells not present in the current BossMod action inventory. The guide makes the robust
  call to group and kill all spawned adds, while retaining only the code-and-wiki-corroborated White
  Heavy and Purple Paralysis details.
- Sources disagree on a safe number of small Tonberries to kill before Everyone's Grudge. Current
  guides increasingly recommend ignoring them, while older guides teach batches of three or four.
  The guide avoids a threshold and teaches the invariant: deaths add Rancor, Rancor increases the
  Grudge, and the Grudge consumes the stacks.
- Some practitioner guides call Everyone's Grudge raid-wide. Current BossMod records action `947`
  as `Boss -> player`, and current wiki prose describes damage to one player. The role instruction
  therefore treats it as a tank hit, not a raidwide.
- Older descriptions call Stalker and Slasher stabs guaranteed instant kills. Current player reports
  and modern item-level sync make that certainty unsafe. The guide calls the attacks dangerous and
  teaches avoidance without quantifying damage.
- No arena visual was authored. None of the selected reactions needs fixed orientation, and no
  screenshot/video geometry pass was completed.

## Cast-bar audit

Current XIVAPI `Action.Cast100ms` and BossMod revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d` were audited for every included mechanic:

| Card / action                                      |                        Action ID | `Cast100ms` | Treatment                                                                        |
| -------------------------------------------------- | -------------------------------: | ----------: | -------------------------------------------------------------------------------- |
| Stalker / Slasher — Throat Stab                    |                            `948` |         `0` | Instant; movement/spawn cue stays plain                                          |
| Keeper — Beatdown                                  |                            `575` |         `0` | Instant frontal; detail only                                                     |
| Keeper — Moldy Sneeze                              |                           `1090` |         `0` | Instant frontal; detail only                                                     |
| Keeper — Inhale                                    |                            `950` |        `25` | Visible 2.5-second reaction cue; `castBar` included                              |
| Keeper — Goobbue's Grief                           |                            `942` |         `5` | Visible but only 0.5 seconds; listed as Inhale's verified follow-up              |
| Keeper — Moldy Phlegm                              |                            `941` |        `25` | Real cast and ground telegraph; omitted as self-explanatory                      |
| Giant — Amorphic Flail                             |                            `943` |         `0` | Instant; target marker/fixate is the useful cue, so no `castBar`                 |
| Giant — Fire                                       |                           `1394` |        `30` | Real cast; omitted as lower-consequence single-target damage                     |
| Adds — Blizzard / Thunder / Aero / Water           | `1395` / `1396` / `1397` / `971` |   `10` each | Real one-second casts, but add spawn is the useful card cue; no `castBar`        |
| King — Lateral Slash / Whetstone / Sharpened Knife |            `419` / `420` / `945` |         `0` | Instant; omitted from sparse surface                                             |
| King / adds — the Scourge of Nym                   |                           `1392` |         `0` | Instant; melee-range positioning stays in role detail                            |
| King — Everyone's Grudge                           |                            `947` |        `30` | Visible three-second mitigation cue; `castBar` included                          |
| Add — Rancor Release                               |                            `949` |        `10` | One-second cast on add death; Rancor gain is the useful cue, not a reaction cast |

Exact English capitalization comes from current XIVAPI Action rows. `castActionIds` on Amorphic
Flail does not imply a cast; it is retained only as stable action identity.

## Sources

- [Eorzea Database: The Wanderer's Palace](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/3fd66be47b2/)
  — official current Patch 7.55 duty name, level, minimum item level, and party requirements.
- [XIVAPI CFC 10](https://v2.xivapi.com/api/sheet/ContentFinderCondition/10?fields=Name,Image,ClassJobLevelRequired,ItemLevelRequired,ContentType.Name,TerritoryType.Name)
  — current structured duty identity and banner.
- [XIVAPI boss BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=1547%2C1548%2C1549&fields=Singular&language=en)
  — verified live-target trigger identities.
- [XIVAPI action rows](https://v2.xivapi.com/api/sheet/Action?rows=419%2C420%2C575%2C941%2C942%2C943%2C945%2C947%2C948%2C949%2C950%2C971%2C1090%2C1392%2C1394%2C1395%2C1396%2C1397&fields=Name%2CCast100ms%2CEffectRange&language=en)
  — current action names, cast times, and effect ranges.
- [BossMod Wanderer's Palace modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D15WanderersPalace)
  — boss NameIDs, action identities, target scopes, fixate icon handling, and shapes. Revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [AutoDuty Wanderer's Palace route](https://github.com/ffxivcode/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28159%29%20The%20Wanderer%27s%20Palace.json)
  — current route sequence, oil-count checks, devices, and Stalker-combat interaction behavior.
- [The Wanderer's Palace — ConsoleGamesWiki oldid 1490693](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Wanderer%27s_Palace&oldid=1490693)
  — current objectives, Stalker route, pull-size warning, boss reactions, and action descriptions.
- [Game8 Wanderer's Palace guide](https://game8.jp/ff14/306685) — updated 2025-11-20;
  practitioner route, Stalker, oil/device, and boss advice.
- [Nyacchi Wanderer's Palace guide](https://www.nyacchi.com/wanderers-palace/) — updated 2024-06-07;
  practitioner Stalker route, Inhale follow-up, fixate marker, and Rancor advice.
- [Raven's Reminders: Wanderer's Palace](https://ravensreminders.com/tldrguide/wanderers-palace-the/)
  — concise practitioner cross-check for Stalker movement, Giant fixate, and King add/Slasher calls.

## Still to check in the game

- Confirm CFC 10 enters territory 159 through the live bridge and hard-targeting `BNpcName` rows
  `1548`, `1549`, and `1547` advances each boss section exactly once.
- Observe the rendered Duty Information payload and add `objectiveIndex` only after the Keeper,
  Giant Bavarois, and Tonberry King row mapping is directly verified.
- Confirm the exact current target marker and system text for Giant Bavarois fixate; BossMod marks
  icon `1`, but the live client cue was not observed during authoring.
- Test which named trash enemies accept Stun, Sleep, or Repose and whether any cast creates a
  high-consequence interrupt opportunity worth a card.
- Verify whether current synced Duty Finder damage ever justifies killing small Tonberries rather
  than ignoring them, and confirm the practical Rancor breakpoint without relying on legacy gear.
- Confirm exact English cast-bar capitalization for Inhale, Goobbue's Grief, and Everyone's Grudge
  in the current client.
