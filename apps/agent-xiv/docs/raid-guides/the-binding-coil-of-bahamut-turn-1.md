# The Binding Coil of Bahamut - Turn 1

Research date: 2026-08-09. This is an unreviewed, generated guide for exactly CFC 93,
not any later Coil turn or Savage variant.

## Stable identity and tracking

| Field                               | Value                                          | Evidence                                  |
| ----------------------------------- | ---------------------------------------------- | ----------------------------------------- |
| Content Finder Condition            | `93` (`cfc:93`)                                | Authoring packet / current data revision |
| English name                        | The Binding Coil of Bahamut - Turn 1           | CFC row; current Lodestone page           |
| Territory                           | `241` (Upper Aetheroacoustic Exploratory Site) | Authoring packet; Lodestone              |
| Content type / difficulty           | Raid / normal                                  | CFC packet                                |
| Required level / minimum item level | 50 / 70                                        | CFC packet; Lodestone                     |
| Banner image                        | `112043`                                       | Exact CFC row packet                      |

The guide uses `sequence` tracking: a prep/traversal surface, ADS, then Caduceus. AutoDuty's local
territory-241 route independently has ADS followed by Caduceus. It does not establish mechanics.
No `objectiveIndex` is authored: current published objectives list entry access, two aetherial-field
steps, and Caduceus, but their rendered live bridge state and their relationship to the ADS target
transition have not been tested.

| Encounter | Verified `BNpcName` | Watch trigger                 |
| --------- | ------------------: | ----------------------------- |
| ADS       |              `1459` | Target `ADS` / ID `1459`      |
| Caduceus  |              `1466` | Target `Caduceus` / ID `1466` |

`11955` is also named Caduceus in current data, but is the plural `Caducei` form and is not used as
the initial encounter trigger. The split occurs inside the Caduceus section, so it does not need a
separate navigation phase.

## Prioritized evidence matrix

| Candidate                     | Recognizable tell                         | Reaction                                  | Consequence                                                     | Evidence                                        | Decision                                                                    |
| ----------------------------- | ----------------------------------------- | ----------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------- |
| Aetherial fields              | Field blocks progress after ADS           | Kill the route's Dark Matter Golems       | Cannot progress to Caduceus                                     | Current duty pages                              | One prep card; medium-confidence route guidance                             |
| ADS `High Voltage`            | Exact 2.5-second High Voltage cast        | Interrupt it; coordinate two interrupters | Party-wide Paralysis                                            | Current CGWiki, FFXIV Info, BossMod             | High-confidence ADS lead; cast bar published                                |
| ADS Nodes                     | Node appears at the room's south entrance | Off-tank keeps it away from ADS           | Absorption heals/buffs ADS                                      | CGWiki, FFXIV Info, BossMod                     | High-confidence support                                                     |
| ADS enrage                    | Four-click timer runs down                | Finish ADS before self-destruct           | Party wipe                                                      | CGWiki, Gamer Escape, BossMod timeline          | Reference; timer appearance needs a test in the game                                   |
| Caduceus Steel Scales / slime | Platforms glow after stacks rise          | Spawn one slime, weaken it, then feed it  | Stacks make tank damage unsustainable; high-HP slime heals boss | CGWiki, FFXIV Info, FFXIV Guild, Tales, BossMod | High-confidence Caduceus lead                                               |
| Slime distance                | Slime fixates its spawner                 | Keep close until feed                     | Rupture can kill nearby players                                 | CGWiki, FFXIV Guild, Tales, BossMod             | High-confidence wipe-risk support                                           |
| Caduceus Split                | Around two-thirds HP, two snakes appear   | Separate tanks; balance both kills        | Recombine/enrage or one surviving copy overwhelms party         | CGWiki, FFXIV Info, FFXIV Guild, Tales, BossMod | High-confidence support                                                     |
| Caduceus cleaves, puddles     | Frontal/rear attack and target puddles    | Face away; leave puddles                  | Ordinary avoidable damage                                       | Current CGWiki, BossMod                         | Omitted as generic; feeding detail retains the necessary side-route warning |

