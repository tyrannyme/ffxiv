# The Orbonne Monastery

## Stable identity

- CFC 636: **the Orbonne Monastery**; territory 826; normal Stormblood alliance raid; level 70; minimum item level 365; `ContentFinderCondition.Image` 112334.
- Authoring packet: `pnpm guides:packet -- --cfc 636 --format md` on 2026-08-09. It found no
  AutoDuty route, BossMod CFC module, target candidate, or parsed duty action. It therefore does not
  establish target BNpcName bindings or live objective indices.
- Tracking is `sequence`. Current Console Games Wiki objective order corroborates zero-based boss rows: Mustadio 1, Agrias 2, the Thunder God 4, and Ultima 5. Target names are localized defensive fallbacks; no `nameIds` are published because no territory-specific binding was verified.

## Prioritized claims

| Encounter   | Tell                                         | Player action                                               | Consequence                                   | Evidence                                                   |
| ----------- | -------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------- |
| Mustadio    | Marker with one opening; boss relocates      | Face the opening toward him                                 | Failing Last Testament is lethal              | Console Games Wiki; Raven's Reminders; `Action` 14135      |
| Agrias      | Alliance isolated with Doom                  | Clear both soul types; use Swordbearer on Taintless Souls   | No return until cleared; timer/deaths         | Console Games Wiki; Raven's Reminders                      |
| Agrias      | Holy Blade gauge and knight adds             | Shield Mortal Blow; sword Emblazoned Shields                | Full gauge wipes                              | Console Games Wiki; Raven's Reminders; `Action` 14432      |
| Thunder God | Sword pose                                   | Grounded: in; sideways: out; raised: leave struck platforms | High damage/deaths across the platforms       | Console Games Wiki; Raven's Reminders; actions 14153–14160 |
| Thunder God | Colosseum arena and Swordplay gauge          | Kill all three knights                                      | 100 gauge wipes                               | Console Games Wiki; Raven's Reminders                      |
| Ultima      | Barrier during Ultimate Illusion             | Enter it; burn Ruination                                    | Outside is instant death; barrier break wipes | Console Games Wiki; Raven's Reminders; `Action` 14485      |
| Ultima      | Cataclysm knockback, maze, Acceleration Bomb | Navigate promptly; stop on bomb resolution                  | Rear AoE kills late players                   | Console Games Wiki; `Action` 14500                         |

## Cast audit

- Local `Action.csv` corroborates IDs and English action names for the cards that contain `castActionIds`.
- No card exposes `castBar`: an action row and guide wording alone do not prove a player-visible cast bar, and the useful tells here are markers, actor pose, arena state, or incoming add phase.

## Conflicts and omissions

- The current community sources agree on all included high-consequence claims. Raven's compact guide omits details of Cataclysm and calls only for moving into the phase-two shield; Console Games Wiki supplies the fuller consequence and sequence.
- No generic raidwides, tankbusters, ordinary spreads, trash, visual diagrams, role notes, or unverified action/BNpc IDs are included. Geometry is intentionally textual because no north/orientation frame was verified.

## Sources

- [Console Games Wiki — The Orbonne Monastery](https://ffxiv.consolegameswiki.com/wiki/The_Orbonne_Monastery), last edited 2026-07-15; retrieved 2026-08-09.
- [Raven's Reminders — Orbonne Monastery, The](https://ravensreminders.com/tldrguide/orbonne-monastery-the/), retrieved 2026-08-09.
- Local `.repos/ffxiv-datamining/csv/en/{ContentFinderCondition,Action}.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Verify the territory-specific BNpcName bindings and whether objective indices are emitted by live Duty Information exactly as the public objective order indicates.
- Verify the final-phase transition and target acquisition behavior after a wipe, plus Raid Mode’s objective advancement against a live instance.
