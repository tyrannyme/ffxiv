# The Great Hunt (Extreme)

Retrieved 2026-08-09. This guide is scoped exclusively to CFC 475,
**The Great Hunt (Extreme)**—not CFC 474, the normal-mode eight-player trial.

## Identity and tracking

- The local duty packet verifies CFC 475, territory 762, trial/extreme, level 70, item level 350,
  and CFC banner image 112290. It is a four-player light-party trial; normal mode is CFC 474,
  territory 761, item level 320, and an eight-player full-party duty.
- Rathalos is `BNpcName` 7221. BossMod's `Ex5Rathalos` module maps CFC 475 to that name ID; its OID
  `0x212F` and the Wyvern's Tail OID are deliberately not used as tracking IDs.
- Tracking is `single-boss`: target Rathalos (`BNpcName` 7221) to enter the encounter. The three
  combat phases do not expose verified separate target identities or reliable cast transitions, so
  no phase watcher or Duty Information objective index is asserted.

## Prioritized evidence matrix

| Priority | Tell                                         | Reaction                                                                      | Consequence                                                                                               | Evidence                                              | Confidence |
| -------- | -------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------- |
| Lead     | Rathalos turns, raises his tail, or rears up | Watch facing; use the left flank at close range and leave charge / cone paths | Random targeting, tail sweeps, charges, and short cones can chain damage, stun, and knockback into a cart | Official blog; ConsoleGamesWiki; HungryChad; BossMod  | High       |
| Support  | A player carts                               | Avoid the third KO; use immediate respawn rather than waiting for a raise     | Three total KOs reset this four-player Extreme duty                                                       | ConsoleGamesWiki; HungryChad                          | High       |
| Support  | Garula enters and Rathalos becomes mountable | Complete the mount, kill Garula, then use its corpse for cover                | A failed mount/add check or uncovered King of the Skies wipes                                             | ConsoleGamesWiki; HungryChad; Eorzean Tavern; BossMod | High       |
| Support  | Arena burns and Rathalos flies               | Use limited Mega Potions instead of expecting healing                         | Scalebound reduces normal healing received to zero                                                        | Official blog; ConsoleGamesWiki; HungryChad           | High       |
| Support  | Down Counter fills                           | Burst the exposed tail while Rathalos is down                                 | GCDs, not oGCDs, create the vulnerable window; tail break chunks HP but ends it                           | ConsoleGamesWiki; HungryChad; Eorzean Tavern; BossMod | High       |
| Support  | Flying-phase stack marker                    | Stack three Fireballs, move out of each puddle, recover with a Mega Potion    | Shared impacts and persistent Burns compound while ordinary healing is disabled                           | ConsoleGamesWiki; HungryChad; Eorzean Tavern; BossMod | High       |

## Cast audit

| Card                       | Exact action / source                                                                                                                         | Cast-bar treatment                                                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Rathalos's wind-ups        | Mangle AID 10323 is a 2.5-second cast; Rush AID 10326 is a 2.0-second cast; flying Mangle AID 10339 is 0.7 seconds                            | No `castBar`: player-facing reaction evidence is the animation and facing, while Tail Swing and Sweeping Flames are uncast. This card intentionally does not suggest watching a bar. |
| Fireball trio              | Fireball AID 10335 is a 5.0-second cast; repeat Fireball AID 11530 is a 3.0-second cast. BossMod identifies both as the stack-target actions. | `castBar` included as **Fireball**. The exact cast is timed, models the stack sequence, and practitioner sources corroborate the stack marker and three-hit follow-up.               |
| Garula → King of the Skies | King of the Skies and mount transition are uncast in local Action/BossMod data.                                                               | No `castBar`; mountability, Garula's corpse, and Rathalos leaving are the reaction cues.                                                                                             |
| Scalebound / Down Counter  | Phase and gauge transitions, not a selected cast.                                                                                             | No `castBar`; visual state is the reaction cue.                                                                                                                                      |

## Conflicts and checks left

- Sources agree that extreme differs materially from normal: four players, a three-cart reset,
  non-healing Scalebound in the flying phase, and a shared three-Fireball sequence. The guide does
  not import normal mode's marked-player Fireball advice into that final-phase card.
- The exact clockwise/counterclockwise facing language is constrained to the documented grounded
  tail sequence. No diagram is published: source material does not establish the required
  north/entry coordinate frame for a durable arena visual.
- A live test should confirm Agent Bridge reports `BNpcName` 7221 through each targetable Rathalos
  state, that no tail target replaces it, and that there are no useful Duty Information objectives.
- A live test should verify the English Fireball cast bar appears for both AID 10335 and 11530,
  whether the party's current synced damage makes the tail-break timing nuance worth a future
  reference card, and the current duty-action text for Mega Potions.

## Sources

- [Square Enix: The Great Hunt is On](https://na.finalfantasyxiv.com/blog/002441.html)
- [ConsoleGamesWiki: The Great Hunt (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Great_Hunt_(Extreme)>)
- [HungryChad: Rathalos (Extreme) Guide](https://www.hungrychad.com/2020/01/final-fantasy-xiv-rathalos-extreme-guide.html)
- [Eorzean Tavern: The Great Hunt (Extreme)](https://eorzeantavern.com/great-hunt-extreme/)
- [BossMod Ex5Rathalos](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Extreme/Ex5Rathalos.cs)
- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining)
