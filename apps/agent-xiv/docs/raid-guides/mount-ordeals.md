# Mount Ordeals

## Stable identity

- **Duty:** Mount Ordeals; Content Finder Condition `886`; trial / normal; level 90; iLvl 595; territory `1095`; banner `112503`.
- **Encounter:** Rubicante; `BNpcName` row `12054`. This is a sheet identity, not a BossMod OID.
- **Tracking:** `single-boss`, entered by Rubicante target name and BNpcName ID. The duty packet has no verified Duty Information objectives, so no `objectiveIndex` is emitted.
- **Scope:** normal only. Extreme sources and its BossMod module were not used for mechanic claims.

## Prioritized claims

| Priority  | Player-visible tell                                                    | Reaction                                                                              | Evidence                    | Confidence |
| --------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------- | ---------- |
| Lead      | Flame traces a ring fuse to an outer rune; Penance will root the party | Stand beside, not in front of, that rune; follow the post-rotation fuse on later uses | Icy Veins; GameSpot; Thonky | High       |
| Support   | Rubicante becomes untargetable and four adds spawn; Power gauge fills  | Kill adds quickly while avoiding circles and healing the damage                       | Icy Veins; GameSpot; Thonky | High       |
| Support   | Flamerake's spinning arrow stops                                       | Dodge the first line, then occupy its space for the outward lines                     | Icy Veins; GameSpot; Thonky | High       |
| Support   | Outward line marker on every player                                    | Spread, then use the gap after the first Soulscald lines resolve                      | Icy Veins; GameSpot; Thonky | High       |
| Support   | Half-arena mark plus stack or personal circles                         | Use the clear half, then stack or spread by marker                                    | GameSpot; Thonky            | High       |
| Reference | Large cones on both tanks                                              | Tanks separate and mitigate; party avoids both cones                                  | Icy Veins; GameSpot; Thonky | High       |

## Cast audit

- **Ordeal of Purgation:** published as an exact cast by Icy Veins and Thonky, and the fuse/rune presentation is the useful reaction cue. `castBar` included.
- **Flamerake:** GameSpot explicitly describes the cast-bar timing and Thonky describes the stopped-arrow cue. `castBar` included.
- **Soulscald, Sweeping Immolation, Dualfire, add phase:** named event and visual marker are sufficient; no player-visible cast-bar claim is needed for the authored advice. `castBar` omitted.
- No action IDs are published. The authoring packet returned no parsed action data for CFC 886, and
  action identity alone would not prove cast-bar presentation.

## Geometry and conflicts

- No arena visual: a normalized orientation / north or boss-facing frame was not independently verified.
- Sources agree that the Purgation safe location is beside the activated outer rune and that the party becomes immobile. GameSpot notes a permissive outer-edge position for the rotated version; the guide preserves the stricter, general fuse-tracing solve from Icy Veins and Thonky.
- GameSpot calls the second-form line mechanic “Soulscad”; Icy Veins and Thonky use **Soulscald**, which matches current game data. The guide uses **Soulscald**.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 886 --format md`, generated 2026-08-09. It
   establishes CFC / territory / normal mode / level / iLvl / banner and reports no objective or
   action data.
2. [FFXIV game data: ContentFinderCondition and BNpcName](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC 886 and Rubicante BNpcName row 12054.
3. [Icy Veins: Mount Ordeals Trial Guide](https://www.icy-veins.com/ffxiv/mount-ordeals-trial-guide), Lyra, 2023-01-10.
4. [GameSpot: Final Fantasy XIV 6.3 Trial Guide](https://www.gamespot.com/articles/final-fantasy-xiv-6-3-mount-ordeals-trial-guide/1100-6510633/), Jenny Zheng, 2023-01-17.
5. [Thonky: Mount Ordeals — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/mount-ordeals), retrieved 2026-08-09.

## Still to check in the game

- Confirm live target and watch transition using the `12054` BNpcName identity.
- Confirm whether the Purgation ring rotation creates any normal-mode exception that needs more specific language.
- Confirm targetability transition / completion behavior and exact duty-objective availability.
