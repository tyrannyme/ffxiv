# Hell on Rails (Extreme)

Research date: 2026-08-09. Scope: **synced Extreme only**, CFC `1077`; do not apply this note to normal Hell on Rails, CFC `1076`.

## Stable identity and tracking

- Content Finder Condition: `1077`, `Hell on Rails (Extreme)`; territory `1308`; Dawntrail Extreme trial; level 100; minimum item level 760; banner image `112636`.
- Encounter target: Doomtrain, `BNpcName` row `14284`. The BossMod CFC module maps CFC `1077` to Doomtrain but does not establish a different BNpcName.
- Tracking: `single-boss`, on target name/ID `Doomtrain` / `14284`. The boss stays the stable
  tracking target while the fight changes train cars. No Duty Information `objectiveIndex` is
  authored: the authoring packet establishes none.

The CFC and BNpcName identities were checked in local English data at `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` corroborates car order, action identities, shapes, and the Aether intermission; its OIDs are not used as BNpcName IDs.

## Prioritized claims

| Claim                                                                                         | Player-visible cue                          | Command                                      | Consequence                                       | Evidence                                        | Confidence |
| --------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------------------------------- | ------------------------------------------------- | ----------------------------------------------- | ---------- |
| Overdraught stores the next party mechanic: four orbs are partner stacks, eight are spreads   | Four or eight lightning orbs on Doomtrain   | Remember it; resolve after movement          | Overlap / vulnerability                           | Icy Veins, Console Games Wiki, Thaliak, BossMod | High       |
| Express and Windpipe pair forced movement and lane danger with the stored pattern             | Knockback or draw-in and Levin Signal lanes | Find the lane; start back for Windpipe       | Express lane hit or Windpipe's front Blastpipe    | Icy Veins, Thaliak, BossMod                     | High       |
| Turret lasers require solid-box cover                                                         | Lit side turrets                            | Use a solid box                              | Lightning barriers do not line-of-sight the laser | Icy Veins, Thaliak, BossMod                     | High       |
| Aether intermission uses sound and smoke count for tanks' cones and party resolution          | Horn then two/three smoke puffs             | Tanks aim out; stack on two, spread on three | Cone overlap, failed duty-gauge check             | Icy Veins, Thaliak, BossMod                     | High       |
| Arcane Revelation's hand crackle marks the detonation position; Conductor targets need groups | Moving circle and crackling hands           | Move groups to the safe side                 | Circle defamation / stack overlap                 | Icy Veins, Console Games Wiki, Thaliak, BossMod | High       |
| Derailment Siege is followed by a fatal car collapse                                          | Shared towers then Derail                   | Soak all towers; use rear teleporter         | Remaining car is destroyed                        | Icy Veins, Thaliak, BossMod                     | High       |

## Cast audit

| Exact cast             |                Action ID | Publish as cast-bar cue? | Evidence / rationale                                                                |
| ---------------------- | -----------------------: | ------------------------ | ----------------------------------------------------------------------------------- |
| Dead Man's Overdraught |        `45663` / `45664` | Yes                      | Visible store cast and orb tell; named by Icy Veins and Thaliak, IDs in BossMod.    |
| Dead Man's Express     |                  `45670` | Yes                      | Six-second boss cast is a useful forced-movement cue.                               |
| Dead Man's Windpipe    |                  `45677` | Yes, alternate cue       | Six-second boss cast has the same stored-mechanic follow-up.                        |
| Turret Crossing        |                  `45628` | Yes                      | Three-second boss cast precedes the visible turret sequence.                        |
| Arcane Revelation      |                  `47527` | Yes                      | Visible boss cast starts the circle and Conductor sequence.                         |
| Derail                 |                  `45711` | Yes                      | Five-second cast is the final call to leave the car.                                |
| Derailment Siege       | `45648`, `45700`–`45702` | No as primary            | The shared towers are the better live cue; action variants occur through the fight. |

## Conflicts and excluded material

- The display labels Plasma and Hyperexplosive Plasma are inconsistent between secondary summaries. Icy Veins explicitly confirms the player-action mapping used here: four orbs are partner stacks and eight are spreads.
- No arena visual is authored. The local geometry defines car-relative shapes but not a verified north/boss-facing mapping or player-facing orientation.
- Height mechanics, Third Rail, late Plummet, and the final composite car are omitted from the initial reaction surface rather than presented with lower-confidence or overly dense advice.

## Sources

- [Hell on Rails (Extreme) Trial Guide — Icy Veins](https://www.icy-veins.com/ffxiv/hell-on-rails-extreme-trial-guide), Lyra, updated 2025-12-19; retrieved 2026-08-09.
- [Hell on Rails (Extreme) — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Hell_on_Rails_%28Extreme%29), oldid `1488015`; retrieved 2026-08-09.
- [Hell on Rails (Extreme) — Thaliak](https://thaliak.com/extremes/hell-on-rails/); retrieved 2026-08-09.
- Local `.repos/BossMod/BossMod/Modules/Dawntrail/Extreme/Ex7Doomtrain/`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` and `BNpcName.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Verify that target acquisition of Doomtrain `14284` advances the single boss surface exactly once in Agent Bridge, through each untargetable car transition.
- Verify published English cast labels in a synced instance, especially whether the two Overdraught action IDs share the cast-bar name and whether Turret Crossing is a useful enough early cue.
- Verify the four/eight-orb mapping from a recorded live pull before review, resolving the secondary-source terminology conflict.
- Confirm whether current Party Finder expects two-light-party stacks specifically on the stored eight-orb mechanic in all regional strategies.
