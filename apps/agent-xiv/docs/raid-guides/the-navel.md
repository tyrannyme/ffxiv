# The Navel

Retrieved 2026-08-09. This note is scoped strictly to **The Navel**, CFC 57: the level 34,
four-player normal Main Scenario trial. It excludes The Navel (Hard), Extreme, Unreal, and Titan
in The Weapon's Refrain.

## Identity and tracking

- Packet and current game data: CFC 57; territory 1046; trial/normal; level 34; banner 112018.
- Titan is `BNpcName` 1801. Titan's Heart is `BNpcName` 1802; the local normal module confirms a
  targetable heart actor during the fight. The second packet candidate, Titan 8350, is not used.
- Use `phased-single-boss`: enter on Titan and advance once when the Heart is targeted. Do not add a
  later Titan phase, since returning to Titan after the Heart must not repeatedly change the guide.
- No objective index is authored; the packet cannot establish it. Duty completion closes the trial.

## Evidence matrix

| Priority | Tell                                  | Reaction                                 | Consequence                                                  | Evidence                                                            | Confidence |
| -------- | ------------------------------------- | ---------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------- | ---------- |
| Lead     | Fiery Landslide line and its cast bar | Leave the line before it finishes        | Knockback can send a player off the broken platform          | ConsoleGamesWiki, Thonky, Pocket Guide, BossMod AID 650             | High       |
| Support  | Titan jumps; outer edge is red        | Stand immediately inside the red ring    | The ring collapses and the center takes more Geocrush damage | ConsoleGamesWiki, Thonky, Pocket Guide, BossMod AID 651             | High       |
| Support  | Titan is untargetable; Heart appears  | Burn the Heart before Earthen Fury       | The party wipes if the Heart survives                        | ConsoleGamesWiki, Thonky, Pocket Guide, BossMod heart actor/AID 652 | High       |
| Support  | A player is inside targetable granite | Break the Gaol, then return to the Heart | The player cannot act while trapped                          | ConsoleGamesWiki, Thonky, Pocket Guide, BossMod granite-gaol actor  | High       |

## Cast audit and editorial decisions

- `Landslide` has a 3.0-second local action cast and Thonky explicitly identifies its cast bar as
  the reaction deadline. It is the sole published `castBar` because it is an exact, visible, useful
  cue.
- `Geocrush` has a timed action in local data, but its useful player cue is the jump/red perimeter.
  It intentionally has no `castBar`. Weight of the Land is omitted as self-explanatory floor
  avoidance that does not clear the sparse guide threshold.
- `Rock Throw`, `Rock Buster`, `Tumult`, and `Earthen Fury` are uncast in the normal module.
  `Granite Sepulchre` belongs to the Gaol and is not needed to recognize the initial rescue cue.
- Landslide leads because it combines an obvious, fast reaction with a platform-fall consequence.
  No arena visual is authored: the evidence does not establish the UI's player-entry/north frame.
- Practitioner sources disagree in wording around Geocrush ("outside" versus "inside" the red
  ring). Their detailed explanations agree that the safe standing point is just inside the marked
  edge, not on the part that crumbles.
- Bomb Boulders and other Hard/Extreme/Unreal additions are omitted. The normal Pocket Guide attack
  script and the local normal BossMod module do not corroborate them for this guide.

## Sources

- [ConsoleGamesWiki: The Navel](https://ffxiv.consolegameswiki.com/wiki/The_Navel)
- [Thonky: The Navel — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-navel)
- [FFXIV Pocket Guide: The Navel (Normal)](https://ffxiv.guide/arr/titan)
- [BossMod T02TitanN](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T02TitanN/T02TitanN.cs)
