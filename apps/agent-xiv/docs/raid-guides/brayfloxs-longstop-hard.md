# Brayflox's Longstop (Hard)

Research date: 2026-08-09. Scope: the level 50 Hard dungeon only. The similarly named level 32
normal dungeon is CFC 8 and is explicitly out of scope.

## Stable identity

- Content Finder Condition: `20` (`Brayflox's Longstop (Hard)`)
- Territory: `362`
- Expansion/content: A Realm Reborn dungeon, Hard difficulty
- Level/minimum item level: `50` / `55` (item-level sync `110`)
- ContentFinderCondition banner image: `112048`
- Tracking mode: `sequence`
- Boss `BNpcName` rows from the current English game sheet:
  - `2548`: Illuminati commander
  - `2549`: magitek vangob G-III
  - `2547`: gobmachine G-VI
- Relevant add rows checked while auditing identity: Illuminati sniper `2654`, Illuminati glider
  `2656` (the duty-local row; another same-name row exists), giant bomb `2650`, Illuminati footman
  `2662`, and gobbie beak `2663`.

The current Duty Information list has five rows: clear Runstop Frontblock, liberate three captured
goblins, clear Brayflox's Drossdump, open two Swiftmake Checkgates, and defeat gobmachine G-VI.
Accordingly, the three targetable boss sections use objective indices `0`, `2`, and `4`. The
interleaved progression objectives are not misrepresented as bosses.

## Source assessment

- The Lodestone's Patch 7.55 duty page verifies the exact Hard-mode name, level, minimum item level,
  item-level sync, party composition, and three-boss duty shape.
- The current Console Games Wiki page explicitly distinguishes Hard from normal, supplies the five
  Duty Information objectives, and describes all three encounters.
- Gamer Escape independently corroborates the Sniper/bomb overlap, ceruleum detonation and add
  pressure, bomb knockback strategy, and Giant Bomb failure condition.
- Game8 JP was updated 2025-11-20 and independently corroborates the boss actions, chained ceruleum
  explosions, center-out AoE bomb handling, and Giant Bomb burn.
- FF14 Beginner Strategy Summary provides a current pull route and independently corroborates the
  Sniper priority, dry-floor Oversurge handling, final-boss lap/add/bomb sequence, and center rushes.
- A Lodestone community diary supplies older but direct practitioner corroboration that the
  Illuminati Footman repeatedly calls Gobbie Beaks. The current beginner guide independently confirms
  that Beaks join that pull later, so the trash card remains medium-confidence rather than verified.
- Current XIVAPI sheet data verifies the three boss `BNpcName` row IDs and the exact English action
  name, ID, and cast time for Oversurge.

## Evidence matrix

| Claim                                                                                  | Player-visible tell                                           | Action                                                     | Consequence                                                   | Evidence                                                                      | Confidence |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------- |
| Commander layers sustained Sniper tethers with cardinal bomb lines                     | Sniper tether plus landed spiked bombs                        | Kill tethered Snipers and leave every bomb's cross         | Tether damage persists while overlapping lines box players in | Console Games Wiki, Gamer Escape, Game8 JP, beginner JP                       | High       |
| Oversurge detonates ceruleum touched by the boss-centered circle, with chain potential | `Oversurge` cast while blue puddles cover the floor           | Tank onto dry floor; everyone leave puddles                | Multiple linked puddles can detonate together                 | Console Games Wiki, Gamer Escape, Game8 JP, beginner JP, current Action sheet | High       |
| A late Footman keeps adding Gobbie Beaks                                               | Illuminati Footman remains alive while Beaks join             | Kill the Footman first                                     | The pull continues growing                                    | Beginner JP, Lodestone community diary                                        | Medium     |
| Each final-boss intermission is lap, adds, then a bomb carpet                          | Boss becomes untargetable and circles; adds then bombs appear | Avoid the edge, kill adds, stack center, AoE bombs outward | Bomb overlap can wipe the party                               | Console Games Wiki, Gamer Escape, Game8 JP, beginner JP                       | High       |
| The final cycle adds a Giant Bomb and center rushes                                    | Giant Bomb appears as the boss crosses the center             | Burn the bomb and sidestep rush lanes                      | Surviving bomb wipes; rushes can chain knockback/stun damage  | Console Games Wiki, Gamer Escape, Game8 JP, beginner JP                       | High       |

## Strict cast audit

Current English `Action` sheet checks:

