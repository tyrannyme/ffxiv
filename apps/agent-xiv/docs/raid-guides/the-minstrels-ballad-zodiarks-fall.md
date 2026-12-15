# The Minstrel's Ballad: Zodiark's Fall

## Scope and stable identity

- Synced Extreme guide: CFC **803**, territory **993**, level 90, minimum item level 560; exact banner image ID 112444.
- Exact target identity: **Zodiark**, `BNpcName` row **10456**. Tracking is `single-boss` with that ID and a defensive English-name fallback. No Duty Information objective indexes were established.
- Authoring packet revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized claims and evidence

| Priority | Tell → response                                                                                                                   | Evidence / confidence                                                                                                                    |
| -------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Astral Eclipse's three 3×3 sky meteor grids → map the two empty cells to each mirrored arena grid and move through them in order. | Icy Veins and Console Games Wiki explain the mirrored mapping and sequential lethal meteors; corroborated, high.                         |
| High     | Paradeigma plus Astral Flow → solve bird/behemoth/python hazards after their 90° rotation, while sigils stay put.                 | Icy Veins, Console Games Wiki, and BossMod agree on the distinct add hazards and rotation behavior; corroborated, high.                  |
| High     | Styx → keep the party stacked for every hit; hit count increases each use.                                                        | Icy Veins and Console Games Wiki; BossMod state sequence confirms six then increasing counts; corroborated, high.                        |
| High     | Ania → isolate the target and tank-swap during the cast.                                                                          | Icy Veins and Console Games Wiki describe its small target AoE and debuff/swap; BossMod maps `Ania` to action 26607; corroborated, high. |
| High     | Rolling Darkness → destroy all four orbs before Zodiark's Power fills, while solving sigils.                                      | Icy Veins describes the wipe check and rear-orb priority; BossMod confirms intermission/add-enrage structure; corroborated, high.        |
| Support  | Exoterikos → triangle cone, square half-arena; Trimorphos resolves sigils in spawn order.                                         | Icy Veins, Console Games Wiki, and BossMod; corroborated, high.                                                                          |
| Support  | Phobos → mitigate and heal its raidwide bleed.                                                                                    | Icy Veins and Console Games Wiki; corroborated, high.                                                                                    |

## Cast audit

Local `Action` confirms the exact English names and IDs: `Paradeigma` 26559, `Astral Eclipse` 26563, `Exoterikos` 26561, `Trimorphos Exoterikos` 26562, `Astral Flow` 26210/26211, `Ania` 26607, `Phobos` 26608, and `Styx` 26611. Practitioner sources identify these as useful cast/tell cues, so the published cards expose cast bars for Astral Eclipse, Astral Flow/Paradeigma, Styx, Ania, Exoterikos/Trimorphos, and Phobos. Rolling Darkness has no published cast bar: its actionable cue is Zodiark becoming untargetable with the orbs and power gauge.

No arena visual is published: the meteor-grid mirroring and rotating combinations are high-risk orientation-dependent geometry and have not had live/screenshot verification.

## Sources

1. [Icy Veins — Zodiark's Fall Extreme Trial Guide](https://www.icy-veins.com/ffxiv/zodiarks-fall-extreme-trial-guide), accessed 2026-08-09. Detailed mechanic behavior, sequence, casts, and safe-space logic.
2. [Console Games Wiki — The Minstrel's Ballad: Zodiark's Fall](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Zodiark%27s_Fall), accessed 2026-08-09. Independent encounter descriptions and player-facing tells.
3. Local `.repos/ffxiv-datamining/csv/en/{ContentFinderCondition,BNpcName,Action}.csv`, revision above. Identity and English action names.
4. Local `.repos/BossMod/BossMod/Modules/Endwalker/Extreme/Ex1Zodiark/`, revision above. Action mapping and encounter-state corroboration; not sole editorial evidence.

## Still to check in the game

- Verify CFC 803 target detection and the 10456 `BNpcName` trigger in the live Agent Bridge.
- Verify that the listed player-facing casts remain visible in the current client, particularly casts whose resolution comes from helpers.
- Verify the exact practical sky-to-arena mapping for Astral Eclipse and every rotation/fire-wall orientation before adding visuals.
- Verify add-phase target identities and whether they justify a reliable phase watch; absent that, retain one-boss tracking.
