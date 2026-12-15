# Brayflox's Longstop

Research date: 2026-08-09. Scope: the level 32 normal dungeon only, not Brayflox's Longstop
(Hard). Current post-6.1 progression and the reworked Aiatar encounter are authoritative.

## Stable identity

- Content Finder Condition: `8` (`Brayflox's Longstop`)
- Territory: `1041`
- Content type: normal dungeon; A Realm Reborn; level 32; level sync 34; no minimum item
  level (`ContentFinderCondition.ItemLevelRequired = 0`)
- Duty banner: `ContentFinderCondition.Image = 112007`
- Great Yellow Pelican: `BNpcName` row `1280`
- Inferno Drake: `BNpcName` row `1284`
- Hellbender: `BNpcName` row `1286`
- Aiatar: `BNpcName` row `1279`
- Tracking: `sequence`. The first three encounters use their verified target identities. The final
  section uses Aiatar's final-fight-only Toxic Vomit cast (`28656`), because the same Aiatar
  `BNpcName` actor is targetable during Hellbender and a plain target trigger would advance one
  encounter too early. Current practitioner data lists five rendered Duty Information objectives,
  but their live completion timing was not observed, so this guide deliberately does not assign
  `objectiveIndex` values.

The CFC, territory, banner, level, boss names, and `BNpcName` identities were checked against the
current English game sheets at `xivapi/ffxiv-datamining` revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`. The Lodestone page identifies the same four bosses and
reports Patch 7.5.

## Current-version source check

- Console Games Wiki oldid `1486073` explicitly notes that dungeon progression was overhauled in
  patch 6.1 and describes the current growing poison-pod sequence for Aiatar.
- Icy Veins was updated 2023-07-05, after that overhaul, and independently agrees on all four boss
  priorities and Aiatar's two-set Toxic Vomit sequence.
- Game8 JP was updated 2025-11-20 and independently shows the add statuses, Brayflox-positioned
  cleave, Queer Bubble rescue, and the one-set-to-two-set Toxic Vomit progression.
- BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` models the current Aiatar actions,
  including the growing pod explosions, rather than the retired healing-puddle version.
- Thonky's page was reviewed as a conflict check but excluded from current Aiatar evidence because
  its 2023 text still describes the removed poison puddles that healed the boss.

## Evidence matrix

| Claim                                                                                                     | Player-visible tell                                              | Action                                                                        | Consequence                                                                                         | Evidence                                              | Confidence |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------- |
| Great Yellow Pelican begins with three Violet Backs and later summons two Violet Backs plus a Sable Back  | Three adds at the pull, then a later three-add wave              | Kill the adds first and turn their breath cones away                          | Poison and Sleep breaths multiply avoidable party damage and control loss                           | Console Games Wiki, Icy Veins, Game8 JP               | High       |
| Inferno Drake summons a Tempest Biast that attacks Brayflox, then uses Brayflox's position for its cleave | Tempest Biast spawn; Brayflox runs to a party member             | Pick up and kill the Biast; spread away from Brayflox                         | Loose add damage and a cleave can catch the group                                                   | Console Games Wiki, Icy Veins, Game8 JP               | High       |
| Hellbender's Effluvium traps one player in a targetable Queer Bubble                                      | A party member is visibly encased and the bubble can be targeted | Swap damage to the bubble immediately                                         | The victim is bound, damaged over time, and has damage/healing suppressed                           | Console Games Wiki, Icy Veins, Game8 JP, Action sheet | High       |
| Aiatar's Toxic Vomit creates growing poison pods, and later uses two sequential sets                      | Pods land and their circular telegraphs expand                   | Leave the first set, then cross into its old space before the second explodes | Each large hit inflicts a cleansable Poison and consecutive hits can overwhelm a level-synced party | Console Games Wiki, Icy Veins, Game8 JP, BossMod      | High       |

## Cast-bar and action audit

The audit distinguishes a visible cast from an action ID and from the useful cue selected for the
card.

- **Great Yellow Pelican:** the card reacts to add spawns, not a cast. Hammer Beak is instant, while
  Numbing Breath is a conventional telegraphed cone; neither drives the sparse lead card. No cast bar
  is shown.
