# Alphascape V4.0

## Stable identity

- CFC 590 is **Alphascape V4.0**, normal raid, level 70, item level 355, territory 801, banner
  112315. This note and guide intentionally exclude **Alphascape V4.0 (Savage)**.
- One encounter surface is appropriate: Omega changes between Omega-M and Omega-F and later fields both forms. Tracking is `phased-single-boss`.
- Verified `BNpcName` rows are Omega-M `7633` and Omega-F `7634`. The initial target trigger uses M `7633`; the later form phases use locally verified normal-mode cast IDs because the same target names recur.
- No Duty Information objective index, arena diagram, or live bridge behavior was verified.

## Prioritized evidence matrix

| Claim / visible tell                                                                                                              | Player action                                                                                               | Evidence                                                                                                                                      | Confidence |
| --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Program Alpha puts ground circles on players, then a stack; Efficient Bladework overlaps it, and shielded M adds a central donut. | Spread circles, then stack clear of the point-blank AoE; during the donut, stack center before running out. | ConsoleGamesWiki normal guide; Gamer Escape normal guide; Action `13064` Program Alpha, `13056` Beyond Strength, `13055` Efficient Bladework. | High       |
| A form change to F is followed by Discharger knockback; a change to M is followed by M's point-blank attack.                      | Move close to F; run away from M. During the two-form reform, position close to F but outside M.            | ConsoleGamesWiki normal guide; Gamer Escape normal guide.                                                                                     | High       |
| Fire circles resolve with Blizzard's cross lines, including after Synthetic Blades leaves only a center lane.                     | Spread into clear space outside the lines; use the narrow center lane after blades.                         | ConsoleGamesWiki normal guide; Gamer Escape normal guide; Action `13069` Fire III and `13059` Blizzard III.                                   | High       |
| Fluid marks one player with a stack and one with a purple circle; the forms reappear where they resolve.                          | Separate the marked players, then use the space between the spawns to solve M/F's opening attacks.          | ConsoleGamesWiki normal guide; Gamer Escape normal guide.                                                                                     | High       |
| M guards F while F starts a long Laser Shower.                                                                                    | Kill M, then kill F before the cast finishes.                                                               | ConsoleGamesWiki normal guide; Gamer Escape normal guide; Action `13079` Laser Shower (55-second cast).                                       | High       |
| Firewall partitions damage eligibility, and Resonance empowers nearby forms.                                                      | Attack only your permitted form; tanks separate M and F.                                                    | ConsoleGamesWiki normal guide; Gamer Escape normal guide; Action `13112`/`13113` Firewall.                                                    | High       |

## Cast and tracking audit

Action sheet values are `Cast100ms`: Program Alpha `13064` = 30; Optimized Fire III `13069` = 30; Optimized Blizzard III `13059` = 30; Laser Shower `13079` = 550; Firewall `13112` / `13113` = 30. Practitioner guides identify these as player-recognition cues, so those cards use `castBar`.

Form-change advice intentionally has no cast-bar treatment. Gamer Escape describes Reconfiguration as unmarked even though Action shows 2-second Subject Simulation casts (`13041` F, `13044` M); this is a presentation conflict, so the card is keyed to the visible form/reform instead. Those actions are used only as phase tracking signals. Shield phase is keyed to Synthetic Shield `13053` (20). Final duo begins on Firewall `13112` / `13113`.

## Sources

- [ConsoleGamesWiki: Alphascape V4.0](https://ffxiv.consolegameswiki.com/wiki/Alphascape_V4.0) (normal-mode mechanic descriptions; retrieved 2026-08-09).
- [Gamer Escape: Alphascape V4.0](https://ffxiv.gamerescape.com/wiki/Alphascape_V4.0) (independent normal-mode phase and mechanic description; retrieved 2026-08-09).
- [FFXIV Simplified — Omega: Alphascape V4.0 [O12]](https://www.youtube.com/watch?v=-ccr0-UyKOQ) (normal-mode visual reference, published 2024-10-28; not used for geometry).
- Local `ffxiv-datamining` English `ContentFinderCondition`, `BNpcName`, and `Action` sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm the target actor names/BNpcName IDs delivered through Agent Bridge at pull and dual-form entry.
- Confirm each form-phase cast signal occurs in the normal duty and advances exactly once in the intended sequence.
- Confirm the reader can see each cited cast bar in the current client; especially retain the no-cast-bar treatment for Subject Simulation unless live observation resolves the source conflict.
- Confirm the exact completion / Duty Information behavior. No arena diagram is supplied because no north, entry orientation, or coordinate frame was verified.
