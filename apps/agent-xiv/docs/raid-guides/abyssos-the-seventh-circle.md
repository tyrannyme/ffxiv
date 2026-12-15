# Abyssos: The Seventh Circle

## Stable identity

- Content Finder Condition: **876**, _Abyssos: The Seventh Circle_; territory **1085**; normal raid;
  level **90**; minimum item level **585**; banner image **112488**. Authoring packet generated
  2026-08-09 from the current project data revisions.
- Encounter tracking: `single-boss`, target name **Agdistis**. The packet found two Agdistis BNpcName candidates and did not assign either to territory 1085, so the generated guide deliberately has no `nameIds`, `bossNameId`, objective index, cast action IDs, or phase triggers.
- Scope: normal P7N only. Savage-only mechanics and terminology—including Inviolate Bonds/Purgation, Harvest mechanics, party assignments, swaps, and enrage—are excluded.

## Prioritized claims

| Claim / tell                                                                                                                                         | Player action                                                  | Consequence                                                                    | Evidence                   | Confidence |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------- | ---------- |
| Forbidden Fruit seeds become Ios or Stymphalides on the three-platform arena. Ios cover their platform; Stymphalides fire along their facing bridge. | Avoid Io platforms and Stymphalide bridges.                    | Restricted movement can leave no safe route if the add type is not read first. | Icy Veins; Pro Game Guides | High       |
| Bough of Attis hand placement distinguishes a front slam plus arrowed sweep from a back slam.                                                        | Dodge the slam, then leave the arrow lane when present.        | The broad hand attacks hit the wrong end or sweep along the displayed lane.    | Icy Veins; Pro Game Guides | High       |
| Immortal's Obol marks the center and replaces the circle with three platforms and bridges.                                                           | Leave the center and reassess movement space after the change. | Center damage and later restricted routing.                                    | Icy Veins; Pro Game Guides | High       |
| Blades of Attis progresses from its arrow origin across the arena.                                                                                   | Enter the wake after the first blast passes.                   | Remaining in the progression path is hit by the next blast.                    | Icy Veins; Pro Game Guides | High       |
| Hemitheos's Holy applies personal circles; Glare III leaves the center safe.                                                                         | Spread, then take the center after the floor is restored.      | Overlapping circles or remaining outside the center is lethal / costly.        | Icy Veins; Pro Game Guides | High       |
| Spark of Life is raidwide damage with a bleed and later occurs three times in succession.                                                            | Mitigate and heal through the sequence.                        | Sustained party damage can overwhelm recovery.                                 | Icy Veins                  | Medium     |

## Cast audit

The guide shows a cast bar only where the normal-mode sources identify an exact named cast and make that name a useful reaction cue: **Forbidden Fruit**, **Bough of Attis**, **Immortal's Obol**, **Blades of Attis**, **Hemitheos's Holy** (with **Hemitheos's Glare III** follow-up), and **Spark of Life**. The local `Action.csv` corroborates encounter ability names but the duty packet did not verify normal-duty action IDs or live cast-bar behavior, so none are published as triggers or `castActionIds`.

## Conflicts and exclusions

- Pro Game Guides calls the paired tank attack “Hemitheos' Aero II,” while Icy Veins calls it “Hemitheos's Aero III.” The guide omits this disputed mechanic rather than choosing a name or importing Savage behavior.
- The sources describe the immediate safe placement for Immortal's Obol differently (outer edge versus light zones). The card retains only the shared, reaction-relevant advice: leave the center and account for the platform conversion.

## Sources

1. [Icy Veins — The Seventh Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-seventh-circle-normal-raid-guide), Lyra, published 2022-08-24; retrieved 2026-08-09. Normal-mode mechanic tells, platform routing, and repeated raidwide sequence.
2. [Pro Game Guides — Final Fantasy XIV Pandaemonium: Abyssos raid guide](https://progameguides.com/final-fantasy-xvi/final-fantasy-xiv-pandaemonium-abyssos-raid-guide/), Jaret Knox, retrieved 2026-08-09. Independent normal-mode corroboration for Agdistis's hand tell, moving AoEs, platform adds, and knockback context.
3. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `ContentFinderConditionTransient.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; accessed 2026-08-09. Duty identity, localized encounter name, BNpcName ambiguity, and ability-name corroboration.

## Still to check in the game

- Confirm which Agdistis BNpcName row belongs to territory 1085 before adding an ID-based target trigger.
- Confirm normal-duty action IDs and cast-bar presentation in the Agent Bridge before adding cast triggers or `castActionIds`.
- Confirm current live platform safe placement for Immortal's Obol and the exact timing of the restored circular floor before expanding the Glare III guidance or drawing an arena visual.
