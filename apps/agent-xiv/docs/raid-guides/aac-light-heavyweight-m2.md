# AAC Light-heavyweight M2

## Stable identity

- **CFC 987** — AAC Light-heavyweight M2; normal Dawntrail raid, level 100, item level 685; territory `1227`; banner image `112569`.
- The encounter is **Honey B. Lovely**, `BNpcName` row `12685`. Tracking is `single-boss`; no Duty Information objective index was verified.
- This note and guide cover **normal mode only**. CFC 988, the Savage variant, was excluded from identity and mechanic research.
- Local game data revision: `ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized normal-mode claims

| Priority  | Tell                                                                                           | Player action                                                                         | Consequence / confidence                                                                            | Evidence                         |
| --------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------- |
| Lead      | **Honey B. Live** gives three empty hearts overhead                                            | Avoid every avoidable hit until **Honey B. Finale** clears the gauge                  | Each hit adds a heart; three hearts stops the player and leaves them exposed. High.                 | Normal Wiki; Game8; ClutchPoints |
| Support   | Spear effect circles the boss (**Tempting Twist**) or sits over her facing (**Honey Beeline**) | Stand under the donut; take the line's flanks                                         | A direct, repeated movement read; venom variants add glob dodges. High.                             | Normal Wiki; Game8; ClutchPoints |
| Support   | **Love Me Tender** personal circles, then Fracture towers                                      | Spread, then cover every tower; split later stacks 4/4                                | A missed tower adds a heart to everyone; an uneven later stack can overfill a player's gauge. High. | Normal Wiki; Game8; ClutchPoints |
| Support   | Venom infusion before the line or donut, then yellow globs                                     | Dodge globs first; delayed **Splash** spreads and **Drop** stacks                     | Marker overlap / wrong repositioning is costly. High.                                               | Normal Wiki; Game8; ClutchPoints |
| Reference | Edge Groupbees show green arrows during **Alarm Pheromones**                                   | Follow sequential lines into cleared space; use adjacent safe quadrants after tethers | Hits damage and knock back. Medium: no orientation-specific visual is published.                    | Normal Wiki; Game8; ClutchPoints |

## Cast audit

The English Action sheet confirms the following timed casts and IDs: Honey B. Live `37234`; Honey Beeline `37221`; Tempting Twist `37222`; Love Me Tender `37236`; Splash of Venom `37225`; Drop of Venom `37226`; Alarm Pheromones `37245`. Practitioner sources establish that each is a recognizable reaction cue, so each appears with `castBar` metadata.

No arena diagram was made: the available sources establish relative safe areas but do not establish a stable north / entry coordinate frame.

## Conflicts and exclusions

- All three normal sources agree on the core heart gauge, line/donut, tower, venom, and Groupbee calls. The exact late Alarm Pheromones patterns vary, so the guide deliberately gives only the common safe-space rule.
- The local BossMod checkout contains a module for **CFC 988** only. It was not used for normal-mode mechanic claims, action choices, phases, or terminology.
- Honeyed Breeze is a tank-facing cleave but is omitted from this sparse guide: point it away from the party is self-evident and lower value than the heart-gauge failure chain.

## Sources

1. [FFXIV / FF14 Online Community Wiki — AAC Light-heavyweight M2](https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M2), accessed 2026-08-09.
2. [Game8 — AAC Light-heavyweight M2 Normal strategy](https://game8.jp/ff14/625673), updated 2026-03-12; accessed 2026-08-09.
3. [ClutchPoints — Arcadion M2 guide](https://clutchpoints.com/gaming/arcadion-m2-guide-honey-b-lovely-raid-mechanics-in-ffxiv), published 2024-07-22; accessed 2026-08-09.
4. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm that the bridge observes Honey B. Lovely as `BNpcName` 12685 in CFC 987 and transitions from Prep once.
- Confirm whether Duty Information exposes objective rows; leave `objectiveIndex` absent unless that order is observed.
- Verify all selected English cast labels in a live normal run and the delayed marker timing after venom globs.
