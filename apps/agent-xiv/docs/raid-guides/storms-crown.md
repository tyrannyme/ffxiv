# Storm's Crown

## Stable identity

- **Duty:** Storm's Crown — CFC 870; territory 1071; Endwalker trial; Normal; level 90; item level 585; banner image 112482.
- **Encounter:** Barbariccia. The authoring packet found no CFC-specific BNpcName mapping and no
  objective rows. The guide therefore uses a defensive target-name trigger only (`Barbariccia`), no
  `bossNameId`, and no `objectiveIndex`.
- **Tracking:** `single-boss`. The player-facing phases change mechanics but do not establish a stable, verified phase trigger.
- **Difficulty boundary:** All claims are for the Normal trial, not CFC 871, _Storm's Crown (Extreme)_.

## Prioritized claims

| Card                            | Observable cue                                                                            | Player action                                                          | Consequence                                                                      | Evidence                           | Confidence |
| ------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------- | ---------- |
| Savage Barbery → Hair Raid      | Rotating sword circle = donut; flashing semicircle = line; sword flies to a cardinal edge | Dodge the first shape, then stand beside the thrown sword for the cone | The follow-up cone cleaves the room                                              | CGWiki, Icy Veins, Pro Game Guides | High       |
| Void Aero III                   | Named cast                                                                                | Both tanks share and mitigate; party clear                             | Small-radius shared tankbuster                                                   | CGWiki, Icy Veins, Pro Game Guides | High       |
| Teasing Tangles → Secret Breeze | Hair tethers pull players into circles, then overlapping cones                            | Stay in circle; move into first safe cone                              | Leaving applies a DoT/pulls players back; slowed movement makes the cones costly | CGWiki, Icy Veins, Pro Game Guides | High       |
| Boulder Break                   | Named cast in wind phase                                                                  | Tanks separate and mitigate                                            | Large AoE tankbusters punish overlap                                             | CGWiki, Icy Veins, Pro Game Guides | High       |
| Touchdown while Tangled         | Knockback marker while tethered                                                           | Use the inward side of the circle / knockback immunity                 | Wind wall applies damaging Windburn                                              | CGWiki, Icy Veins, Pro Game Guides | High       |

## Cast audit

Every reaction-relevant card has a player-visible cast cue backed by the cited Normal-mode guides.
The guide uses exact English cast names in `castBar`, but intentionally omits `castActionIds`: the
authoring packet has no reliable normal-mode action mapping for CFC 870, and an Action row alone
would not prove cast-bar presentation.

| Cast                            | Card                            | Evidence                           |
| ------------------------------- | ------------------------------- | ---------------------------------- |
| Savage Barbery → Hair Raid      | `savage-barbery-hair-raid`      | CGWiki, Icy Veins, Pro Game Guides |
| Void Aero III                   | `void-aero-iii-tanks-share`     | CGWiki, Icy Veins, Pro Game Guides |
| Teasing Tangles → Secret Breeze | `teasing-tangles-secret-breeze` | CGWiki, Icy Veins, Pro Game Guides |
| Boulder Break                   | `boulder-break-tanks-separate`  | CGWiki, Icy Veins, Pro Game Guides |
| Touchdown                       | `touchdown-stay-off-border`     | CGWiki, Icy Veins, Pro Game Guides |

## Geometry and conflicts

No arena visual is published. The safe side for Hair Raid is described relative to the thrown sword, not an assumed north; Touchdown likewise uses the inward side of the tether circle. This avoids unsupported arena orientation.

- Icy Veins calls the initial Hair Raid safe locations the sword wall's left and right, while CGWiki states the safe zone is behind Barbariccia; these are compatible in the normal positioning sequence. The guide uses the more directly actionable sword-relative instruction.
- Pro Game Guides describes the phase-two knockback sequence as “Tornado Charge,” whereas CGWiki and Icy Veins identify the relevant named action as `Touchdown`. The card follows the latter two sources and retains the visual cue rather than relying on the disputed label.

## Sources

- [Storm's Crown — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Storm%27s_Crown), retrieved 2026-08-09 (Normal duty identity and mechanic descriptions).
- [Storm's Crown Trial Guide — Icy Veins](https://www.icy-veins.com/ffxiv/storms-crown-trial-guide), Lyra, 2022-08-24 (Normal-mode phase strategy and cast sequence).
- [Storm's Crown Normal guide — Pro Game Guides](https://progameguides.com/final-fantasy/final-fantasy-xiv-storms-crown-normal-guide/), Michael Hassall, 2022-11-29 (independent Normal-mode sequence corroboration).
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` (CFC 870 identity; packet generated 2026-08-09).

## Still to check in the game

- Confirm the live target's exact `BNpcName` row ID for the Normal territory; do not borrow either duplicate `Barbariccia` row without a runtime mapping.
- Confirm whether Duty Information exposes an objective row and index for the one-boss trial.
- Verify the target-name fallback against a live pull and that single-boss tracking clears exactly once on completion.
- Confirm cast-bar visibility and action IDs in live Normal mode before adding `castActionIds` or a phase trigger.
