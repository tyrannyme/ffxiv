# Recollection

## Stable identity

- **Duty:** Recollection — CFC 1030; normal trial; level 100; minimum item level 715; territory 1270; banner 112595.
- **Encounter target:** Zelenia — BNpcName 13861. This is the normal CFC, not Recollection (Extreme), CFC 1031.
- **Tracking:** `single-boss`. The authoring packet has no Duty Information objective index or
  normal-mode encounter module, so the guide uses the verified target identity and deliberately has
  no phase triggers.

## Prioritized normal-mode claims

| Priority  | Tell and action                                                                                                                                                                 | Evidence                        | Confidence |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------- |
| Lead      | **Roseblood Bloom:** rose tiles copy a mechanic to the tile and connected rose tiles; avoid the center puddle and start from an open tile before resolving its paired mechanic. | Icy Veins; Gamer Escape; Thonky | High       |
| Support   | **Thunder Slash:** read the Alexandrian Thunder IV in/out order, then move through cone lanes as they resolve.                                                                  | Icy Veins; Gamer Escape; Thonky | High       |
| Support   | **Shock → Stock Break:** separate the delayed puddles, then stay stacked through all four Stock Break hits.                                                                     | Icy Veins; Gamer Escape; Thonky | High       |
| Reference | **Power Break / Holy Hazard:** the sword indicates the cleaved half; two wide cone sets resolve in display order.                                                               | Icy Veins; Gamer Escape; Thonky | High       |

## Cast and identity audit

- Game-data action rows identify the normal-mode casts: Roseblood Bloom `43091`/`43093`; Thunder Slash `43078`/`43079` with Alexandrian Thunder IV `43084`/`43085`; Shock `43056`; Stock Break `43086`; Power Break `43112`/`43113`; and Holy Hazard follow-up rows `43120`/`43121`.
- The primary action rows have nonzero cast durations in `Action.csv`; current normal-mode guides describe them as Zelenia's named casts and their visible telegraphs. The guide therefore exposes the four reaction-relevant cast bars, with sequential names recorded as follow-ups or alternates.
- No diagram: all safe space is relative to the current rose pattern, sword side, rings, and cone order. North, entry edge, and a stable universal tile layout were not independently verified.

## Sources

1. [Icy Veins — Recollection Trial Guide](https://www.icy-veins.com/ffxiv/recollection-trial-guide), normal-mode mechanics and strategy; retrieved 2026-08-09.
2. [Gamer Escape — FFXIV Dawntrail Guide: Recollection](https://gamerescape.com/2025/03/29/ffxiv-dawntrail-guide-recollection/), normal-mode sequence details; retrieved 2026-08-09.
3. [Thonky — Recollection Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/recollection), independent normal-mode overview; retrieved 2026-08-09.
4. Local `.repos/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Still to check in the game

- Confirm the exact cast-bar presentation of the Holy Hazard initiation versus its action-effect rows in a live normal run.
- Confirm target acquisition and whether any platform transition produces a more reliable phase signal than the stable Zelenia target.
