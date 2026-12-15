# Eden's Verse: Refulgence

Research date: 2026-08-09. Scope: normal mode only (E8N, CFC 728), not Eden's Verse: Refulgence (Savage).

## Stable identity

- Content Finder Condition: `728` (`Eden's Verse: Refulgence`)
- Territory: `905`; normal raid; level 80; minimum item level 455; banner image `112391`
- Encounter: Shiva. The local `BNpcName` sheet has two defensively tracked Shiva rows: `2994` and `9353`.
- Tracking: `single-boss`. The transition/add phase does not establish a new targetable boss, and the packet has no verified Duty Information objective indexes.

Identity was checked against the CFC 728 packet and `xivapi/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Evidence matrix

| Claim                                                                                            | Player-visible tell                                | Action                                                             | Consequence                                                           | Evidence                                                 | Confidence |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- | -------------------------------------------------------- | ---------- |
| Ice-form Redress is a gaze that stuns; later form changes add Thin Ice.                          | `Redress` cast while Shiva is in ice form.         | Look away, then pre-position for any slide.                        | Stun or an uncontrolled slide can cause a follow-up hit or fall.      | Console Games Wiki, Prima Games, Action data             | High       |
| Biting Frost hits Shiva's front/flanks; Driving Frost hits behind her, while Thin Ice is active. | Thin Ice plus one of the Frost attacks.            | Slide behind Biting; slide front/side for Driving.                 | The cone hits and the arena edge is lethal.                           | Console Games Wiki, Prima Games, Twinfinite, Action data | High       |
| Frigid Stone/Water combines ice circles, proximity marks, and personal AoEs.                     | Four ice circles and the two marker types.         | Put proximity marks outside and spread circles through the center. | Overlapping markers or standing in the circles damages the party.     | Console Games Wiki, Prima Games                          | High       |
| Mirrors copy Shiva's next form attack after a delay.                                             | Mirrors spawn before a Frost or Kick.              | Resolve Shiva's attack, then resolve its mirror copy.              | The delayed duplicate catches players who stop after the first dodge. | Console Games Wiki, Prima Games, Twinfinite, Action data | High       |
| The split-platform add phase is a Flood of Light fail condition.                                 | Aether adds move to or tether the central crystal. | Kill movers and take tethers.                                      | Reaching a full Flood of Light gauge wipes the raid.                  | Console Games Wiki, Twinfinite                           | High       |
| Path of Light uses four, then two, then one tower while orange targets receive cones.            | Successive towers and orange target markers.       | Fill each tower while marked players stay clear.                   | An unfilled tower or cone clipping stackers damages the party.        | Console Games Wiki                                       | High       |
| Endless Ice Age is the final Ice Veil DPS check.                                                 | Ryne is frozen and `Endless Ice Age` starts.       | Destroy Ice Veil before the cast ends.                             | The cast wipes the raid.                                              | Console Games Wiki, Prima Games, Action data             | High       |

## Cast audit

- Published: `Redress`. Console Games Wiki explicitly describes it as a casted, visible reaction and Prima Games independently instructs players to look away for it. Local Action rows `20302` and `20303` record the exact English name. No action IDs are published in the guide because the packet did not map one uniquely to normal-mode Shiva.
- Not published as cast bars: Frost attacks, kicks, mirrors, add phase, Path of Light, and Endless Ice Age. Their safest primary reaction surfaces are the form, floor/target markers, spawned actors, or the final object; the present research does not establish that a cast-bar-first surface is better for normal-mode play.

## Editorial decisions and conflicts

- Redress is the lead because the delayed gaze and Thin Ice setup are both visible, recurring, and costly when missed.
- Mirror advice deliberately avoids a positional diagram. Sources agree on the copied attack but the exact safe location varies with form, mirror count, and active attack; arena orientation and geometry were not independently verified.
- The add card says only to kill movers and take tethers. It does not prescribe add order, grouping, or tether positioning because the consulted normal-mode sources do not give one consistent, necessary pattern.
- No visual or objective indexes are published.

## Sources

- [Eden's Verse: Refulgence — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Refulgence)
- [Eden's Verse: Refulgence guide — Prima Games](https://primagames.com/gaming/final-fantasy-xiv-eden-verse-refulgence-guide)
- [E8 raid guide — Twinfinite](https://twinfinite.net/guides/ffxiv-edens-verse-refulgence-e8-raid-guide/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm which Shiva `BNpcName` appears in a current normal-mode run and that accepting both rows advances the guide exactly once.
- Confirm the exact visible normal-mode `Redress` cast text and whether either local Action row `20302`/`20303` can safely be bound to it.
- Confirm Path of Light's required player counts and whether the orange-cone marker order has changed.
- Confirm add/tether damage timing and whether the generic tether wording is sufficient for a synced party.
- Confirm duty completion advances correctly without an objective-index trigger.
