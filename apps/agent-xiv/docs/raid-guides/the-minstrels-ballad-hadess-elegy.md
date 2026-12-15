# The Minstrel's Ballad: Hades's Elegy

## Stable identity

- CFC 693 — **The Minstrel's Ballad: Hades's Elegy**; territory 885; level 80 Extreme trial; minimum item level 450; banner image 112372.
- This is not the normal/story trial **The Dying Gasp**. It is an eight-player synced Extreme trial; unrestricted parties can skip substantial rotation and are out of scope.
- Hades is confirmed as `BNpcName` 8352. The packet found no boss module or exact shade IDs, so tracking is conservatively `single-boss` on Hades only, with no objective index or phase trigger.

## Prioritized claims

| Claim / tell                         | Player action                                                                | Consequence                                                                               | Evidence                              | Confidence |
| ------------------------------------ | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------- | ---------- |
| Shadow Spread under Ancient Double   | Take assigned clock, then move between the first cones                       | The duplicate fires in the initial cone locations                                         | ConsoleGamesWiki; CleeS; local Action | High       |
| Bad Faith side spikes                | Start in a safe quadrant, then move to the adjacent resolved quadrant        | The opposite lines fire second and apply vulnerability                                    | ConsoleGamesWiki; CleeS; local Action | High       |
| Nabriales Comets and Dark II tethers | Tanks cover rotating Comets; DPS point tethers away from tanks/towers/center | An empty Comet is lethal; tether vulnerability kills a tank at the next tower             | ConsoleGamesWiki; CleeS               | High       |
| Igeyorhm/Lahabrea brands and tethers | Attack matching shade; take opposite tether; swap on the next Sphere         | Wrong target/tether damages or prevents damage; tank swap is required                     | ConsoleGamesWiki; CleeS               | High       |
| Universal Manipulation               | Full-heal supports; DPS take exactly one donut, spread, then look away       | Doom, Beyond Death, Forked Lightning, and Cursed Shriek are individually lethal/punishing | ConsoleGamesWiki; CleeS; local Action | High       |
| Again the Martyr                     | Use the unavoidable knockback to assigned spread/stack spots                 | DPS circles overlap or unshared healer stacks kill players                                | CleeS; ConsoleGamesWiki; local Action | High       |
| Quadrastrike towers                  | Tanks soak both; heal and mitigate the bleed                                 | Unsoaked towers wipe and final hit is sustained damage                                    | CleeS; Eorzean Tavern                 | High       |

## Cast audit

The local English `Action` sheet confirms these timed casts. They are published only where the cast begins a useful, visible player reaction.

| Card                                        | Action ID | Cast treatment                                                                                              |
| ------------------------------------------- | --------: | ----------------------------------------------------------------------------------------------------------- |
| Shadow Spread                               |     18344 | Published: cast warns the party to take clock positions before the two cone sets.                           |
| Bad Faith                                   |     18347 | Published: cast begins the spike-direction read and double movement.                                        |
| Universal Manipulation                      |     18376 | Published: cast starts the high-consequence debuff resolution.                                              |
| Again the Martyr                            |     18398 | Published: cast gives time to pre-position for the non-immunable knockback and split resolution.            |
| Nabriales / elemental shades / Quadrastrike |         — | No cast-bar card: the useful reactions are tower/tether/brand/tower states, not a verified useful cast cue. |

## Geometry and conflicts

- No arena visual. Sources describe tower directions, corner tethers, and assigned-position strategies, but do not establish one orientation that is safe to encode for all party conventions.
- Universal Manipulation has several viable party formations. The guide deliberately preserves only invariant resolution requirements and tells the player to use the party's assigned formation.
- Current sources agree on the core cards. The guide does not publish an unsync strategy, even though the duty permits unrestricted entry.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`. Confirms CFC/territory/banner/level/iLvl, Hades row 8352, and the listed action names / cast durations.
2. [FFXIV Console Games Wiki — The Minstrel's Ballad: Hades's Elegy](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Hades%27s_Elegy), retrieved 2026-08-09. Current identity, synced Extreme scope, and phase mechanics.
3. [CleeS — The Minstrel's Ballad: Hades's Elegy](https://clees.me/guides/hades-ex/), retrieved 2026-08-09. Independent explanations of visible mechanics, tethers, Universal Manipulation, and final sequences.
4. [Eorzean Tavern — Hades Extreme Guide](https://eorzeantavern.com/minstrels-ballad-hadess-elegy-extreme/), retrieved 2026-08-09. Independent corroboration of final-phase tower/bleed and overview mechanics.

## Still to check in the game

- Confirm the live `BNpcName` identities for Nabriales, Igeyorhm, Lahabrea, and Ascian Prime shades before adding phase tracker transitions.
- Confirm bridge behavior for the Hades target through the untargetable transitions; the guide does not rely on it for advancement.
