# Dohn Mheg

**Scope:** Content Finder Condition 649, Dohn Mheg. First-pass generated guide, August 9, 2026.

## Stable identity

| Field  | Evidence                                                                                                 |
| ------ | -------------------------------------------------------------------------------------------------------- |
| Duty   | Dohn Mheg; CFC 649; territory 821; normal dungeon; level 73; minimum item level 375; banner image 112343 | Local `guides:packet` from  |
| Boss 1 | Aenc Thon, Lord of the Lingering Gaze — BNpcName 8141                                                    | Local `BNpcName.csv`; BossMod D021 module                                                             |
| Boss 2 | Griaule — BNpcName 8143                                                                                  | Local `BNpcName.csv`; BossMod D022 module                                                             |
| Boss 3 | Aenc Thon, Lord of the Lengthsome Gait — BNpcName 8146                                                   | Local `BNpcName.csv`; BossMod D023 module                                                             |

Tracking uses `sequence`, with verified BNpcName IDs plus English name fallbacks. Objective indexes are intentionally absent: Duty Information row mapping was not live-verified.

## Prioritized claims

| Surface         | Tell                                                                     | Action                                                    | Evidence and confidence                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fuath trash     | A Dohnfast Fuath tethers a mob and has the long, red Watering Wheel cast | Interrupt with Interject or Head Graze; do not use a stun | Console Games Wiki plus independent community reports identify a Damage Up consequence and interrupt action. Corroborated/high. Action ID and cast time remain unknown.            |
| First Aenc Thon | `Landsblood`, then blue circles that darken                              | Leave each darkening circle                               | Wiki describes ongoing party damage, ordered water AoEs, and stun on hit. BossMod verifies Landsblood (7822, 3.0s cast) and Geyser (8800, no cast; 6y circles). Corroborated/high. |
| Griaule         | `Fodder`, then Painted Sapling tethers toward boss                       | Intercept every tether                                    | Wiki says tethers should be intercepted; BossMod verifies Fodder (8897, 5.0s cast), its sapling tether behavior, and Growing/Fetters statuses. Corroborated/high.                  |
| Final Aenc Thon | `Funambulist's Fantasia` moves the boss back and makes the chasm         | Follow the one narrow path                                | Wiki describes the knockback, chasm, path, and Fool's Tumble; BossMod verifies Fantasia (13498, 4.0s cast), pull (13519), and custom tightrope bounds. Corroborated/high.          |
| Final Aenc Thon | `Imp Choir`                                                              | Turn away                                                 | Wiki identifies the gaze transformation; BossMod verifies cast-gaze 13552 (4.0s). Corroborated/high.                                                                               |
| Final Aenc Thon | `Toad Choir` while facing a player                                       | Leave the frontal cone                                    | Wiki identifies its wide untelegraphed frontal and transformation; BossMod verifies 13551 (4.0s) as a 120-degree cone. Corroborated/high.                                          |

## Cast audit

Every card that keys its reaction to a visible named cast carries `castBar`:

| Card                   | Cast-bar name          | Action IDs   | Reason                                                                                |
| ---------------------- | ---------------------- | ------------ | ------------------------------------------------------------------------------------- |
| Landsblood geysers     | Landsblood             | 7822, 8800   | The cast starts the raidwide-plus-geyser sequence; the geysers themselves are uncast. |
| Fodder tethers         | Fodder                 | 8897, 8899   | The five-second cast is an advance cue for the tether intercept.                      |
| Funambulist's Fantasia | Funambulist's Fantasia | 13498, 13519 | The cast is the advance cue; the pull is a separate helper cast.                      |
| Imp Choir              | Imp Choir              | 13552        | Direct gaze cast.                                                                     |
| Toad Choir             | Toad Choir             | 13551        | Direct frontal-cone cast.                                                             |

Watering Wheel is deliberately plain text. Practitioner sources establish the reaction but local structured data did not identify its action ID or independently establish exact cast metadata.

## Sources

1. [Console Games Wiki — Dohn Mheg](https://ffxiv.consolegameswiki.com/wiki/Dohn_Mheg), retrieved 2026-08-09. Current mechanic and trash guidance.
2. Local BossMod modules `D021AencThon.cs`, `D022Griaule.cs`, and `D023AencThon.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Action identity, casts, shapes, statuses, and tightrope bounds.
3. [PSA to tanks and Head Graze capable melee in 73 dungeon](https://www.reddit.com/r/ffxiv/comments/cfm34d/spoiler_psa_to_tanks_and_head_graze_capable_melee/), retrieved 2026-08-09. Independent confirmation that Watering Wheel is interrupted rather than stunned.

## Conflicts and checks left

- No conflict found in the included mechanics. Older community references describe Dohn Mheg as unusually dangerous trash; that supports the Watering Wheel priority but is not used for a quantified damage claim.
- Verify Duty Information objective indexes and one-time section advances in a live run.
- Verify whether Watering Wheel has a stable English action ID and red interruptable cast in live telemetry before adding `castActionIds` or `castBar`.
- No arena visual is included: tightrope geometry is verified as a custom polygon, but its screen orientation and player-facing entrance orientation were not video-checked.
