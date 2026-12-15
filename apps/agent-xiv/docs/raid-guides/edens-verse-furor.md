# Eden's Verse: Furor

Research date: 2026-08-09. Scope: normal mode only (E6N), not Eden's Verse: Furor (Savage).

## Stable identity

- Content Finder Condition: `719` (`Eden's Verse: Furor`)
- Territory: `903`; normal raid; level 80; minimum item level 455; banner image `112387`
- Targets: Garuda `BNpcName` row `9287`, Ifrit `9288`, and Raktapaksa `9289`
- Tracking: `single-boss`. Garuda's verified target identity opens the encounter. The authoring
  packet has no verified objective rows, so phase changes and duty completion need live validation.

Identity was checked against English `ContentFinderCondition`, `TerritoryType`, `BNpcName`, and `Action` at `xivapi/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Evidence matrix

| Claim                                                   | Player-visible tell                                    | Action                                                         | Consequence                                                                               | Evidence                                                  | Confidence |
| ------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------- |
| Aerial Stack needs two separate pairs                   | Two blue circular stack markers                        | Put an unmarked player with each marker; keep the groups apart | An unshared target is launched for near-fatal damage; the follow-up AoEs punish lingering | Console Games Wiki, Eorzean Tavern, Prima Games           | High       |
| Central Knockback can throw players into the death wall | Large blue circle at center                            | Stand just outside the circle before the push                  | Starting too far out can push players off the platform                                    | Console Games Wiki, Eorzean Tavern, Twinfinite            | High       |
| Vacuum Slice permanently divides the arena              | Red line followed by a purple divide                   | Commit to one half                                             | The line is lethal to cross                                                               | Console Games Wiki, Eorzean Tavern, Prima Games           | High       |
| Hands of Hell must be shared                            | One player has three red tethers                       | Trade until three players have one tether each                 | Holding multiple tethers is likely fatal                                                  | Console Games Wiki, Eorzean Tavern, Twinfinite            | High       |
| Ifrit's teleport marks Hot Foot's safe side             | Ifrit teleports to an outer flaming orb                | Move close to that side before the kick                        | The other edge orbs explode                                                               | Console Games Wiki, Eorzean Tavern, Twinfinite            | High       |
| Conflag Strike ends in a huge frontal attack            | Raktapaksa's long `Conflag Strike` cast amid eruptions | Dodge the fire, then sprint behind the boss                    | The final frontal leaves only a small rear safe area                                      | Console Games Wiki, Eorzean Tavern, Twinfinite, game data | High       |

## Cast audit

- Published: `Conflag Strike` (`Action` `19438`). Game data records its 31-second cast; three normal-mode sources identify the long cast and moving behind Raktapaksa for its final frontal as a useful reaction surface.
- Not published as cast bars: Aerial Stack/Air Bump, Central Knockback, Vacuum Slice, Hands of Hell, and Hot Foot. Their useful cues are player markers, arena telegraphs, tethers, and Ifrit's relocation—not a verified player-facing cast bar.
- `Ferostorm`, `Storm of Fury`, `Occluded Front`, Eruption, tankbusters, and routine raidwides are omitted from this sparse guide. The reaction patterns are corroborated, but they add less value than the cards above or need live prioritization during their overlaps.

## Editorial decisions and conflicts

- Aerial Stack is the lead because it is an early, recognizable mark with a near-fatal failure and recurs in combination mechanics.
- No arena visual is published: evidence establishes relative safe areas, but not a verified north/entry orientation or coordinate frame.
- Sources describe some non-cast mechanics with inconsistent names (for example, the blue-center knockback and Aerial Stack/Air Bump). The guide favors the recognizable visual tell and does not present an uncertain cast name.
- The guide makes no phase-trigger claim. Garuda's target starts tracking; monitoring must remain resilient as Garuda leaves, Ifrit arrives, and Raktapaksa replaces them.

## Sources

- [Eden's Verse: Furor — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Furor)
- [E6N Ifrit & Garuda Raid Guide — Eorzean Tavern](https://eorzeantavern.com/raids/shadowbringers/edens-verse/e6n-ifrit-garuda/)
- [Eden's Verse: Furor Guide — Prima Games](https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-edens-verse-furor-guide)
- [Eden's Verse Furor E6 Raid Guide — Twinfinite](https://twinfinite.net/guides/ffxiv-edens-verse-furor-e6-raid-guide/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm the target trigger for Garuda / `BNpcName` 9287 opens once and remains useful after the target swap sequence.
- Confirm that `Action` 19438 is the current normal-mode Raktapaksa `Conflag Strike` and that its English client cast-bar text is exactly `Conflag Strike`.
- Confirm the timing and safe positioning for all overlap cards in a current synced run, especially Aerial Stack plus Hands of Hell.
- Confirm that duty completion advances the single-boss surface without a Duty Information objective index.
