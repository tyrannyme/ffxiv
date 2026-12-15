# The Thousand Maws of Toto–Rak

Research date: 2026-08-09  
Guide scope: current Duty Finder version only; generated, unreviewed schema-v3 guide

## Stable identity

| Field                    | Verified value                                                                                | Evidence                                           |
| ------------------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Content Finder Condition | `1`                                                                                           | Current `ContentFinderCondition` data              |
| Territory                | `1039`                                                                                        | `ContentFinderCondition.TerritoryType`             |
| Localized duty title     | `the Thousand Maws of Toto–Rak` in the CFC row; product title `The Thousand Maws of Toto–Rak` | Current English CFC data and Lodestone             |
| Content type             | Dungeon (`ContentType` 2)                                                                     | CFC data and Lodestone                             |
| Difficulty               | Normal                                                                                        | Duty Finder classification; no hard/extreme suffix |
| Required level           | `24` (sync `27`)                                                                              | CFC data and Lodestone                             |
| Minimum item level       | None (`ItemLevelRequired` is `0`)                                                             | Current CFC data                                   |
| Banner image             | `112005`                                                                                      | `ContentFinderCondition.Image` on CFC 1            |

The current `xivapi/ffxiv-datamining` revision used for identity is
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`. XIVAPI v2 returned game version
`c3f948214b90e498` during the same pass.

Verified live target identities are `BNpcName` rows, not BossMod OIDs or `BNpcBase` rows:

| Encounter                             | BNpcName row | Verification                                                                                                 |
| ------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------ |
| Coeurl o' Nine Tails, both encounters | `442`        | Current `BNpcName` sheet (`Singular`); local AutoDuty route independently confirms this is boss 1 and boss 2 |
| Graffias                              | `444`        | Current `BNpcName` sheet; BossMod CFC module `NameID = 444`                                                  |

The local AutoDuty route at revision `b0547001a582587ded977d08cb4c54fce7d42df7`
lists the current territory-1039 sequence as Coeurl o' Nine Tails, Coeurl o' Nine
Tails, then Graffias. Repeating BNpcName 442 is intentional. Raid Mode advances to
the first later matching section, so the repeated target can advance each Coeurl
once in sequence.

## Current-version boundary

Square Enix's patch 6.1 notes state that Toto–Rak received extensive progression
changes and that Graffias mechanics were adjusted. Current practitioner sources
published after that rework describe the straight barrier route and no photocell
collection. This guide therefore excludes legacy photocells, branching routes, and
the old pervasive movement-slowing floor.

Current Duty Information has four rows, in this order:

1. Activate Confession Chamber terminal.
2. Activate the Fool's Rest terminal.
3. Open the Abacination Chamber door.
4. Defeat Graffias.

Only the Graffias row is a direct boss-completion objective, so the guide maps
Graffias to `objectiveIndex: 3`. The two Coeurls deliberately have no authored
`objectiveIndex`: mapping them to terminal interactions would claim a boss objective
the game does not render. Their verified target trigger still advances navigation.

## Evidence matrix

| Candidate                     | Player-visible tell                                                      | Reaction                                                                    | Consequence                                                                        | Evidence                                                                                   | Decision                                                 |
| ----------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| First Coeurl: Acid Mist       | Nearby players receive Poison                                            | Ranged jobs stay outside the close-range mist; healer sustains nearby roles | Recurring avoidable healing load for ranged players                                | Console Games Wiki, Icy Veins, Thonky                                                      | Lead; plain text                                         |
| Second Coeurl: Warden's Whips | Two adds enter the fight                                                 | Kill the adds, then return to the boss                                      | Prevents adds from remaining active while Acid Mist continues                      | Console Games Wiki, Thonky                                                                 | Lead; plain text                                         |
| Graffias: targetable tail     | Tail skin falls away and the tail becomes targetable                     | Break the tail immediately                                                  | Stops Deadly Thrust puddles; stuns and gives Graffias Vulnerability Up             | Console Games Wiki, Icy Veins, Thonky; BossMod verifies tail actor and attack relationship | Lead; plain text                                         |
| Sticky Web into Pod Burst     | Sticky Web cast, then a Fleshy Pod at the target; Pod Burst cast follows | Leave the pod before the burst                                              | Circle damage and Poison; edge sludge can apply Leaden and hinder escape           | Console Games Wiki, Thonky, BossMod, Action data                                           | Support with cast bar                                    |
| Silkscreen                    | Cast and line telegraph                                                  | Sidestep                                                                    | Damage and knockback                                                               | Console Games Wiki, Thonky, Icy Veins, BossMod                                             | Omitted: standard telegraph, lower consequence           |
| Realm Shaker                  | No cast                                                                  | Sustain damage                                                              | Unavoidable nearby/party damage                                                    | Console Games Wiki, Icy Veins, BossMod                                                     | Omitted: no useful reaction                              |
| Comesmites                    | Adds appear                                                              | Tank collects; party kills                                                  | Additional incoming damage                                                         | Current guides disagree on exact count/timing                                              | Omitted: routine adds; no unsupported count or threshold |
| Trash                         | Normal packs and barriers                                                | Standard dungeon pull handling                                              | No current source identifies a specific lethal pull or unusual control requirement | Current practitioner guides and current AutoDuty route                                     | Omitted                                                  |

The current sources conflict on some thresholds and add counts. Console Games Wiki
places the tail transition at 50% and lists four Comesmites at that transition;
Icy Veins places add waves around 70% and 30% and the tail around 40%; Thonky says
the tail is about 50% and describes two Comesmites. The guide avoids every disputed
percentage, count, and add order. All sources agree that the tail becomes targetable
later in the fight and should be destroyed.

## Cast-bar audit

Action data comes from revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod is pinned to
`9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

