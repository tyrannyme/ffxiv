# The Antitower

## Stable identity

- CFC 141: **The Antitower**; territory 1111; normal dungeon; level 60; minimum item level 180; Content Finder image 112125.
- Tracking mode: `sequence`. Current Console Games Wiki duty objectives align with the three boss sequence, so the guide uses objective indexes 0–2. Live Agent Bridge confirmation remains outstanding.
- Verified `BNpcName` identities: Zuro Roggo 4805, Ziggy 4808, Calcabrina 4813. These are `NameID` values from the local BossMod CFC modules and exact rows in local `BNpcName.csv`.

## Prioritized evidence matrix

| Encounter  | Claim / visible tell                                                                                      | Player action                                                                                          | Evidence                                                                | Confidence |
| ---------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ---------- |
| Zuro Roggo | Frog Song turns the healer and one DPS into frogs while Water Bombs continue; two Choirtoads appear.      | Kill the Choirtoads to end the sequence.                                                               | Console Games Wiki; BossMod tracks Choirtoad adds and Frog Song.        | High       |
| Ziggy      | A tether and crosshair follow the system message / **Jittering Jounce** cast; Stardust rocks are present. | Tethered player breaks line of sight behind a rock; others leave the struck rock before its explosion. | Console Games Wiki; Thonky; Gamer Escape; BossMod.                      | High       |
| Calcabrina | Dollhouse captures half the party and Slapstick repeats.                                                  | Prioritize dolls to free allies.                                                                       | Gamer Escape; BossMod.                                                  | High       |
| Calcabrina | Red eye marker precedes a Confusion cone.                                                                 | Marked and nearby players look away.                                                                   | Thonky; Gamer Escape; BossMod.                                          | High       |
| Calcabrina | Three purple barriers leave the front unshielded.                                                         | Attack from the front.                                                                                 | Gamer Escape; Eorzean Tavern; BossMod directional-parry implementation. | Medium     |

## Cast audit

- **Jittering Jounce** is the sole published `castBar`. Thonky explicitly identifies it as Ziggy beginning the cast, and BossMod confirms action 31833 is a six-second cast; it is a useful reaction cue for the line-of-sight response.
- Frog Song, Dollhouse, and Brace have known action IDs, but the available evidence does not establish their cast bars as the best player-facing cue. They intentionally have no `castBar` metadata.
- No arena visuals: rock placement and safe geometry are encounter-state dependent; no fixed orientation is needed for the prose callouts.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 141 --format md` (generated 2026-08-09), using
  ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` and BossMod revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Console Games Wiki — The Antitower](https://ffxiv.consolegameswiki.com/wiki/The_Antitower), oldid 1506596, retrieved 2026-08-09.
- [Thonky — The Antitower Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-antitower), retrieved 2026-08-09.
- [Gamer Escape — The Antitower](https://ffxiv.gamerescape.com/wiki/The_Antitower), retrieved 2026-08-09.
- [Eorzean Tavern — The Antitower Dungeon Guide](https://eorzeantavern.com/the-antitower/), retrieved 2026-08-09.

## Still to check in the game

- Confirm the Duty Information objective indexes 0/1/2 and that progression advances once per boss in the live client.
- Confirm the Jittering Jounce cast-bar display and timing in the current client; the card remains corroborated rather than verified until live observation.
- Confirm whether the current Duty Support behavior changes any rescue priority during Dollhouse.
