# Malikah's Well

## Stable identity

- CFC 656: **Malikah's Well**; normal dungeon, level 77, minimum item level 385; territory 836; CFC image 112345. Verified in local `ContentFinderCondition.csv` at datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Sequence tracking uses no `objectiveIndex`: the six published Duty Information objectives are travel/clear pairs rather than a verified boss mapping.
- Target identities from local `BNpcName.csv`: Greater Armadillo 8252, Amphibious Talos 8250, Storge 8249. The sheet preserves the game's lower-case names for the first two; display names are title-cased in the guide.

## Prioritized reaction claims

| Encounter         | Claim / player cue                                                                           | Command                                           | Evidence / confidence                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Greater Armadillo | Center proximity hit (`Flail Smash`) then an outer donut (`Earthshake`)                      | Rim first, then center                            | Thonky and Console Games Wiki describe the sequence; BossMod verifies AIDs 15593/15929 and shapes. High.           |
| Greater Armadillo | Stack (`Head Toss`) is immediately followed by untelegraphed close knockback (`Right Round`) | Stack, then leave the boss                        | Thonky and Console Games Wiki; BossMod verifies IDs 15590–15592. High.                                             |
| Amphibious Talos  | `Wellbore` leaves four geysers before `High Pressure` knockback                              | Take a clear lane between geysers                 | Both guides describe the persistent hazards and push; BossMod verifies circle/knockback and IDs 15597/15596. High. |
| Amphibious Talos  | Rotation marker begins `Swift Spill`'s repeated cone                                         | Follow behind the rotating boss                   | Both guides describe direction-led rotating cones; BossMod verifies IDs 15599/15600 and 60° sequence. High.        |
| Storge            | `Censure` makes nails repeat Storge's last pattern in clockwise order                        | Follow the active nail and apply its safe pattern | Both guides describe the order and repetitions; BossMod verifies Censure activation and nail casts. High.          |
| Storge            | `Heretic's Fork` is a cardinal cross; `Breaking Wheel` is an outside donut                   | Diagonal for Fork; inside for Wheel               | Both guides plus BossMod's cross/donut definitions. High.                                                          |

## Cast audit

All published cards use a visible timed cast as a useful recognition cue. Local Action data confirms: Flail Smash 3.0s, Earthshake 3.5s, Head Toss 5.0s, Right Round visual 2.5s, Wellbore 7.0s, High Pressure 4.0s, Swift Spill 7.0s, Censure 3.0s, Heretic's Fork 5.0s, and Breaking Wheel 5.0s. The exact cast names and action-shape context come from BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; the player-facing cue/use comes from the two guides below.

## Sources

- [Console Games Wiki — Malikah's Well](https://ffxiv.consolegameswiki.com/wiki/Malikah%27s_Well), retrieved 2026-08-09.
- [Thonky — Malikah's Well Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/malikahs-well), revision dated 2022-10-12.
- Local BossMod modules: `.repos/BossMod/BossMod/Modules/Shadowbringers/Dungeon/D04MalikahsWell/`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- Local FFXIV datamining sheets: `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` and `BNpcName.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Conflicts and checks left

- Some older guides call the first boss's random circles “Rockfall” while current structured action data names the circle cast `Falling Rock`; neither is used as a card title.
- Fandom calls the Pack Armadillo cast “Deep Draught,” while current BossMod identifies `Rehydration` (AID 16776) as interruptible. This is not included until a live cast and current in-game text are checked.
- Verify live objective progression against the bridge before assigning boss `objectiveIndex` values.
- No arena visual: no source established player-facing north/orientation or a stable coordinate frame for the route and rotating patterns.
