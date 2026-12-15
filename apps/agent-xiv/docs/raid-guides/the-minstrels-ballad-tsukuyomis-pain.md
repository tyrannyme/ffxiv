# The Minstrel's Ballad: Tsukuyomi's Pain

## Stable identity

- CFC 538 — **The Minstrel's Ballad: Tsukuyomi's Pain**; territory 779; level 70 Extreme trial; minimum item level 350; banner image 112292.
- This is not the normal/story trial **Castrum Fluminis** (CFC 537, territory 778).
- Target identity: Tsukuyomi, `BNpcName` 7225. Tracking is `single-boss`; no Duty Information objective index, targetable phase actor, or reliable phase cast trigger was established.
- The guide targets a synced Extreme group. Unrestricted parties can overgear and skip rotations; the guide intentionally does not present an unsync farming route.

## Prioritized claims

| Claim / tell                                                    | Player action                                                                                   | Consequence                                                          | Evidence                | Confidence |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------- | ---------- |
| Nightfall: gun + “Beg for mercy!” / spear + “Your end is near!” | Gun: all stack; spear: separate tank, healer, DPS groups                                        | Unshared line stack or multiple cleaves can kill / cripple the party | ConsoleGamesWiki; CleeS | High       |
| Suffering phase: Yotsuyu, gauge, tethered specters              | Burn tethered attackers first; gather untethered packs; burn Zenos when targetable              | Gauge reaching 100 wipes                                             | ConsoleGamesWiki; CleeS | High       |
| Supreme Selenomancy: black/white floor and four starting stacks | Immediately cross to opposite color; then use opposite-colored puddle for Antitwilight/Perilune | Five matching stacks or wrong Veil is lethal                         | ConsoleGamesWiki; CleeS | High       |
| Bright/Dark Blade with moon stance                              | Bright → Tsukuyomi’s right; Dark → her left; close on New Moon / far on Full Moon               | Cleave and accompanying moon hit apply severe damage / Damage Down   | ConsoleGamesWiki; CleeS | High       |
| Torment Unto Death                                              | Face away, mitigate, then tank-swap                                                             | Vulnerability-debuffed tank cannot safely take the next one          | ConsoleGamesWiki; CleeS | High       |

## Cast audit

The local English `Action` sheet confirms timed casts, but cast treatment is published only where both practitioner sources describe the cast as a useful reaction cue.

| Card                         |                        Action IDs | Cast treatment                                                                                                                    |
| ---------------------------- | --------------------------------: | --------------------------------------------------------------------------------------------------------------------------------- |
| Nightfall                    |                      11196, 11197 | `Nightfall` (4.0s) is a reaction cue; weapon / spoken tell resolves gun vs spear.                                                 |
| Supreme Selenomancy sequence | 11952, 11222, 11217, 11223, 11224 | `Supreme Selenomancy` starts the color problem; Lunar Halo, Moonfall, Antitwilight, and Perilune are named sequential follow-ups. |
| Bright / Dark Blade          |                      11227, 11226 | Both are timed casts and player-facing directional cues.                                                                          |
| Suffering adds / Torment     |                                 — | No cast-bar card: the useful tells are add/tether state and the tankbuster situation, respectively.                               |

## Geometry and conflicts

- No arena visual. The sources describe the mechanics but do not establish a single safe north/boss-facing coordinate frame. “Right” and “left” are explicitly relative to Tsukuyomi.
- Moonfall placement has published clock/edge conventions. The guide keeps only the invariant, wipe-preventing instruction: separate meteors and preserve an opposite-color puddle.
- Both current sources agree on the opening Nightfall weapon cues, Suffering priority, color-reset/Veil logic, and Blade directions. No source conflict affects the published cards.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`, `Action.csv`. Confirms CFC/territory/banner/level/iLvl, Tsukuyomi row 7225, and listed action names / cast durations.
2. [FFXIV Console Games Wiki — The Minstrel's Ballad: Tsukuyomi's Pain](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Tsukuyomi%27s_Pain), retrieved 2026-08-09. Current duty identity and full strategy mechanics.
3. [CleeS — The Minstrel's Ballad: Tsukuyomi's Pain](https://clees.me/guides/tsukuyomi-ex/), retrieved 2026-08-09. Independent mechanic explanations and visible tells.

## Still to check in the game

- Confirm the exact live Tsukuyomi target name ID in a CFC 538 run (local sheet evidence says 7225; the duty packet did not find a module).
- Confirm whether the bridge exposes any useful cast events during transitions; none are required for the intentionally single-boss tracker.
