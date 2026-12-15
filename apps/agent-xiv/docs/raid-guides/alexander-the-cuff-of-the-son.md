# Alexander - The Cuff of the Son

## Stable identity

- Exact duty: **Alexander - The Cuff of the Son**; CFC 137; territory 521; Heavensward Normal raid; level 60; minimum item level 200; CFC banner image 112129.
- This is the Normal-mode four-boss gauntlet, not CFC's Savage variant. The generated catalog and the Gamer Escape duty page agree on Normal raid, level, and item level.
- Tracking: `sequence`, with no objective indexes. The authoring packet cannot verify Duty
  Information indexing. Boss targets, in order: Blaster `BNpcName` 4699, Brawler 4703, Swindler
  4705, and Vortexer 4706.
- Local evidence: `pnpm guides:packet -- --cfc 137 --format md`; ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`.

## Prioritized claims

| Encounter                   | Player-visible tell                                      | Reaction-first advice                                  | Consequence                                              | Evidence / confidence                                                            |
| --------------------------- | -------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Blaster / Mirage            | Blue player markers, then clones facing across the arena | Spread, then avoid every clone's front                 | Clone charge applies damage/Vulnerability Up             | Gamer Escape, Eorzean Tavern, Cavendish; corroborated/high                       |
| Brawler / Double Buster Gun | Two glowing cannon arms                                  | Stack behind Brawler to share                          | The double-cannon line is shared; a single cannon is not | Gamer Escape, Lodestone player guide, Eorzean Tavern; corroborated/high          |
| Brawler / Rocket Drill      | Drill targets a player                                   | Target runs from group                                 | Proximity damage is reduced by distance                  | Gamer Escape, Eorzean Tavern, Cavendish; corroborated/medium                     |
| Swindler / Bio-Arithmeticks | Purple/red altitude debuff and raised/lowered tiles      | Purple low, red raised                                 | Wrong height makes the next hit much harder              | FFXIV Wiki, Eorzean Tavern, Lodestone player guide; corroborated/high            |
| Swindler / Enumeration      | Gold circle and a visible orb count                      | Match exactly that number of players                   | Incorrect shares can kill or heavily punish the target   | FFXIV Wiki, Eorzean Tavern, Cavendish; corroborated/high                         |
| Vortexer / Compressed Water | Waterspout plus circular ice marker                      | Put an ice circle onto a spout; do not overlap circles | The frozen spout makes mandatory cover for Ultra Flash   | FFXIV Wiki, Eorzean Tavern, Cavendish, Lodestone player guide; corroborated/high |
| Vortexer / Ultra Flash      | Boss begins Ultra Flash after a boulder forms            | Hide fully behind the ice boulder                      | Otherwise lethal raidwide                                | FFXIV Wiki, Eorzean Tavern, Cavendish, Lodestone player guide; corroborated/high |

## Cast audit and conflicts

- The authoring packet found no parsed actions or BossMod CFC module for CFC 137. No card has
  `castActionIds` or `castBar`: advice is keyed to model, marker, debuff, or environmental tells
  instead. Exact cast names/visibility are unresolved rather than inferred.
- The named practitioner sources agree on the functional Swindler mapping: purple players use low tiles and red players use raised tiles. Cavendish's terse wording is potentially ambiguous, so it is not the sole evidence for that card.
- No arena visual: sources explain the mechanics but do not establish a reliable shared orientation, entry edge, coordinate frame, or all hazard placement.

## Sources

- [Gamer Escape: Alexander - The Cuff of the Son](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Cuff_of_the_Son) — Normal duty identity; Blaster and Brawler descriptions.
- [Final Fantasy Wiki: Alexander - The Cuff of the Son](https://finalfantasy.fandom.com/wiki/Alexander_-_The_Cuff_of_the_Son) — progression and concise Swindler/Vortexer mechanic descriptions.
- [Eorzean Tavern: A6N - The Cuff of the Son Guide](https://eorzeantavern.com/a6n-the-cuff-of-the-son/) — current Normal-mode cross-check for all four encounters.
- [Cavendish Quests: Alexander - Normal](https://cavendishquests.wordpress.com/instances/raids/alexander-normal/) — independent concise reactions for A6.
- [Lodestone player guide: A6 Notable Mechanics](https://jp.finalfantasyxiv.com/lodestone/character/11322361/blog/2791884/) — independent player account of Brawler, Swindler, and Vortexer responses.

## Still to check in the game

- Verify target IDs and the Blaster → Brawler → Swindler → Vortexer watcher transitions in a live Normal run.
- Verify whether all three Duty Information objectives map reliably to a useful sequence rail; none are authored until that is tested.
- Verify exact English action/cast names and whether any are player-visible, useful reaction cues before adding cast-bar treatment.
- Verify physical arena orientation and the waterspout/boulder positions before adding a visual.
