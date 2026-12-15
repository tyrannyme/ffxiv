# Containment Bay S1T7

## Stable identity

- CFC 134: **Containment Bay S1T7**; territory 517; normal trial; level 60; item level 190; CFC banner image 112126.
- The exact English `BNpcName` row for Sephirot is 4776. The authoring packet has no normal-mode
  BossMod module or parsed action rows, so no action IDs are published.
- Tracking is `single-boss`: Sephirot (name and ID 4776) is the verified entry target. The same target name cannot safely distinguish the visual phase change, and Duty Information objective indexes were not verified.

## Prioritized claims

| Priority  | Recognizable cue                          | Action                                                                                      | Evidence                         | Confidence |
| --------- | ----------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------- | ---------- |
| Lead      | Storm of Words appears                    | Kill it before Revelation completes; use its marked air current for the following arm sweep | ConsoleGamesWiki; Eorzean Tavern | High       |
| Support   | Four-arrow marker                         | Stack on its target                                                                         | ConsoleGamesWiki; Eorzean Tavern | High       |
| Support   | Small green markers                       | Spread them apart                                                                           | ConsoleGamesWiki; Eorzean Tavern | High       |
| Support   | Sephirot raises both arms toward a player | Move behind him                                                                             | ConsoleGamesWiki; Eorzean Tavern | High       |
| Support   | Binah and Cochma appear                   | Kill Binah, then Cochma                                                                     | ConsoleGamesWiki; Eorzean Tavern | High       |
| Support   | Blue circles / fist strikes               | Stand beside them, on the center side                                                       | ConsoleGamesWiki; Eorzean Tavern | High       |
| Reference | Two red pillars                           | Put one player in each                                                                      | ConsoleGamesWiki; Eorzean Tavern | High       |

## Cast audit and conflicts

- No card receives `castBar`. Both practitioner sources describe normal Sephirot as relying on animation/marker cues with minimal or no useful cast bars; ConsoleGamesWiki explicitly says the duty has no casting bars or ground indicators. The only named lethal cast, Revelation, is not presented as a generic player-reaction cast-bar aid; the earlier visible and actionable cue is Storm of Words spawning, so the guide keys that card to the add.
- No arena visual: the sources establish center-side positioning for Pillar of Mercy but do not establish a stable north or coordinate frame.
- The local BossMod Sephirot module is for Unreal (GroupID 875), not this normal CFC. It was not used to infer normal action IDs or mechanics.

## Sources

1. Square Enix, [Eorzea Database: Containment Bay S1T7](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/08c9d224d28/) (Patch 7.55; retrieved 2026-08-09) — duty identity and requirements.
2. ConsoleGamesWiki, [Containment Bay S1T7](https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_S1T7) (oldid 1435698; retrieved 2026-08-09) — normal-mode mechanic tells and responses.
3. Eorzean Tavern, [Containment Bay S1T7 Guide — Sephirot Trial Mechanics](https://eorzeantavern.com/containment-bay-s1t7/) (retrieved 2026-08-09) — independent normal-mode mechanic corroboration.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, territory, banner, and BNpcName identity.

## Still to check in the game

- Confirm target observation produces Sephirot `BNpcName` 4776 in both visible forms.
- Confirm no Duty Information objectives are present during the trial.
- Confirm the single-boss entry transition and completion event in Agent Bridge.
