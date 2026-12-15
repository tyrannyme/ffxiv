# Alphascape V2.0

## Stable identity

- **Duty:** Alphascape V2.0 / O10N — CFC **588**, normal raid, level 70, minimum iLvl 355; territory **799**; CFC banner image **112313**.
- **Encounter:** Midgardsormr. `BNpcName` **7641** is supported by the English `BNpcName` row and the territory-era `BNpcBase` rows (11435–11436). The guide uses this ID and name fallback for its single-boss watcher.
- **Tracking:** `single-boss`. The add intermission is one portion of Midgardsormr's encounter, not a separate sequence. No Duty Information objective index was verified.
- **Scope:** normal only. Savage-only Time Immemorial, Death from Above/Below, and tank-debuff handling are deliberately omitted.

## Prioritized reaction claims

| Priority  | Tell                                                       | Player action                                                                   | Evidence                                             | Confidence |
| --------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------- |
| Lead      | Two Ambient Aether spins/flips                             | H+H: leave; H+V: go into hitbox; V+V: take a far corner                         | Console Games Wiki, Gamer Escape, TJPedia            | High       |
| Support   | Midgardsormr departs; Ancient Dragon + eight tethered Keys | Destroy all Keys, then dragon; tank faces dragon away; beat Aether gauge        | Console Games Wiki, TJPedia                          | High       |
| Support   | Northern Cross makes the floor Thin Ice                    | Pre-position and make one intentional slide for the next Ambient Aether pattern | Console Games Wiki, Gamer Escape                     | High       |
| Support   | Ice-Storm markers                                          | Place growing Frostbite puddles at edges/corners                                | Console Games Wiki, Gamer Escape, TJPedia            | High       |
| Support   | Exaflare arrows                                            | Move behind the first detonated flare in its column; also avoid Cauterize       | Console Games Wiki, Gamer Escape                     | High       |
| Reference | Akh Rhai repeatedly erupts below two players               | Move after unavoidable first pulse                                              | Console Games Wiki, Gamer Escape, FFXIV Pocket Guide | High       |

## Cast audit

- **Northern Cross**: Action **13861** is named `Northern Cross` with `Cast100ms=30` in the current English Action sheet. Practitioner sources name it as the Thin Ice application, so it is included as a cast-bar recognition aid.
- **Ambient Aether**: the useful cue is Midgardsormr's visible spin/flip sequence, not an established player-visible cast; no `castBar` is asserted.
- **Ice-Storm, Exaflare, Akh Rhai, Ancient Dragon/Keys**: their useful cues are markers, spawned telegraphs, or encounter state. No cast-bar presentation is asserted.

## Geometry and conflicts

- No arena visual: the sources establish a square arena and relative safe spaces, but this guide does not independently verify north/boss-facing orientation, player entry, or a coordinate frame.
- Gamer Escape spells the repeatedly pulsing mechanic **Akh Rahl**; the Action sheet and other sources use **Akh Rhai**. The guide uses the exact current Action-sheet spelling, **Akh Rhai**.
- Normal-mode sources agree on the core responses; Savage sources were used only to identify and exclude difficulty-specific material, never as normal-mode evidence.

## Sources

1. [Console Games Wiki — Alphascape V2.0](https://ffxiv.consolegameswiki.com/wiki/Alphascape_V2.0), retrieved 2026-08-09.
2. [Gamer Escape — Alphascape V2.0](https://ffxiv.gamerescape.com/wiki/Alphascape_V2.0), retrieved 2026-08-09.
3. [TJPedia — Alphascape V2.0 raid guide](https://www.tjpedia.com/guides/alphascape-v2-0-raid-guide), retrieved 2026-08-09.
4. [FFXIV Pocket Guide — Alphascape V2.0 (Normal)](https://ffxivguide.akurosia.org/sb/alphascape-v2-0.html), retrieved 2026-08-09.
5. Local `ffxiv-datamining` sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm live target name ID 7641 and that it remains stable through the intermission/return.
- Confirm the Action 13861 cast is presented to players as `Northern Cross` in this normal encounter.
- Confirm the normal-mode Duty Information objective list and whether it exposes a meaningful index.
