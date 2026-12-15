# The Binding Coil of Bahamut - Turn 5

Research date: 2026-08-09. Scope: an unreviewed, sparse guide for synced T5;
not a Party Finder strategy sheet.

## Stable identity

| Field                            | Evidence                                               | Value                                     |
| -------------------------------- | ------------------------------------------------------ | ----------------------------------------- |
| Content Finder Condition         | `pnpm guides:packet -- --cfc 97 --format md`           | 97 — The Binding Coil of Bahamut - Turn 5 |
| Territory                        | Same packet                                            | 245                                       |
| Type / difficulty / level / iLvl | Same packet                                            | raid / normal / 50 / 82                   |
| Banner image                     | Same packet                                            | 112047                                    |
| Encounter target                 | `BNpcName.csv`, packet                                 | Twintania — BNpcName 1482                 |
| Tracking                         | One boss; no verified Duty Information objective index | `phased-single-boss`, target ID 1482      |

The packet confirms action IDs from the local `Action` sheet. BossMod revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d` confirms the encounter module and
its action interpretation. It explicitly says the fight has independent timers and
can produce different overlaps; the guide therefore presents tells rather than a
fixed rotation.

## Prioritized synced claims

| Priority  | Claim / player-visible tell                                             | Reaction and consequence                                                                                              | Evidence / confidence                              |
| --------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Lead      | Twintania's 2-second **Twister** cast; action 1249                      | Keep moving apart through resolution. Stopping makes mines that are lethal and can throw players into the wall.       | Console Games Wiki, Eorzean Tavern, BossMod. High. |
| High      | Green Divebomb marker while Twintania is airborne; action 1247          | Move together between pre-agreed safe positions; a hit is heavy knockback and frequently wall death. Three-pass sets. | Console Games Wiki, Eorzean Tavern, BossMod. High. |
| High      | Twintania reappears after Divebomb adds; Aetheric Profusion action 1248 | Be in a Neurolink before the hit. Anyone outside dies instantly.                                                      | Console Games Wiki, Eorzean Tavern, BossMod. High. |
| High      | Dreadknight spawns in the center and stuns its target                   | Kill/stun it before contact; contact instantly kills its target. Twister can overlap.                                 | Console Games Wiki, Eorzean Tavern, BossMod. High. |
| High      | Purple Hatch marker plus chasing orb; action 1256                       | Absorb inside a Neurolink, normally through a planned tank assignment. Outside the puddle is usually fatal.           | Console Games Wiki, Eorzean Tavern, BossMod. High. |
| Important | Red Fireball triangle / blue Conflagration circle                       | Stack Fireball with the prepared group; put Conflagration under Twintania and break the dome.                         | Console Games Wiki, Eorzean Tavern, BossMod. High. |
| Important | **Death Sentence** cast; action 1458                                    | Tanks mitigate/swap and healers pre-plan Infirmity. It can be followed by Plummet.                                    | Console Games Wiki, BossMod. High.                 |

## Phase and tracking audit

Only the target identity is used to enter the encounter. No objective index is
published: the deterministic packet cannot establish it, and local sheets only
establish the single objective concept rather than a live index.

| Phase surface           | Tracking signal | Why included                                                                                                                   |
| ----------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Divebombs               | action 1247     | A timed Divebomb cast is confirmed by the local action sheet and BossMod; advice changes to movement around the marked player. |
| Twisters & Dreadknights | action 1249     | The confirmed 2.4-second Twister cast is a reaction-critical, materially distinct phase cue.                                   |

The `cast` tracking contract may not surface zero-cast actions. The guide
deliberately does **not** track Aetheric Profusion (1248) or Hatch (1256): both
are instant actions locally, and a guessed health threshold would be less stable
than leaving the final phase unlabeled.

## Cast-bar audit

| Card                                           |                              Action | Cast-bar decision                                                                              |
| ---------------------------------------------- | ----------------------------------: | ---------------------------------------------------------------------------------------------- |
| Twister                                        |               1249; 2.4s local cast | Included: current sources explicitly identify a 2-second cast as the reaction cue.             |
| Divebomb                                       |               1247; 1.0s local cast | Omitted: the green marker and planned movement, not the brief cast, are the useful player cue. |
| Death Sentence                                 |               1458; 2.0s local cast | Included: current source calls it casted and it is a valuable tank/healer cue.                 |
| Aetheric Profusion                             |                 1248; no local cast | Omitted: reappearance and prepared Neurolinks, not a cast bar, are the cue.                    |
| Hatch / Fireball / Conflagration / Dreadknight | 1256 / 1246 / 1245 / no listed cast | Omitted: their useful cues are markers, actor spawn, or an instant event.                      |

No arena visual is included. Published safe-spot language relies on entrance-relative
features, waymarks, and a specific northwest/right-side orientation; without a
verified coordinate frame and video comparison, a normalized diagram would be
more misleading than useful.

## Synced versus unsynced

All mechanic cards describe the synced level-50 encounter. The separate unsynced
note is intentionally non-prescriptive: current sources confirm that Unrestricted
Party is allowed, while community accounts report enough modern damage to skip
later phases. No specific skip order or DPS threshold is claimed. If a tell occurs
unsynced, follow the same reaction; if a phase does not occur, do not wait for it.

## Sources and conflicts

- Authoring packet: `pnpm guides:packet -- --cfc 97 --format md`; ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Console Games Wiki: Turn 5](https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_5), retrieved 2026-08-09.
- [Eorzean Tavern: T5 — Twintania](https://eorzeantavern.com/turn-5/), retrieved 2026-08-09.
- [BossMod: T05Twintania](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T05Twintania), local mirror and upstream revision above.
- [Community unsynced account](https://www.reddit.com/r/ffxiv/comments/10z6cp6/zodiac_light_farming_binding_coil/), used only for the possibility of phase skips.

The two contemporary guide sources agree on the carded lethal mechanics. Their
exact party positioning differs by established strategy, so the guide intentionally
uses pre-agreed positions instead of prescribing a named marker or directional layout.

## Still to check in the game

- Confirm Agent Bridge sees name ID 1482 when Twintania becomes targetable and
  completes the duty without an objective index.
- Confirm that the chosen Divebomb and Twister phase signals advance only once.
- If a future final-phase label is desired, establish a non-instant, bridge-visible
  signal for Hatch instead of deriving it from a health threshold.
- Verify phase labels advance once, especially when synced damage skips a first
  expected Divebomb or when the encounter's independent timers overlap.