| Included mechanic               | Action ID / cast                       | Raid Mode treatment                                                                                                                                 |
| ------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Oversurge                       | `2177`, `Cast100ms=50` (5.0 s)         | `castBar` required and included. The cast is the useful warning to check whether the boss-centered circle touches ceruleum.                         |
| Commander spiked-bomb explosion | `Burst` `1923`, `Cast100ms=25` (2.5 s) | Plain text. The useful cue is the landed bomb and its cardinal floor lines, not selecting a bomb to read its cast. No `castActionIds` are attached. |
| Commander Bomb Toss             | `1921`, `Cast100ms=30` (3.0 s)         | Omitted as self-explanatory; therefore no card or cast bar.                                                                                         |
| Magitek Vangob Drill Cannons    | `1940`, `Cast100ms=20` (2.0 s)         | Omitted as a standard telegraphed line.                                                                                                             |
| Magitek Vangob Career           | `1918`, `Cast100ms=0`                  | Omitted; instant action.                                                                                                                            |
| Magitek Vangob Needle Burst     | `1924`, `Cast100ms=0`                  | Folded into no card; instant raidwide and lower reaction value than Oversurge.                                                                      |
| Gobmachine Flame Thrower        | `1931`, `Cast100ms=0`                  | Omitted; uncast frontal cleave.                                                                                                                     |
| Gobmachine Bombardment          | `1932`, `Cast100ms=25` (2.5 s)         | Omitted as a standard circular ground AoE.                                                                                                          |
| Small-bomb detonation           | `Burst` `1935`, `Cast100ms=10` (1.0 s) | Plain text. The bomb spawn is the actionable warning; its short detonation cast is too late to teach the required outward push.                     |
| Giant Bomb failure              | `Big Burst` `1936`, `Cast100ms=0`      | Plain text. The Giant Bomb spawn is the useful cue and the failure action is uncast.                                                                |

The cast audit deliberately does not infer cast-bar presentation from action IDs. Only Oversurge is
both casted and a useful reaction cue on the authored surface.

## Trash, control, and omission decisions

- The current pull guide warns that the Gobmachine periodically drops circular attacks into the
  opening route and identifies optional Eoraptor patrols around the goblin-rescue pulls. Both are
  conventional visible pull hazards, so neither displaced a boss card.
- The only compounding trash risk with specific, corroborated action is the Illuminati Footman
  repeatedly summoning Gobbie Beaks. It receives one medium-confidence late-trash card.
- No current practitioner source reviewed here recommends a duty-specific interrupt, stun, or sleep
  assignment for trash. The guide does not manufacture one. Encounter vulnerability tables show the
  Commander is stunnable, while Magitek Vangob G-III and Gobmachine G-VI are stun-resistant, but no
  included reaction depends on that distinction.
- Magitek Gliders matter because their Bomb Toss can detonate ceruleum and their remaining HP affects
  Needle Burst according to Gamer Escape. The visible card simply says to kill them; it avoids
  overloading the lead with damage-formula detail.

## Editorial and visual decisions

- The final bomb carpet is the highest-consequence, most unusual mechanic and is the final boss lead.
  The Giant Bomb is support because it only appears in the last intermission and may be skipped by
  sufficiently high damage.
- Commander prioritizes the simultaneous tether and cross-line problem rather than the ordinary
  Bomb Toss circle. Vangob prioritizes the chain-detonation rule rather than its ordinary line,
  charge, and raidwide attacks.
- No arena visual is published. Sources establish center-versus-edge play for Gobmachine but do not
  establish a durable north/entry coordinate frame, and the dynamic bomb distribution is not served
  by a static diagram.
- All cards are AI-synthesized, generated, and unreviewed. A live test is still needed.

## Still to check in the game

- Confirm CFC `20`, territory `362`, and boss target matches `2548` → `2549` → `2547` in a synced
  live run.
- Confirm rendered Duty Information objective indices `0`, `2`, and `4` advance exactly once.
- Confirm `Oversurge` is presented to players as the selected actor's visible cast bar in the current
  client.
- Confirm the late Footman's repeated summons still occur at synced Duty Finder damage, and remove
  the trash card if the pack normally dies before the tell is useful.

## Sources

- [Eorzea Database: Brayflox's Longstop (Hard)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/40681f6c94a/)
- [Brayflox's Longstop (Hard) — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Brayflox%27s_Longstop_%28Hard%29)
- [Brayflox's Longstop (Hard) — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Brayflox%27s_Longstop_%28Hard%29)
- [Brayflox's Longstop (Hard) strategy — Game8 JP](https://game8.jp/ff14/328306)
- [Brayflox's Longstop (Hard) guide — FF14 Beginner Strategy Summary](https://ff14beginnersite.com/dungeons-brayfloxs-longstop-hard/)
- [Brayflox's Longstop (Hard) notes — Lodestone community](https://jp.finalfantasyxiv.com/lodestone/character/1302030/blog/1015695)
- [XIVAPI v2: BNpcName search](https://v2.xivapi.com/api/search?sheets=BNpcName&fields=Singular&query=Singular~%22gobmachine%20G-VI%22)
- [XIVAPI v2: Action 2177](https://v2.xivapi.com/api/sheet/Action/2177?fields=Name%2CCast100ms%2CEffectRange%2COmen)
