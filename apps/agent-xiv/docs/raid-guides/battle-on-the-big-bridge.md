# Battle on the Big Bridge

Generated 2026-08-09 for CFC 76. This is an unreviewed, sparse, reaction-first guide.

## Stable identity and tracking

- `ContentFinderCondition` 76: **Battle on the Big Bridge**; territory 366; normal trial; level 50;
  item level 50; image 112054.
- Gilgamesh `BNpcName` candidates from the current local sheet: 2665, 7573, and 7577. The route records Gilgamesh at both ends of the bridge; target watch therefore accepts all three IDs. No BossMod CFC module or action IDs were found by the packet.
- **Tracking: `single-boss`.** Gilgamesh leaves after Bomb, add waves occur between the two boss spaces, then the same encounter resumes. A phase watch would repeatedly replace the player’s boss surface for a short traversal rather than provide stable advice.

## Prioritized claims

| Priority | Claim / player cue                                                                             | Action                                              | Evidence                                    | Confidence |
| -------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------- | ---------- |
| Lead     | Toad prevents actions; Enkidu chases the transformed player and hits hard.                     | Kite Enkidu until Toad ends.                        | Console Games Wiki; GameSkinny; Gil Hunters | High       |
| High     | Rocket Punch causes Confusion; it ends when the target is restored to full HP, not with Esuna. | Healer tops off the target; party avoids them.      | Console Games Wiki; GameSkinny; Gil Hunters | High       |
| High     | Minimum gives Heavy and Gilgamesh repeatedly uses Bitter End on its target.                    | The Mini player runs; others stay out of the front. | Console Games Wiki; Gil Hunters             | High       |

The add corridor, marked Giga Jump spread, and visible whirlwinds remain part of the evidence record
but are omitted from the surface as straightforward progression or familiar telegraph responses.

## Cast audit

- **Bitter End:** Console Games Wiki explicitly describes this as a long cast and a frontal cone, so
  the Minimum card carries its exact `castBar` name as the chase deadline.
- **Toad, Rocket Punch, Bomb, Giga Jump, Whirlwinds:** sources establish the mechanics but do not
  reliably establish an exact, useful player-visible cast cue. No action IDs or other cast bars are
  inferred.

## Sources

1. [Console Games Wiki — Battle on the Big Bridge](https://ffxiv.consolegameswiki.com/wiki/Battle_on_the_Big_Bridge), retrieved 2026-08-09. Current strategy detail, phase transition, status effects, and Bitter End cast cue.
2. [GameSkinny — FFXIV: Battle On The Big Bridge Gilgamesh Fight](https://www.gameskinny.com/tips/ffxiv-battle-on-the-big-bridge-gilgamesh-fight/), retrieved 2026-08-09. Independent practitioner confirmation for Toad, charm/confusion handling, Mini, and the run/add stage.
3. [FFXIV Gil Hunters — Battle on the Big Bridge Trial Guide](https://finalfantasy14account.com/ffxiv-gil-gilgamesh-trial-guide/), retrieved 2026-08-09. Independent confirmation for status effects, healing Confusion, transition, Giga Jump, and whirlwinds.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC and BNpcName identity.
5. Local AutoDuty route revision `b0547001a582587ded977d08cb4c54fce7d42df7`: two Gilgamesh encounter points separated by movement/combat stops.

## Conflicts and checks left

- Older sources call the interruption two stages while the current wiki describes three phases; this guide treats the corridor/add portion as a transition and intentionally uses single-boss tracking.
- Validate in live synced Duty Finder that all three Gilgamesh BNpcName candidates actually occur, that the target watcher stays on the same card surface across the transition, and that the current client shows the `Bitter End` cast bar with this exact English text.
- Confirm current marker appearance/timing for Giga Jump and whether Rocket Punch’s current debuff name remains `Confused`; no arena diagram is published because bridge orientation and markers were not verified from current video.
