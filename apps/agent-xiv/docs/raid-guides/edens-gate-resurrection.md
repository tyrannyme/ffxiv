# Eden's Gate: Resurrection

Research date: 2026-08-09. Scope: normal mode only (E1N), not Eden's Gate: Resurrection (Savage).

## Stable identity

- Content Finder Condition: `653` (`Eden's Gate: Resurrection`)
- Territory: `849`; normal raid; level 80; minimum item level 425; 90-minute limit; banner image `112350`
- Encounter: Eden Prime, `BNpcName` row `8345`
- Tracking: `single-boss`. The authoring packet has no verified Duty Information objective indexes,
  so the guide enters from the Eden Prime target and must complete through duty completion.

The identity fields were checked against English `ContentFinderCondition`, `TerritoryType`, and `BNpcName` at `xivapi/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Evidence matrix

| Claim                                                        | Player-visible tell                                 | Action                                                  | Consequence                                                 | Evidence                                                 | Confidence |
| ------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------- | ---------- |
| Pure Light covers the arena in front of Eden                 | Eden teleports to a corner and starts a long cast   | Run behind Eden without touching the outer edge         | The frontal hit is usually fatal and the boundary kills     | Console Games Wiki, Eorzean Tavern, Lodestone, game data | High       |
| Vice & Virtue marks players and leaves ground puddles        | Four dark-blue circular AoE markers                 | Spread the blasts near the edge, then avoid the puddles | Overlaps and puddles damage the group; the edge is lethal   | Console Games Wiki, Eorzean Tavern, Lodestone            | High       |
| Delta Attack leaves corners safe while placing personal AoEs | Center cross, boss point-blank AoE, and player AoEs | Take a corner and spread                                | The cross, point-blank, or an overlapping personal AoE hits | Console Games Wiki, Eorzean Tavern, Tamaki Game          | High       |
| The add sequence follows two proximity circles               | Two proximity markers, then Guardians of Paradise   | Move away, then pick up and kill adds promptly          | Add damage can overwhelm the raid if both live too long     | Eorzean Tavern, Twinfinite, Lodestone                    | Medium     |

## Cast audit

- Published: `Pure Light` (`Action` 15779). Current game data records a long cast and three independent normal-mode sources describe the corner movement as the useful, visible reaction cue.
- Not published as cast bars: Vice & Virtue, Delta Attack, and the add sequence. Their visible cues are marks, ground telegraphs, and spawned enemies; the research does not establish their cast bars as better reaction surfaces.
- `Spear of Paradise`, `Eden's Gravity`, `Eden's Flare`, `Dimensional Shift`, `Pure Beam`, `Paradise Lost`, `Fragor Maximus`, and `Eternal Breath` appear in the local action data but are omitted from this sparse guide because their advice is conventional, overlaps a higher-value card, or needs live priority review.

## Editorial decisions and conflicts

- Pure Light is the lead: the corner reposition is immediate, lethal when missed, and repeatedly corroborated.
- The guide deliberately carries the lethal-edge warning on every edge-adjacent response rather than publishing an unverified arena orientation.
- Sources agree that the Guardian phase needs prompt add control. They differ on whether to stack the adds or kill one at a time; the guide therefore makes neither positioning or kill-order claim.
- No arena visual is published. The evidence establishes relative safe areas but not a verified north/entry orientation or stable coordinate frame.

## Sources

- [Eden's Gate: Resurrection — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Resurrection)
- [E1N Eden Prime Raid Guide — Eorzean Tavern](https://eorzeantavern.com/e1n-eden-prime/)
- [Condensed Raid Guides VIII: YoRHa + Eden — Lodestone](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4293081/)
- [Eden's Gate: Resurrection Normal strategy guide — Tamaki Game](https://tamaki-game.com/ff14-eden-resurrection1)
- [Eden's Gate Resurrection Boss Guide — Twinfinite](https://twinfinite.net/guides/ffxiv-edens-gate-resurrection-boss-guide-e1/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm that target acquisition on Eden Prime advances the guide exactly once with `BNpcName` 8345.
- Confirm that action `15779` is the normal-mode Pure Light cast used by Eden Prime and that its current English cast-bar text is exactly `Pure Light`.
- Confirm the severity and timing of both Guardian add casts in a current synced run, including whether the supplied general kill-priority wording is sufficient.
- Confirm duty completion is detected without an objective-index trigger.