| Ability       | Action ID |  `Cast100ms` | Player-visible/useful?                                                                                                            | Guide treatment                                                            |
| ------------- | --------: | -----------: | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Sticky Web    |     `698` | `15` (1.5 s) | Yes. BossMod consumes it as a cast hint for the delayed target AoE, and practitioner sources identify the targeted pod placement. | Primary cast bar                                                           |
| Pod Burst     |     `730` | `30` (3.0 s) | Yes. BossMod consumes it as a standard cast-driven circle AoE.                                                                    | Follow-up cast name                                                        |
| Silkscreen    |     `701` | `25` (2.5 s) | Yes, but the routine line telegraph did not clear the sparse-guide priority threshold.                                            | Omitted entirely                                                           |
| Deadly Thrust |     `702` | `20` (2.0 s) | It is a cast, but the lead reaction is to the newly targetable tail, before relying on this puddle cast.                          | Mentioned as the attack disabled by the tail; no cast bar on the tail card |
| Tail Molt     |     `704` |          `0` | No cast. The visible tail transition, not an ability cast, is the cue.                                                            | Plain text                                                                 |
| Realm Shaker  |     `697` |          `0` | No cast and no useful reaction.                                                                                                   | Omitted                                                                    |

Acid Mist has many identically named Action rows. The low-ID variants `364`–`367`
all have `Cast100ms: 0`, but no current local encounter module binds a specific
variant to BNpcName 442. Practitioner pages sometimes use “cast” as a generic verb;
that is not evidence of a visible cast bar. The guide therefore records no Acid
Mist action ID and gives the card no `castBar`.

## Geometry gate

No arena visual is included. BossMod supplies Graffias arena bounds, but the guide
does not have independently verified entry orientation, north, and hazard placement
for every element. The current advice does not need uncertain geometry.

## Sources

- [Eorzea Database: The Thousand Maws of Toto-Rak](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/cf7612fa294/)
- [Final Fantasy XIV patch 6.1 notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4)
- [FFXIV data sheets, pinned revision](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [Console Games Wiki, oldid 1490662](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Thousand_Maws_of_Toto-Rak&oldid=1490662)
- [Icy Veins post-6.1 dungeon guide](https://www.icy-veins.com/ffxiv/the-thousand-maws-of-toto-rak-dungeon-guide)
- [Thonky dungeon guide](https://www.thonky.com/final-fantasy-xiv/duties/the-thousand-maws-of-toto-rak)
- [BossMod Graffias module, pinned revision](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D05Totorak/D053Graffias.cs)
- Local read-only route evidence: `.repos/AutoDuty/AutoDuty/Paths/(1039) The Thousand Maws of TotoRak.json`, revision `b0547001a582587ded977d08cb4c54fce7d42df7`

Grok 4.5 was not invoked. No external model edited the worktree.

## Still to check in the game

- Confirm in a live CFC-1 run that hard-targeting BNpcName 442 advances the first
  Coeurl once and the later identical target advances the second once.
- Confirm the bridge renders the four Duty Information rows in the documented order
  and that Graffias maps to zero-based `objectiveIndex: 3`.
- Confirm Sticky Web and Pod Burst display their English cast names to a player with
  standard target/cast UI enabled.
- Confirm BNpcName 444 advances Graffias and duty completion closes the run once.
