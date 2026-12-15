# The Final Steps of Faith

## Stable identity and tracking

- CFC 169 — The Final Steps of Faith; territory 559; normal level 60 trial; minimum item level 205; duty banner 112160.
- The guide uses `single-boss` tracking. Nidhogg is the sole targetable encounter signal: local `BNpcName` row 3458, with `Nidhogg` as the defensive name fallback.
- No Duty Information objective index, phase trigger, or secondary target identity is published. The four combat phases are documented by practitioner sources, but there is no stable, verified live target/cast signal to advance a guide phase. Completion remains dependent on the bridge duty-complete event.

## Prioritized, published reactions

| Claim and player-visible tell                                                                       | Action / consequence                                                                                                                                | Evidence                   | Confidence |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ---------- |
| In Nidhogg's final form, a giant yellow stack marker identifies the target of multi-hit `Akh Morn`. | Stack on that player until all hits finish; missed or broken sharing can become lethal and later hits can choose random players if the target dies. | Console Games Wiki; Thonky | High       |
| Nidhogg leaves and the Shadow Dragon, Shadow Falak, and Shadow Brobinyak appear.                    | Kill all adds before the transition resolves or the party wipes. Tanks take the two side adds; avoid the untankable dragon's arm-swipe.             | Console Games Wiki; Thonky | High       |
| Nidhogg rises at an arena edge after `Horrid Roar` circles appear.                                  | Spread from the circles, then leave his flight path for `Cauterize`.                                                                                | Console Games Wiki; Thonky | High       |
| `Hot Wing` is cast; `Hot Tail` immediately follows later in the fight.                              | Use the head-to-tail safe line for Wing, then leave it for Tail.                                                                                    | Console Games Wiki; Thonky | High       |
| `High Jump` circles and a proximity marker appear in humanoid form.                                 | Put puddles at the edge, leave them, then move away from Super Jump while dodging lines.                                                            | Console Games Wiki; Thonky | Medium     |

## Cast-bar audit

- Published cast-bar treatment: `Hot Wing` only. Both current practitioner sources name it as the player-recognizable event, Thonky explicitly calls it a cast, and the local Action sheet has multiple timed `Hot Wing` records. `Hot Tail` is recorded as its sequential follow-up, not an alternate cue.
- `Akh Morn` deliberately has no cast-bar treatment: the giant yellow stack marker, rather than a named cast, is the reaction cue in both sources.
- `Cauterize` deliberately has no cast-bar treatment: the actionable cue is Nidhogg's visible position and flight path, while the available sources do not establish a player-readable cast bar for this exact duty.
- The action sheet has many same-named actions across duties; no CFC 169-specific action IDs were established. No `castActionIds` were published.

## Conflicts and excluded material

- Practitioner sources disagree on the exact add-phase health threshold (about 75% versus other historical descriptions). The guide avoids a threshold and keys off the visible add spawn.
- No arena visual: north, player entry, and every hazard's coordinate frame are not verified.
- Scarlet Whisper, Deafening Bellow, Drachenlance, Ala Morn, and ordinary Geirskogul dodges are omitted: they are either routine damage/facing advice or support the included, higher-consequence cards without changing the primary action surface.

## Still to check in the game

- Confirm that `BNpcName` 3458 is reported throughout all boss forms and that target tracking advances once from Prep.
- Confirm whether Duty Information supplies any objective rows; do not add an index without observing its zero-based order.
- Confirm current cast-bar presentation for `Hot Wing`, and whether any CFC 169 action IDs can be identified from live casts.
- Confirm the current add kill timing at minimum item level and the final-phase Akh Morn hit count.

## Sources

- Local CFC, `BNpcName`, and `Action` sheets from `.repos/ffxiv-datamining` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; retrieved 2026-08-09.
- [Console Games Wiki — The Final Steps of Faith](https://ffxiv.consolegameswiki.com/wiki/The_Final_Steps_of_Faith), oldid 1439296 (page last edited 2026-07-01); retrieved 2026-08-09.
- [Thonky — The Final Steps of Faith trial guide](https://www.thonky.com/final-fantasy-xiv/duties/the-final-steps-of-faith); retrieved 2026-08-09.
- [Square Enix — The Final Steps of Faith Preview](https://na.finalfantasyxiv.com/lodestone/topics/detail/d93705a1379fc2d026c32942fdb35e693f6d7eaa); retrieved 2026-08-09.
