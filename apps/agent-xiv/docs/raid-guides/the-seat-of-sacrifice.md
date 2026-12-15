# The Seat of Sacrifice

## Stable identity

- CFC `738`: **The Seat of Sacrifice**; territory `922`; normal level-80 trial; item level `465`; duty banner `112402`.
- Encounter target: **Warrior of Light**, `BNpcName` `9462`. This is the local `BNpcName` identity, not an OID or BNpcBase ID.
- Tracking: `single-boss`. The packet has no Duty Information objective evidence; the guide tracks the verified target only.

## Prioritized claims

| Claim / visible cue                                                                       | Player action                                                 | Evidence                        | Confidence |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------- | ---------- |
| Terror Unleashed leaves the party at 1 HP with True Walking Dead                          | Heal every player to full before the timer ends               | ConsoleGamesWiki, Thonky, Prima | High       |
| Pause/play countdowns identify Fire/Blizzard                                              | Fire: stop actions and movement; Blizzard: keep moving        | ConsoleGamesWiki, Thonky, Prima | High       |
| Ascendance starts the Active Time Maneuver                                                | Keep the Will gauge above zero; one failure wipes             | ConsoleGamesWiki, Thonky, Prima | High       |
| Ultimate Crossover follows four filled boss Limit Break gauges                            | Tank uses Limit Break 3                                       | ConsoleGamesWiki, Thonky, Prima | High       |
| Specter of Light: Twincast produces four meteor towers                                    | Soak each with two players                                    | Thonky, Prima, HungryChad       | High       |
| One, two, and three boss Limit Break gauges resolve Radiant Braver, Desperado, and Meteor | Spread cones; split the line stacks; send marked meteors away | Thonky, Prima, HungryChad       | High       |

## Cast audit

No `castBar` is published. Local Action rows confirm ability names, but do not establish a useful visible cast-bar cue; practitioner evidence instead describes party markers, the Active Time Maneuver, boss Limit Break gauges, and arena objects as the reaction tells. No geometry visual is published because orientation was not verified.

## Sources

1. Local sheets in `.repos/ffxiv-datamining/csv/en/`: `ContentFinderCondition` CFC `738`, `BNpcName` `9462`, and relevant `Action` rows; revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. [ConsoleGamesWiki: The Seat of Sacrifice](https://ffxiv.consolegameswiki.com/wiki/The_Seat_of_Sacrifice), retrieved 2026-08-09.
3. [Thonky: The Seat of Sacrifice - Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-seat-of-sacrifice), retrieved 2026-08-09.
4. [Prima Games: The Seat of Sacrifice Guide](https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-the-seat-of-sacrifice-guide), retrieved 2026-08-09.
5. [HungryChad: The Seat of Sacrifice (Normal) Guide](https://www.hungrychad.com/2020/08/ffxiv-the-seat-of-sacrifice-normal-guide.html), retrieved 2026-08-09.

## Conflicts and checks left

- The evidence agrees on the published mechanics. Prima says two players per first Twincast tower; Thonky more cautiously says to follow each tower's displayed requirement. The guide preserves both: two each for this normal-mode sequence, with the on-screen indicator as the final authority.
- A live test is still needed for target acquisition, current cast-bar visibility, phase transition
  behavior, and post-checkpoint tracking. The authoring packet contains no encounter module, action
  mapping, or objective rows for CFC `738`.
