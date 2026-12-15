# Thok ast Thok (Hard)

## Stable identity

- Content Finder Condition 86: **Thok ast Thok (Hard)**; trial/hard; level 53; territory 432; banner image 112103.
- The sole encounter target is **Ravana**, BNpcName row 3660. The authoring packet found no verified
  action or BossMod CFC-module identity for this duty.
- Tracking: `single-boss`, using Ravana's verified target name and BNpcName ID. No Duty Information objective index, phase trigger, or arena visual is asserted.

## Prioritized claims

| Priority | Tell                                                        | Player action                                                                       | Consequence                                                                                                                         | Evidence                                       | Confidence         |
| -------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------ |
| Lead     | Moon and Spirit Ganas spawn; their `Falling Laughter` casts | Kill Moon Ganas first, then Spirit Ganas before the casts finish                    | Each completed cast leaves a sword; its extra Laughing Moon hit makes Chandrahas increasingly dangerous and several swords can wipe | Console Games Wiki, Thonky, Eorzean Tavern     | High, corroborated |
| Support  | `Slaughter` cross fire plus two large purple player circles | After the cross resolves, put the circles in separate corners and keep others clear | Overlap hurts the group; the lingering cross burns players                                                                          | Console Games Wiki, FFXIV Pocket Guide, Thonky | High, corroborated |
| Support  | `Pillars of Heaven` after the wall has gaps                 | Stand at an intact fence so the knockback lands into it                             | A broken edge can throw players off the arena                                                                                       | FFXIV Pocket Guide, Thonky, Eorzean Tavern     | High, corroborated |
| Support  | Red marker over a player for `Surpanakha`                   | Bait its repeated line attacks away from the party                                  | Everyone in the line takes repeated damage                                                                                          | Console Games Wiki, Thonky, Eorzean Tavern     | High, corroborated |

## Cast audit

- `Falling Laughter`: published as a cast by each Gana and the decisive visible add-check timer; included as a `castBar`.
- `Slaughter`: all three practitioner sources describe a long cast before its movement sequence; included as a `castBar`.
- `Pillars of Heaven`: practitioner sources specifically cue the cast and immediate knockback; included as a `castBar`.
- `Surpanakha`: the red marker, rather than a confirmed useful cast bar, is the faster reaction cue; no `castBar` is asserted.
- No action IDs are emitted: authoring packet Action data was empty, and an action ID alone would
  not prove cast-bar presentation.

## Conflicts and omitted material

- Sources vary in their phase labels and in the exact ordering/number of post-transition abilities. The guide does not state a rotation or phase trigger.
- The arena becomes partially open after Chandrahas, but the reliable wall locations and orientation were not verified. No arena visual or directional geometry is included.
- Sources call the ultimate either `Chandrahas` or `Bloody Fuller`; the guide avoids using either as a reaction cue.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 86 --format md`, generated 2026-08-09. It
   establishes CFC/territory identity and its absence of verified BossMod/action candidates.
2. [Console Games Wiki — Thok ast Thok (Hard)](https://consolegameswiki.com/wiki/Thok_ast_Thok_%28Hard%29), retrieved 2026-08-09.
3. [FFXIV Pocket Guide — Thok ast Thok (Hard)](https://ffxiv.guide/hw/ravana), retrieved 2026-08-09.
4. [Thonky — Thok ast Thok (Hard)](https://www.thonky.com/final-fantasy-xiv/duties/thok-ast-thok-hard), retrieved 2026-08-09.
5. [Eorzean Tavern — Thok ast Thok (Hard)](https://eorzeantavern.com/thok-ast-thok-hard/), retrieved 2026-08-09.

## Still to check in the game

- Confirm whether `Falling Laughter`, `Slaughter`, and `Pillars of Heaven` display the exact English cast bars in the live client at current sync.
- Confirm Ravana's target name and ID arrive through Agent Bridge at pull, then advance once only.
- Verify the current post-Chandrahas wall layout before authoring any visual or more-specific knockback positioning.
