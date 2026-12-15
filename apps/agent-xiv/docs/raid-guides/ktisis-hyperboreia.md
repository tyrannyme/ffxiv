# Ktisis Hyperboreia

Research date: 2026-08-09
Guide status: generated, unreviewed guide

## Stable identity

| Field                    | Verified value          | Evidence                                                                        |
| ------------------------ | ----------------------- | ------------------------------------------------------------------------------- |
| Content Finder Condition | `787`                   | Current `ContentFinderCondition.csv` row 787                                    |
| English name             | Ktisis Hyperboreia      | Current `ContentFinderCondition.csv` row 787                                    |
| Territory                | `974`                   | Current CFC row 787                                                             |
| Content / difficulty     | Level 87 normal dungeon | Current CFC row; Console Games Wiki                                             |
| Minimum item level       | 515                     | Current CFC row 787                                                             |
| Banner image             | 112438                  | `ContentFinderCondition.Image` on row 787                                       |
| Tracking                 | `sequence`              | Three sequential targetable boss surfaces; objective mapping remains unverified |

Verified `BNpcName` target identities:

| Encounter  | BNpcName row | Verification                                            |
| ---------- | -----------: | ------------------------------------------------------- |
| Lyssa      |      `10396` | Current `BNpcName.csv`; BossMod module `NameID = 10396` |
| Ladon Lord |      `10398` | Current `BNpcName.csv`; BossMod module `NameID = 10398` |
| Hermes     |      `10399` | Current `BNpcName.csv`; BossMod module `NameID = 10399` |

These are BNpcName rows, never BossMod OIDs. The duty packet also identifies territory 974 and the
same three BossMod modules. No `objectiveIndex` is published: current third-party objective lists
are useful corroboration, but no live Duty Information / Agent Bridge capture verifies their
zero-based relationship to the three target transitions.

## Reaction-first evidence matrix

| Surface | Tell | Command | Consequence | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| Lyssa | Snowstorm and tracks ending at one crater | Stand behind the final crater | The returning wide cleave leaves only behind Lyssa safe | Thonky, Console Games Wiki, Prima | High |
| Lyssa support | Icicles, then a stack marker | Clear line AoEs, then stack | Taking an icicle line or failing to share Heavy Smash causes heavy damage | Thonky, Console Games Wiki, BossMod | High |
| Ladon Lord | One or two heads swell and glow | Use the unlit head's third | A glowing head's 120° breath fills its third | Console Games Wiki, Prima, BossMod | High |
| Ladon Lord support | Four Pyric Spheres | Stand in a diagonal gap | Cross-line AoEs span the arena | Console Games Wiki, Prima, BossMod | High |
| Hermes | Green panels arrive in ordered sets | Read the order and move through safe gaps | Hermetica panels knock back and later patterns leave no static safe spot | Console Games Wiki, Prima, BossMod | High |
| Hermes support | True Bravery cast | Interrupt it | Hermes receives a 20-second Damage Up buff | Console Games Wiki, Prima, BossMod | High |

## Cast audit

Positive `Cast100ms` values in the current Action sheet and BossMod's actor/shape annotations
verify the selected cast IDs. Practitioner sources corroborate player-facing use for the two cards
that expose `castBar`.

| Card            |              Action ID(s) | Exact English action | Cast100ms | Cast-bar treatment                   |
| --------------- | ------------------------: | -------------------- | --------: | ------------------------------------ |
| Ladon Lord lead | `25734`, `25735`, `25736` | Pyric Breath         |        70 | Primary player-visible cue           |
| Hermes support  |                   `25907` | True Bravery         |        50 | Primary player-visible interrupt cue |

The Lyssa lead deliberately has no `castBar`: footprints and the final crater, not an exact cast
name, are the reaction cue. The Icicall card likewise keys from spawned icicles and the stack marker.
Hermetica is keyed from the panels' visible spawn order; BossMod represents their damage as
`True Aero IV` casts by the helper actors, so publishing that helper name as the player-facing
Hermetica cast would be misleading. `castActionIds` on non-cast-bar cards are tracking identities,
not claims about selected-target cast-bar visibility.

## Editorial and geometry decisions

- Frostbite and Seek is Lyssa's lead because the terminal crater rule is an unusually opaque,
  high-consequence first-time reaction. Standard tankbusters and raidwides are omitted.
- Pyric Breath is Ladon Lord's lead because players must infer the safe third from the glowing heads;
  Pyric Blast and Scratch are conventional stack/tankbuster markers and remain omitted.
- Hermetica is Hermes' lead because each version demands an ordered spatial read. The support card
  preserves the duty's unusual, useful interrupt.
- No trash card cleared the evidence threshold for a durable lethal-pull, control, or role-specific
  instruction. No arena visual is authored: encounter code establishes shapes and bounds, but the
  required north, entry edge, and a stable orientation were not verified against current footage.
- The guides used are from the current post-Endwalker dungeon version; no evidence found a later
  encounter rework that invalidates these mechanics. A live client pass remains authoritative.

## Sources

- [Ktisis Hyperboreia — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Ktisis_Hyperboreia)
- [Ktisis Hyperboreia — Thonky Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/ktisis-hyperboreia)
- [Endwalker — Ktisis Hyperboreia guide — Prima Games](https://primagames.com/gaming/endwalker-ktisis-hyperboreia-guide)
- [BossMod Ktisis Hyperboreia encounter modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D04KtisisHyperboreia)
- [Current FFXIV Action sheet](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv)
- Local `ContentFinderCondition.csv` and `BNpcName.csv` at ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm CFC 787 / territory 974 and that each verified BNpcName target advances the sequence once.
- Capture current Duty Information rows and map objective indexes only if they reliably correspond to
  the three boss transitions.
- Confirm the exact English cast-bar visibility for Pyric Breath and True Bravery in a live client.
- Confirm the Hermetica panel order wording remains readable during Doubled and Quadruple, then
  verify recommence and duty-complete behavior.
