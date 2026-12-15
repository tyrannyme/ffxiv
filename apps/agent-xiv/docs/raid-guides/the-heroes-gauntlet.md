# The Heroes' Gauntlet

## Stable identity

- Content Finder Condition: **737**, The Heroes' Gauntlet; territory **916**; normal level-80 dungeon; minimum item level **460**; CFC image **112399**.
- Tracking mode: `sequence`. No objective indexes are published: the packet cannot verify the live Duty Information mapping. Target triggers use live `BNpcName` rows, not OIDs: Spectral Thief **9505**, Spectral Necromancer **9508**, and Spectral Berserker **9511**.
- The guide has no arena visual. Although BossMod establishes arena shapes, no north/entry/orientation evidence was verified.

## Prioritized claims

| Encounter            | Tell → action                                                                                                                                                                              | Consequence / confidence                                                        | Evidence                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Spectral Thief       | Tethered ground arrows and green countdown orbs → move to the lane left empty at the _destinations_, not the Thief's original position. Clear Chicken Knife lines first during Shadowdash. | Vulnerability stacks; high.                                                     | ConsoleGamesWiki, Thonky, Prima, Digital Trends; BossMod confirms the associated circle/line shapes.         |
| Spectral Thief       | Personal circle markers → spread.                                                                                                                                                          | Overlap damage; high.                                                           | ConsoleGamesWiki, Thonky; BossMod action 21455 is a 6s player-targeted circle.                               |
| Spectral Necromancer | Dark/smoky Necrobomb tethers → spread before the zombies root targets and burst.                                                                                                           | A player must take their own explosion, but overlaps are lethal; high.          | ConsoleGamesWiki, Thonky, Prima, Digital Trends; BossMod verifies crawling tether, root/bait, and 8y bursts. |
| Spectral Necromancer | Light-tether corpses glow → group them, then leave before Necroburst.                                                                                                                      | Unmarked explosions; high.                                                      | ConsoleGamesWiki, Thonky, Prima, Digital Trends; BossMod verifies the 8y burst.                              |
| Spectral Berserker   | Wild Rampage cast after Wild Rage craters → enter a crater late, then leave immediately.                                                                                                   | The crater is shelter from the room-wide attack but builds A Bit Berserk; high. | ConsoleGamesWiki, Thonky, Prima, Digital Trends; BossMod verifies the crater safe-zone inversion.            |
| Spectral Berserker   | Personal Falling Rock circles, then individual stack markers → spread and use each player's own rubble.                                                                                    | The follow-up stack is not shared normally; high.                               | ConsoleGamesWiki, Thonky, Prima, Digital Trends; BossMod verifies 6y individual rubble stacks.               |
| Spectral Berserker   | Boss turns repeatedly → dodge behind after each Raging Slice.                                                                                                                              | Repeated unmarked line; high.                                                   | ConsoleGamesWiki, Thonky, Prima, Digital Trends; BossMod verifies sequential 6y lines.                       |

Trash was intentionally omitted. Current sources describe ordinary trash or broad blue NPC attack indicators, but do not establish a sufficiently universal, reaction-critical instruction.

## Cast-bar audit

`Necromancy → Necroburst`, `Wild Rampage`, `Wild Anguish`, and `Raging Slice` have positive Action-sheet cast times and BossMod confirms their casts/shapes. Practitioner sources describe each as a usable recognition point, so they receive `castBar` treatment. Spectral Gust is a helper cast with a personal marker as the useful cue, so it remains plain text. Dash/Shadowdash are likewise keyed to tethered destinations and countdown orbs, not an identified player-facing cast.

## Conflicts and checks left

- Sources use both **Dash/Shadowdash** and the underlying helper action names; no asserted cast-bar name was available for the dash card.
- Thonky calls the last line attack “Raging Strike,” while the English Action sheet and BossMod call it **Raging Slice**; the guide uses the structured-data name.
- A live test should confirm target display casing/aliases, Duty Information objective indexes,
  cast-bar visibility, and whether `Distant Ideal:` appears in the final target name.

## Sources

1. [The Heroes' Gauntlet — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Heroes%27_Gauntlet), retrieved 2026-08-09.
2. [The Heroes' Gauntlet — Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-heroes-gauntlet), retrieved 2026-08-09.
3. [The Heroes' Gauntlet Guide — Prima Games](https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-heroes-gauntlet-guide), retrieved 2026-08-09.
4. [How to fight the spectral spooks — Digital Trends](https://www.digitaltrends.com/gaming/heroes-gauntlet-dungeon-boss-guide-ff14-5-3/), retrieved 2026-08-09.
5. Local `.repos/BossMod` modules for CFC 737 at `9892d815b520f0f9501ac4fee2d3241b7d13e31d` and local FFXIV datamining sheets at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
