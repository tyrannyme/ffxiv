# Memoria Misera (Extreme)

## Stable identity

- CFC 725: **Memoria Misera (Extreme)**; territory 913; Shadowbringers Extreme
  trial; level 80; minimum item level 470; banner image 112381.
- The encounter target is **Varis yae Galvus**, BNpcName row 9341. The authoring packet has no
  objective rows, route, BossMod CFC module, or target/action mapping, so the guide tracks a single
  boss by verified BNpcName rather than objectives or cast IDs.
- This is the eight-player Extreme trial, not the similarly themed solo duty.

## Prioritized reaction claims

| Claim                                                                      | Player-visible tell                                                     | Response                                                                           | Evidence                                          | Confidence |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------- | ---------- |
| Altius leaves facing-dependent crosses that later fire Terminus Est lines. | `Altius` cast; glowing X on every player.                               | Deliberately overlap the lines, then rotate to the open space.                     | CGWiki, Gamer Escape, Joonbob, local Action data. | High       |
| Alea Iacta Est is four front cleaves followed by a delayed rear cleave.    | Varis faces a player and casts `Alea Iacta Est`.                        | Stay out of the front sequence, then cross behind for hit five.                    | CGWiki, Gamer Escape, Joonbob, local Action data. | High       |
| Each Gunshield begins a Charge gauge and resolves at 100%.                 | `Loaded`, `Electrified`, or `Reinforced Gunshield` cast and duty gauge. | Respectively spread; hold central/use knockback immunity; use the unshielded side. | CGWiki, Gamer Escape, Joonbob, local Action data. | High       |
| Fortius makes aimed puddle cones, then rotates its safe pattern.           | `Fortius` cast.                                                         | Spread cleanly, move directly inward, and follow the rotation.                     | CGWiki, Gamer Escape, Joonbob, local Action data. | High       |
| Citius is the shared cone tankbuster.                                      | `Citius` cast.                                                          | Tanks meet and mitigate; party stays behind Varis.                                 | CGWiki, Gamer Escape, Joonbob, local Action data. | High       |
| Festina Lente is a pair of healer-centered stacks.                         | Both healers have stack markers.                                        | Resolve in predetermined four-player light parties.                                | CGWiki, Gamer Escape, Joonbob.                    | High       |
| The shield intermission is a DPS check and alternates stack/spread lines.  | Targetable shield before long Altius; Torch or Spark pattern.           | Kill the shield; stack Torch, spread Spark.                                        | CGWiki, Gamer Escape, Joonbob.                    | High       |

## Cast audit

`Altius`, `Alea Iacta Est`, the three `Gunshield` casts, `Fortius`, and
`Citius` have timed entries in local Action data and are named reaction cues in
multiple practitioner guides/video. They receive cast bars. `Festina Lente` is
shown from its healer markers instead because those markers are the usable
reaction cue. `Magitek Torch` and `Magitek Spark` are likewise represented by
their distinct line patterns, not a claimed cast-bar presentation.

No action IDs are included in the guide: the authoring packet could not prove that specific IDs
belong to CFC 725, and its timed-cast field alone is insufficient to establish a Raid Mode tracking
trigger.

## Sources

1. [FFXIV Wiki: Memoria Misera (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Memoria_Misera_(Extreme)>) — current encounter overview, ability behavior, charge timing, and phase-three sequence; retrieved 2026-08-09.
2. [Gamer Escape: Memoria Misera (Extreme)](<https://ffxiv.gamerescape.com/wiki/Memoria_Misera_(Extreme)>) — duty identity and independent guide details, including Fortius approaches; retrieved 2026-08-09.
3. [Joonbob: Pickup Guide \| Memoria Misera Extreme](https://www.youtube.com/watch?v=5nxprtwiUJI) — visual encounter walkthrough and named mechanic timestamps; retrieved 2026-08-09.
4. Local `.repos/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, territory, BNpcName 9341, and named Action rows (including 19625–19696).

## Conflicts and checks left

- The authoring packet intentionally has no BossMod CFC module or action mapping; do not upgrade the
  name trigger to casts without live or bridge verification.
- Sources describe several static party formations (clock, fan, and light-party
  assignments). The guide intentionally directs players to the party's agreed
  assignments instead of publishing one geometry-dependent strategy.
- No arena visual is published. A live reviewer should verify the target signal,
  Charge timing, and each cast-bar cue in the current client, then test narrow
  layout and tracker advance once.
