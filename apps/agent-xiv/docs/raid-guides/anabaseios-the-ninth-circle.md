# Anabaseios: The Ninth Circle

## Stable identity

| Field                      | Value                                         | Evidence                                             |
| -------------------------- | --------------------------------------------- | ---------------------------------------------------- |
| Duty                       | Anabaseios: The Ninth Circle (normal; P9N)    | `ContentFinderCondition` row 936; Console Games Wiki |
| Territory                  | 1147                                          | `ContentFinderCondition` row 936                     |
| Level / minimum item level | 90 / 615                                      | `ContentFinderCondition` row 936; Console Games Wiki |
| Encounter                  | Kokytos                                       | `BNpcName` row 12369; normal-mode references         |
| Tracking                   | `single-boss`, target name + `BNpcName` 12369 | Local game data                                      |

The nearby CFC 937 is **Anabaseios: The Ninth Circle (Savage)**, territory 1148, and is deliberately excluded. No Savage-only mechanics, strategies, or action identities are used here.

## Prioritized normal-mode claims

| Priority  | Tell / cast                              | Player action                                                | Consequence                                                | Confidence | Evidence                      |
| --------- | ---------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------- | ---------- | ----------------------------- |
| Lead      | `Dualspell`; fire or ice flashes         | Spread for enhanced fire; move close for enhanced ice        | Expanded spread or reduced donut safe area catches players | High       | Icy Veins; Console Games Wiki |
| Support   | `Archaic Rockbreaker`                    | Start near center outside its marker, then use the line gaps | Wall death from the push; line AoEs afterwards             | High       | Icy Veins; Console Games Wiki |
| Support   | `Front Combination` / `Rear Combination` | Resolve circle/donut, then avoid the named half              | Half-arena cleave and crack endpoints                      | High       | Icy Veins; Console Games Wiki |
| Support   | `Charybdis` into `Beastly Roar`          | Place tornadoes at the edge; avoid landing in them           | Persistent damage zones plus knockback/spreads             | High       | Icy Veins; Console Games Wiki |
| Support   | intact `Comet`, then `Ecliptic Meteor`   | Hide behind the solid comet, then leave it                   | Meteor is lethal without cover; comet then explodes        | High       | Icy Veins; Console Games Wiki |
| Reference | `Iceflame Summoning`                     | Use the side between the unexpanded element                  | Enlarged fire/ice circles remove their side                | High       | Icy Veins; Console Games Wiki |

## Cast audit

The published cards use cast bars only where the normal-mode references explicitly name a cast that cues the action: `Dualspell`, `Archaic Rockbreaker`, `Front Combination`, `Rear Combination`, `Charybdis`, `Beastly Roar`, `Ecliptic Meteor`, and `Iceflame Summoning`. `Pulverizing Pounce` is named only as the documented sequence follow-up, not as an independent reaction card. Local action data contains same-name rows but was not used to infer cast-bar visibility or attach action IDs.

## Conflicts and omissions

The two normal-mode sources agree on the selected mechanics. They differ only in incidental detail (for example, exactly how many comets are described); the guide therefore only relies on the shared, player-visible distinction: find the intact/solid comet and use it for cover. Raidwide, tankbuster, and routine stack cards are omitted for a sparse guide because the selected geometry is more failure-prone.

## Sources

1. [The Ninth Circle Normal Raid Guide — Icy Veins](https://www.icy-veins.com/ffxiv/the-ninth-circle-normal-raid-guide), Lyra, updated 2023-05-19; retrieved 2026-08-09. Explicit normal-mode mechanic descriptions and strategies.
2. [Anabaseios: The Ninth Circle — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Anabaseios%3A_The_Ninth_Circle), revision 1434974; retrieved 2026-08-09. Independent normal-duty identity and mechanic summary.
3. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Identity and tracking verification.

## Still to check in the game

- Verify in a current normal-mode run that Kokytos target reports `BNpcName` 12369 through the Agent Bridge.
- Verify the exact in-game cast-bar presentation and timing of all published cast names before adding `castActionIds` or cast-based phase tracking.
- Verify whether the `Dualspell` visual flash occurs before the movement commitment in the current client; no arena visual is published because its orientation has not been live-verified.
