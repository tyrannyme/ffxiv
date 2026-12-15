# The Limitless Blue (Hard)

Retrieved 2026-08-09. This is a sparse, unreviewed guide for the level 57 Heavensward hard trial, not The Limitless Blue (Extreme).

## Stable identity and tracking

- `ContentFinderCondition` 88: **the Limitless Blue (Hard)**; territory 436; trial / hard; level 57; CFC image 112104. Local source: `ContentFinderCondition.csv` and `TerritoryType.csv` at datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- `BNpcName` 3649 is **Bismarck**. It is the only target identity used for tracking. `mode: "single-boss"` is intentional: the duty packet reports no CFC-specific BossMod module, action IDs, or exact targetable phase actors, so Carapace, Sanuwas, and Corona are not fabricated as watcher phases.
- No `objectiveIndex`: trial objective rows and live bridge behavior are unverified.
- No arena visual: source accounts disagree on cardinal labels for the Dragonkiller ends, and no verified coordinate/orientation frame was found.

## Prioritized reaction claims

| Priority  | Tell → command                                                                        | Consequence                                                                                 | Evidence / confidence                                        |
| --------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Lead      | Bismarck dives beneath the island → use the Field Generator just before the ram.      | Unmitigated Cetacean Rage strips Island Integrity; island failure wipes.                    | ConsoleGamesWiki, Gamer Escape, Thonky; corroborated / high. |
| Support   | Dragonkillers-ready announcement → fire both, board Bismarck, damage Chitin Carapace. | Late harpoons reset the loop; Carapace is immune from the island.                           | ConsoleGamesWiki, Gamer Escape, Thonky; corroborated / high. |
| Support   | Ul'sanuwa and So'sanuwa spawn → tanks separate them; kill both before Breach Blast.   | Proximity buffs the pair; surviving adds make Breach Blast a likely wipe.                   | ConsoleGamesWiki, Gamer Escape, Thonky; corroborated / high. |
| Reference | Vapor Bubbles with rain / thunder → kill in rain, leave in thunder.                   | Rain bubbles create water attacks; destroying thunder bubbles calls heavy player lightning. | ConsoleGamesWiki, Thonky; corroborated / high.               |

## Cast-bar audit

No card uses `castBar`. Cetacean Rage is deliberately keyed to Bismarck's visible dive,
Dragonkillers to a duty announcement, Carapace to the boardable target, Sanuwas to their spawn, and
Vapor Bubbles to weather plus spawn. The authoring packet has no verified CFC 88 action IDs; neither
it nor the practitioner sources establishes an exact player-visible cast bar as the useful cue for
these cards.

## Conflicts and deliberate omissions

- Gamer Escape labels the Dragonkiller ends north/south, while Thonky calls them north/south and describes Bismarck arriving at an eastern edge; ConsoleGamesWiki describes only side-of-platform behavior. The guide gives no directional position or visual.
- Extreme guides add Turbulence-stack and later-phase specifics. They were not used as Hard-mode evidence; the relevant Hard-mode mechanics were independently corroborated by the three listed Hard sources.
- Tornado and water-AoE movement is described by the sources but omitted as self-evident lower-priority avoidance. The Sanuwa card retains tornado danger only where it changes the kill check.

## Sources

1. [ConsoleGamesWiki: The Limitless Blue (Hard)](<https://ffxiv.consolegameswiki.com/wiki/The_Limitless_Blue_(Hard)>), oldid 1439347, retrieved 2026-08-09.
2. [Gamer Escape: The Limitless Blue (Hard)](https://ffxiv.gamerescape.com/wiki/The_Limitless_Blue_%28Hard%29), retrieved 2026-08-09.
3. [Thonky: The Limitless Blue (Hard) — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-limitless-blue-hard), retrieved 2026-08-09.
4. Local `ffxiv-datamining` sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm Bismarck `BNpcName` 3649 is the live Hard-mode target, rather than merely a same-name candidate, before relying on its numeric ID without the name fallback.
- Confirm whether the bridge exposes any useful trial objective rows and whether target transitions can reliably identify boardable Carapace / Corona.
- Verify the Field Generator's live interaction timing and exact island-facing orientation; this guide intentionally gives no fixed positions.
