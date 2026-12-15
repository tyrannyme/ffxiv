# The Final Coil of Bahamut - Turn 3

## Stable identity

- Content Finder Condition: 109 — The Final Coil of Bahamut - Turn 3; normal raid, level 50, item level 120.
- Territory: 195. Exact CFC banner: `112071`.
- Encounter target: Phoenix, BNpcName `3204`.
- AutoDuty's territory 195 route has one boss entry, Phoenix. BossMod has no matching CFC module and
  the authoring packet found no encounter action rows.

## Tracking

- Mode: `single-boss`.
- Verified entry signal: target name/BNpcName `Phoenix`/`3204`.
- No `objectiveIndex`: the packet cannot verify Duty Information rows.
- No phases or cast watch: no locally verified action IDs. The guide deliberately avoids phase tracking based on health thresholds.

## Prioritized synced claims

| Priority | Tell                                               | Action                                                     | Evidence                        | Confidence |
| -------- | -------------------------------------------------- | ---------------------------------------------------------- | ------------------------------- | ---------- |
| Lead     | Phoenix is untargetable; Flames of Rebirth repeats | Keep living Bennu away from corpses; kill each twice       | Console Games Wiki; FFXIV Guild | High       |
| High     | Blackfire markers, then Whitefire circles          | Separate Blackfires; use Whitefire to weaken and kill them | Console Games Wiki; FFXIV Guild | High       |
| High     | Bluefire marker, then tethered Redfire orb         | Preserve Bluefire and use it to intercept the orb          | Console Games Wiki              | High       |
| High     | Fountain tethers toward Phoenix                    | Rotate interceptors; do not leave it unclaimed             | Console Games Wiki; FFXIV Guild | High       |

`Revelation`, Brand of Purgatory, and Flames of Unforgiveness are intentionally not separate cards: they are important but less immediately useful than the four wipe-critical reactions above. A live synced run should decide whether a concise tank/Brand card needs to displace a support card.

## Cast and geometry audit

- `Flames of Rebirth` is the sole published `castBar`: both practitioner sources explicitly describe Phoenix repeatedly casting it, and it is the visible, actionable cue for the lead card. Its action ID is unknown locally, so it is not used for tracking.
- No other card has a `castBar`. The authoring packet contains no boss action mapping, and the
  researched accounts do not adequately establish an exact, player-visible cast bar as the reaction
  cue.
- No arena visual: north, entry orientation, coordinate frame, and lane layout were not verified against a current video or live screenshot.

## Synced vs. unsynced

The guide is for the synced level-50/iLvl-120 Duty Finder fight. Current community documentation notes that the duty is easily cleared solo at high level, which can skip the add, rebirth, and fountain sequences; the guide surfaces this separately rather than treating skips as mechanics.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 109 --format md` (2026-08-09), using
  ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`, and BossMod
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [The Final Coil of Bahamut - Turn 3 — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_3), retrieved 2026-08-09.
- [FFXIV T12: Phoenix Strategy Guide (FCoB T3) — FFXIV Guild](https://ffxivguild.com/ffxiv-phoenix-turn-12-fcob3-strategy-guide/) and [page 2](https://ffxivguild.com/ffxiv-phoenix-turn-12-fcob3-strategy-guide/2/), retrieved 2026-08-09; historical source, used only where corroborated.

## Still to check in the game

- Confirm a synced run sees the exact Phoenix target identity and advances the single-boss surface once.
- Confirm whether Flames of Rebirth is presented as a named cast bar and is actionable at normal UI scale.
- Confirm objective list rows, exact boss action IDs, phase timings, and whether the selected four cards remain the highest-value reactions under current sync.
- Confirm Blackfire and Bennu positioning language against actual arena geometry before adding an arena diagram or directional instructions.
