# The Minstrel's Ballad: Endsinger's Aria

## Stable identity

- CFC 846 — **The Minstrel's Ballad: Endsinger's Aria**; territory 998; trial / Extreme; level 90; minimum item level 580; CFC banner image 112467.
- The combat target is `the Endsinger`, `BNpcName` 10448. This is independently present in the local `BNpcName` sheet and BossMod's CFC 846 module (`NameID = 10448`).
- Scope is synced Extreme only. It explicitly excludes normal-mode **The Final Day** (CFC 796) and unrestricted damage-skip routes.

## Tracking

- `single-boss`, target trigger: name `the Endsinger`, BNpcName 10448.
- No objective index: the duty packet cannot establish Duty Information rows.
- No phases: this is one continuously targetable boss surface; available action IDs establish mechanics but not reliable, product-useful phase boundaries.
- No arena visual: no source set was used to verify the renderer's north/entry coordinate frame and every safe-zone orientation.

## Prioritized claims

| Mechanic                        | Reaction cue and command                                                                                                       | Evidence                                                        | Confidence |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ---------- |
| Elegeia Unforgotten             | Red unringed planets: leave their impact; blue ringed planets: stand at impact for the knockback, then dodge the central head. | Console Games Wiki, Icy Veins, local action / BossMod geometry. | High       |
| Katasterismoi + Grip + Elenchos | Break tethers by role side before assigned towers; mouth means sides, tears means center.                                      | Console Games Wiki, Icy Veins, BossMod state / lane code.       | High       |
| Fatalism                        | From center, resolve the faster rewind pair: red out, blue in.                                                                 | Console Games Wiki, Icy Veins, BossMod planet ordering.         | High       |
| Twinsong + Theological Fatalism | Follow the moving safe quadrant clockwise, then use the rings to identify its rewind state.                                    | Console Games Wiki, Icy Veins, BossMod head state.              | High       |
| Despair + Theological Fatalism  | Flares edge; donut/stack center; circles spread; rings replay the assigned snapshot.                                           | Console Games Wiki, Icy Veins, BossMod status state.            | High       |
| Endsong                         | Stay behind an unringed head and follow the next unringed head.                                                                | Console Games Wiki, Icy Veins, BossMod tether / AoE code.       | High       |

## Cast audit

| Exact cast name                       |                     Action ID | Published cast-bar cue?                                                                                                 | Guide treatment                                              |
| ------------------------------------- | ----------------------------: | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Elegeia Unforgotten                   |                         28662 | Yes — mechanic opener and visible reaction window.                                                                      | `castBar`                                                    |
| Katasterismoi                         |                         28713 | Yes, but it is paired with Grip and Elenchos.                                                                           | Alternate cast-bar cue                                       |
| Grip of Despair                       |                         28701 | Yes — tether break opener.                                                                                              | Primary cast-bar cue                                         |
| Elenchos                              |                 28704 / 28706 | Yes, but mouth/tears is the actual reaction tell.                                                                       | Alternate cast-bar cue                                       |
| Fatalism                              |                         28669 | Yes — rewind sequence opener.                                                                                           | `castBar`                                                    |
| Twinsong's Aporrhoia                  |                         28679 | Yes — five-head sequence opener.                                                                                        | `castBar`                                                    |
| Theological Fatalism                  |                         28683 | Yes — rewind follow-up for Twinsong and Despair.                                                                        | Follow-up cast-bar cue                                       |
| Despair Unforgotten                   |                         28690 | Yes — player-marker sequence opener.                                                                                    | `castBar`                                                    |
| Endsong's Aporrhoia                   |                         29361 | Yes — six-head sequence opener.                                                                                         | `castBar`                                                    |
| Endsong                               |                         28699 | Yes — ring movement follow-up.                                                                                          | Follow-up cast-bar cue                                       |
| Telos / Hubris / Eironeia / Telomania | 28718 / 28716 / 28719 / 29379 | Timed casts, but generic mitigation / standard assignments rather than the sparse guide's highest-value reaction cards. | Omitted; a test in the game can add only if player testing shows a gap. |

Action IDs and timing come from local `Action.csv` and BossMod. A positive timing value does not itself establish cast-bar presentation; practitioner sources were used for the published cues.

## Conflicts and checks left

- Enrage timing differs by source: Icy Veins says about 11:25; Console Games Wiki says about 11:50. It is omitted from player-facing advice pending a synced live timing check.
- Confirm in a synced live run that BNpcName 10448 is emitted by Agent Bridge for CFC 846, the target watcher enters once, and no Duty Information objective is needed.
- Confirm mobile UI scanning, wording around Fatalism's ring-speed order, and whether the sparse treatment needs a dedicated Telomania mitigation card.

## Sources

1. Local `ffxiv-datamining` sheets: `ContentFinderCondition.csv`, `BNpcName.csv`, `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. Local BossMod module: `Modules/Endwalker/Extreme/Ex3Endsinger`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
3. [The Minstrel's Ballad: Endsinger's Aria — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Endsinger%27s_Aria), retrieved 2026-08-09.
4. [The Endsinger's Aria Extreme Trial Guide — Icy Veins](https://www.icy-veins.com/ffxiv/the-endsingers-aria-extreme-trial-guide), retrieved 2026-08-09.
5. [Endsinger Extreme — Endsinger's Aria Animated Guide — Hector Lectures](https://www.youtube.com/watch?v=AWtNrPfzp28), retrieved 2026-08-09; used as independent visual-sequence corroboration.
