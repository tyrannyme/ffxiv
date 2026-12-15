# The Windward Wilds

## Stable identity

- **Duty:** The Windward Wilds — CFC 1043; trial / normal; level 100; minimum item level 725; territory 1300; CFC banner image 112627.
- **Encounter:** Guardian Arkveld; `BNpcName` 14237. This is the normal encounter, not CFC 1044, _The Windward Wilds (Extreme)_.
- **Tracking:** `phased-single-boss`. Enter on Guardian Arkveld target name/ID. The post-`Forged Fury` phase advances from action 43869. No Duty Information objective index is asserted.

## Prioritized claims

| Priority | Tell                                                      | Player action                                                                                    | Evidence                                 | Confidence |
| -------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------- | ---------- |
| Lead     | Arkveld raises one chainblade arm                         | Move to the opposite side, then cross back after the slam. The later pattern has a third strike. | Icy Veins; BossMod action/shape sequence | High       |
| Support  | Arkveld moves to the edge; ground cracks are red or white | After the charge, red means center; white means sides. White also has a rolling line.            | Icy Veins; BossMod line shapes           | High       |
| Support  | Circles appear before six towers                          | Bait circles outside first; then soak. Tanks mitigate the two large towers.                      | Icy Veins; BossMod tower radii           | High       |
| Support  | Rotating line with spread markers                         | Stay behind the rotating line, then spread for Wild Energy.                                      | Icy Veins; BossMod line/spread actions   | High       |

## Cast and geometry audit

- The normal fight has **no player-visible cast bars**; its cue language is monster animation. The guide intentionally has no `castBar` metadata even where the Action sheet or BossMod has timed actions.
- `Chainblade Blow` boss setup actions: 43828, 43829, 45052, 45053. Its resolving helper lines are 40y × 4y; side follow-ups are 80y × 28y in BossMod.
- `Wyvern's Siegeflight` boss actions: 43834, 43837, 45067, 45068. BossMod confirms charge/line follow-ups but does not establish a global north-facing orientation.
- Guardian Resonance's small and large tower actions are 43853 (2y) and 43854 (4y). The associated bait puddles are 6y.
- `Wyvern's Weal` uses 45046–45049 and resolves as a rotating 60y × 6y line. No arena diagram is published: a circular 20y-radius arena is verified, but a player-safe orientation is not needed and has not been independently video-checked.

## Sources

1. [Icy Veins — The Windward Wilds Trial Guide](https://www.icy-veins.com/ffxiv/the-windward-wilds-trial-guide), Lyra, updated 2025-10-12; accessed 2026-08-09. Normal-mode tells, Mega Potions, towers, and later-phase changes.
2. Local BossMod source: `.repos/BossMod/BossMod/Modules/Dawntrail/Trial/T06GuardianArkveld.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Action IDs and resolved shapes.
3. Local FFXIV data: `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` (CFC 1043) and `BNpcName.csv` (14237), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Conflicts and checks left

- Icy Veins is the only current normal-mode practitioner guide found. BossMod corroborates geometry but is not an independent account of player-visible animations. Keep the guide sparse rather than extrapolating unsupported patterns.
- A live test should confirm that bridge cast action 43869 fires reliably at `Forged Fury` for phase
  tracking, Mega Potion availability/count, and the post-Forged Fury Chainblade Blow repetition in
  the shipped normal duty.
