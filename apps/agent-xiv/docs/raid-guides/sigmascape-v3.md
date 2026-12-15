# Sigmascape V3.0

## Stable identity

| Field                | Value                       | Local evidence                                                     |
| -------------------- | --------------------------- | ------------------------------------------------------------------ |
| Duty                 | Sigmascape V3.0             | `ContentFinderCondition` row `288`                                 |
| Difficulty / type    | Normal / raid               | Same CFC row                                                       |
| Level / minimum iLvl | 70 / 325                    | Same CFC row                                                       |
| Territory            | `750`                       | Same CFC row                                                       |
| Boss                 | Guardian, `BNpcName` `7107` | `BNpcName.csv`                                                     |
| Tracking             | `single-boss`               | One verified Guardian objective; no phase actor identity is needed |

This is **Sigmascape V3.0 / O7N**, against Guardian. It is not Deltascape V3.0 / Halicarnassus and
not Sigmascape V3.0 (Savage).

## Prioritized claims

| Claim                                        | Player-visible cue                                                   | Reaction                                        | Consequence                                                               | Evidence                                            | Confidence |
| -------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- | ---------- |
| Loaded program controls the next mechanic    | Current and next-program screens at north; `Load` then `Run Program` | Identify the image before resolving the program | Treating an add program as generic damage causes avoidable mechanics/adds | Pocket Guide, Square Enix forum, SEAGM, Action data | High       |
| Bombs must be defused by their lit wire      | `Bomb Deployment`; red/blue wires light                              | Stand on the matching wire side                 | Bomb detonation                                                           | SEAGM, ConsoleGamesWiki, Action data                | High       |
| Bibliotaph circles prevent adds              | Bibliotaph image, green edge circles, `Demon Simulation`             | Split through and fill the circles              | Unfilled circles produce adds                                             | SEAGM, ConsoleGamesWiki, Action data                | High       |
| Dadaluma's Shockwave must not reach the wall | Dadaluma program; `Shockwave` cast                                   | Leave space behind the party                    | Arena barrier damages and paralyzes                                       | Pocket Guide, SEAGM, Action data                    | High       |

The lead is the monitor rule because it changes the response to every program and is the most
ambiguous reaction source for an unfamiliar normal-mode group. Bombs are the next most compact,
high-consequence universal response. Routine `Diffractive Plasma`, `Magitek Ray`, and `Arm and
Hammer` are omitted as self-explanatory normal-mode damage/telegraphs.

## Local action and cast audit

Current English `Action.csv` verifies these IDs and positive cast durations: `Load` `10076`, `Run
Program` `10095`, `Demon Simulation` `10066`, `Bomb Deployment` `10082`, and `Shockwave` `10086`.
Practitioner sources describe each cast as a recognizable reaction cue, so each corresponding card has
cast-bar treatment. `Load` uses `Run Program` as a sequential follow-up, not an alternate name.

No arena visual is published. The sources establish monitor placement and program behavior but do not
provide a sufficiently verified shared north/entry coordinate frame for the bombs, knockback, or
circle routes.

## Sources and conflicts

- [FFXIV Pocket Guide — Omega: Sigmascape V3.0 (Normal)](https://ffxiv.guide/sb/o7) identifies the
  monitor program system and barrier penalty.
- [Gamer Escape — Sigmascape V3.0](https://ffxiv.gamerescape.com/wiki/Sigmascape_V3.0) corroborates
  normal-mode identity, party requirements, objective, and enemy list.
- [ConsoleGamesWiki — Sigmascape V3.0](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V3.0)
  corroborates Bomb Deployment's color-wire resolution.
- [SEAGM normal text guide](https://news.seagm.com/ffxiv-sigmascape-v3-0-normal-text-guide/) provides
  practical program, bomb, circle, and knockback actions.
- [Square Enix forum quick tips](https://forum.square-enix.com/ffxiv/threads/357801) independently
  corroborates the current/next monitor reading rule.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` establishes CFC,
  BNpcName, and Action identities.

Savage guides describe additional permutations and should not be treated as normal-mode evidence.

## Still to check in the game

- Confirm the bridge observes Guardian as `BNpcName` `7107` in territory `750` and transitions from
  prep exactly once.
- Confirm the game client's English cast labels match the current `Action` rows in a live run.
- Confirm whether the Duty Information list exposes the single Guardian objective before assigning an
  `objectiveIndex`.
- Verify party behavior during all four loaded programs; this sparse pass covers only the most
  costly, independently corroborated instructions.
