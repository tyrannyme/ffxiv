# Asphodelos: The First Circle

## Stable identity

- Content Finder Condition: **808**, _Asphodelos: The First Circle_; territory **1002**; normal
  raid; level **90**; minimum item level **565**; banner image **112448**. Authoring packet
  generated 2026-08-09 from the current project data revisions.
- Encounter tracking: `single-boss`, target name **Erichthonios**. The packet did not establish a unique BNpcName identity, so the generated guide deliberately has no `nameIds`, `bossNameId`, objective index, or cast action IDs.
- Scope: normal P1N only. Savage-only variants, role assignments, swaps, and enrage material were excluded.

## Prioritized claims

| Claim / tell                                                                                                                | Player action                                                               | Consequence                                                             | Evidence                | Confidence    |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------- | ------------- |
| Shining Cells makes red/blue floor panels; Aetherchain's orbiting fire or shining-aether orbs identify the exploding color. | Stand on the opposite color.                                                | Wrong panels damage and apply vulnerability.                            | Icy Veins; Gamer Guides | High          |
| Aetherflail combines the side flail cleave with the floor-color resolution.                                                 | Take the un-swung half and the safe floor color.                            | Either condition can hit the player.                                    | Icy Veins; Gamer Guides | High          |
| Fire/ice debuffs and three colored cubes resolve bottom, middle, top.                                                       | Before each explosion, stand under the opposite next cube.                  | Same-element cube damage and vulnerability.                             | Icy Veins; Gamer Guides | High          |
| Gaoler's Flail swings from a visible arm and resolves twice in the opener.                                                  | Move to the un-swung side, then cross.                                      | The swung half is cleaved.                                              | Icy Veins; Gamer Guides | High          |
| Pitiless Flail tracks one player with a line knockback, then True Holy stacks on that player.                               | Point the line away, keep room from the border, then stack.                 | Line clips and boundary knockback are lethal; the stack must be shared. | Icy Veins; Gamer Guides | High          |
| Heavy Hand is a single-target tankbuster; Warder's Wrath is raidwide and later double-casts.                                | Tank mitigates; party mitigates and heals, keeping recovery for two Wraths. | Heavy damage / back-to-back raid damage.                                | Icy Veins; Gamer Guides | High / Medium |

## Cast audit

The guide only presents cast bars that its normal-mode practitioner sources identify as named casts: **Aetherchain**, **Aetherflail**, **Intemperate Torment**, **Gaoler's Flail**, **Pitiless Flail** (with **True Holy** follow-up), **Heavy Hand**, and **Warder's Wrath**. Local `Action.csv` corroborates these normal encounter names, but no action IDs were published because the duty packet did not verify their tracking use or cast-bar visibility in the live duty.

## Sources

1. [Icy Veins — The First Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-first-circle-normal-raid-guide), Lyra, published 2021-12-22; retrieved 2026-08-09. Normal-mode mechanics, visual tells, and follow-up order.
2. [Gamer Guides — (P1N) Erichthonios](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p1n-erichthonios-asphodelos-first-circle), Ben Chard, updated 2023-01-12; retrieved 2026-08-09. Independent normal-mode corroboration for mechanics and safe actions.
3. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `TerritoryType.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; accessed 2026-08-09. Identity and exact ability-name corroboration.

## Still to check in the game

- Confirm which of the two `Erichthonios` BNpcName rows belongs to territory 1002 before adding an ID-based target trigger.
- Confirm normal-duty cast action IDs and whether each named cast is surfaced consistently by the Agent Bridge before adding cast triggers or `castActionIds`.
- Confirm the boundary behavior and the final safe geometry from a current live pull before drawing an arena visual.
