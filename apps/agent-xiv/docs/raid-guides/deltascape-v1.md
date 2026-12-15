# Deltascape V1.0

Research date: 2026-08-09. Scope: normal mode only (O1N), not Deltascape V1.0 (Savage).

## Stable identity

- Content Finder Condition: `252` (`Deltascape V1.0`)
- Territory: `691`
- Content type: normal raid; level 70; minimum item level 295; 90-minute limit
- Encounter: Alte Roite, `BNpcName` row `5629`
- Tracking: `single-boss`. The encounter has no targetable phase actor and no actionable phase boundary.
- A live bridge test confirmed CFC 252, territory 691, a 90-minute timer, and Alte Roite as the encounter target. No dungeon-style objective rows were observed, so completion must not depend on an objective index.

The CFC, territory, boss, and action identities were checked against the English sheets at
`xivapi/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Evidence matrix

| Claim                                                                                   | Player-visible tell                                    | Action                                                                                            | Consequence                                                                   | Evidence                                           | Confidence |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------- | ---------- |
| The Classical Elements combines fire orbs, Thin Ice, a central Downburst, and Levinbolt | Orbs, frozen floor, and center tornado appear together | Stay out of the tornado, take the outward knockback, then slide toward the safe center and spread | The tornado can kill; outer orbs and overlapping spreads add Vulnerability Up | FFXIV Pocket Guide, Game8 JP, cactbot O1N timeline | High       |
| Breath Wing moves both players and fire orbs away from Alte Roite                       | Boss moves to an edge with orbs present                | Start beside the boss, then avoid the orbs' new landing positions                                 | A long knockback plus displaced orb explosions can chain hits                 | FFXIV Pocket Guide, Accomp, cactbot                | High       |
| White edge mist foretells Thin Ice                                                      | Mist gathers around arena edge                         | Stop movement before the floor freezes; choose the next slide deliberately                        | Unplanned sliding carries players into later hazards                          | FFXIV Pocket Guide, FFXIV Guild, Game8 JP          | High       |
| Charybdis sets the party to 1 HP and is followed by Roar                                | Charybdis cast and party HP becomes 1                  | Heal immediately                                                                                  | The following raidwide is lethal without recovery                             | FFXIV Pocket Guide, Game8 JP, cactbot timeline     | High       |
| Twin Bolt hits the main tank and the nearest player                                     | Twin Bolt cast                                         | Off-tank stands nearest the main tank                                                             | An unintended player can take the second tank hit                             | FFXIV Pocket Guide, Game8 JP, cactbot trigger      | High       |

## Verified action IDs

The current English Action sheet and cactbot O1N triggers/timeline agree on:

- `9175` — Twin Bolt
- `9179` — Charybdis
- `9180` — Roar
- `9182` — Breath Wing
- `9183` — Flash Freeze
- `9184` — the Classical Elements
- `7896` — Downburst (cactbot network ID `1ED8`)

## Editorial decisions

- The Classical Elements is the lead because it layers the encounter's least intuitive hazards and requires a two-step movement response.
- Breath Wing and Thin Ice remain separate support cards because their tells occur outside the combined sequence and teach the two rules needed to understand it: wind moves orbs, and movement becomes a slide.
- Charybdis is support rather than the general lead because its urgent action falls primarily on healers, but failure makes the next raidwide lethal.
- Twin Bolt is reference material for tanks. Blaze, Levinbolt, Clamp, Wyrm Tail, and ordinary raidwides are omitted from the primary surface because their markers or telegraphs are conventional and the higher-value cards already explain Levinbolt's placement in the combined sequence.
- No arena visual is published. The sources establish the relative movement but do not sufficiently verify north, entry edge, or a stable coordinate frame. The sources also differ in how they summarize the first orb pattern, so the guide deliberately avoids claiming a fixed inner/outer spawn order.
- No phase model is used. The Classical Elements is a repeating mechanic sequence, not a phase transition with materially different persistent advice.

## Sources

- [Eorzea Database: Deltascape V1.0](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8e7cf4fcca2/)
- [Deltascape V1.0 — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Deltascape_V1.0)
- [Omega: Deltascape V1.0 (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/sb/o1)
- [FFXIV: Omega Deltascape Guide (Normal) — Accomp](https://accomp.me/omega-deltascape-guide-normal/)
- [FFXIV 4.0 Omega: Deltascape (Normal) Quick Guide — FFXIV Guild](https://ffxivguild.com/ffxiv-current-raid-normal-difficulty/)
- [Deltascape V1.0 (Normal) Strategy Guide — Game8 JP](https://game8.jp/ff14/312824)
- [cactbot O1N triggers and timeline](https://github.com/quisquous/cactbot/tree/8d12b650896aed42e56bcfe07c8580426ab2b9f8/ui/raidboss/data/04-sb/raid)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm that hard-targeting Alte Roite advances Prep exactly once with `BNpcName` 5629.
- Confirm the visible wording against the current English client (`The Classical Elements`, `Breath Wing`, `Flash Freeze`, and `Charybdis`).
- Confirm that the lead instruction remains understandable during both observed Classical Elements orb patterns.
- Confirm completion and confetti through the duty-complete event despite the absent objective rows.