## Strict visible-cast audit

Current `Action.Cast100ms` data from packet revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc` and local BossMod context:

| Action                    |     ID | `Cast100ms` | Guide treatment                                                          |
| ------------------------- | -----: | ----------: | ------------------------------------------------------------------------ |
| ADS `High Voltage`        | `1447` |        `25` | Exact player-visible, interruptible reaction cast. `castBar` included.   |
| ADS `Repelling Cannons`   | `1448` |        `25` | Familiar circle; omitted.                                                |
| ADS `Piercing Laser`      | `1450` |        `22` | Familiar line; omitted.                                                  |
| ADS `Dirty Cannons`       | `1378` |        `10` | Very short node circle; omitted rather than overstate a reaction window. |
| Caduceus `Whip Back`      | `1209` |        `20` | Rear cone only when baited; generic positioning, omitted.                |
| Caduceus `Steel Scales`   | `1211` |         `0` | Uncast stack event; slime card stays plain.                              |
| Dark Matter Slime `Syrup` | `1214` |         `5` | Small puddle cast; omitted.                                              |
| Slime `Rupture`           | `1213` |         `0` | Uncast distance failure; plain-text wipe card.                           |
| Caduceus `Devour`         | `1454` |         `0` | Uncast visual; included only as part of the slime-feed explanation.      |

No arena visual is authored. The available sources give no verified north/entry coordinate frame or
safe, unambiguous geometry for the honeycomb platforms.

## Sources

- [Eorzea Database: The Binding Coil of Bahamut - Turn 1](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/fade6531524/)
  — current official duty identity, requirements, and location.
- [The Binding Coil of Bahamut - Turn 1 — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1)
  — current objectives, ADS and Caduceus reactions.
- [The Binding Coil of Bahamut - Turn 1 — Final Fantasy Wiki](https://finalfantasy.fandom.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1)
  — independent traversal/golem and Caduceus progression corroboration.
- [Binding Coil of Bahamut Turn 1 Raid — FFXIV Info](https://www.ffxivinfo.com/raids/binding-coil-of-bahamut-turn1)
  — independent ADS, feed, and split strategy.
- [FFXIV Caduceus Strategy Guide](https://ffxivguild.com/ff14-caduceus-guide-binding-coils-of-bahamut-turn-1/)
  and [Analysis: Turn 1 Caduceus](https://talesofbindingcoil.wordpress.com/2013/10/21/analysis-turn-1-caduceus/)
  — independent details on slime fixation, weakening, feeding, separation, and near-simultaneous kills.
- [Gamer Escape: The Binding Coil of Bahamut - Turn 1](https://ffxiv.gamerescape.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1)
  — independent ADS timer/wipe description.
- Local read-only [BossMod CFC 93 module](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T01Caduceus)
  at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — stable IDs, cast durations, shapes,
  rupture/Devour context, and ADS timer/add cadence.
- Authoring packet: `pnpm guides:packet -- --cfc 93 --format md`; local AutoDuty route
  `.repos/AutoDuty/AutoDuty/Paths/(241) The Binding Coil of Bahamut - Turn 1.json` — identity and
  sequence only.

## Still to check in the game

- Confirm the bridge renders each Duty Information row in the published order and whether any can
  safely map to a sequence `objectiveIndex`.
- Confirm hard-targeting `1459` and `1466` advances exactly once during a live run.
- Confirm the current client still exposes the ADS four-click timer before its wipe sequence.
- Verify how the clone's `BNpcName` behaves live after Split; it is intentionally not a navigation
  trigger because the Caduceus surface is already active.
- Validate practical minimum-item-level assignments for who spawns/weakens each slime and whether a
  modern party can reliably burn ADS before Node handling is needed.
