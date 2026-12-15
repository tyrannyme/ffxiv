# The Great Gubal Library (Hard)

Research date: 2026-08-09

Artifact state: schema v3, generated, unreviewed

## Stable identity and tracking

- **Duty:** The Great Gubal Library (Hard); CFC 196; territory 578; dungeon/hard; level 60;
  minimum item level 210; banner image 112187.
- **Tracking:** `sequence`, target-driven. Current `BNpcName` rows are Demon of the Tome **5216**,
  liquid flame **5218**, and Strix **5219**. These are sheet row IDs, not OIDs or BNpcBase IDs.
- **Objective indexes:** deliberately omitted. The current practitioner objective list is six
  arrival/clear steps, while the packet does not verify Duty Information's live boss-objective rows.
  Target triggers provide the reliable one-time navigation signal.
- **Authoring packet caveat:** AutoDuty's route listed only Liquid Flame and Strix. The local
  `BNpcName` sheet and two independent current guides establish Demon of the Tome as the first boss,
  so its verified sheet identity is included without inventing an objective index.

## Prioritized claims

| Encounter         | Tell                                         | Player action                                           | Consequence                                          | Evidence                                       | Confidence |
| ----------------- | -------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------- | ---------- |
| Demon of the Tome | Books fall in rapid marked patterns          | Move through the gaps; keep the boss side-on            | Hidden edge telegraphs make the pattern hard to read | Console Games Wiki, Pocket Guide               | High       |
| Liquid Flame      | The boss and party receive + / − signs       | Match the boss's sign at close range; opposite sign far | Pull/push can force players into the fire            | Console Games Wiki, Pocket Guide, Action sheet | High       |
| Liquid Flame      | Sun or moon markers                          | Stand on the matching floor sigil                       | Damage and Vulnerability Up                          | Console Games Wiki, Pocket Guide, Action sheet | High       |
| Strix             | Quakes cast after white circles              | Stay in white for Levitation                            | Missing it stuns and adds Vulnerability Up           | Console Games Wiki, Pocket Guide, Action sheet | High       |
| Strix             | Tornados cast after black circles            | Stay in black for Leaden                                | Missing it launches and adds Vulnerability Up        | Console Games Wiki, Pocket Guide, Action sheet | High       |
| Strix             | Imp transformation, then Thunder III markers | After transformation applies, use a green circle        | Imp status blocks actions and amplifies Thunder III  | Console Games Wiki, Pocket Guide, Action sheet | High       |
| Strix             | Behemoth Ward casts Meteor after rocks land  | Keep a fallen rock between yourself and Ward            | The unblocked hit is lethal/heavy                    | Console Games Wiki, Pocket Guide, Action sheet | High       |

## Strict visible-cast audit

`Cast100ms` comes from the local English `Action` sheet at
`ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
Timed casts appear only where current practitioner sources explicitly identify the named cast as the
reaction cue.

|   Action ID | Exact English action                                         |        Cast | Decision                                                                                    |
| ----------: | ------------------------------------------------------------ | ----------: | ------------------------------------------------------------------------------------------- |
|        6473 | Seal of Night and Day                                        |        6.0s | No cast bar: the useful cue is the player marker and floor sigil, not confirmed cast UI.    |
|        6475 | Ferrofluid                                                   |        6.0s | No cast bar: the useful cue is the assigned + / − signs and distance check.                 |
|        6486 | On the Properties of Quakes                                  |        7.0s | Included: both practitioner sources direct players to react while this exact cast is shown. |
|        6487 | On the Properties of Tornados                                |        7.0s | Included: both practitioner sources direct players to react while this exact cast is shown. |
| 6489 → 6490 | On the Properties of Imps → On the Properties of Thunder III | 3.0s → 6.0s | Included: explicit cast-led sequence; wait for the transformation before entering green.    |
|        6493 | Ecliptic Meteor                                              |       24.0s | Included: the cast is the final line-of-sight timing cue.                                   |

Foil is deliberately plain text: the useful cue is the falling-book floor pattern; no supported
player-facing cast-bar claim was found. No card infers cast visibility merely from an action ID.

## Deliberate omissions and geometry

- Routine raidwides, tankbusters, cleaves, and ordinary ground AoEs are omitted for reaction speed.
- Slosh, Sea of Flames, and the final boss's Darkness damage are lower-priority than the selected
  persistent or binary-failure mechanics.
- No arena visual is included. Current sources establish relative actions but not the required
  orientation, player entry, and coordinate frame.

## Sources and checks left

- Authoring packet: `pnpm guides:packet -- --cfc 196 --format md`; local revisions: ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`,
  BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. BossMod has no CFC 196 module.
- [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Great_Gubal_Library_%28Hard%29)
  and [FFXIV Pocket Guide](https://ffxiv.guide/hw/the-great-gubal-library-hard), retrieved
  2026-08-09, independently support the selected reactions.
- A live test must confirm all three target events, that target-driven sequence navigation advances
  once, live cast-bar presentation for the four published cast bars, and whether a current synced
  party reaches the Ecliptic Meteor sequence. No objective index or geometry should be added without
  that evidence.
