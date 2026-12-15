# The Unmaking

## Stable identity

- CFC 1115: **the Unmaking**; Dawntrail normal trial, level 100, minimum item level 755, territory 1361, banner image 112659.
- The encounter target is **Enuo**, BNpcName row 14749. This is a single-boss guide; no Duty Information objective index is asserted.
- Local `Action` sheet identities used as cast IDs: Naught Grows 49931/49932, Gaze of the Void 49950, Deep Freeze 49965, and Dimension Zero 49969. The sheet confirms actions and timing but does not itself prove UI cast-bar presentation.

## Prioritized claims

| Card             | Player-visible tell                                     | Action                                                                               | Confidence / evidence              |
| ---------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------- |
| Naught Grows     | Blue tether from Enuo to a voidgate                     | Get far from the tethered endpoint; in later patterns avoid every tethered endpoint. | High; Icy Veins, Thonky, game data |
| Gaze of the Void | Orbs appear around the boss in one rotational direction | Begin near the first cone, then follow that rotation.                                | High; Icy Veins, Thonky, game data |
| Deep Freeze      | Both tanks receive proximity markers                    | Tanks separate; everyone else clears both blasts.                                    | High; Icy Veins, Thonky, game data |
| Dimension Zero   | A line-stack marker appears                             | Stack in its line and remain there for all three hits.                               | High; Icy Veins, Thonky, game data |

The lead is Naught Grows because the tether changes the center of a large untelegraphed-looking circle and later expands to multiple endpoints. Add-phase routing, raidwides, and the scripted protection behind Zero are omitted from this sparse guide: they are lower-value than the recurring, reaction-critical mechanics above.

## Cast audit

Icy Veins and Thonky identify each published ability by its English cast name and describe its resulting visual/mechanic. The local Action sheet confirms matching actions. `castBar` is therefore included for all four cards. No cast-bar claim is made for add actions or transition events.

## Conflicts and checks left

- Sources agree on the four published reactions. Icy Veins specifies the Dimension Zero marker is on a healer; Thonky calls it random. The card intentionally only relies on the visible line-stack marker.
- No live Agent Bridge capture: validate target acquisition for Enuo (BNpcName 14749), no false advancement on add targets, and duty completion.
- No objective index, cast-based phase trigger, or arena visual: phase-transition timing and fixed orientation were not live-verified.
- Confirm cast-bar visibility and the exact variants emitted by the normal encounter after the next client patch.

## Sources

1. [The Unmaking Trial Guide — Icy Veins](https://www.icy-veins.com/ffxiv/the-unmaking-trial-guide), Lyra, updated 2026-04-29; retrieved 2026-08-09.
2. [The Unmaking — Trial Guide — Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-unmaking), updated 2026-05-20; retrieved 2026-08-09.
3. Local `ffxiv-datamining` mirror, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets; upstream [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining).