- **Inferno Drake:** the card reacts to the Tempest Biast spawn and Brayflox's movement. The drake's
  exact Burning Cyclone variant is Action `984`, a 0.5-second cast. Current practitioner evidence
  says it can be stunned, but that cast is too short to present as a reliable reaction instruction.
  No cast bar or CC card is shown.
- **Hellbender:** Effluvium is Action `979` and is instant. Its useful cue is the targetable Queer
  Bubble, not a cast, so the card intentionally has no cast bar. Bog Bubble is also instant.
- **Aiatar:** Toxic Vomit is Action `28656`, a real 3.0-second boss cast. BossMod then tracks Action
  `28657` for the 5.0-second pod landing circles and Action `28658` (`Burst`) for the 9.0-second
  growing explosions. Only the player-visible boss cast is recorded in `castActionIds` and
  `castBar`; helper actions are supporting geometry evidence, not cast-bar names the player should
  watch.

## Trash and crowd-control findings

- No trash pull had a current, independently corroborated interrupt or crowd-control opportunity
  important enough for Raid Mode's primary surface. Ordinary stun and sleep susceptibility was not
  assumed without duty-specific evidence.
- Burning Cyclone on Inferno Drake is explicitly stunnable, but Action `984` has only a 0.5-second
  cast. Treating it as a dependable reaction would be misleading, so it remains research-only.
- The Deep Jungle Coeurl is an optional side-path enemy with no reward after the leveling-dungeon
  overhaul. Both current practitioner sources recommend or imply staying on the main route. This is
  useful route knowledge, but not consequential enough to displace encounter advice in the first
  sparse pass.
- Icy Veins describes optional Goblin Pathfinder rescues that award additional coffers. These are
  route/loot decisions, not mandatory progression or lethal pulls, and are omitted from the fight
  surface.

## Editorial decisions

- The Great Yellow Pelican lead centers the add waves because focusing the boss leaves multiple
  status-inflicting cones active. Hammer Beak and the pelican's own conventional cone are omitted.
- The Inferno Drake lead combines the only meaningful phase change—the Tempest Biast—with the unusual
  Brayflox-positioned cleave. Blaze Spikes is omitted because current sources describe its reflected
  damage as negligible.
- The Queer Bubble is Hellbender's lead because it suppresses a random player's actions and demands
  an immediate target swap. Conventional cones and the point-blank magic-vulnerability AoE are
  omitted.
- Toxic Vomit is Aiatar's lead because the delayed expanding circles and second-set crossover are the
  duty's least obvious and highest-consequence movement sequence. Salivous Snap and Dragon Breath are
  conventional, clearly telegraphed attacks; Poison cleanup remains a concise healer role note.
- No arena visual is published. The advice does not require fixed geometry, and north, entry edge,
  and every randomized pod position were not verified from live footage in a common coordinate
  frame.

## Sources

- [Eorzea Database: Brayflox's Longstop](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e371c7ab919/)
- [Brayflox's Longstop — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Brayflox%27s_Longstop)
- [Brayflox's Longstop Dungeon Guide — Icy Veins](https://www.icy-veins.com/ffxiv/brayfloxs-longstop-dungeon-guide)
- [Brayflox's Longstop Strategy Guide — Game8 JP](https://game8.jp/ff14/297349)
- [BossMod Aiatar module](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D07Brayflox/D074Aiatar.cs)
- [FFXIV English data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [Final Fantasy XIV enemy actions](https://finalfantasy.fandom.com/wiki/Final_Fantasy_XIV_enemy_actions)

## Still to check in the game

- Confirm CFC 8, territory 1041, and all four `BNpcName` target IDs through the bridge.
- Observe the five Duty Information rows through the bridge and map boss completion to objective
  indices only if the timings are stable.
- Confirm that targeting the first three bosses advances the sequence once and that Aiatar's earlier
  appearance during Hellbender does not jump to the final section.
- Confirm the current English cast text `Toxic Vomit`, that Action `28656` is visible in the enemy
  cast bar, and that its first final-fight cast advances to Aiatar. This intentionally delays final
  navigation until the first unique cast rather than misidentifying the Hellbender cameo.
- Confirm the lead command remains readable through both one-set and two-set pod patterns.
