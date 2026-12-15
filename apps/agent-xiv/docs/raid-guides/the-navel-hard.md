# The Navel (Hard)

Retrieved 2026-08-09. This note is scoped to the level 50 story trial, not The Navel (Extreme),
Unreal, or Titan in The Weapon's Refrain.

## Identity and tracking

- Live Agent Bridge observation: CFC 60, territory 293, and no Duty Information objective rows.
- Live target identities: Titan is `BNpcName` 1801; Titan's Heart is `BNpcName` 1802.
- BossMod's `T07TitanH` module independently maps CFC 60 and name ID 1801 to the Hard trial.
- Track this as one phased encounter. Titan advances Prep to Fight; targeting Titan's Heart advances
  the phase once. Returning to Titan after the Heart must not create a second encounter.
- Duty completion, rather than objective rows, closes the run.

## Evidence matrix

| Priority  | Tell                                      | Reaction                                            | Consequence                                                                    | Evidence                                                   | Confidence |
| --------- | ----------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------- | ---------- |
| Lead      | Landslide line in front of Titan          | Leave the line immediately                          | Knockback can remove a player from the platform                                | ConsoleGamesWiki, Thonky, BossMod AID 1364                 | High       |
| Support   | Titan becomes untargetable; Heart appears | Burn the Heart; interrupt only to free a Gaol       | Earthen Fury wipes the party if the Heart survives                             | ConsoleGamesWiki, Thonky, BossMod AID 1366 and heart actor | High       |
| Support   | Bombs appear in a visible order           | Start near late bombs, then enter an exploded space | Overlapping explosions deal heavy damage; Landslide can also knock players off | ConsoleGamesWiki, Thonky, BossMod AID 1052                 | High       |
| Support   | Titan jumps; outer ring turns red         | Stand just inside the red ring                      | Center takes more damage; marked perimeter collapses                           | ConsoleGamesWiki, Thonky, BossMod AID 1365                 | High       |
| Reference | Player is encased in a targetable Gaol    | Destroy it before Granite Sepulchre                 | Trapped player cannot act and the finishing cast deals severe damage           | ConsoleGamesWiki, Thonky, BossMod AIDs 645/1477            | High       |
| Reference | Post-Heart double-fist hit on active tank | Face away and mitigate                              | Uncast frontal tank cleave                                                     | ConsoleGamesWiki, Thonky, BossMod AID 643                  | High       |

## Editorial decisions and uncertainty

- Landslide leads because it combines the shortest reaction window with the clearest high-consequence
  failure. Falling is now recoverable by resurrection, but losing the player remains costlier than
  ordinary avoidable damage.
- No arena visual is authored. Although BossMod verifies a circular 25-unit arena, this guide does
  not have a reviewed screenshot establishing the UI's north/player-entry frame. The text cues do not
  require a fixed orientation.
- Search results frequently mix Hard with Extreme or Unreal advice. Tank swaps, double Gaols,
  Granite Gaoler adds, Upheaval positioning, and multi-direction Extreme Landslides were excluded
  unless the Hard-specific `T07TitanH` module and both Hard guides supported them.
- Mountain Buster's action shape and lack of cast bar are verified, but a distinctive animation tell
  is not. The card anchors it to the end of Earthen Fury and remains reference material rather than a
  primary callout.

## Sources

- [Eorzea Database: The Navel (Hard)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/349d6ca4465/)
- [ConsoleGamesWiki: The Navel (Hard)](<https://ffxiv.consolegameswiki.com/wiki/The_Navel_(Hard)>)
- [Thonky: The Navel (Hard) Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-navel-hard)
- [BossMod T07TitanH](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T07TitanH/T07TitanH.cs)
