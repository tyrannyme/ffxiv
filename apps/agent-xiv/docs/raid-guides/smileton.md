# Smileton

## Stable identity and tracking

- CFC 794: **Smileton**; normal dungeon, level 90, minimum item level 540; territory 976; banner image 112441. Local `ContentFinderCondition` data establishes these values.
- The guide uses `sequence` tracking without objective indexes: the duty packet does not establish live Duty Information rows. Verified `BNpcName` IDs are Face 10331, Frameworker 10333, and the Big Cheese 10336.
- Local local revisions: `ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
  The packet finds no CFC-specific BossMod module.

## Prioritized claims and cast audit

| Encounter      | Claim / player-visible tell                                                             | Reaction                                                                          | Evidence / confidence                                                                                                                                                   | Cast audit                                                                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Face           | **Lines of Fire** tethers to blue smiley or red frowny tablets                          | Take the lane that gives the opposite face debuff; reassess after **Upside Down** | Icy Veins and Eorzean Tavern agree on alternating colors and the repeat-color consequence; local Action 26421 is a 3 s Lines of Fire cast. High.                        | Publish **Lines of Fire**. Eorzean Tavern explicitly describes selecting a lane before its cast; exact name and timing are local-data verified.                                             |
| Frameworker    | Boss and workers display jump-direction arrows for **Leap Forward** / **Print Workers** | Find the wall clear of every arrow                                                | Icy Veins, Gamer Guides, and Eorzean Tavern agree that every landing area explodes and that workers must be read with the boss. High.                                   | No cast bar: the arrow direction, rather than the cast name, is the useful immediate cue. Local actions 26438/26439 have 7 s casts but do not prove their cast bar is the reaction surface. |
| Frameworker    | Cardinal cone set, then intercardinal set, for **Omnidimensional Onslaught**            | Start intercardinal, then move cardinal                                           | Gamer Guides and Eorzean Tavern agree on the two-wave safe sequence; local Action 26440 is a 5 s cast. High.                                                            | No cast bar: published response is driven by cone geometry; cast-bar usefulness is not independently established.                                                                           |
| the Big Cheese | Conveyor arrow count during **Explosives Distribution**                                 | Move to the half no bomb will reach                                               | Icy Veins and Eorzean Tavern agree: one arrow stops near and three travel far; local Action 26446 confirms the exact name and 3 s cast. High.                           | No cast bar: conveyor arrows are the timely, unambiguous cue; local timing alone does not establish a publishable cast bar.                                                                 |
| the Big Cheese | **Left / Right Disassembler** cast name                                                 | Take the side opposite the named boss arm                                         | Icy Veins and Eorzean Tavern agree on the directional cleave; Eorzean Tavern explicitly calls for reading the cast name. Local Actions 26447/26448 are 8 s casts. High. | Publish both exact names in one cast bar.                                                                                                                                                   |

## Conflicts and omissions

- No arena visuals: neither player entry edge nor fixed north/boss-facing frame was video-verified.
- **Off My Lawn**, tankbusters, raidwides, ordinary spreads/stacks, and the final bombs are not separate cards. They are either conventional responses or context within a higher-consequence positional read.
- No trash card: the local route establishes progression only; current sources do not establish a sufficiently exceptional crowd-control, interrupt, or pull trap.

## Sources

1. [Icy Veins — Smileton Full Dungeon Guide](https://www.icy-veins.com/ffxiv/smileton-full-dungeon-guide), retrieved 2026-08-09.
2. [Gamer Guides — Frameworker Boss (Smileton)](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/smileton/frameworker-boss-smileton), retrieved 2026-08-09.
3. [Eorzean Tavern — Smileton Dungeon Guide](https://eorzeantavern.com/smileton/), retrieved 2026-08-09.
4. Local [`ffxiv-datamining` sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en), revisions recorded above.

## Still to check in the game

- Confirm each target fallback advances once in the Agent Bridge, and publish objective indexes only after live Duty Information rows are established.
- Confirm that **Lines of Fire**, **Right Disassembler**, and **Left Disassembler** appear as cast bars in the current client.
- Verify the live conveyor layout always leaves the documented bomb-free half and that the named Disassembler arm remains from the boss's perspective.
