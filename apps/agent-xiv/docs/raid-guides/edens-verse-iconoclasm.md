# Eden's Verse: Iconoclasm

Research date: 2026-08-09. Scope: normal mode only (E7N / CFC 726), not Eden's Verse: Iconoclasm (Savage).

## Stable identity

- Content Finder Condition: `726` (`Eden's Verse: Iconoclasm`)
- Territory: `904`; normal raid; level 80; minimum item level 455; banner image `112389`
- Encounter: the Idol of Darkness, `BNpcName` row `9298`
- Tracking: `single-boss`. No verified Duty Information objective index is available, so target acquisition is the only entry signal and completion remains duty-driven.

The identity fields were checked against English `ContentFinderCondition`, `TerritoryType`, `BNpcName`, and `Action` at `xivapi/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Evidence matrix

| Claim                                                     | Player-visible tell                              | Action                                                    | Consequence                                                | Evidence                                              | Confidence |
| --------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------- | ---------- |
| Words of Night requires the opposite colour               | Astral/Umbral effect and white/purple bird lanes | Take the opposite-colour lane; re-read the swapped effect | Wrong-colour damage is usually fatal                       | Console Games Wiki, Prima, Twinfinite                 | High       |
| Words of Motion resolves in bird spawn order              | Two birds form before the other two              | Start in a late lane; move into a cleared first lane      | A bird lane deals heavy damage                             | Console Games Wiki, Prima, Digital Trends, Twinfinite | High       |
| Portals repeat the bird attack from their matching colour | A bird enters a red or blue portal               | Track its matching-colour exit and timing                 | The apparent safe lane is hit again                        | Console Games Wiki, Prima, Digital Trends             | High       |
| Away with Thee moves each player to their linked marker   | Linked voidgate pair around the player           | Face and place the destination safely                     | Teleporting to the edge or an overlapping hazard is lethal | Console Games Wiki, Prima, Digital Trends, Twinfinite | High       |
| The Idolatry phase is a burn check                        | Two Idolatry adds spawn                          | Tanks collect adds; party burns both                      | Explosion wipes if adds survive                            | Console Games Wiki, Prima, Digital Trends             | High       |
| Black Smoke towers require coverage after the teleport    | Two towers and Away with Thee                    | Send at least one player to each tower                    | An unsoaked tower deals typically fatal raid damage        | Console Games Wiki, Prima, Digital Trends, Twinfinite | High       |

## Cast audit

- Published: `Away with Thee` (`Action` 19513). Local data records its three-second cast; Digital Trends identifies the cast as the player-facing setup for linked-gate positioning. It is the only included cast bar because its cast begins the forced-teleport planning window.
- Not published as cast bars: `Words of Motion` (19499), `Words of Night` (19500), `Unjoined Aspect` (19515), and `Black Smoke` (19542). The useful reaction cues are the birds, current colour effect, portals, and towers—not merely the cast names. Action data establishes timing but not cast-bar utility.
- `Unshadowed Stake`, `Empty Wave`, `False Twilight`, `Silver Sledge`, and `Silver Shot` are omitted from this sparse pass: conventional reactions or lower priority than the lane/portal sequence. No uncertain add placement, interruption, or kill-order guidance is published.

## Editorial decisions and conflicts

- Words of Night is the lead because colour matching repeatedly causes lethal individual failures and later overlaps portals.
- No arena visual is published. Sources establish relative lanes and portal routing but not a verified coordinate frame, entry orientation, or stable north convention.
- Sources differ on detailed Idolatry placement; the guide therefore only assigns tank pickup and the wipe-preventing burn requirement.
- The guide does not assert an objective index, full timeline, or live completion signal.

## Sources

- [Eden's Verse: Iconoclasm — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Iconoclasm)
- [Eden's Verse: Iconoclasm Guide — Prima Games](https://primagames.com/gaming/final-fantasy-xiv-eden-iconoclasm-guide)
- [E7 normal raid guide — Digital Trends](https://www.digitaltrends.com/gaming/ffxiv-e7-normal-guide-edens-iconoclasm/)
- [Eden's Verse Iconoclasm E7 Raid Guide — Twinfinite](https://twinfinite.net/guides/ffxiv-edens-verse-iconoclasm-e7-raid-guide/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm target acquisition on the Idol of Darkness advances the guide exactly once with `BNpcName` 9298.
- Confirm normal-mode action `19513` has the current English cast-bar text `Away with Thee` and is visible early enough to be a useful cue.
- Confirm current synced behaviour for portal exits and the Black Smoke tower timing after Away with Thee.
- Confirm duty completion is detected without an objective-index trigger.
