# Eden's Promise: Eternity

## Stable identity

- **CFC 758** — Eden's Promise: Eternity; territory **945**; normal raid; level 80; minimum item level 485; banner image 112413.
- Tracking: `single-boss`. The CFC packet has no Duty Information objective evidence, so the guide deliberately supplies no `objectiveIndex`.
- Target: **Eden's Promise**, `BNpcName` 9813 (local `BNpcName.csv`).
- Artifact: `edens-promise-eternity-en-generated-1`, schema v3, generated/unreviewed.

## Prioritized claims

| Claim / visible tell                                      | Player action                                                             | Evidence                                                          | Confidence |
| --------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------- |
| `Cast` tethers Leviathan, Garuda, Ramuh, or Ifrit         | Respectively center, intercardinal, out, or boss-side                     | Console Games Wiki, HungryChad, Gamepur                           | High       |
| Both tanks receive large red arrows for Formless Judgment | Each tank mitigates their own hit                                         | Console Games Wiki, HungryChad, Gamepur                           | High       |
| Memory platforms use side then center knockbacks          | Stand toward the origin or use immunity                                   | Console Games Wiki; concise corroboration from HungryChad/Gamepur | Medium     |
| Two stored primal tethers resolve together on Release     | Remember both then combine their safe spots                               | Console Games Wiki, HungryChad, Gamepur                           | High       |
| Shiva applies ice plus spread, then stack                 | Spread first; stack on the later target, moving minimally on ice          | Console Games Wiki, HungryChad, Gamepur                           | High       |
| Titan creates large and two small boulder waves           | Begin at the second small-boulder wave, then enter the first cleared wave | Console Games Wiki, HungryChad, Gamepur                           | High       |

## Cast-bar audit

`Cast` is the sole published cast bar. Three normal-mode guides identify the named cast and its tether as the timely cue that determines the player’s safe location. `Stock`, `Release`, and the junction names are retained as mechanic names and visible events, but no cast bar is published because the checked written sources do not independently establish that their cast-bar presentation is the useful reaction cue.

## Conflicts and deliberately omitted material

- The sources differ in how much detail they give the add phase. Its attack damage is low and Console Games Wiki notes that its duty-gauge depletion cannot fail the duty, so this guide only preserves the two dangerous knockback reactions.
- No arena visual: orientation, coordinate frame, and exact hazard dimensions were not verified from a current video or screenshot.
- No action IDs: the authoring packet found no normal-mode action mapping, and action IDs are not
  inferred from similarly named Savage mechanics.

## Sources

1. [Console Games Wiki — Eden's Promise: Eternity](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Eternity), retrieved 2026-08-09.
2. [HungryChad — Eden's Promise: Eternity (Normal) E12 Guide](https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-eternity-e12-guide.html), retrieved 2026-08-09.
3. [Gamepur — How to beat Eden's Promise: Eternity (Normal)](https://www.gamepur.com/guides/how-to-beat-edens-promise-eternity-normal-in-final-fantasy-xiv), retrieved 2026-08-09.
4. Local FFXIV Data Mining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`.

## Still to check in the game

- Verify the target watcher follows the correct Eden's Promise actor through the intermission and reappearance.
- Verify current cast-bar visibility for `Cast`, Stock, Release, Junction Shiva, Junction Titan, Diamond Dust, and Earthen Fury.
- Verify the add-platform knockback cues and any duties/objects that can be selected by a live bridge.
