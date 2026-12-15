# The Dark Inside

## Stable identity

- CFC `802`: **The Dark Inside**; territory `992`; level 83 normal trial; banner image `112443`.
- The target is Zodiark, `BNpcName` row `10456`. This is deliberately not an OID or BNpcBase ID.
- The guide uses `single-boss` tracking. No Duty Information objective index has been verified.
- Authoring packet revision: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized claims

| Mechanic    | Player-visible cue                                            | Action                                                          | Consequence                                                                  | Confidence |
| ----------- | ------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------- |
| Astral Flow | Paradeigma hazards, rotation arrows, and the Astral Flow cast | Stand where the rotated snakes/behemoths will leave safety      | The player is bound during the turn; failure commonly reaches the arena edge | High       |
| Exoterikos  | Colored beam and triangle/square rune                         | Triangle: take a side strip; square: cross to the opposite half | The displayed rune determines the large AoE shape                            | High       |
| Phlegeton   | Three successive ground AoEs under players                    | Keep moving, without crossing the group                         | Remaining still takes the successive hits                                    | High       |
| Styx        | Large stack marker                                            | Stack for every hit; use party mitigation and sustained healing | Heavy multi-hit stack can collapse an already damaged party                  | High       |
| Kokytos     | Kokytos cast                                                  | Restore the party from 1 HP                                     | Later mechanics become dangerous while the party is at 1 HP                  | High       |

## Cast audit

The local `Action` sheet records positive cast times for `Astral Flow` (`26210`, `26211`),
`Exoterikos` (`26561`), `Phlegeton` (`26603`), `Styx` (`26611`), and `Kokytos` (`27744`).
Independent normal-mode guides name each as an on-screen cast/mechanic and describe the reaction, so
each is presented with a cast bar. Action IDs are included only for those exact named casts.

## Sources

1. [Eorzea Database: The Dark Inside](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/6eed2137942/) — official level, party, and duty identity.
2. [The Dark Inside](https://ffxiv.consolegameswiki.com/wiki/The_Dark_Inside) — normal-mode mechanic descriptions, including the rotation, rune shapes, Phlegeton, and arena fall risk.
3. [The Dark Inside Quick Trial Tips and Guide](https://www.icy-veins.com/ffxiv/the-dark-inside-quick-trial-tips-and-guide) — independent normal-mode quick advice for Kokytos, Astral Flow, Exoterikos, and Styx.
4. [Zodiark Trial — The Dark Inside](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/trials/story/zodiark-trial-the-dark-inside) — independent accounts of Phlegeton, rune cues, Astral Flow, and Styx.
5. Local `ffxiv-datamining` sheets — CFC, territory, BNpcName, action names, and cast durations.

## Conflicts and checks left

- Some sources spell the mechanic **Esoterikos**; the current English `Action` sheet uses **Exoterikos**, which is used in the guide.
- No local normal-mode encounter module or route exists for CFC 802. A live test should verify
  target observation for `BNpcName` 10456, whether the two Astral Flow action IDs fire in normal
  mode, and no objective index before one is authored.
- No arena diagram is shipped: the exact entry/boss-facing frame and all safe-zone orientations were not verified against a current recording.
