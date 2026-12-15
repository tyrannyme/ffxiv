# The Seat of Sacrifice (Extreme)

**Scope:** synced CFC 739 guide, written 2026-08-09. This generated, unreviewed guide covers the Extreme trial only—not normal CFC 738 or an unsynced farm.

## Stable identity and tracking

- `ContentFinderCondition` 739: **the Seat of Sacrifice (Extreme)**; territory 923; trial/extreme; level 80; iLvl 480; banner image 112403. Local game-data revision: `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- `BNpcName` 9462 is **Warrior of Light**. It is used as the target-name/ID watch trigger.
- Tracking is deliberately `single-boss`. The local CFC packet has no AutoDuty route, BossMod CFC module, target candidates, action mapping, or verified objectives. The guide does not infer phase triggers from action-sheet names.
- No arena visual is published. Practitioner guides use clocks and corners, but their orientation is an agreed party convention rather than verified live north/entry geometry.

## Synced-Extreme priority

| Card                             | Player-facing tell → action                                                                 | Evidence                                                                                                       | Confidence |
| -------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ---------- |
| Pre-pull assignments             | Clocks/pairs/light parties → retain them throughout.                                        | Both sources explicitly recommend all three assignment systems.                                                | High       |
| Terror Unleashed                 | HP drops to 1 + True Walking Dead → heal all players to full.                               | Both sources describe the immediate lethal full-health check.                                                  | High       |
| Imbued Saber → Imbued Coruscance | Elemental sword charges + sword glow → resolve stored elements with in/out.                 | Both sources describe elemental handling and sword AoE read.                                                   | High       |
| To the Limit                     | Visible LB bars → use the corresponding pairs/light parties/role stacks.                    | Both sources describe the 3-, 2-, and 1-bar responses.                                                         | High       |
| The Bitter End                   | Buster after LB1 → mitigate and swap.                                                       | Both sources call for the swap; the wiki documents Physical Vulnerability Up.                                  | High       |
| Specter interlude                | Tank Specters' Berserk + Egi tethers → interrupt, split tanks, route supports' tethers out. | Both sources describe the interrupts and tether allocation; the wiki explains the DPS tower debuff constraint. | High       |
| Ultimate Crossover               | Elidibus's victory line → Tank LB3.                                                         | Both sources state tank LB3 is required; the wiki provides the reliable dialogue timing.                       | High       |
| Quintuplecast                    | Five icons over players → remember and execute the sequence.                                | Both sources identify the randomized memory sequence; the wiki records the faster Sword follow-up.             | High       |

## Cast-bar audit

- No `castBar` field is published. Local action-sheet rows show that named actions exist, but neither that data nor the practitioner text verifies current client cast-bar presentation as a useful reaction cue.
- `Terror Unleashed`, `Imbued Saber`, `To the Limit`, `Specter of Light`, and `Quintuplecast` remain visual/state or sequence cards. `Ultimate Crossover` uses the clearly documented spoken line instead of claiming an observable cast bar.
- The target tracker deliberately avoids action/phase casts until a synced live run confirms their emitted action IDs and single-fire behavior.

## Conflicts and deliberately omitted detail

- The wiki calls the post-interlude portion “Phase 2”; PC Gamer calls it Phase 3 after a separate adds phase. The guide avoids publishing a phase tracker because the distinction does not alter its reaction cards.
- Sources differ in specific assignment labels (corners, cardinals, and rotations). Commands retain the invariant: agree a clock, support-DPS pairs, and two light parties before pull.
- No unsynced strategies, exact cardinal diagram, objective index, or inferred action ID is included.

## Sources

1. [FFXIV Online Wiki — The Seat of Sacrifice (Extreme)](https://ffxiv.consolegameswiki.com/wiki/The_Seat_of_Sacrifice_%28Extreme%29), oldid 1518954, retrieved 2026-08-09.
2. [PC Gamer — FFXIV Seat of Sacrifice Extreme: How to complete the 5.3 trial](https://www.pcgamer.com/ffxiv-seat-of-sacrifice-extreme/), Santi Leguiza, retrieved 2026-08-09.
3. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm the Agent Bridge observes Warrior of Light as `BNpcName` 9462 in CFC 739 and advances the single-boss surface once.
- In a synced run, verify whether any named casts are visible and reaction-useful before adding `castBar` treatment.
- Confirm the guide's pre-pull wording produces a compatible Party Finder assignment scheme without assuming a cardinal orientation.
