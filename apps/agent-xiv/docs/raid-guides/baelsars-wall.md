# Baelsar's Wall

## Stable identity

| Field        | Evidence                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| Duty         | CFC `219`, Baelsar's Wall; territory `1114`; normal dungeon; level 60; minimum iLvl 230; banner `112214`.     |
| Tracking     | `sequence`, target-driven. Duty Information objective indexes are deliberately omitted: no live confirmation. |
| Boss targets | `5560` magitek predator; `5562` armored weapon; `5564` the Griffin (current `BNpcName`).                      |

Authoring packet: `pnpm guides:packet -- --cfc 219 --format md` (2026-08-09). It confirms CFC
identity, territory, the Griffin's BossMod module and current datamining revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`. The AutoDuty route supports boss order only, not
mechanic claims.

## Prioritized claims

| Encounter        | Tell → action                                                                   | Consequence                                                                           | Evidence / confidence                                      |
| ---------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Magitek Predator | Red missile marker → separate; Sky Armor chain → kill the add.                  | Missile splashes nearby players; the chained target is repeatedly hit.                | Console Games Wiki + Thonky; high, corroborated.           |
| Armored Weapon   | Extreme Caution / three red markers → stop movement, actions, and auto-attacks. | Active inputs trigger the high-damage Jammer hit.                                     | Console Games Wiki + Thonky; high, corroborated.           |
| Armored Weapon   | Slasher swarm → use AoE.                                                        | The add count creates dangerous tank damage.                                          | Console Games Wiki + Thonky; high, corroborated.           |
| the Griffin      | `Lionshead` → kill a blade and occupy the cleared space for `Corrosion`.        | Avoids the sword explosions; marked `Big Boot` must not knock its target into danger. | Console Games Wiki + Thonky + BossMod; high, corroborated. |
| the Griffin      | `Sanguine Blade` cast → move behind him.                                        | Wide forward cleave covers nearly the full arena.                                     | Console Games Wiki + Thonky + BossMod; high, corroborated. |
| the Griffin      | Healer trapped in a collar → destroy it.                                        | The healer cannot act.                                                                | Console Games Wiki + Thonky; high, corroborated.           |

## Cast audit

| Card                                     | Cast-bar decision                                                                                                             |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Magitek Missile / Sky Armor              | No cast bar: the reaction cues are a marker and a chain.                                                                      |
| Dynamic Sensory Jammer / Distress Beacon | No cast bar: current sources establish player-visible result/add arrival, but not a publishable, useful exact cast-bar cue.   |
| Lionshead → Corrosion                    | Published. Exact names, timed casts (9.0s and 20.0s), sequence, and hazard type are corroborated by Thonky and local BossMod. |
| Sanguine Blade                           | Published. Exact 4.5s cast and 180° cone are verified in local BossMod and player action is corroborated by Thonky.           |
| Restraint Collar                         | No cast bar: the visible restraint is the useful reaction cue; the guide does not imply a cast bar.                           |

No arena visual: the available sources do not verify cardinal orientation, entry direction, or safe geometry sufficiently for a normalized diagram.

## Sources

1. [Console Games Wiki: Baelsar's Wall](https://ffxiv.consolegameswiki.com/wiki/Baelsar%27s_Wall), oldid `1485838`, retrieved 2026-08-09.
2. [Thonky: Baelsar's Wall — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/baelsars-wall), retrieved 2026-08-09.
3. Local `.repos/BossMod/.../D173TheGriffin.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; upstream [source](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D17BaelsarsWall/D173TheGriffin.cs).
4. Local `.repos/ffxiv-datamining/csv/en/{ContentFinderCondition,BNpcName,Action}.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Verify live Agent Bridge target events for all three `BNpcName` IDs and that sequence advancement occurs once per encounter.
- Confirm Duty Information objective-index semantics before adding indexes.
- Verify `Lionshead` / `Corrosion` and `Sanguine Blade` cast-bar display in the live client, plus whether `Flash Powder` merits a future reaction card.
- Confirm current Duty Support behavior does not materially alter add targeting or priority.
