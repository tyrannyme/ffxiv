# Windurst: The Third Walk

## Stable identity

- CFC 1117 — Windurst: The Third Walk; territory 1368; normal alliance raid; level 100; minimum item level 755; banner image 112661.
- Tracking mode: `sequence`; Duty Information objective indexes were not verified. Sections advance through target identity instead.
- Verified local `BNpcName` IDs: Shantotto the Demon 14778; Alexander Resurrected 14529; Promathia 14779; Shinryu Paradox 14729; Hollow King 14730.

## Prioritized claims

| Encounter   | Tell / cast                                         | Player action                                                                 | Consequence                                                                        | Evidence                                      |
| ----------- | --------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------- |
| Shantotto   | Diagrammatic Doorway: ordered ley-line tethers      | Memorize the order and follow each ley line; leave the last one for Blizzard. | Losing the sequence causes repeated donut/point-blank hits and cascading deaths.   | Icy Veins, nowff14, BossMod 50200–50204       |
| Shantotto   | Aero Dynamics: direction marker after cliffs        | Use a north/south cliff as the knockback stopper.                             | A bad landing falls off the arena.                                                 | Icy Veins, nowff14, BossMod 50198–50382       |
| Alexander   | Perfect Defense: four Gordius Systems and a gauge   | Kill every system; change targets during Karmic Shielding.                    | The add-phase gauge is a shared damage check; reflected damage can kill attackers. | Icy Veins, nowff14, BossMod 50149/50686       |
| Alexander   | Radiant Sacrament: advancing floor columns          | Wait beside a late column, then step into cleared space.                      | Crossing active columns produces avoidable alliance damage/deaths.                 | Icy Veins, nowff14, BossMod 50140/50141       |
| Promathia   | False Genesis: three island adds                    | Kill the local Memory Receptacle, then use light bridges to help.             | Unfinished islands fail the shared add check; Empty Seed can knock players off.    | Icy Veins, nowff14, BossMod 50343/50349       |
| Promathia   | Infernal Deliverance: three towers in heavy puddles | Fill every tower, then leave immediately.                                     | Empty towers fail; the follow-up explosion and Heavy cause deaths.                 | Icy Veins, nowff14, BossMod 50334/50335/50565 |
| Shinryu     | Cataclysmic Vortex: timed command symbol            | Stop, move, look away, or face the boss as instructed.                        | Failure sets HP to 1; tanks can immediately die to autos.                          | Icy Veins, BossMod 49121/49123                |
| Shinryu     | Cosmic Breath / Cosmic Tail                         | Move to the opposite floor.                                                   | The hit covers one entire platform.                                                | Icy Veins, nowff14, BossMod 49105–49110       |
| Hollow King | Celestial Trail: successive towers                  | Soak one, then allow non-debuffed players to take the next.                   | Reusing a player with the tower debuff leaves later towers uncovered.              | Icy Veins, BossMod 49139–49143                |

## Cast audit

- `Diagrammatic Doorway`, `Aero Dynamics`, `Perfect Defense`, `Radiant Sacrament`, `False Genesis`, `Infernal Deliverance`, `Cataclysmic Vortex`, `Cosmic Breath`, and `Cosmic Tail` have positive cast times in local Action data. They receive cast-bar treatment only where the practitioner sources also establish that exact cast as a useful reaction cue.
- `Celestial Trail` is deliberately plain text. The useful cue is the spawned towers and their debuff, not a dependable cast-bar read.
- No arena visual: safe locations are relative to live tether order, platform routing, and evolving floor telegraphs. North/boss-facing orientation was not independently verified.

## Sources

1. [Icy Veins — Windurst: The Third Walk Alliance Raid Guide](https://www.icy-veins.com/ffxiv/windurst-the-third-walk-alliance-raid-guide), retrieved 2026-08-09. Independent English mechanic, platform, tower, and add-check descriptions.
2. [nowff14 — Windurst: The Third Walk guide](https://nowff14.blogspot.com/2026/04/FF14-EOV3.html), retrieved 2026-08-09. Independent player-facing tell and resolution descriptions.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC, territory, banner, Action names/cast durations, and `BNpcName` identity.
4. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `Modules/Dawntrail/Alliance/A31ShantottoTheDemon` through `A36ShinryuParadox`: action IDs, shapes, add state, and failure sequencing.

## Conflicts and checks left

- Icy Veins calls the final Vortex instruction sequence `Cataclysmic Vortex`; the local module names the same visible event `Cataclysmic Vortex` and shows the failure action separately. Published advice keeps the player-visible event name.
- Confirm the Agent Bridge observes Hollow King `BNpcName` 14730 and its target switch consistently after Shinryu Paradox.
- Confirm the exact wipe severity and minimum-item-level tuning of Perfect Defense, False Genesis, Infernal Deliverance, and Celestial Trail. This guide treats them as high-consequence alliance coordination checks, not a claim that every miss is an instant wipe.
- Confirm live Duty Information objective rows before assigning `objectiveIndex` values, and confirm all cast-bar strings against the English client.
