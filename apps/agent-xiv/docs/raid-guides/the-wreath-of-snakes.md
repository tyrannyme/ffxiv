# The Wreath of Snakes

**Scope:** CFC 637, normal trial. First-pass guide written 2026-08-09; it is generated and unreviewed.

## Stable identity

- `ContentFinderCondition` 637: **the Wreath of Snakes**; territory 824; normal trial; level 70; iLvl 365; banner image 112339. The generated packet uses ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Seiryu's verified `BNpcName` row is 7922. This is intentionally not a BossMod OID.
- `Dragon's Wake` is Action 14336 with a 24-second cast. It transitions the arena to the water/island phase in the local normal-mode BossMod module.
- Tracking is `phased-single-boss`: enter on Seiryu target name/ID; the later phase advances on `Dragon's Wake` cast 14336. Duty Information objective rows and live bridge behavior remain unverified.

## Prioritized claims

| Card               | Player-facing tell → action                                                                              | Evidence                                                                                            | Confidence |
| ------------------ | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------- |
| Coursing River     | Blue Orochi and arrows across the island → start beside the snakes so the knockback lands on the island. | Gamer Escape; normal BossMod module confirms directional 15y push and island-only safe destination. | High       |
| Sigils             | Boss jump plus yin-yang/ring-of-dragons symbol → yin-yang out; ring in.                                  | Gamer Escape; Console Games Wiki.                                                                   | High       |
| Head Shiki / Focus | Head adds and Focus gauge → stagger deaths, heal each explosion, finish before the gauge.                | Gamer Escape; TJPedia.                                                                              | High       |
| Yama handprint     | Raised hand over a side → cross the center line.                                                         | Gamer Escape.                                                                                       | High       |
| Serpent Ascending  | Four blue meteor circles → fill all four.                                                                | Gamer Escape; TJPedia.                                                                              | High       |
| Forbidden Arts     | Line-stack marker → remain stacked for both hits.                                                        | Gamer Escape; Console Games Wiki.                                                                   | High       |

## Cast-bar audit

- `Coursing River` (Action 14350, 7.5-second cast) is the sole cast-bar card. Gamer Escape identifies the visible cast, platform-wide arrows, and correct near-snake positioning; BossMod verifies the directional knockback and hazardous water landing.
- `Dragon's Wake` (Action 14336, 24-second cast) is used solely as the phase-tracking trigger, not a reaction card.
- Sigils, add deaths, handprints, meteor circles, and Forbidden Arts are keyed to their visible symbols, actors, or markers. No cast bar is claimed for those cards.

## Geometry and conflict handling

- No arena visual: local code verifies a central island (radius 20) within a water arena (radius 38), but not north, entry, or a player-verifiable screen orientation. Text avoids a cardinal direction.
- Gamer Escape labels the normal encounter as three phases; this artifact exposes only the stable post-`Dragon's Wake` phase. The intervening add gauntlet has no verified single cast/target signal suitable for phase tracking.
- The guide distinguishes normal CFC 637 from Extreme and Unreal Seiryu content. Extreme-only claims were not used.

## Sources

1. [Gamer Escape — The Wreath of Snakes](https://ffxiv.gamerescape.com/wiki/The_Wreath_of_Snakes), revision 2242639, retrieved 2026-08-09.
2. [FFXIV Online Wiki — The Wreath of Snakes](https://ffxiv.consolegameswiki.com/wiki/The_Wreath_of_Snakes), retrieved 2026-08-09.
3. [TJPedia — Wreath of Snakes](https://www.tjpedia.com/wiki/trials/wreath-of-snakes), retrieved 2026-08-09.
4. Local `.repos/BossMod` normal module `Modules/Stormblood/Trial/T09Seiryu.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
5. Local `.repos/ffxiv-datamining/csv/en/` sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm the bridge observes Seiryu as `BNpcName` 7922 on normal CFC 637.
- Confirm `Dragon's Wake` Action 14336 is emitted by the normal-duty cast stream and advances the phase once.
- Confirm whether the claimed Coursing River cast bar remains player-visible through current duty presentation.
