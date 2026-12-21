# Last run

Each group keeps the patch and date of its own last check. The patch is the game's version in `ffxivgame.ver`. An empty line means that nobody compared the group with a source yet.

| Group | Patch | Date | Checked against |
| --- | --- | --- | --- |
| Raid guides: names and numbers | 2026.11.25 | 2026-12-15 | The game's files, with `DevHost guides`: 54 differences, all fine |
| Raid guides: the advice | 2026.11.25 | 2026-12-15 | 257 of 297 guides, card by card, see [below](#raid-guides-where-the-check-stopped) |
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

Every card of 257 guides was compared, the way [guides.md](guides.md) says. Of 1485 old cards 590 needed a fix, from a missing cast number to a wrong safe side. With 150 of them somebody could have died. 731 cards are new. The sources were BossMod at `ca33ad6`, BossModReborn at `7a157cc`, cactbot at `36b206c`, the game's files, and written guides, which each guide names. `checkedOn` in a guide is the day on which all of its cards had proof.

**Not checked yet**, 40 guides. They have no `checkedOn`:

a-relic-reborn-the-chimera, a-relic-reborn-the-hydra, battle-in-the-big-keep, battle-on-the-big-bridge, pharos-sirius, sastasha-hard, snowcloak, the-akh-afah-amphitheatre-hard, the-binding-coil-of-bahamut-turn-1, the-binding-coil-of-bahamut-turn-2, the-binding-coil-of-bahamut-turn-3, the-binding-coil-of-bahamut-turn-4, the-binding-coil-of-bahamut-turn-5, the-bowl-of-embers-hard, the-bowl-of-embers, the-chrysalis, the-dragons-neck, the-final-coil-of-bahamut-turn-1, the-final-coil-of-bahamut-turn-2, the-final-coil-of-bahamut-turn-3, the-final-coil-of-bahamut-turn-4, the-howling-eye-hard, the-howling-eye, the-keeper-of-the-lake, the-lost-city-of-amdapor, the-navel, the-porta-decumana, the-praetorium, the-second-coil-of-bahamut-turn-1, the-second-coil-of-bahamut-turn-2, the-second-coil-of-bahamut-turn-3, the-second-coil-of-bahamut-turn-4, the-stone-vigil-hard, the-striking-tree-hard, the-sunken-temple-of-qarn-hard, the-tam-tara-deepcroft-hard, the-wanderers-palace, the-whorleater-hard, thornmarch-hard, urths-fount

**One card without proof**, so no `checkedOn` either:

| Guide | What nobody could prove |
| --- | --- |
| origenics | That the enemies of the first pull hit the tank extra hard |
| xelphatol | That the Warballoon has to die before the enemies on the ground |
| alexander-the-soul-of-the-creator | That one add that lives in the Time Gate wipes the party in normal |
| brayfloxs-longstop-hard | That the Footman calls the Gobbie Beaks |
| haukke-manor-hard | That the purple lights on the wall shoot lines |

**Second look.** A different agent compared every extreme and the chaotic raid again, and a sample of the others: 121 guides. In about a third of them it still found something that could kill, and that is fixed. The last nine were the alliance raids of A Realm Reborn, Heavensward and Stormblood, on 2026-12-21, with BossMod at `f078ceb` and BossModReborn at `2b65158`. From these batches nobody looked at any guide twice. Take a sample of two or three for every six of these:

alexander-the-arm-of-the-father, alexander-the-arm-of-the-son, alexander-the-breath-of-the-creator, alexander-the-burden-of-the-father, alexander-the-burden-of-the-son, alexander-the-cuff-of-the-father, alexander-the-cuff-of-the-son, alexander-the-eyes-of-the-creator, alexander-the-fist-of-the-father, alexander-the-fist-of-the-son, alexander-the-heart-of-the-creator, alexander-the-soul-of-the-creator, alphascape-v1, alphascape-v2, alphascape-v4, amdapor-keep-hard, baelsars-wall, brayfloxs-longstop, brayfloxs-longstop-hard, castrum-fluminis, castrum-meridianum, containment-bay-p1t6, containment-bay-s1t7, containment-bay-z1t9, copperbell-mines, copperbell-mines-hard, cutters-cry, dzemael-darkhold, emanation, halatali, halatali-hard, haukke-manor, haukke-manor-hard, hells-kier, hells-lid, hullbreaker-isle, hullbreaker-isle-hard, kugane-castle, kugane-ohashi, neverreap, pharos-sirius-hard, saint-mociannes-arboretum, saint-mociannes-arboretum-hard, sastasha, sigmascape-v4, sohm-al, sohm-al-hard, sohr-khai, the-aery, the-aetherochemical-research-facility, the-antitower, the-aurum-vale, the-burn, the-cloud-deck, the-drowned-city-of-skalla, the-dusk-vigil, the-dying-gasp, the-final-steps-of-faith, the-fractal-continuum, the-fractal-continuum-hard, the-great-gubal-library, the-great-gubal-library-hard, the-great-hunt, the-jade-stoa, the-limitless-blue-hard, the-lost-city-of-amdapor-hard, the-pool-of-tribute, the-royal-menagerie, the-seat-of-sacrifice, the-singularity-reactor, the-stone-vigil, the-sunken-temple-of-qarn, the-tam-tara-deepcroft, the-thousand-maws-of-toto-rak, the-vault, the-wreath-of-snakes, thok-ast-thok-hard, xelphatol

**Small bosses without a section**: the Dark Crusader in the-orbonne-monastery, Xun-Zi and Meng-Zi (9921) in the-tower-at-paradigms-breach, the lions (11294) in aglaia, and the Demon Walls before Ferdiad in amdapor-keep-hard.

**Open questions**, left out of the cards: where to stand under Kraken's arm at Clearout in hullbreaker-isle, whether Gobbieboom can wipe the group in alexander-the-breath-of-the-creator, and whether the faster pair of planets crashes first in the-minstrels-ballad-endsingers-aria. Deathstream in syrcus-tower kills in the middle, but only written guides say so. In the-orbonne-monastery, whether a tank with Crush Helm on dies when nobody cleanses it. In labyrinth-of-the-ancients, whether the Iron Giants of Atomos wipe the raid when a lane has too few players.

## Differences that are fine

The guide check lists 54. None is a wrong fact.

- 46 times "the card never says the name of its cast". The card has the number of the cast, and its name says what players call it: Bomb Boulders instead of Burst.
- 8 times "enemy has another name". The section is named after a group, a place or the duty: alexander-the-cuff-of-the-father, castrum-marinum-extreme, cinder-drift-extreme, edens-verse-furor, jeuno-the-first-walk, san-doria-the-second-walk, the-meso-terminal and the-puppets-bunker.

Look closely when a new one has another number of a boss, or a cast with the name of something else.

41 timed nodes in Heavensward zones have other coordinates in Garland Tools. Ours use the game's own formula and are closer to the wiki.

Some articles about the housing lottery are a day off. Ours follows the Lodestone: five days of entries, then four of results.

## Waiting

- Go on with the raid guides where [the check stopped](#raid-guides-where-the-check-stopped), then ask Agent XIV the ten questions and release. Neither was done in this run.
- Compare what the player has left with the game's own windows. Least sure: hunt bills, and when the next treasure map can be gathered. Only the player can do that: Showby ask 1913, not answered yet.
- Six disputed fish: 4918, 14218, 23055, 23056, 24203 and 44344. Their times aren't shown.
- 88 lines "no guide": mostly savage and ultimate raids, and variant and criterion dungeons.
