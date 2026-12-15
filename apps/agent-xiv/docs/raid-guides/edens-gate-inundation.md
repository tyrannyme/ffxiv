# Eden's Gate: Inundation

## Stable identity

- CFC 682: **Eden's Gate: Inundation**; territory 851; normal raid; level 80; minimum item level 425; banner image 112354.
- This note and guide cover normal only, not Eden's Gate: Inundation (Savage).
- The encounter is Leviathan. The packet found no defensible active `BNpcName` row and no BossMod CFC module, so tracking deliberately uses the defensive target name `Leviathan`, with no guessed name ID or objective index.
- Tracking: `single-boss`.

## Prioritized claims

| Priority  | Tell                                      | Action                                                                                    | Evidence/confidence                            |
| --------- | ----------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Lead      | Glowing heads before Undersea Quake       | Stand on the floor they will not destroy: side heads → center; middle head → either side. | Game8, ConsoleGamesWiki, Cavendish; high.      |
| Support   | Water spout at an edge                    | Move close to it to shorten the Tidal Wave knockback, or use immunity.                    | Game8, Eorzean Tavern, Cavendish; high.        |
| Support   | Leviathan tilts for a diagonal blast      | Move opposite the blast; after the middle breaks, repeat from the remaining side.         | Game8, ConsoleGamesWiki, Eorzean Tavern; high. |
| Support   | Expanding puddles and outside blue portal | Stay out of puddles and clear the portal's dive line.                                     | Game8, ConsoleGamesWiki, Eorzean Tavern; high. |
| Support   | Tsunami markers                           | Resolve stack/spread/knockback markers while preserving safe knockback space.             | Game8, Eorzean Tavern, Cavendish; medium.      |
| Reference | Tank tether                               | Tank aims Rip Current away and mitigates; party clears the line.                          | Game8, ConsoleGamesWiki, Eorzean Tavern; high. |

## Cast audit

Action-sheet rows identify the normal encounter's named abilities, including `Temporary Current`, `Undersea Quake`, `Tidal Wave`, `Tsunami`, `Maelstrom`, and `Rip Current`. No card publishes a `castBar`: the available sources corroborate mechanics and visible non-cast tells, but do not independently establish a cast bar as the best player-facing reaction cue. The guide therefore uses the model, heads, spout, portals, puddles, tether, and markers players can directly read.

## Sources

1. [Game8 — E3 Raid Guide (Normal)](https://game8.co/games/Final-Fantasy-XIV/archives/468582), retrieved 2026-08-09. Direct normal-mode mechanic sequence and player actions.
2. [ConsoleGamesWiki — Eden's Gate: Inundation](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Inundation), retrieved 2026-08-09. Independent normal-mode platform, portal, tank-line, and later Quake account.
3. [Eorzean Tavern — E3N Leviathan](https://eorzeantavern.com/e3n-leviathan/), retrieved 2026-08-09. Independent normal-mode visual tells and responses.
4. [Cavendish Quests — Eden Normal](https://cavendishquests.wordpress.com/instances/raids/eden-normal/), retrieved 2026-08-09. Compact independent confirmation of the head, spout, Tsunami, and Maelstrom tells.
5. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC identity and Action sheet; packet generated 2026-08-09.

## Conflicts and checks left

- Sources describe early versus later Undersea Quake differently; both agree that the glowing heads identify the floor to leave. The published lead uses that durable visual rule rather than north/east/west orientation.
- Confirm the active territory-851 Leviathan `BNpcName` in live data before replacing the name-only watch.
- Confirm live target acquisition and that this target watch advances once. No objective index is published.
- Verify cast-bar visibility and timing in-game before adding any `castBar` fields.
- No arena visual: no player-entry/north/orientation evidence was established.
