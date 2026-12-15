# Castrum Marinum

Retrieved 2026-08-09. This unreviewed guide is only for CFC 762,
**Castrum Marinum** (normal), not Castrum Marinum (Extreme).

## Identity and tracking

- The local duty packet verifies CFC 762, territory 934, trial/normal, level 80, item level 485,
  and banner image 112419. It provides no AutoDuty route or BossMod CFC module.
- The Emerald Weapon is `BNpcName` 9696 and Black Wolf's image is `BNpcName` 9702, from the local
  `BNpcName` sheet. OIDs and BNpcBase IDs are not used as tracking identities.
- Tracking is `phased-single-boss`: target The Emerald Weapon (9696) enters the duty surface;
  target Black Wolf's image (9702) marks the intermission. No Duty Information objective index is
  asserted. The post-intermission return has no independently verified target or cast signal.

## Prioritized evidence matrix

| Priority | Tell                                         | Reaction                                                    | Consequence                                                            | Evidence                              | Confidence |
| -------- | -------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------- | ---------- |
| Lead     | Rotating front/rear cones plus outward rings | Follow the cones and step through ring gaps near the middle | Running outward after the center ring is caught by the rotation        | ConsoleGamesWiki; Gamepur; HungryChad | High       |
| Support  | Three mines; two have +/− tethers            | Project their movement and take the eventual safe side      | Mine circles explode after like charges repel / unlike charges attract | ConsoleGamesWiki; Gamepur; HungryChad | High       |
| Support  | Blue Drop-Down circle after the split        | Stand near its edge and aim the push inward                 | The arena edge is a KO                                                 | ConsoleGamesWiki; Gamepur; HungryChad | High       |
| Support  | Blue directional arrows and one-side circles | Point an open lane away from wall/circles                   | The marked player and anyone clipped are pushed into danger            | ConsoleGamesWiki; Gamepur; HungryChad | High       |
| Support  | + or × markers on all players                | Put line origins at the edge, preserving the center         | Random origins remove the remaining safe space                         | ConsoleGamesWiki; Gamepur             | High       |
| Support  | Three sword pairs arrive in order            | Start at the last pair, then use cleared areas              | Sword lines resolve in landing order                                   | ConsoleGamesWiki; Gamepur; HungryChad | High       |
| Support  | Black Wolf's Image and firing-line soldiers  | Follow each missing-soldier lane                            | A wrong lane is hit by the volleys; image damage transfers to the boss | ConsoleGamesWiki; Gamepur; HungryChad | High       |

## Cast audit

| Card                           | Exact Action data                                                                                                                   | Cast-bar treatment                                                                                                                                   |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Emerald Beam                   | AIDs 21802–21809 are named **Emerald Beam**, each with a 6.0-second local cast                                                      | No `castBar`: sources establish the rotating cone, point-blank circle, and ring visuals as the usable cue, not a confirmed cast-bar presentation.    |
| Magitek Magnetism              | AIDs 21908–21909 are **Magitek Magnetism**, 5.0 seconds                                                                             | No `castBar`: mine circles, signs, and tethers are the reaction cue.                                                                                 |
| Split / Sidescathe / Drop-Down | Split AIDs 21818–21819 (3.0 seconds); Sidescathe AIDs 21823–21826 (4.0 seconds); no separately verified local Drop-Down action name | No `castBar`: the blue ground circle, side telegraph, and player positioning are the evidence-supported cues.                                        |
| Terminus cards                 | Primus 21858 (7.0 seconds), Secundus 21863 (5.0 seconds), Tertius 21867 (5.0 seconds)                                               | No `castBar`: player markers and sword landing order are the usable cues; current sources do not independently establish a visible English cast bar. |
| Fire Away                      | Legio Phantasmatis 21849 (5.0 seconds); Fire Away 21854 (3.0 seconds)                                                               | No `castBar`: target/add appearance and missing-soldier lanes are the reaction cues.                                                                 |

`castActionIds` preserve verified Action identities, but positive `Cast100ms` alone does not justify a
published cast-bar cue.

## Conflicts and checks left

- The sources agree on the included normal-mode mechanics. HungryChad calls the knockback
  **Fastblade**, while ConsoleGamesWiki and Gamepur describe its in-game telegraph/effect as
  **Drop-Down**; the guide names the visible sequence instead of claiming a cast identity.
- HungryChad's Secundus advice is explicitly uncertain, so the guide follows the independently
  corroborated edge placement / central-safe-area principle rather than a fixed party macro.
- No arena visual is published: north, entry direction, and reliable coordinate orientation are not
  established by the evidence.
- A live test should confirm Agent Bridge observes name IDs 9696 and 9702 in the stated states;
  whether `Disruption Field` supplies a stable terminal-phase trigger; the English cast-bar
  appearance for every audited action; and whether there are useful Duty Information objectives.

## Sources

- [ConsoleGamesWiki: Castrum Marinum](https://ffxiv.consolegameswiki.com/wiki/Castrum_Marinum)
- [Gamepur: How to beat Emerald Weapon (Normal)](https://www.gamepur.com/guides/how-to-beat-emerald-weapon-normal-in-final-fantasy-xiv)
- [HungryChad: The Emerald Weapon (Normal) Guide](https://www.hungrychad.com/2020/12/final-fantasy-xiv-emerald-weapon-normal-guide.html)
- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining)
