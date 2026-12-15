# Deltascape V2.0

Research date: 2026-08-09. Scope: normal mode only (O2N), not Deltascape V2.0 (Savage).

## Stable identity

- Content Finder Condition: `253` (`Deltascape V2.0`)
- Territory: `692`; normal raid; level 70; minimum item level 295; 90-minute limit; CFC image `112235`
- Encounter: Catastrophe, `BNpcName` row `5631`
- Tracking: `single-boss`. There is one targetable boss and no verified persistent targetable phase
  actor. No objective index is declared: the authoring packet cannot verify bridge objective
  ordering.

Current English game sheets at `ffxiv-datamining` revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc` establish the CFC, territory, boss row, and action rows.

## Evidence matrix

| Claim                                                                                                    | Player-visible tell                                       | Action                                                                                      | Consequence                                                                               | Evidence                           | Confidence |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------- | ---------- |
| Black Petrospheres are dangerous on the ground; white Potent Petrospheres are dangerous while levitating | Antilight places black and/or white orbs                  | Match elevation to the clear gap; use Anti-gravity Gimbal only when the safe route is above | Wrong elevation takes the large orb AoE; the mixed pattern's safe area is grounded center | FFXIV Pocket Guide; GameRevolution | High       |
| Eye markers identify the Fleshy Members that resolve Epicenter                                           | Four members appear and some eye markers disappear        | Go to an unmarked member                                                                    | Marked members hit with the large AoE; later repetitions leave fewer safe members         | FFXIV Pocket Guide; GameRevolution | High       |
| Earthquake damages grounded players and adds Vulnerability Up                                            | Earthquake's cast while grounded                          | Levitate before it resolves; delay elevation if white orbs are still above                  | Grounded players take damage and stacking vulnerability                                   | FFXIV Pocket Guide; Action row     | High       |
| The orange stack must be shared at the marked player's elevation                                         | A stack marker appears on a grounded or levitating player | Join the marker on the same level                                                           | Players on the other elevation do not share its damage                                    | FFXIV Pocket Guide; Action row     | High       |

## Cast audit

The local Action sheet confirms these Catastrophe actions have timed casts; practitioner material establishes their reaction use:

- `9057` — `Antilight`, 3.0 seconds: useful recognition cue for the two-level orb puzzle.
- `9050` — `Maniacal Probe`, 5.0 seconds: useful cue for the member/eye-marker sequence; `Epicenter` (`9047`) follows it and has a 3.0-second cast.
- `9076` — `Earthquake`, 5.0 seconds: useful cue to lift off the floor.

`Gravitational Explosion` is presented without a cast bar: the stack marker and its elevation are the reaction cue, and its matching resolution rows (`9063`, `9064`) are uncast.

## Editorial decisions

- Antilight leads because it is the fight's unique, repeated, raid-wide elevation puzzle; an incorrect level is a fast failure and the duty action does not provide a self-service way back down.
- Maniacal Probe / Epicenter and Earthquake remain support because their simple, high-consequence responses are the next most useful failures to prevent.
- Gravitational Explosion is reference because the universal stack marker is familiar, while its elevation constraint is the only encounter-specific advice.
- Tankbuster, gaze, ordinary raidwides, and fixed-position details are omitted. They do not change the primary reaction model or lack enough added value for this sparse guide.
- No arena visual is published: sources establish levels and relative safe areas but not north, player entry, or a stable coordinate frame.

## Sources

- [Deltascape V2.0 — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Deltascape_V2.0)
- [Omega: Deltascape V2.0 (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/sb/o2)
- [A Quick Guide to Omega: Deltascape v2.0 in FFXIV: Stormblood — GameRevolution](https://www.gamerevolution.com/guides/339471-quick-guide-omega-deltascape-v2-0-ffxiv-stormblood-catastrophe)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm hard-targeting Catastrophe advances Prep exactly once through `BNpcName` `5631`.
- Confirm Duty Information objective behavior and completion signal; no objective index is asserted from the packet.
- Confirm current English client text and visible cast bars for Antilight, Maniacal Probe, Epicenter, and Earthquake.
- Confirm Antilight's mixed-color safe-center call and the timing of 100 Gs in a live normal-mode run.
