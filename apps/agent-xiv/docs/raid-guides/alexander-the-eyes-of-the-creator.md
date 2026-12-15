# Alexander - The Eyes of the Creator

## Stable identity

- **Duty:** Alexander - The Eyes of the Creator (A9N), CFC 186; territory 580; level 60 normal raid; minimum item level 230; banner image 112188.
- **Explicitly excluded:** CFC 190, _Alexander - The Eyes of the Creator (Savage)_.
- **Tracking:** `sequence`, using verified `BNpcName` targets rather than inferred encounter-code identities: Faust Z (5169), then Refurbisher 0 (5170). No reliable Duty Information objective indexes were found.
- **Local route:** AutoDuty places Faust Z before the interactable hatch/ingress and Refurbisher 0 afterward. This establishes order only.

## Prioritized claims

| Claim / visible cue                                                | Player action                                                                          | Consequence                                                                                      | Evidence / confidence                           |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| Carry a Power Generator beside a scrap pile; lava marks a quadrant | Revive the add, then off-tank it into the marked lava quadrant and kill it before lava | A living add in lava wipes; failed add/lava cycles rebuild the boss toward wiping Scrap Storm    | ConsoleGamesWiki + Gamer Escape; high           |
| Full Metal Faust arrives in northwest and the boss is untargetable | Move away from its proximity arrival; take it southeast and kill it before lava        | Alive in lava is an instant wipe; southeast is last in the reported NW → NE → SW → SE lava order | ConsoleGamesWiki + Gamer Escape; high           |
| Orange markers drop scrap meteors                                  | Stand behind a meteor for the follow-up blast                                          | Otherwise take damage and Bleeding                                                               | ConsoleGamesWiki + Gamer Escape + TJPedia; high |
| Faust Z faces the tank                                             | Both tanks share the frontal hit; party stays behind                                   | Heavy shared cleave can kill an unassisted tank / party members in front                         | Gamer Escape + ConsoleGamesWiki; high           |
| Refurbisher begins a giant frontal cone                            | Go behind it                                                                           | The cone covers most of its front, including tanks                                               | ConsoleGamesWiki + TJPedia; medium              |

## Cast audit and geometry policy

- Local `Action.csv` has rows named Stockpile (6712), Scrap (6713), Scrap Burst (6714), and Scrap Storm (6715), but the duty packet found no matched encounter module and these rows do **not** verify that a named cast is visible or a useful reaction cue. No `castBar` or `castActionIds` were published.
- No arena visual was published. The published lava order and Full Metal Faust travel direction are useful text instructions, but local evidence does not establish a safely normalized arena frame, north, entry orientation, or every hazard boundary.

## Evidence and conflicts

- Local game data establishes duty identity, CFC image, territory, normal difficulty, level/item-level, and the two BNpcName rows. It does not establish mechanic priority or live cast presentation.
- Gamer Escape describes the generator/add/lava loop, Scrap tankbuster, and Scrap Burst meteor cover; ConsoleGamesWiki independently provides the four-quadrant behavior, Full Metal Faust's sequence, and the death/wipe consequences.
- TJPedia repeats the normal-mode Scrap Burst, Scrapline, and Scrap Storm notes but says its content is local-wiki derived, so it is supporting—not independent—evidence.
- Savage sources were used only to avoid conflating CFC 190 with this assignment; no Savage-only timing or mechanics were published.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 186 --format md` (2026-08-09); FFXIV datamining
   `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`.
2. [ConsoleGamesWiki — Alexander - The Eyes of the Creator](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Eyes_of_the_Creator), oldid 1335443, retrieved 2026-08-09.
3. [Gamer Escape — Alexander - The Eyes of the Creator](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Eyes_of_the_Creator), retrieved 2026-08-09 (direct page was bot-blocked; search result supplied the mechanic excerpt).
4. [TJPedia — Alexander - The Eyes of the Creator raid guide](https://www.tjpedia.com/guides/alexander-the-eyes-of-the-creator-raid-guide), retrieved 2026-08-09.

## Still to check in the game

- Verify live target acquisition and whether names have capitalization variants beyond the defensive fallback strings.
- Verify the full generator interaction flow and whether current encounter behavior still exactly matches the reported lava/add sequence.
- Verify whether Stockpile, Scrap Burst, and other named actions display a player-visible cast bar before adding any `castBar` or cast watch.
