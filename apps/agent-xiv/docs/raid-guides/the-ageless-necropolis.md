# The Ageless Necropolis

## Stable identity

- CFC 1061 — **The Ageless Necropolis**; normal trial, level 100, minimum item level 725, territory 1295, banner 112612.
- Encounter: Necron, `BNpcName` 14093. Icy Hands are 14094 and looming specters are 14235, but they are mechanic actors, not separate tracked encounters.
- Tracking: `single-boss`, entering on Necron. No Duty Information objective index is asserted. This is the normal CFC, not CFC 1062 (_The Minstrel's Ballad: Necron's Embrace_).

Local identity is from `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv` at ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized, normal-mode claims

| Mechanic                           | Player-visible tell                                   | Command                                    | Consequence                                        | Evidence                    |
| ---------------------------------- | ----------------------------------------------------- | ------------------------------------------ | -------------------------------------------------- | --------------------------- |
| Darkness of Eternity / abyss       | Individual platform, 40-second Doom, three Icy Hands  | Kill hands; use the pads upward            | Doom kills a player who does not return in time    | ConsoleGamesWiki; Icy Veins |
| Fear of Death                      | Purple spawn circles become arms with line telegraphs | Avoid circles and leave the lines          | Spawn damage and avoidable line hits               | ConsoleGamesWiki; Icy Veins |
| Relentless Reaping + Crop Rotation | Four stored circle/donut symbols with diamonds        | Memorize and resolve their displayed order | Repeated point-blank/donut failures                | ConsoleGamesWiki; Icy Veins |
| Mass Macabre                       | Four large floor circles                              | Put four players in each                   | Missed towers create exploding adds                | ConsoleGamesWiki; Icy Veins |
| Specter of Death                   | Two edge hands telegraph wide horizontal lines        | Use the uncovered third                    | Hit drags the player to the abyss/recovery segment | ConsoleGamesWiki; Icy Veins |

The solo recovery is the lead because it is a personal, time-limited failure state; the remaining cards are the compact set of recurring or high-consequence geometry/coordination checks.

## Cast audit

The local normal action rows have positive cast durations for the cast cues used here: Fear of Death `44521` (5.0s), Choking Grasp `44523` (3.0s), Relentless Reaping `44531` (15.0s), Darkness of Eternity `44541` (10.0s), Mass Macabre `44548` (4.0s), Specter of Death `44605` (5.0s), and Invitation `44545` (4.3s). The source guides identify those named casts as encounter cues, so each card uses `castBar`; the action data alone was not treated as sufficient proof of visibility.

## Sources

- Square Enix, [Eorzea Database: The Ageless Necropolis](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8fc44efcf27/) — identity corroboration.
- Console Games Wiki, [The Ageless Necropolis](https://ffxiv.consolegameswiki.com/wiki/The_Ageless_Necropolis) — normal-mode mechanic sequence and consequences.
- Lyra, Icy Veins, [The Ageless Necropolis Trial Guide](https://www.icy-veins.com/ffxiv/the-ageless-necropolis-trial-guide) — independent normal-mode mechanic descriptions.
- Local FFXIV datamining, revision above — CFC/territory/banner, exact `BNpcName`, English action names and cast durations.

## Conflicts and checks left

- Icy Veins calls the final fight segment “Phase Three”; Console Games Wiki calls it “Phase 2.” The guide deliberately uses one boss section and does not expose phase naming.
- No local normal-mode BossMod module or AutoDuty route matched CFC 1061. Action IDs are from the normal action block, not the adjacent Extreme block.
- Verify live target name ID 14093, first target acquisition, action telemetry for the cited normal IDs, and whether Duty Information emits any objective rows. Confirm the abyss pad interaction and every cast-bar cue during a normal Duty Finder run.
- No arena visual: the sources establish lanes but not a sufficiently stable north/entry coordinate frame.
