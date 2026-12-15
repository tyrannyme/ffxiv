# The Great Hunt

## Stable identity

- Current game data: **The Great Hunt**, CFC 474; territory 761; normal trial; level 70; minimum item level 320; CFC banner image 112289.
- The live target identity is **Rathalos**, `BNpcName` 7221. BossMod's OID `0x2129` is deliberately not used as a tracking ID.
- Tracking is `single-boss`: there is no verified Duty Information objective row or separately targetable phase actor. Entry watches the Rathalos target name and BNpcName ID.

## Prioritized claims

| Claim                                                                            | Player-visible cue / action                                          | Evidence                                                                                               | Confidence |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------- |
| Normal healing is blocked in the flying phase; Mega Potion is the recovery tool. | Burning arena edge / flying Rathalos: drink before low HP is lethal. | Official collaboration blog; Console Games Wiki; local Status `Scalebound` and quest duty-action text. | High       |
| Rathalos ignores enmity and charges a faced player.                              | He turns and winds up: sidestep the charge path.                     | Official blog; Console Games Wiki; BossMod Rush rectangles.                                            | High       |
| Tail-up is the untelegraphed spin tell.                                          | Tail rises: leave the rear.                                          | Official blog; Console Games Wiki; BossMod Tail Swing cone.                                            | High       |
| Marked Fireball splashes and Burns nearby players.                               | Overhead marker: move away from party.                               | Console Games Wiki; BossMod Fireball target circle/puddle.                                             | High       |
| Flying GCDs build Down Counter, making a tail damage window.                     | Gauge fills / Rathalos falls: target the tail.                       | Console Games Wiki; BossMod tail target priority.                                                      | High       |

The lead is Scalebound/Mega Potion: it changes the normal FFXIV healing rule and becomes lethal if learned only after repeated damage.

## Cast and geometry audit

- `Rush` has 2.0 s and 1.5 s Action-sheet casts (10349 and 10360), but the actionable tell in practitioner sources is Rathalos's turn/wind-up; no `castBar` is published.
- `Mangle` has 2.5 s / 1.0 s casts (10346 / 10362) but did not clear the reaction-value threshold for this sparse normal guide.
- Fireball has a 5.0 s cast (10358), but its overhead marker—not the cast bar—is the player-facing cue. Tail Swing, Sweeping Flames, King of the Skies, and the visible phase event are uncast in local Action data.
- No arena visual: BossMod verifies a radius-20 circular arena centered at (100, 100), but local evidence does not establish player entry, north/boss-facing orientation, or a video-checked coordinate frame.

## Sources

- Square Enix, [The Great Hunt is On](https://na.finalfantasyxiv.com/blog/002441.html), retrieved 2026-08-09.
- Console Games Wiki, [The Great Hunt](https://ffxiv.consolegameswiki.com/wiki/The_Great_Hunt), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, `Status`, `Action`, and `quest/015/StmBdy991_01554`.
- Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `Modules/Stormblood/Trial/T05Rathalos.cs`.

## Still to check in the game

- Confirm the normal trial's rendered Duty Information objective list remains empty or otherwise lacks a stable encounter objective.
- Confirm bridge target reporting yields BNpcName 7221 throughout each Rathalos state and that no separate tail target should become a tracking phase.
- Confirm the after-clear interaction remains reachable before the duty closes and whether the normal version exposes a distinct tail-carve interaction.
