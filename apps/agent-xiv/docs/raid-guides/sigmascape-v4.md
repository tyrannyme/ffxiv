# Sigmascape V4.0

## Stable identity

- CFC 289: **Sigmascape V4.0**; normal raid, level 70, minimum item level 325, territory 751, banner
  image 112271. Source: local `ContentFinderCondition` / `TerritoryType` data, revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The only encounter target is **Kefka**, `BNpcName` 7131. This is a `single-boss` guide. No Duty Information objective index, phase trigger, or arena visual is asserted.
- This note and guide cover O8N only—not Sigmascape V4.0 (Savage) or Dancing Mad (Ultimate).

## Prioritized claims

| Priority  | Recognizable tell                                                               | Player action                                                                                                                            | Evidence                                                                                                                                                                                                                                                                                          | Confidence |
| --------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Lead      | Blizzard Blitz or Thrumming Thunder telegraph plus matching `???` floating orbs | Stand **in** the marked telegraph; with solid purple marks, dodge normally.                                                              | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V4.0), [Square Enix forum](https://forum.square-enix.com/ffxiv/threads/357801-Dancing-Mad-Some-Quick-Tips-For-Sigmascape-Normal-%28SPOILERS%29), [SEAGM](https://news.seagm.com/ffxiv-sigmascape-v4-0-normal-text-guide/) | High       |
| Support   | `Graven Image` / statue tell                                                    | Bottom: move toward the blue orb for knockback; middle: take the half without the orb; top: purple eye away, yellow `???` eye toward it. | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V4.0), [SEAGM](https://news.seagm.com/ffxiv-sigmascape-v4-0-normal-text-guide/), [Square Enix forum](https://forum.square-enix.com/ffxiv/threads/357801-Dancing-Mad-Some-Quick-Tips-For-Sigmascape-Normal-%28SPOILERS%29) | High       |
| Support   | `Timely Teleport` destination circle                                            | Start behind the destination; after Kefka appears, move inward only if he casts Aero Assault.                                            | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V4.0), [SEAGM](https://news.seagm.com/ffxiv-sigmascape-v4-0-normal-text-guide/), [Square Enix forum](https://forum.square-enix.com/ffxiv/threads/357801-Dancing-Mad-Some-Quick-Tips-For-Sigmascape-Normal-%28SPOILERS%29) | High       |
| Reference | `Hyperdrive` cast                                                               | Primary-target tank mitigates.                                                                                                           | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V4.0), [SEAGM](https://news.seagm.com/ffxiv-sigmascape-v4-0-normal-text-guide/)                                                                                                                                           | Medium     |

`Flagrant Fire` spread and stack variations are evidenced but omitted from the guide: their orange/head markers are self-explanatory relative to the deceptive telegraph and platform-fall risks.

## Cast audit

Local Action data (revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`) confirms visible 5.0-second casts for the selected normal-mode cue actions: `Blizzard Blitz` 10435, `Thrumming Thunder` 10442, `Timely Teleport` 10451, `Aero Assault` 10454, `Graven Image` 10455, and `Hyperdrive` 10472. Practitioner sources above establish that the primary named casts are useful reaction cues; `Aero Assault` is sequential follow-up cast metadata.

## Conflicts and checks left

- Sources agree on the `???` reversal, statue responses, and teleport branches. They differ only in incidental positioning wording; the guide uses the shared “behind destination, then inward for knockback” response.
- Validate live that `Hyperdrive` 10472 is the exact cast emitted by O8N (its purpose is corroborated but it is lower-priority than the other cards).
- Validate target observation for `BNpcName` 7131, completion event behavior, and whether Duty Information exposes a usable objective row.
- Do not add an arena visual until a live test or video confirms screen orientation and the
  statue/orb coordinate frame.
