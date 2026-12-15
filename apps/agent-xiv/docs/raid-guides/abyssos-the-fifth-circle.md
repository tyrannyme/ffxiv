# Abyssos: The Fifth Circle

## Stable identity

- **Duty:** Abyssos: The Fifth Circle — normal raid, level 90, iLvl 585; CFC **872**; territory **1081**; banner image **112484**.
- **Encounter:** proto-Carbuncle; verified `BNpcName` row **11440**. It is a one-boss, two-arena normal encounter, tracked as `single-boss` rather than as an encounter sequence.
- The duty packet found no AutoDuty route or BossMod module for CFC 872. Do not substitute Savage territory 1082, CFC 873, or any Savage OIDs/mechanics.

## Prioritized normal-mode claims

| Priority  | Player-visible tell                                | Action                                                     | Evidence                                    | Confidence |
| --------- | -------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------- | ---------- |
| Lead      | Ruby Glow's glowing walls split the arena          | Read cells; stand where the next magic hit cannot reflect  | Icy Veins; Console Games Wiki; Action sheet | High       |
| Support   | Searing Ray from a corner                          | Get behind the boss, or cross away from it after Ruby Glow | Icy Veins; Console Games Wiki; Action sheet | High       |
| Support   | Three expanding poison stones and one normal AoE   | Use the normal-AoE quadrant, then move as poison expands   | Icy Veins; Console Games Wiki               | High       |
| Support   | Venom Squall                                       | Stack to bait, spread circles, then stack                  | Icy Veins; Console Games Wiki               | High       |
| Reference | Red bite order over four edge markers, then center | Start last; rotate through cleared edge markers            | Icy Veins; Console Games Wiki               | High       |
| Reference | Toxic Crunch                                       | Mitigate and heal unremovable poison                       | Icy Veins; Console Games Wiki               | High       |

The sources differ only in terminology (`Topaz Glow` versus `Topaz Stones`, and `The Hunt` versus `Starving Stampede`). The guide uses names present in current Action data where a cast cue is used, and the normal duty's `Starving Stampede` name for the marker sequence.

## Cast audit

Current Action data has positive `Cast100ms` values for **Ruby Glow**, **Searing Ray**, **Topaz Stones**, **Venom Squall**, and **Toxic Crunch**. Each is a visible, useful reaction cue corroborated by both normal-mode guides, so it receives `castBar` treatment. **Starving Stampede** is intentionally plain text: the useful player cue is the ordered bite markers, and the local Action row is uncast.

No action IDs are published in the artifact. The packet cannot map CFC 872 actions, and similarly named rows occur across normal and Savage data. This avoids inventing a normal-mode identity from a duplicate name.

## Sources

1. [Icy Veins — The Fifth Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-fifth-circle-normal-raid-guide), Lyra, retrieved 2026-08-09. Explicitly labeled normal; describes both arena phases and the reaction sequence.
2. [FFXIV Console Games Wiki — Abyssos: The Fifth Circle](https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Fifth_Circle), retrieved 2026-08-09. Explicitly labeled normal; corroborates reflection, stones, squall, buster, and Stampede geometry.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 872, `TerritoryType` 1081, `BNpcName` 11440, and Action cast duration rows.

## Still to check in the game

- Verify the exact Action IDs emitted by CFC 872 before adding cast IDs or a cast-based phase trigger.
- Verify whether the bridge exposes a useful transition signal for the Acidic Slaver cutscene; no objective index is asserted.
- Validate the wording "where the next hit cannot reflect" against the in-game wall presentation at current patch level.
- No arena visual is published: north, entry direction, and a stable coordinate frame were not verified.
