# Lapis Manalis

## Stable identity

- **Duty:** Lapis Manalis — Content Finder Condition **896**; normal level 90 dungeon, item level 590, territory 1097, banner image 112502. `ContentFinderCondition.csv` is the authority.
- **Tracking:** `sequence`, target triggers only. No Duty Information objective indexes were verified.
- **Boss identities:** Albion — `BNpcName` 11992; Galatea Magna — 10308; Cagnazzo — 11995.
- **Local route:** Albion → Galatea Magna → Cagnazzo (AutoDuty path 1097). Route order is not treated as mechanic evidence.

## Prioritized evidence matrix

| Encounter     | Claim / player-visible tell                                                              | Command                                              | Consequence                       | Evidence                                                  | Confidence |
| ------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------- | --------------------------------------------------------- | ---------- |
| Albion        | Roar of Albion covers the platform while ice pillars remain; Icebreaker tethers a pillar | Hide behind an intact ice pillar                     | Open ground takes the roar        | GameSpot; Icy Veins; BossMod line-of-sight implementation | High       |
| Albion        | Snowy stampede lanes form while Albion readies Left/Right Slam                           | Use an open lane; dodge Albion's shown side          | Overlapping lane/cleave damage    | GameSpot; Icy Veins; BossMod                              | High       |
| Galatea Magna | Tenebrism creates four towers and applies Glassy Eyed                                    | Soak one tower; turn away before the gaze            | Failed tower and petrification    | GameSpot; Icy Veins; BossMod                              | High       |
| Galatea Magna | Numbered portals precede cross AoEs in Scarecrow Chase                                   | Read numbers; dodge each cross in order              | Hit applies Doom; cleanse it      | GameSpot; Icy Veins; BossMod                              | High       |
| Cagnazzo      | Cursed Tide is followed by four Fearsome Flotsam and delayed stack/spread markers        | Kill Flotsam; stack Spring Tide and spread Neap Tide | Surviving adds cause Tsunami wipe | Thonky; Icy Veins; BossMod                                | High       |
| Cagnazzo      | Hydraulic Ram shows charge lanes and circle bombs                                        | Claim an unmarked safe corner; avoid its bomb        | Charge/bomb hit                   | Thonky; BossMod                                           | High       |

## Cast audit

Published cast bars are limited to the named casts that are both reaction cues and corroborated by a practitioner source plus BossMod's timed action data: Roar of Albion (31364), Call of the Mountain (31356; followed by Left/Right Slam 32814/32813), Tenebrism (31382), Scarecrow Chase (31387), Cursed Tide (31130), and Hydraulic Ram (32692). No cast-bar assertion is made from an action ID alone.

## Geometry and conflicts

- No arena visuals are published. The available evidence establishes local safe-space rules but not a durable player-entry orientation or normalized arena frame.
- No objective indexes are published: the packet explicitly cannot establish them.
- Thonky's Cursed Tide paragraph reverses the Spring/Neap label in one sentence; Icy Veins and BossMod's marker components support **Spring = stack** and **Neap = spread**, which is the published rule.

## Sources

- Game data: `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`.
- Encounter implementation: BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `D111Albion.cs`, `D112GalateaMagna.cs`, and `D113Cagnazzo.cs`.
- [GameSpot — Final Fantasy XIV 6.3 Lapis Manalis Dungeon Guide](https://www.gamespot.com/articles/final-fantasy-xiv-6-3-lapis-manalis-dungeon-guide/1100-6510581/), retrieved 2026-08-09.
- [Icy Veins — Lapis Manalis Full Dungeon Guide](https://www.icy-veins.com/ffxiv/lapis-manalis-full-dungeon-guide), retrieved 2026-08-09.
- [Thonky — Lapis Manalis Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/lapis-manalis), retrieved 2026-08-09.

## Still to check in the game

- Verify target trigger behavior and exact Duty Information objective order in the live Agent Bridge.
- Verify the cast bars and the Cursed Tide marker/add sequence in a current live run.
- Verify whether any trash pull merits a dedicated card; current practitioner sources do not identify a high-consequence pull.
