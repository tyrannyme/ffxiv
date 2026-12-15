# A Relic Reborn: the Hydra

Researched 2026-08-09 for the level 50 normal relic trial only. This is not
A Relic Reborn: the Chimera, a later Hydra enemy, or an unsynced encounter.

## Stable identity and tracking

- CFC 75: **A Relic Reborn: the Hydra**; trial, normal, level 50, minimum item
  level 52; territory 369; `ContentFinderCondition.Image` 112055.
- The local CFC packet maps the target Hydra to BNpcName 2161. BossMod has no
  CFC 75 module, so no OID or action identity is substituted.
- Use `single-boss`: enter on target Hydra / name ID 2161. No objective index:
  this one-boss duty does not need it and the packet cannot verify a live Duty
  Information row.

## Prioritized claims

| Priority | Visible tell                                        | Player action                                       | Evidence / confidence                                                                                                                                              |
| -------- | --------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Lead     | Hydra runs to arena center                          | Get inside its hitbox.                              | Console Games Wiki and a Lodestone community guide agree that Fear Itself heavily damages and fears players outside melee range. High.                             |
| Support  | A player is targeted by Ball of Ice or Ball of Fire | Place it at an edge, then avoid its patch.          | Both sources describe the targeted ice/fire ground hazards; keeping the center clear is a direct consequence of the Fear Itself response. High.                    |
| Support  | A Wyvern appears                                    | Kill it immediately.                                | Both sources say it can apply Bravery to Hydra if left alive. High.                                                                                                |
| Support  | Hydra faces the tanks                               | Two tanks share the frontal; all others stay clear. | Both sources describe the shared frontal (spelled Triumvirate/Trivarium) and rear Mean Thrash danger. The spelling conflict limits this card to medium confidence. |

## Cast audit and omissions

- The CFC packet found no Hydra action rows and no BossMod CFC module. No
  `castActionIds` or `castBar` is published: practitioner evidence confirms
  actions and consequences, but not a useful, player-readable cast-bar cue.
- No arena visual: sources establish the important center/edge relationship but
  not a reliable orientation, coordinate frame, or exact hazard layout.
- White Breath and Radiant Breath are omitted. Their front/medium-range advice is real but less
  immediate than the four traps above; a test in the game can determine whether the ranged
  positioning rule deserves a dedicated card.

## Conflict and checks left

- Console Games Wiki names the frontal **Triumvirate**; the Lodestone guide
  calls it **Trivarium**. The guide uses the current wiki's spelling and gives
  the same positional action regardless. Verify the live English action name.
- Verify live target detection advances once; Fear Itself's exact visual/cast
  sequence; Wyvern timing and Bravery behavior; and whether current item-level
  sync makes the tank-sharing setup materially necessary.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 75 --format md` (generated 2026-08-09); game data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (no matching module).
2. [A Relic Reborn: The Hydra — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn%3A_The_Hydra), oldid 1434835, retrieved 2026-08-09.
3. [Hydra Fight — Lodestone community forum](https://na.finalfantasyxiv.com/lodestone/freecompany/9234490298434869227/forum/95087/), retrieved 2026-08-09.
