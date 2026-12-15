# Hells' Lid

## Stable identity

- Content Finder Condition: **284**, Hells' Lid; normal dungeon, level 70, item level 310, territory 742, banner image 112264.
- Ordered targets, verified in the current English `BNpcName` sheet: Otake-maru **6994**, Kamaitachi **6995**, Genbu **6996**.
- Tracking is `sequence`. Objective indexes are intentionally omitted: the duty's current live Duty Information ordering has not been verified.
- Local route evidence is `.repos/AutoDuty/AutoDuty/Paths/(742) Hells' Lid.json`; it establishes three boss stops, not encounter truth.

## Prioritized reaction claims

| Encounter  | Tell                                          | Action                                                                               | Confidence / evidence                                                            |
| ---------- | --------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Otake-maru | It jumps to a non-tank and trails lava        | Chased player kites through clear space; everyone leaves melee after weapon recovery | High; Pocket Guide, Console Games Wiki, Game Ranbu                               |
| Otake-maru | Arm raise / `100-tonze Swing` cast            | Leave its unmarked point-blank circle                                                | High; Pocket Guide and Game Ranbu; Action 10174 has a 5.0s cast                  |
| Kamaitachi | Adds, circling tornadoes, then orange tethers | AoE adds and avoid the tether paths; run from the final tornado                      | High; Pocket Guide, Console Games Wiki, Game Ranbu                               |
| Kamaitachi | `the Patient Blade` cast                      | Move behind the 180-degree cleave                                                    | High; Pocket Guide and Console Games Wiki; Action 10183 has a 5.0s cast          |
| Genbu      | Chelonian Gate plus rising Focus gauge        | Kill the gate while avoiding lit platforms                                           | High; Pocket Guide, Console Games Wiki, Game Ranbu; Action 10195 has a 3.0s cast |
| Genbu      | Arrows and blue orb appear on hex tiles       | Follow the predicted water route and take a safe tile                                | High; Pocket Guide, Console Games Wiki, Game Ranbu                               |

## Cast audit

- Published cast bars: `100-tonze Swing` (10174, 5.0s), `the Patient Blade` (10183, 5.0s), `Hell of Waves` (10195, 3.0s), and `Hell of Waste` (10193, 3.0s). Current Action data verifies timing; practitioner sources establish the cast as a useful reaction cue.
- Intentionally plain: Liquid Carapace, Whispers in the Wind, Sinister Tide, and the visible player/tile signals. The useful cues are target, add/tether, or floor-state events rather than a reliably useful cast bar.
- Uncast but important: Kamaitachi's Whipping Whittret and Genbu's Caduceus are tankbusters. They are mentioned only as positioning/healing context, not surfaced as cards.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 284, `BNpcName` 6994–6996, and Action 10174/10183/10193/10195.
2. [FFXIV Pocket Guide — Hells' Lid](https://ffxiv.guide/sb/hells-lid), retrieved 2026-08-09.
3. [Console Games Wiki — Hells' Lid](https://ffxiv.consolegameswiki.com/wiki/Hells%27_Lid), retrieved 2026-08-09.
4. [Game Ranbu — Hells' Lid strategy points](https://gameranbu.jp/ff14/0b197f2bceaa29186a6c), retrieved 2026-08-09. This older source agrees with the current practitioner sources on the included mechanics.

## Conflicts and checks left

- Practitioner descriptions use both `Whisper in the Wind` and `Whispers in the Wind`; the guide uses the plural spelling from Console Games Wiki and keys the card to visible adds/tethers, not a cast bar.
- The packet found no BossMod CFC module, so it provides no encounter-code geometry or live signal corroboration.
- Still to check live: verify duty objective rows, the watcher transitions on each target ID, exact
  cast-bar capitalization in the live client, and that current synchronized behavior matches the
  documented gate timing. No arena visual is published because north, entry orientation, and tile
  coordinate frame were not verified.
