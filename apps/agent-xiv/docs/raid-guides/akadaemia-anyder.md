# Akadaemia Anyder

## Stable identity and tracking

- CFC 661: **Akadaemia Anyder**; normal dungeon; Shadowbringers; level 80; minimum iLvl 410; territory 841; banner image 112349.
- Tracking is `sequence`, using target identities only. Local `BNpcName` data verifies Cladoselache 8235, Doliodus 8236, Morbol Marquis 8272, and Quetzalcoatl 8273.
- Objective indexes are deliberately omitted. Practitioner material lists six Duty Information
  objectives, but the authoring packet cannot establish their live zero-based indexes or Agent
  Bridge behavior.

## Prioritized, publishable claims

| Encounter                 | Tell                                                  | Player action                                          | Evidence                                                                            | Confidence                                 |
| ------------------------- | ----------------------------------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------ |
| Cladoselache and Doliodus | A large player circle leaves a persistent puddle      | Put the puddle at the edge                             | Console Games Wiki, Gamer Escape, Eorzean Tavern                                    | High                                       |
| Cladoselache and Doliodus | Warning says the swimming boss is gathering strength  | Move beside its return point                           | CGWiki and Gamer Escape establish the circle/cone swap; Eorzean Tavern corroborates | High                                       |
| Morbol Marquis            | Tentacles rise and the boss rotates                   | Rotate through the line attacks; avoid its final front | CGWiki, Gamer Escape, Eorzean Tavern                                                | High                                       |
| Morbol Marquis            | One pair of flower sections turns purple              | Take the unpuddled pair                                | CGWiki, Gamer Escape, Eorzean Tavern                                                | High                                       |
| Quetzalcoatl              | Electrical orbs remain after Thunderstorm             | Collect safe orbs before the boss does                 | Gamer Escape and Eorzean Tavern                                                     | High                                       |
| Quetzalcoatl              | Edge flight/knockback, followed by circles and a ring | Dodge through, then end inside the hitbox              | Eorzean Tavern                                                                      | Medium; a live/video check is still wanted |

## Cast audit, conflicts, and omissions

- No `castBar` or `castActionIds` are published. The duty packet found no parsed Action rows or BossMod CFC module, and the available sources establish the marker, actor state, warning text, ground hazard, or sequence as the practical reaction cue rather than an exact confirmed English cast bar.
- No trash card: the local AutoDuty route establishes route order but not a distinctive high-consequence pull, interrupt, or crowd-control opportunity. No current corroborated practitioner source identified one.
- No arena visual: entry orientation, coordinate frame, and the safe geometry through Quetzalcoatl's full Winding Current sequence were not video-verified.
- The second boss is called **Marquis Morbol** by practitioner sources but **Morbol Marquis** in the current local `BNpcName` sheet. The guide uses the game-data target name for tracking and the familiar mechanic sources for advice.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`.
2. Local [AutoDuty Akadaemia Anyder route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28841%29%20Akadaemia%20Anyder.json), revision `b0547001a582587ded977d08cb4c54fce7d42df7`.
3. [Console Games Wiki — Akadaemia Anyder](https://ffxiv.consolegameswiki.com/wiki/Akadaemia_Anyder), retrieved 2026-08-09.
4. [Gamer Escape — Akadaemia Anyder (Duty)](<https://ffxiv.gamerescape.com/wiki/Akadaemia_Anyder_(Duty)>), retrieved 2026-08-09.
5. [Eorzean Tavern — Akadaemia Anyder Dungeon Guide](https://eorzeantavern.com/akadaemia-anyder/), retrieved 2026-08-09.

## Still to check in the game

- Verify target tracking advances exactly once across the Cladoselache/Doliodus swap and once for each later boss in the Agent Bridge.
- Confirm live Duty Information ordering/indexes before adding `objectiveIndex` fields.
- Confirm exact English casts and action IDs, plus whether any is a superior reaction cue to the selected visible tells.
- Verify Quetzalcoatl's Winding Current knockback landing and final ring safe spot in a current-client recording before making a visual.
