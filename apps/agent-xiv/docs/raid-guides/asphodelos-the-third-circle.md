# Asphodelos: The Third Circle

## Stable identity

- **Duty:** Asphodelos: The Third Circle — CFC 806, normal raid, level 90, iLvl 565.
- **Territory:** 1006. **CFC banner:** 112452.
- **Encounter:** `phoinix`, `BNpcName` 10720. The normal-duty action block is 26262–26301; do not use the adjacent Savage block beginning at 26302.
- **Tracking:** `phased-single-boss`. The single fight has targetable sunbird add rows 10722, 10723, and 10724 between Phoinix target phases. No Duty Information objective index is asserted.

## Prioritized normal-mode claims

| Claim                           | Visible tell → action                                                                                                      | Evidence                                         | Confidence |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------- |
| Experimental Fireplume          | One large orb → edge; many small orbs → center, then an edge space cleared by the first detonations.                       | Icy Veins; Gamer Guides; action rows 26262/26264 | High       |
| Darkened Fire → Brightened Fire | Four black flames and four marked players → put each marked AoE on a flame; others stay clear.                             | Icy Veins; Gamer Guides; rows 26297/26300        | High       |
| Cinderwing                      | Named wing → move to Phoinix's opposite side.                                                                              | Icy Veins; Gamer Guides; rows 26292/26293        | High       |
| Sunbirds                        | Two adds and the Phoinix Fire gauge → tanks separate them; place the second pair away from the first pair's death circles. | Icy Veins; Gamer Guides; rows 26279/26280        | High       |
| Fledgling Flight                | Sparkfledged spawn order → start at the last spawn and move into the first cleared cone.                                   | Icy Veins; Gamer Guides; rows 26282/26283        | High       |
| Devouring Brand                 | Cardinal flame rivers → intercardinal quadrants; move when Searing Breeze ground AoEs are placed.                          | Icy Veins; Gamer Guides; rows 26270/26271/26294  | High       |

## Cast audit

The action sheet confirms timed casts for Experimental Fireplume (5.0s), Darkened Fire (6.0s), Brightened Fire (5.0s), Left/Right Cinderwing (5.0s), Fore/Rear Carve (4.0s), Fledgling Flight (3.0s), Devouring Brand (3.0s), Trail of Condemnation (3.5–4.5s), Flare of Condemnation (5.0s), and Heat of Condemnation (5.0–6.0s). Both normal-mode guides use those casts or their associated visible state as reaction cues, so the guide gives them cast-bar treatment. Sequential effects are recorded as follow-ups, not alternate casts.

## Deliberate omissions and conflicts

- No arena visual: sources establish the safe regions but do not give a verified north/entry coordinate frame.
- No Savage-only mechanics or IDs (including Experimental Ashplume, Gloryplume, Fountain, or Death's Toll) are included.
- Sources differ slightly on how they describe the small-orb Fireplume path (clockwise movement versus moving into cleared space). The guide keeps the invariant safe instruction: center first, then move into the first cleared edge space.
- The guide does not prescribe fixed player assignments for Darkened Fire; normal mode only requires marked AoEs to cover the adds.

## Sources

1. [Icy Veins — The Third Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-third-circle-normal-raid-guide), retrieved 2026-08-09.
2. [Gamer Guides — (P3N) The Phoinix](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p3n-the-phoinix-asphodelos-third-circle), retrieved 2026-08-09.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Still to check in the game

- Verify whether the bridge reports the three sunbird `BNpcName` variants exactly as rows 10722–10724 during the add phase.
- Verify target/cast timing at the two Phoinix target phases so the phase display does not regress when the boss returns after the adds.
- Confirm the best practical wording for the small-orb Fireplume movement in a live normal-duty run.
