# Worqor Zormor

## Stable identity

- CFC 824: **Worqor Zormor**, normal dungeon, level 93, minimum item level 635, territory 1193, banner image 112555. Local `ContentFinderCondition` and `BNpcName` data revision: `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Sequence tracking: Ryoqor Terteh (`BNpcName` 12699), Kahderyor (12703), then Gurfurlur (12705). These are verified name-row IDs, not BossMod OIDs.
- Objective indexes deliberately omitted. The available objective list establishes route progress but does not safely prove the zero-based boss mappings for live tracking.

## Prioritized cards

| Encounter     | Tell                                                           | Action                                                                        | Evidence / confidence                                                                                                                                     |
| ------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening pull  | Several packs have not yet settled on the tank.                | Mitigate before they group.                                                   | Icy Veins explicitly warns of unusually heavy auto-attacks. Corroborated / medium.                                                                        |
| Ryoqor Terteh | Two add casts are frozen after the tether.                     | Start in the frozen add's delayed danger zone; move after unfrozen adds fire. | Icy Veins and ConsoleGamesWiki describe the delayed frozen casts; BossMod verifies the tether and delayed AOE implementation. Verified / high.            |
| Ryoqor Terteh | Snowballs prepare two line volleys while party spreads appear. | Wait in the second line set, then move into the first.                        | Icy Veins and ConsoleGamesWiki agree; BossMod verifies sequential lines and player spreads. Verified / high.                                              |
| Kahderyor     | Player markers occur while crystal debris is present.          | Wind: share an inner crystal safe spot. Earth: spread outside debris.         | Icy Veins and Game8 explain the in/out and stack/spread distinction; BossMod verifies the cast shapes. Verified / high.                                   |
| Kahderyor     | Gaze ring closes toward the boss after the in/out cast.        | Resolve circle/donut, then turn away.                                         | Icy Veins and Game8 describe the circle/donut + gaze sequence; BossMod verifies casts and gaze. Verified / high.                                          |
| Gurfurlur     | An elemental tablet appears.                                   | Read water / earth / wind before moving.                                      | Icy Veins, Game8, and NowFF14 agree on tablet effects; BossMod verifies the related knockback, square-wave, spread, and tornado actions. Verified / high. |
| Gurfurlur     | Orbs move inward.                                              | Intercept them before the boss does.                                          | Icy Veins and Game8 identify the boss damage-up consequence; BossMod verifies the player and boss collection actions. Verified / high.                    |

## Cast-bar audit

All published cast bars are positive-cast actions in the current English Action sheet and are useful reaction cues corroborated by practitioner guides:

- `Fluffle Up` → `Cold Feat`: add setup and freeze cue. Actions 36265 / 36266.
- `Snowscoop` → `Sparkling Sprinkling`: lane-volley setup followed by party spreads. Actions 36275 / 36713.
- `Wind Shot` / `Earthen Shot`: visible crystal-resolution branch. Actions 36284 / 36283.
- `Sharpened Sights` → `Stalagmite Circle` / `Cyclonic Ring`: gaze and in/out sequence. Actions 36287 / 36288 / 36289.
- `Stonework`: tablet setup. Action 36301.
- `Arcane Stomp` → `Enduring Glory`: orb-collection phase and follow-up raidwide. Actions 36319 / 36320.

`Frosting Fracas`, `Wind Unbound`, and `Heaving Haymaker` are verified raidwides but intentionally omitted from the reaction surface. They do not change a general player's movement or assignment.

## Current-content check and conflicts

- Game8 was updated on 2026-03-12 and still describes the same boss order and core mechanics as the 2024 Icy Veins, ConsoleGamesWiki, and NowFF14 guides. No rework conflict was found.
- The exact tabletop colors were not encoded in the guide because source terminology differs by translation (water/earth/wind versus blue/red/wind). The card instead uses the on-screen elemental tablet and retains the action-specific resolution in detail.
- Arena diagrams are omitted: the packet provides local arena centers and bounds but not player-facing/north orientation verified against video.

## Sources

- [Icy Veins: Worqor Zormor Full Dungeon Guide](https://www.icy-veins.com/ffxiv/worqor-zormor-full-dungeon-guide) (Lyra, 2024-06-30).
- [ConsoleGamesWiki: Worqor Zormor](https://ffxiv.consolegameswiki.com/wiki/Worqor_Zormor) (retrieved 2026-08-09).
- [Game8: Worqor Zormor strategy and map](https://game8.jp/ff14/621917) (2026-03-12).
- [NowFF14: Worqor Zormor dungeon guide](https://nowff14.blogspot.com/2024/07/FF14-Worqor-Zormor.html) (2024-08-29).
- Local [BossMod Worqor Zormor modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Dungeon/D02WorqorZormor), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Still to check in the game

- Confirm the exact Duty Information objective-to-boss mapping before adding `objectiveIndex` values.
- Confirm target names and IDs against a live Agent Bridge run, including transition behavior after retargeting.
- Confirm cast-bar presentation and commands in a current live duty run.
- Verify arena orientation from video before considering any arena diagram.
