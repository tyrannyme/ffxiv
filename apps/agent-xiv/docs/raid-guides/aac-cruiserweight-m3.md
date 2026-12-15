# AAC Cruiserweight M3

## Stable identity

- CFC 1023: **AAC Cruiserweight M3**; Normal raid, level 100, item level 715, territory 1260, banner image 112601.
- The only boss is **Brute Abombinator**, `BNpcName` 13756. Tracking is `single-boss`; there is no verified Duty Information objective index.
- This note and guide concern Normal only. The similarly named Savage CFC is 1024 and is not evidence for this artifact.

## Prioritized, normal-mode claims

| Priority | Tell and action                                                                                                                                                                                         | Evidence                                                                                                                         | Confidence |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Lead     | `Stoneringer: The Bludgeoning` stores a point-blank AoE; `Stoneringer: The Stabbing` stores a donut for `Brutish Swing`. Read club = out, sword = in, including when the boss moves to a tethered wall. | Game data confirms the exact casts and timed actions; Console Games Wiki and Game8 independently describe the weapon resolution. | High       |
| Support  | On `Quarry Swamp`, hide behind a live or dead Blooming Abomination; the attack petrifies exposed players.                                                                                               | Console Games Wiki and Game8 both explicitly describe add/corpse cover; Action data confirms the timed cast.                     | High       |
| Support  | `Neo Bombarian Special` launches the party to the next platform. Take it from the north edge.                                                                                                           | Console Games Wiki and Game8 both specify the north-edge placement; Action data confirms the timed cast.                         | High       |

## Cast audit

Action data (revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`) shows nonzero cast durations for the published cast-bar cues:

- `Stoneringer: The Bludgeoning` (42266), `Stoneringer: The Stabbing` (42267), and `Brutish Swing` (42268).
- `Quarry Swamp` (42285).
- `Neo Bombarian Special` (42287).

The two practitioner sources confirm these are useful player-facing reaction cues; action IDs alone were not used to infer cast-bar presentation.

## Scope and checks left

- No arena visual: the three-arena fight has a documented northward launch, but a full coordinate frame and every later wall orientation were not independently verified.
- No phase triggers: the single target identity is stable, but live cast/target event behavior at the two arena transitions remains untested.
- Confirm in live Normal mode that the `Brutish Swing` action IDs remain correctly associated with the visible cast and that target tracking advances once on Brute Abombinator.

## Sources

1. Local FFXIV datamining sheets, `ContentFinderCondition` CFC 1023, `BNpcName` 13756, and `Action` rows above (revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`).
2. [Console Games Wiki — AAC Cruiserweight M3](https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M3), retrieved 2026-08-09. Normal-mode guide and duty identity.
3. [Game8 — AAC Cruiserweight M3 Normal guide](https://game8.jp/ff14/678718), retrieved 2026-08-09. Independent Normal-mode mechanic descriptions.
