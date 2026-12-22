# Last run

Each group keeps the patch and date of its own last check. The patch is the game's version in `ffxivgame.ver`. An empty line means that nobody compared the group with a source yet.

| Group | Patch | Date | Checked against |
| --- | --- | --- | --- |
| Raid guides: names and numbers | 2026.11.25 | 2026-12-21 | The game's files, with `DevHost guides`: 61 differences, all fine |
| Raid guides: the advice | 2026.11.25 | 2026-12-21 | All 297 guides, card by card, see [below](#raid-guides-where-the-check-stopped) |
| Fish | 2026.11.25 | 2026-12-15 | Carbuncle Plushy at `f5a51e5`, 1106 compared with GatherBuddy at `a33f3af`: 16 fixed, 6 disputed. GatherBuddy doesn't have 43903 to 43906 |
| Boats, weather and timed nodes | 2026.11.25 | 2026-12-15 | Boats: priestkos/ocean-fishing and GatherBuddy agree on all 144 for both lines, and two dated voyages match published schedules. Weather: 77 zones match eorzea-weather.com. Nodes: the hours of all 219 timed nodes in Garland Tools |
| Fixed times | 2026.11.25 | 2026-12-15 | The game's own texts, for all of them |
| Limits and what the player has left | 2026.11.25 | 2026-12-15 | The limits: the game's texts (`HowToPage` 1441 and 501, `DescriptionString` 1643, `Addon` 5610). What is read from memory is not compared with the game's windows yet, see [Waiting](#waiting) |
| Numbers written in the code | 2026.11.25 | 2026-12-15 | The game's files |
| Items, gear, prices and news | 2026.11.25 | 2026-12-15 | Garland Tools, Universalis and both news pages answer for items and posts of 7.5x. xivgear.app has no set for WHM, SCH, AST, SGE, BLM, BLU and BST |
| What the AI is told | 2026.11.25 | 2026-12-15 | The game's files |
| XIV ntfy | 2026.11.25 | 2026-12-15 | `LogMessage` for each number, FFXIVClientStructs at `f908f25` for each window. Not compared: the 45 seconds to accept a duty, and the logout codes |
| What players read | 2026.11.25 | 2026-12-15 | What the plugins do |

## Raid guides: where the check stopped

Every card of all 297 guides was compared, the way [guides.md](guides.md) says. In the first 257, of 1485 old cards 590 needed a fix, from a missing cast number to a wrong safe side. With 150 of them somebody could have died. 731 cards are new. The sources were BossMod at `ca33ad6`, BossModReborn at `7a157cc`, cactbot at `36b206c`, the game's files, and written guides, which each guide names. `checkedOn` in a guide is the day on which all of its cards had proof.

**The first pull of origenics** kills tanks who don't expect it. Of the written guides only Icy Veins says so, but the owner confirmed it on 2026-12-21. Don't cut a card marked `player-reviewed`: ask the owner.

**Second look.** Every guide had one by 2026-12-21, card by card, by a different agent than the first: 112 on 2026-12-15 and 185 on 2026-12-21, with BossMod at `f078ceb` and BossModReborn at `2b65158`. It kept finding things that could kill, also in guides whose batch had passed with a sample of two or three.

**Thin proof.** BossMod has nothing for turn 3 of the first Coil, for Second Coil and for Final Coil: those rest on cactbot, the `Action` sheet and written guides. For the-porta-decumana and the-praetorium nobody found a written guide of the current fight that doesn't copy the wiki. The self-detonating colossus of the-ghimlyt-dark is only in BossMod, so its card is marked unverified.

**Small bosses without a section**: the Dark Crusader in the-orbonne-monastery, Xun-Zi and Meng-Zi (9921) in the-tower-at-paradigms-breach, the lions (11294) in aglaia, and the Demon Walls before Ferdiad in amdapor-keep-hard.

**Open questions**, left out of the cards: where to stand under Kraken's arm at Clearout in hullbreaker-isle, whether Gobbieboom can wipe the group in alexander-the-breath-of-the-creator, and whether the faster pair of planets crashes first in the-minstrels-ballad-endsingers-aria. Deathstream in syrcus-tower kills in the middle, but only written guides say so. In the-orbonne-monastery, whether a tank with Crush Helm on dies when nobody cleanses it. In labyrinth-of-the-ancients, whether the Iron Giants of Atomos wipe the raid when a lane has too few players. In containment-bay-p1t6 the card says to go where there are fewer meteors, but the wiki says blue ones weigh as much as three, and nothing else shows blue ones in normal. In the-howling-eye-hard, whether the pillars still stand when Garuda's sisters cast Mistral Shriek in the second phase. In alexander-the-cuff-of-the-son, whether to share Compressed Water or carry it away. In dohn-mheg, whether Toad Choir is 150 or 120 degrees wide. In sigmascape-v2, what cast 10246 is: the game names it Possession, no code has it. In edens-promise-eternity, whether Titan's small boulders come once or twice. In brayfloxs-longstop-hard, whether Oversurge itself sets off the puddles: the wiki says so, BossMod says it doesn't. In the-dragons-neck, whether Snortsault in the last phase is cast 3119: the wiki describes one huge push and four Snorts there, so the card about rotating winds would be wrong.

## Differences that are fine

The guide check lists 61. None is a wrong fact.

- 53 times "the card never says the name of its cast". The card has the number of the cast, and its name says what players call it: Bomb Boulders instead of Burst.
- 8 times "enemy has another name". The section is named after a group, a place or the duty: alexander-the-cuff-of-the-father, castrum-marinum-extreme, cinder-drift-extreme, edens-verse-furor, jeuno-the-first-walk, san-doria-the-second-walk, the-meso-terminal and the-puppets-bunker.

Look closely when a new one has another number of a boss, or a cast with the name of something else.

41 timed nodes in Heavensward zones have other coordinates in Garland Tools. Ours use the game's own formula and are closer to the wiki.

Some articles about the housing lottery are a day off. Ours follows the Lodestone: five days of entries, then four of results.

## Waiting

- Released as Agent XIV 0.2.0 on 2026-12-21. The ten questions, asked the same day: eight answers were right. One left out that the fish to catch first needs Ambitious Lure, because the tool didn't say so, and that is fixed. The gear for White Mage came from the web, and its set exists, but the names it gave couldn't be confirmed.
- Compare what the player has left with the game's own windows. Least sure: hunt bills, and when the next treasure map can be gathered. Only the player can do that: Showby ask 1913, not answered yet.
- Six disputed fish: 4918, 14218, 23055, 23056, 24203 and 44344. Their times aren't shown.
- 88 lines "no guide": mostly savage and ultimate raids, and variant and criterion dungeons.
