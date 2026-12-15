# Anabaseios: The Twelfth Circle

## Stable identity

- Content Finder Condition: `942`, **Anabaseios: The Twelfth Circle**; normal raid, level 90, minimum item level 615; territory `1153`; CFC banner image `112530`.
- Primary target: **Athena**, `BNpcName` `12377`.
- Add-phase target: **anthropos**, `BNpcName` `12378`.
- Tracking is `phased-single-boss`: Athena → anthropoi → Athena. No Duty Information objective index was verified.

The CFC packet found no AutoDuty route and no BossMod CFC module. The guide therefore uses exact game-sheet identity/action data and normal-mode practitioner evidence. It deliberately excludes all P12S mechanics and Pallas Athena.

## Prioritized normal-mode claims

| Claim / player-visible tell                                               | Player action                                                                                                            | Evidence                                                                                            | Confidence |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- | ---------- |
| **Trinity of Souls** cast; Athena's wings glow in sequence.               | Dodge the indicated half-room cleaves in wing-glow order.                                                                | Icy Veins; Lodestone condensed guide; Action `33473`/`33474` (10.0s casts).                         | High       |
| **Paradeigma** cast; red/yellow orbs summon valkyries.                    | Dodge red-valkyrie fixed lines; tethered players point yellow-valkyrie lines away from players and other tether targets. | Icy Veins; Lodestone condensed guide; Action `33479` (3.0s).                                        | High       |
| **Superchain Theory** cast; large orbs tether to small spheres or a ring. | Use the ring-tethered orb for the donut-safe spot; read short then long ring tethers in that order.                      | Icy Veins; Lodestone condensed guide; Actions `33468`/`33469`/`33470` (5.0s/1.0s/1.0s).             | High       |
| **Unnatural Enchainment** cast; floor panels are tethered.                | Stand on an unchained panel before tethered panels disappear.                                                            | Icy Veins; Lodestone condensed guide; Action `33471` (7.0s).                                        | High       |
| **Parthenos** cast; vertical line through Athena.                         | Take either side of her hitbox, leaving room for the knockback.                                                          | Icy Veins; Lodestone condensed guide; Action `33496` (7.0s).                                        | High       |
| Athena disappears; four anthropoi spawn.                                  | Tanks collect adds, party kills them, avoids their frontals and Palladion circles.                                       | Icy Veins; Actions `33480` Ray of Light (5.0s), `33485` Palladion (8.0s), `33491` Clear Cut (2.5s). | High       |
| **Dialogos** cast; stack marker, then personal circles.                   | Stack first, then spread promptly.                                                                                       | Icy Veins; Actions `33494`/`33495` (5.0s).                                                          | High       |
| **Glaukopis** cast on the main tank.                                      | Tank mitigates and points the line away from the party.                                                                  | Icy Veins; Action `33493` (5.0s).                                                                   | High       |

## Cast and geometry audit

All published reaction cards are keyed to listed normal-mode actions with a positive `Cast100ms` value; exact cast names are retained in `castBar`. The game sheet alone establishes cast duration, while Icy Veins confirms the cast is a usable reaction cue. **Superchain Burst** and **Superchain Coil** are listed only as follow-up casts for the Superchain card.

No arena visual is published. The available normal guides establish platform loss and safe relationships but do not verify a north/boss-facing edge, entry position, or a stable coordinate frame for every overlapping pattern.

## Sources

1. Lyra, [The Twelfth Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-twelfth-circle-normal-raid-guide), retrieved 2026-08-09. Normal-mode mechanic sequencing, tells, and player actions.
2. Tiercel Noire, [Condensed Raid Guides X: Twelve and Pandæmonium](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/5340624/), retrieved 2026-08-09. Independent concise confirmation of wings, tethered lines, ring-orb positioning, Parthenos, floor chains, and add priority.
3. [FFXIV datamining English sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, retrieved 2026-08-09. CFC, territory, `BNpcName`, exact normal action IDs, cast names, and cast durations.

## Still to check in the game

- Confirm Agent Bridge observes `Athena` and `anthropos` with `BNpcName` IDs `12377` and `12378` in a live CFC 942 run, and that the Athena return advances the third phase once.
- Confirm the exact targetability timing of anthropoi and final Athena return.
- Confirm Duty Information objective rows before adding `objectiveIndex`.
- Verify any diagram against live/video orientation before adding one.
