# The Whorleater (Extreme)

Scope: CFC 73, **The Whorleater (Extreme)** only. This is not CFC 72 (Hard) or the later Unreal duty.

## Stable identity and tracking

- CFC 73: The Whorleater (Extreme); territory 359; trial / extreme; level 50; minimum item level 80; banner image 112052.
- The authoring packet reports Leviathan BNpcName candidates 2505, 2550, and 8486, but does not
  establish the active CFC 73 row. The guide therefore uses a defensive `Leviathan` target-name
  watch, not a guessed name ID or objective index.
- Tracking mode is `single-boss`: the fight changes its hazards, but neither a stable target change nor a verified useful cast signal was available for phase tracking.

## Prioritized claims

| Priority  | Visible cue                                    | Player action                                                                        | Consequence                                                                                                               | Confidence / evidence                                       |
| --------- | ---------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Lead      | Water spout at an edge                         | Clear its dive lane; then stand on the side farthest from Leviathan for the tilt.    | After the first Tidal Wave, broken rails turn dive or tilt knockback into a fall.                                         | High: ConsoleGamesWiki, FFXIV Info, Lodestone mentor macro. |
| Support   | Four yellow Gyre Spumes, then north/south dive | Kill the Spumes, wait out the dive, activate the Converter before Tidal Wave.        | Spumes drain converter energy; an unshielded Tidal Wave wipes.                                                            | High: ConsoleGamesWiki, FFXIV Info, Lodestone mentor macro. |
| Support   | Wavetooth Sahagin                              | Kill it before other adds; avoid its puddles.                                        | Hysteria can force players over the rail-less deck.                                                                       | High: ConsoleGamesWiki, FFXIV Info, Lodestone mentor macro. |
| Support   | Targetable head and tail                       | Physical ranged use tail; magical damage uses head. Coordinate Briny Mirror healing. | Head reflects physical-ranged damage; tail reflects magic; repeated healing of the mirror tank eventually disables casts. | High: ConsoleGamesWiki, FFXIV Info, Lodestone mentor macro. |
| Reference | Four blue Wave Spumes tether                   | Tanks claim and separate them; party stays away for the burst.                       | Their delayed explosion is proximity damage, followed by the dive / Tidal Wave sequence.                                  | High: ConsoleGamesWiki, FFXIV Info, Lodestone mentor macro. |

Wavespine Sahagin are second add priority: their Hydro Shot puddles inflict Dropsy and Stun Shot can paralyze the enmity target. This is deliberately subordinate to Wavetooth's immediate Hysteria risk.

## Cast audit

No `castBar` is published. The useful reaction cues are visible water spouts, add spawns, tethering, targetability, and the converter interaction. Local action data and the shared Hard-mode BossMod module show named actions (including Grand Fall), but that does not verify a CFC 73 cast bar as a player-useful cue. The guide intentionally has no action IDs or cast-driven phase triggers.

## Conflicts and editorial decisions

- Sources agree that the converter must be activated after the relevant dive and before Tidal Wave. Exact energy thresholds and detailed damage values vary or are dated, so the guide omits a number.
- The current wiki calls the late blue adds `Wave Spumes`; older material sometimes uses imprecise wording. The guide follows the current name and only states the shared, corroborated tether / delayed-proximity behavior.
- Exact clock positions and lane geometry were not verified from current video. No arena visual, clock assignment, or fixed safe spot is included.

## Sources

1. [The Whorleater (Extreme) — Final Fantasy XIV Online Wiki](<https://ffxiv.consolegameswiki.com/wiki/The_Whorleater_(Extreme)>) (retrieved 2026-08-09). Current mechanic, add, phase, and rail descriptions.
2. [Leviathan (Extreme) Trial — FFXIV Info](https://www.ffxivinfo.com/trials/leviathan-extreme) by Xenor (retrieved 2026-08-09). Independent dive/tilt, converter, reflect, and spume account.
3. [Mentor Roulette Macros — ARR Extremes](https://na.finalfantasyxiv.com/lodestone/character/41205131/blog/5298901/) by Peregrine Waster (retrieved 2026-08-09). Current practitioner emphasis for converter, spouts, reflect, Wavetooth, and Wave Spumes.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC 73 and BNpcName candidates.
5. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `T09WhorleaterH`: read only to distinguish shared action identities from publishable CFC 73 cast evidence; it is Hard-mode code and not treated as Extreme mechanic proof.

## Still to check in the game

- Confirm which Leviathan BNpcName candidate is active in territory 359, then replace the defensive name-only watch if possible.
- Verify the exact lifecycle and interaction timing of the second converter use at current sync settings.
- Verify whether any named cast bar is consistently visible early enough to improve a card; add one only if it is a better cue than the current visible tells.
- Observe a current synced clear to confirm Wave Spume tank tether behavior and whether updated job damage categories create additional reflect exceptions worth role-specific copy.
