# The Second Coil of Bahamut - Turn 1

Research date: 2026-08-09. Scope: CFC 98 normal mode only; the Savage version is excluded.

## Stable identity and tracking

- Content Finder Condition: `98` (`The Second Coil of Bahamut - Turn 1`)
- Territory: `355`; normal raid; level 50; minimum item level 90; banner `112038`
- Encounter: Rafflesia, `BNpcName` row `2609`
- Tracking: `single-boss`, entered by Rafflesia target name/row ID. The packet exposes no verified Duty Information objective index or stable action ID for a phase boundary, so neither is published.

The identity comes from the authoring packet and English `ContentFinderCondition`, `BNpcName`, and
`Action` sheets at ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. AutoDuty's
route contains a single Rafflesia boss node. No BossMod CFC module was found.

## Prioritized evidence matrix

| Claim                                                                         | Visible tell             | Response                                                                                  | Consequence                                            | Evidence                                                | Confidence         |
| ----------------------------------------------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------- | ------------------ |
| Blighted Bouquet kills players taking movement or other actions at resolution | `Blighted Bouquet` cast  | Stop completely; sheathe if necessary                                                     | Usually lethal                                         | Console Games Wiki, Gamer Escape, Action `1949`         | High, corroborated |
| Thorn Whip links party members until its tethers are stretched apart          | Thorny vine tethers      | Spread until each tether breaks                                                           | Persistent damage                                      | Console Games Wiki, Gamer Escape, Action `1944`         | High, corroborated |
| Floral Trap pulls toward the boss and Devour follows                          | Yellow marker            | Break tethers, then remain out of melee; marked player uses a briar or knockback immunity | Devoured players give the boss Damage Up               | Console Games Wiki, Gamer Escape, Actions `1945`/`1946` | High, corroborated |
| Honey creates a hornet that must die; Devour removes Honey                    | Honey debuff plus hornet | Kill hornet; permit the Honey target to be devoured on the next Devour                    | Sharp Sting kills the target; Honey otherwise persists | Console Games Wiki, Gamer Escape, Actions `1948`/`1955` | High, corroborated |

## Cast audit

- Published `castBar`: Blighted Bouquet (`1949`, 2.4s in the Action sheet). Both practitioner sources describe the cast as the player reaction cue.
- Plain cards: Thorn Whip (`1944`), Floral Trap (`1945`), and Devour (`1946`) have no cast time in the current Action sheet. Viscid Emission (`1948`) and Sharp Sting (`1955`) have a timed Action-sheet entry but the evidence does not establish a useful visible cast-bar cue. Their player-visible tethers, marker, debuff, and hornet are the actionable cues, so no cast bar is claimed.
- Omitted despite cast data: Spit, Leafstorm, Swarm, Acid Rain, and common Bloody Caress. They have less immediate or less corroborated reaction value than the selected wipe-critical cards; Leafstorm/Swarm/Acid Rain also are not needed to make the current response cards safe.

## Editorial choices and boundaries

- Blighted Bouquet is the lead: it is the fastest, broadest wipe condition and its response is one unambiguous action.
- The guide deliberately does not assign a persistent phase model. The sources use health-band
  labels but the authoring packet supplies no reliable phase-transition watcher; the selected
  mechanics remain valid without it.
- No arena visual: source descriptions establish relative moves but not a stable north, entry edge, coordinate frame, or briar locations.
- The cards assume a synced level-50 / iLvl-90 party. An Undersized Party can overgear Rafflesia and skip later mechanics; it is not a timing rehearsal for sync.

## Sources

- [The Second Coil of Bahamut - Turn 1 — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_1) (retrieved 2026-08-09; current normal-mode mechanic descriptions)
- [The Second Coil of Bahamut - Turn 1 — Gamer Escape](https://ffxiv.gamerescape.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_1) (retrieved 2026-08-09; independent normal-mode rotation and mechanic descriptions)
- Local English game sheets at [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`

## Still to check in the game

- Confirm Rafflesia target detection advances Raid Mode once with `BNpcName` 2609.
- Confirm the current English cast presentation and snapshot timing for Blighted Bouquet and Viscid Emission.
- Confirm Floral Trap's yellow marker and the relative safe movement in a synced group, including knockback-immunity behavior.
- Confirm whether current unsynced damage normally skips Honey/Blighted Bouquet, and validate duty completion without objective rows.
