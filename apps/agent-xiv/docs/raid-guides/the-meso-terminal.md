# The Meso Terminal

## Stable identity

- CFC 1028: **The Meso Terminal** — normal level 100 dungeon, iLvl 720, territory 1292; its CFC image is 112611.
- Tracking mode: `sequence`. Objective indexes are deliberately omitted: the authoring packet cannot
  verify the live Duty Information row order.
- Target identities: Chirurgeon General `BNpcName` 13970; Bloody Headsman `BNpcName` 14047; Immortal Remains `BNpcName` 13974. The AutoDuty route's plain “Headsman” label has no matching BNpcName row, so it is not used as an ID.
- Route: Chirurgeon General → Hooded Headsmen → Immortal Remains.

## Prioritized evidence matrix

| Encounter          | Visible tell                                                        | Action                                                | Consequence                           | Evidence                                             | Confidence |
| ------------------ | ------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------- | ---------------------------------------------------- | ---------- |
| Lower circuits     | Preserved Medics place Alexandrian Gravity circles                  | Leave every circle                                    | Each hit deals 50% max HP             | Icy Veins; Console Games Wiki                        | High       |
| Chirurgeon General | Sensory Deprivation blurs timers and adds a false knockback         | Remember the original knockback and circle safe spots | Wrong resolution order / arena damage | Icy Veins; Console Games Wiki; BossMod               | High       |
| Chirurgeon General | Long tank-target cast                                               | Mitigate Concentrated Dose and cleanse poison         | Heavy tank hit plus 15-second poison  | Icy Veins; Console Games Wiki; BossMod               | High       |
| Hooded Headsmen    | Blades and spiked balls appear during Serial Torture                | Follow blades → spikes → open half                    | Consecutive personal-cell AoEs        | Icy Veins; Console Games Wiki; Gamer Escape; BossMod | High       |
| Hooded Headsmen    | Tank / healer Headsman long casts                                   | Interrupt Will Breaker; Esuna Death Penalty           | Physical Vulnerability Up / Doom      | Icy Veins; Console Games Wiki; Gamer Escape; BossMod | High       |
| Immortal Remains   | Memories spawn as edge-tethered, clumped, single, or running groups | Read the spawn pattern before moving                  | Combined arena patterns and falls     | Icy Veins; Console Games Wiki; MmoGah; BossMod       | High       |
| Immortal Remains   | One arm pulls back as the boss gathers energy                       | Move opposite the raised arm                          | Half-room hit; no cast bar            | Icy Veins; Console Games Wiki; MmoGah; BossMod       | High       |
| Immortal Remains   | Line-stack marker                                                   | Stack, with tanks in front                            | Shared line hit                       | Icy Veins; MmoGah; BossMod                           | High       |

## Cast audit

- `Sensory Deprivation` (43797, 3.0s), `Concentrated Dose` (43799, 5.0s), `Serial Torture` (43597, 3.0s), `Will Breaker` (44856, 7.0s), `Death Penalty` (43588, 5.0s), and `Memory of the Storm` (43821, 4.0s) have positive local Action-sheet casts. Practitioner evidence identifies each chosen primary cast as a useful recognition cue.
- `Turmoil` is intentionally plain text: its arm tell is the reaction cue and BossMod identifies its actions as uncast.
- `Memento` is intentionally plain text: the actionable cue is the subsequent memory spawn pattern, not its cast.
- No arena visual is included. The evidence does not establish a player-facing north/entry orientation for every relevant pattern.

## Conflicts and checks left

- Practitioner sources agree on the chosen reactions. Their wording differs on the exact later order of mixed final-boss patterns; the guide therefore tells players to solve the current visible spawn pattern instead of prescribing an unverified static sequence.

## Sources

1. [Icy Veins — The Meso Terminal Full Dungeon Guide](https://www.icy-veins.com/ffxiv/the-meso-terminal-full-dungeon-guide), retrieved 2026-08-09.
2. [Console Games Wiki — The Meso Terminal](https://ffxiv.consolegameswiki.com/wiki/The_Meso_Terminal), retrieved 2026-08-09.
3. [Gamer Escape — FFXIV: Dawntrail Guide: The Meso Terminal](https://gamerescape.com/2025/08/09/ffxiv-dawntrail-guide-the-meso-terminal/), retrieved 2026-08-09.
4. [MmoGah — The Meso Terminal mechanics guide](https://www.mmogah.com/es/news/ffxiv/ffxiv-73-dawntrail-the-meso-terminal-dungeon-mechanics-strategy-guide), retrieved 2026-08-09.
5. Local BossMod modules at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; local generated packet and FFXIV datamining revisions recorded in the guide provenance.
