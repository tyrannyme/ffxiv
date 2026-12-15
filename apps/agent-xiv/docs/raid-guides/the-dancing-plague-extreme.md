# The Dancing Plague (Extreme)

## Stable identity

- CFC 658 — **The Dancing Plague (Extreme)**; Shadowbringers Extreme trial, level 80, minimum item
  level 430, territory 858, banner image 112359. The deterministic authoring packet was generated
  from current local sheets on 2026-08-09.
- The guide is explicitly for a **synced Extreme** run. Normal-mode and unsynced-farming strategies
  are excluded.
- Single-boss tracking uses the defensive target name `Titania`. The authoring packet has no exact
  `BNpcName` candidate for CFC 658, so it deliberately publishes no name ID or cast-action IDs.

## Prioritized reaction claims

| Mechanic                        | Tell and action                                                                                    | Evidence / confidence                                                                                              |
| ------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Mist Rune → Flame Rune          | Occupy all eight towers; then split the two healer stack markers into separate water puddles.      | Console Games Wiki and Eorzean Tavern agree on eight towers, Fire Resistance puddles, and two healer stacks. High. |
| Phantom Rune                    | Read Titania's animation during the cast: open wings means move out; spinning staff means move in. | Console Games Wiki, Eorzean Tavern, and PCGamesN independently describe the circle/donut visual read. High.        |
| Thunder Rune                    | Pass the tether after each hit and keep its circle off the party.                                  | Console Games Wiki and Eorzean Tavern agree that repeated hits apply resistance down and must be handed off. High. |
| Growth Rune + Chain of Brambles | Take the thorn-free corners to break support-to-DPS tethers.                                       | Console Games Wiki and Eorzean Tavern agree on opposite thorn hazards and tether breaks. High.                     |
| Add phase                       | Prioritize Mustardseed; tanks separate Puck and Peaseblossom; finish before the gauge.             | Console Games Wiki, Eorzean Tavern, and PCGamesN agree on the priority and lethal add-phase DPS check. High.       |

## Cast audit

`Phantom Rune` is the only published `castBar`: sources explicitly identify its cast and its two
player-visible animation tells, making it a useful reaction cue. No action ID is attached because
the authoring packet did not map an action identity to CFC 658. Mist Rune, Thunder Rune, Growth
Rune, Chain of Brambles, and add abilities remain plain cards: their useful reaction cues are
towers, tethers, hazards, and targets rather than a source-confirmed cast-bar read.

## Geometry and tracking limits

No arena visual is included. The sources corroborate relative safe corners and center/outside
relationships, but not a verified north, entry edge, coordinate frame, or a fully oriented overlap.

## Sources

- [Console Games Wiki: The Dancing Plague (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Dancing_Plague_(Extreme)>)
  — primary mechanic sequencing, visual tells, and synced strategy; accessed 2026-08-09.
- [Eorzean Tavern: The Dancing Plague (Extreme) Guide](https://eorzeantavern.com/dancing-plague-extreme/)
  — independent current summary of reaction tells, tethers, and add priority; accessed 2026-08-09.
- [PCGamesN: FFXIV Titania EX guide](https://www.pcgamesn.com/final-fantasy-xiv/ffxiv-titania-dancing-plague-ex-guide)
  — independent Extreme guide and add-phase corroboration; published 2019-07-09, accessed 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC 658
  identity and current sheet context.
- Authoring packet for CFC 658 — no AutoDuty route, BossMod CFC module, exact BNpcName, or parsed
  Action match; these absences constrain the tracking data above.

## Still to check in the game

- Verify that the exact live target display string is `Titania`, including after the untargetable add
  phase.
- Resolve the CFC 658 Titania `BNpcName` row and any cast action IDs from live/encounter evidence
  before replacing defensive name tracking.
- Confirm target tracking remains on the same single-boss surface through the add phase and return.
- Confirm the published synced strategy at current level/item sync; do not import unsynced phase-skip
  advice.
