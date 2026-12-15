# The Strayborough Deadwalk

## Stable identity

- **CFC 981** — The Strayborough Deadwalk; normal Dawntrail dungeon, level 100, item level 670; territory 1204; banner image 112561.
- The current local `BNpcName` sheet supplies defensive target identities: **13073** His Royal Headness Leonogg I, **12760** Jack-in-the-Pot, and **12763** Träumerei. These are BNpcName rows, not OIDs or BNpcBase IDs.
- Tracking is `sequence`. `objectiveIndex` is deliberately omitted: the packet has no verified Duty Information rows or live Agent Bridge result.

## Prioritized reaction claims

| Encounter       | Tell                                      | Action                                           | Consequence                                             | Evidence / confidence                |
| --------------- | ----------------------------------------- | ------------------------------------------------ | ------------------------------------------------------- | ------------------------------------ |
| First area      | Large Stray Memory starts its huge cone   | Stun it or leave the telegraph                   | Large avoidable hit                                     | CGWiki — medium                      |
| Leonogg I       | Edge puppets begin repeated charges       | Preserve a path around every doll                | Bind and Benoggined leave you exposed during overlaps   | CGWiki, Icy Veins — high             |
| Leonogg I       | A floating head appears at your position  | Move off its original location                   | Falling Nightmare applies action-preventing Benoggined  | CGWiki, Icy Veins — high             |
| Jack-in-the-Pot | Ghost tethers a cup before spinning       | Track it; resolve by another cup                 | The tethered cup uses a large late explosion            | CGWiki, Icy Veins, local data — high |
| Jack-in-the-Pot | Kettles fill cup groups in order          | Begin at the last group, then use cleared space  | Puddles deal damage and Bleeding                        | CGWiki, Icy Veins — high             |
| Final pull      | Large Stray Dolls repeatedly pulse damage | Use party mitigation and AoE healing             | Repeated raidwide damage                                | CGWiki, Icy Veins — medium           |
| Träumerei       | Panels light before a ward                | Toggle Ghostly Guise for the incoming ward       | Ghostduster kills spirits; Fleshbuster kills the living | CGWiki, Icy Veins — high             |
| Träumerei       | Panel and Stray Geist tether appear       | Become a ghost and stretch tether through debris | Insufficient stretch causes heavy Ill Intent damage     | CGWiki, Icy Veins — high             |

## Cast and geometry audit

- Local Action data confirms `Team Spirit` (36527), `Tricksome Treat` (36720), `Piping Pour` (36723), `Ghostduster` (37145), `Fleshbuster` (37148), and relevant `Bitter Regret` variants. The local Splatoon preset also connects selected IDs to this territory and BNpcName rows.
- No `castBar` is published. Every card reacts first to geometry, tethers, panels, or actor movement; local action data alone does not prove that any cast name is the best live reaction cue.
- No arena visual is published. The orientation, player entry edge, and reliable lane geometry have not been validated against a current video or live screenshot.

## Conflicts and checks left

- Icy Veins calls the second-boss objects “teapots” in one description while CGWiki consistently describes teacups with kettles. The guide uses the visible cup/tether/fill sequence, not this terminology distinction.
- Icy Veins says the final trash is a high-HP threat; CGWiki specifically identifies repeating `Slapstick` raidwide damage. The published note is limited to the shared actionable mitigation advice.
- Verify target name IDs and encounter acquisition in Agent Bridge, live Duty Information objective ordering, and whether any listed action's cast bar is a materially faster cue before adding `objectiveIndex`, cast triggers, or `castBar` metadata.

## Sources

1. [The Strayborough Deadwalk — FFXIV Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Strayborough_Deadwalk), oldid 1490639; retrieved 2026-08-09.
2. [The Strayborough Deadwalk Full Dungeon Guide — Icy Veins](https://www.icy-veins.com/ffxiv/the-strayborough-deadwalk-full-dungeon-guide), Lyra, 2024-11-13; retrieved 2026-08-09.
3. Local `.repos/ffxiv-datamining/csv/en/{ContentFinderCondition,BNpcName,Action}.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; local `.repos/Splatoon/Presets/Dawntrail/Dungeons/100 - The Strayborough Deadwalk.md`.
4. Local `pnpm guides:packet -- --cfc 981 --format md`, generated 2026-08-09.
