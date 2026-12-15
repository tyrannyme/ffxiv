# The Binding Coil of Bahamut - Turn 4

## Stable identity

- Content Finder Condition **96**; territory **244**; exact English name **The Binding Coil of Bahamut - Turn 4**.
- Raid / normal; level 50; minimum item level 77; CFC banner image 112046.
- This is the **Clockwork Brigade**, a six-wave add gauntlet, not a conventional final-boss fight. The local CFC packet found no exact `BNpcName` row for that collective name, so the artifact deliberately uses enemy display names only as defensive target fallbacks and publishes no `bossNameId`.
- Tracking is `phased-single-boss`: base target fallbacks cover the gauntlet, while Dreadnaught and Spinner-rook fallbacks surface their reusable priority cards. No Duty Information objective index is published; the sole listed objective is not sufficient proof of the zero-based live row.

## Prioritized synced claims

| Priority | Player cue                                | Reaction                                                             | Evidence and confidence                                                                                                                                                  |
| -------- | ----------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Lead     | Spinner-rook's three-second **Pox** cast  | Move through/behind the rook before it resolves; remove rooks early. | BossMod identifies action 1237 as a three-second cast avoidable from behind; two independent period guides describe its frontal HP-reduction effect. Corroborated, high. |
| Support  | Bugs reach a Clockwork Dreadnaught        | Kill or pull bugs away; face the Dreadnaught away.                   | BossMod identifies `Bot Retrieval` as killing a bug and buffing the Dreadnaught; two guides describe healing and increased damage. Verified, high.                       |
| Support  | A direct spell targets a Clockwork Knight | Stop direct-cast magic and change target/attack type.                | Two independent guides describe direct-magic reflection; the Square Enix forum correction specifically distinguishes reflection from immunity. Corroborated, medium.     |
| Support  | Earlier wave remains as new adds land     | Finish the current wave before the timed overlap.                    | BossMod state timing and two guides corroborate timed, six-wave pressure. Corroborated, high.                                                                            |

All four priorities are explicitly labeled as synced-run material. Unrestricted/unsynced damage commonly removes waves before later mechanics occur, so it is not represented as a mechanical solve.

## Cast audit

| Action                                           | Local action / module evidence                         | Published?           | Decision                                                                                            |
| ------------------------------------------------ | ------------------------------------------------------ | -------------------- | --------------------------------------------------------------------------------------------------- |
| Pox (1237)                                       | Three-second cast; local module says move behind rook. | Yes, with `castBar`. | Exact cast name is a useful, corroborated player reaction cue.                                      |
| Gravity Thrust (1236)                            | 1.5-second cast; module says move behind rook.         | No.                  | The same positional reaction is more completely and safely represented by Pox; low-value duplicate. |
| Headspin (1231/1233)                             | 0.5-second cast, circular cleave.                      | No.                  | Too little reaction time and no independent visible-cue evidence.                                   |
| Rotoswipe (1238)                                 | No cast; frontal Dreadnaught cleave.                   | No `castBar`.        | Included only as facing nuance on bug-consumption card.                                             |
| Bot Retrieval (1239) / Emergency Override (1258) | No casts.                                              | No.                  | Never infer a cast bar from an action ID.                                                           |

## Conflicts and exclusions

- Historical strategies disagree over whether to deliberately feed the phase-three bugs to the Dreadnaught. The common, stable consequence is that consumption heals and buffs it. The artifact therefore gives the conservative current-code-aligned instruction to keep bugs clear, rather than prescribing a phase-specific feed strategy.
- No arena visual: precise entry orientation, spawn positions, and north/boss-facing frame were not independently verified.
- No wave-by-wave spawn diagram or phase timer: useful only with exact geometry/timing verification and too brittle for the sparse reaction surface.

## Sources

1. Local CFC/action data: `.repos/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; CFC 96 and action IDs.
2. Local encounter model: `.repos/BossMod/BossMod/Modules/RealmReborn/Raid/T04Gauntlet/T04Gauntlet.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
3. [The Binding Coil of Bahamut - Turn 4](https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_4), retrieved 2026-08-09.
4. [Binding Coils of Bahamut - Mechanics of Turn 4 p1](https://na.finalfantasyxiv.com/lodestone/character/3779482/blog/479863/), Denzyne Starweaver, 2013-10-16.
5. [Analysis: Turn 4 Elevator Gauntlet](https://talesofbindingcoil.wordpress.com/2013/10/24/analysis-turn-4-elevator-gauntlet/), 2013-10-24.
6. [Egocentric's Guide: Binding Coil of Bahamut - Turn 4](https://forum.square-enix.com/ffxiv/threads/106786-Egocentric-s-Guide-Binding-Coil-of-Bahamut-Turn-4), corrections dated 2013-10-16.

## Still to check in the game

- Confirm in a synced party that the `Pox` cast name and cast-bar presentation remain player-visible, and that the positional evade is still reliable.
- Confirm fallback target names resolve in Agent Bridge, given the absent packet `BNpcName` identities.
- Confirm tracking enters once at the first Clockwork Bug and changes phases without duplicate advance when later Dreadnaught/Rook waves repeat.
- Confirm no Duty Information objective index should be published, terminal start behavior, phase
  timing, completion detection.
