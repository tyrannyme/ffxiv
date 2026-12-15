# The Limitless Blue (Extreme)

Retrieved 2026-08-09. This is a sparse, unreviewed guide for the **level 60 Extreme trial**, written for a synced party. It is not CFC 88, _The Limitless Blue (Hard)_, and it intentionally does not give an unsynced-farm strategy.

## Stable identity and tracking

- `ContentFinderCondition` 89: **The Limitless Blue (Extreme)**; territory 447; trial / extreme; level 60; minimum iLvl 165; CFC banner 112105. Local source: `ContentFinderCondition.csv` and `TerritoryType.csv` at datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The packet has no CFC-specific BossMod module, action IDs, or exact actor candidates. `BNpcName` 3649 is **Bismarck** in the same data revision, so the guide uses it only as a defensive `single-boss` tracking trigger with the Bismarck name fallback. It does not invent phase or add trackers.
- The local AutoDuty route is explicitly tagged `Unsynced`; it confirms objects such as Dragonkillers and Chitin Carapace occur, but is not mechanic evidence and is not used for synced advice.
- No objective index is published. There is no arena visual because orientation and safe geometry were not independently verified.

## Prioritized synced-Extreme claims

| Placement | Recognizable cue → action                                                                           | Why it matters                                                                                                                                                                | Evidence / confidence                                                      |
| --------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Lead      | Bismarck dips under the island → activate the Field Generator just before the ram.                  | Losing Island Integrity destroys the island and wipes; the generator is first-phase only.                                                                                     | ConsoleGamesWiki, Blue Mage's Guild; corroborated / high.                  |
| Support   | Dragonkillers ready → fire both promptly, board, break Carapace, leave as Bismarck shudders.        | Cannons deactivate after about ten seconds; Carapace is only vulnerable on Bismarck, while Turbulence accumulates aboard.                                                     | ConsoleGamesWiki, Blue Mage's Guild, Aspects of Love; corroborated / high. |
| Support   | Blue/green Sanuwas and color debuffs → tanks separate them; each player attacks the opposite color. | Same-color attacks reflect damage; the pair must die before Bismarck returns to wipe. This color-reflection phase is Extreme-specific advice, not copied from the Hard guide. | ConsoleGamesWiki, Blue Mage's Guild, Aspects of Love; corroborated / high. |
| Support   | Showers → center for Sharp Gust, then immediately center again for Rain Storm.                      | The outward knockback can throw players off, then the follow-up donut makes the edge unsafe.                                                                                  | ConsoleGamesWiki, Blue Mage's Guild, Aspects of Love; corroborated / high. |
| Support   | Rain → leave center and kill Vapor Bubbles.                                                         | Primal Tears punishes the center; Deep Draught greatly boosts bubbles that survive.                                                                                           | ConsoleGamesWiki, Aspects of Love; corroborated / high.                    |
| Reference | Thunderstorms → spread and leave Vapor Bubbles alive.                                               | Lightning Bolt overlaps hurt extra players; surviving bubbles absorb the lethal Thunderhead follow-up.                                                                        | ConsoleGamesWiki, Aspects of Love; corroborated / high.                    |

## Cast-bar audit

Only weather cards use `castBar`. ConsoleGamesWiki explicitly identifies Bismarck's consecutive casts and each is a useful, player-facing reaction cue: **Sharp Gust → Rain Storm**, **Primal Tears → Deep Draught**, and **Lightning Bolt → Thunderhead**. The guide does not assert action IDs because CFC 89's packet contains none.

No `castBar` is used for Cetacean Rage, Dragonkillers, Turbulence, the Sanuwa color phase, or Vapor Bubble spawns: their useful cue is an animation, duty-object availability, debuff/add appearance, or weather state rather than a separately verified visible cast bar.

## Conflicts and scope boundaries

- Extreme phase one is described as near-identical to Hard by ConsoleGamesWiki, but subsequent Sanuwa color reflection, Turbulence management, manual exit from Bismarck, repeated weather, and Corona damage are Extreme-specific. The guide does not label these as Hard mechanics.
- The primary current source recommends unrestricted parties for farming and a premade party for a synced challenge. This guide deliberately prioritizes the mechanics that still matter when synced rather than offering an unsynced bypass.
- Sources describe weather reactions but do not establish a reliable compass orientation; directional geometry has therefore been omitted.

## Sources

1. [FFXIV datamining: ContentFinderCondition 89, TerritoryType 447, BNpcName 3649](https://github.com/xivapi/ffxiv-datamining), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, retrieved 2026-08-09.
2. [ConsoleGamesWiki: The Limitless Blue (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Limitless_Blue_(Extreme)>), oldid `1490482`, retrieved 2026-08-09.
3. [Blue Mage's Guild of Eorzea: Extreme reclear](https://bluemageguild.wordpress.com/2020/06/10/week-of-6-9-2020-blue-log-the-limitless-blue-extreme-mightier-than-the-expanse-reclear/), retrieved 2026-08-09.
4. [Aspects of Love: Heavensward Extremes](https://aspectsof.love/docs/ffxiv/extremes/heavens/), revision `0e2fdd0`, retrieved 2026-08-09.
5. Authoring packet: `pnpm guides:packet -- --cfc 89 --format md`; generated 2026-08-09 from the
   revisions listed above.

## Still to check in the game

1. Confirm in a current synced run that `BNpcName` 3649 is emitted for Bismarck in territory 447 and that the name fallback behaves correctly.
2. Confirm each listed weather cast presents the exact English cast bar in the live client, including whether the follow-up cast is visible long enough to be useful.
3. Confirm the current duty's post-Carapace exit timing, Turbulence decay timing, Dragonkiller availability window, and whether all named cards remain relevant at the current level-sync item cap.
4. Confirm that no Duty Information objective indexes exist before adding sequence tracking.
