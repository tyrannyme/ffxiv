# The Stone Vigil (Hard)

Research date: 2026-08-09

Guide scope: current The Stone Vigil (Hard) only; CFC 25

Artifact state: schema v3, generated, unreviewed

## Stable identity

| Field                      | Verified value         | Evidence                                |
| -------------------------- | ---------------------- | --------------------------------------- |
| Content Finder Condition   | 25 (`cfc:25`)          | Local CFC row and duty packet           |
| English duty name          | The Stone Vigil (Hard) | CFC row / packet                        |
| Territory                  | 365                    | CFC row / packet                        |
| Content type / difficulty  | Dungeon / Hard         | CFC row / packet                        |
| Level / minimum item level | 50 / 70                | CFC row / packet                        |
| Banner image               | 112060                 | `ContentFinderCondition.Image` / packet |

### Tracking identities

The guide uses `sequence` tracking with target watches only. Objective indices are deliberately
omitted: the authoring packet cannot establish their live Duty Information mapping.

| Order | Encounter    | `BNpcName` row |
| ----- | ------------ | -------------: |
| 1     | Gorynich     |           2778 |
| 2     | Cuca Fera    |           2775 |
| 3     | Giruveganaus |           2774 |

The IDs are verified `BNpcName` rows, never BossMod OIDs or BNpcBase IDs. The packet's current
AutoDuty route independently has the same boss order.

## Evidence matrix and editorial result

| Claim / tell | Player action | Consequence | Evidence | Confidence | Placement |
| --- | --- | --- | --- | --- |
| Vigil Heirs run to the healer and their death attacks buff Gorynich if he is nearby | Kill them away from the boss | Haste and Damage Up on the boss | Console Games Wiki; GameSkinny | Corroborated, high | Gorynich lead |
| Gorynich moves to an edge before the wide Swinge cone | Cross to his flank/rear | Large frontal hit | Console Games Wiki; GameSkinny | Corroborated, high | Gorynich support |
| Cuca Fera's Hard Stomp needs the cannon stun, and all allied NPC deaths make its later version unstunnable and lethal | Rotate Spindly Finger users | Party wipe | Console Games Wiki; GameSkinny | Corroborated, high | Cuca Fera lead |
| Diamondback's red glow reflects cannon shots; cannon minimum range can leave nearby adds unreachable | Stop firing the shield and aim toward teammates for adds | Reflected damage / NPC deaths | Console Games Wiki; GameSkinny | Corroborated, high | Cuca Fera support |
| Giruveganaus telegraphs shoulder charge, rear swipe, and frontal swipe through body motion; it ignores enmity and applies Infirmity | Stay at a flank and react to the motion | Avoidable damage and reduced magical healing | Console Games Wiki; GameSkinny | Corroborated, high | Giruveganaus lead |
| A full-health clone appears near 60%; no simultaneous kill is required | Finish the original then the clone | Two active random attackers | Console Games Wiki; GameSkinny | Corroborated, high | Giruveganaus support |

## Strict visible-cast audit

The duty packet found no action data or BossMod CFC module for CFC 25. The practitioner sources
identify animation and arena-state cues, but do not establish exact cast-bar presentation. No card
has `castActionIds` or `castBar`; none is inferred from an action name alone.

| Included card        | Usable player-visible cue             | Cast-bar decision                                           |
| -------------------- | ------------------------------------- | ----------------------------------------------------------- |
| Vigil Heirs          | Adds spawn and run to healer          | No confirmed useful cast; plain card                        |
| Swinge               | Gorynich moves to edge and faces room | Attack name known, cast presentation unverified; plain card |
| Hard Stomp           | Boss begins room-wide blast           | Exact visible cast presentation unverified; plain card      |
| Diamondback          | Red defensive glow                    | State cue, not a verified cast cue                          |
| Giruveganaus attacks | Shoulder, tail, or forepaw animation  | Animation cue, not a verified cast cue                      |
| Clone                | Second boss appears                   | Phase event, not a cast cue                                 |

## Deliberate omissions

- No arena visual: player entry, north/boss-facing edge, and all hazard geometry were not verified
  against current footage or a screenshot.
- No objective indices: current live Duty Information mapping requires verification.
- Cuca Fera's flaming spin and ordinary Gorynich tank damage: included sources describe them, but
  they do not outrank cannon coordination for this sparse guide.
- Giruveganaus fireball/fire breath: conventional avoidance advice that is less consequential than
  the readable body tells and clone phase.

## Sources

- [Console Games Wiki: The Stone Vigil (Hard)](https://ffxiv.consolegameswiki.com/wiki/The_Stone_Vigil_%28Hard%29),
  retrieved 2026-08-09. Current page describes all three boss priorities, cannon abilities and
  failure state, and the final boss tells.
- [GameSkinny: Stone Vigil (Hard) Dungeon Guide](https://www.gameskinny.com/tips/ffxiv-stone-vigil-hard-dungeon-guide/),
  retrieved 2026-08-09. Older independent practitioner account corroborating adds, cannon handling,
  and final-boss animations; it is used as corroboration rather than current-version authority.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC identity,
  territory, banner, and BNpcName rows.
- Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7`: route order only.

## Still to check in the game

1. Confirm CFC 25 and territory 365 in a live duty snapshot.
2. Confirm target watches expose BNpcName rows 2778, 2775, and 2774 and advance only once.
3. Confirm the live Duty Information objective mapping before assigning any `objectiveIndex`.
4. Observe each named attack in the live target UI; add `castBar` only if its exact English cast is
   visible and is a useful reaction cue.
5. Verify Cuca Fera's current Hard Stomp stun timing, cannon cooldown behavior, Diamondback
   reflection, and NPC wipe condition in a synced run.
