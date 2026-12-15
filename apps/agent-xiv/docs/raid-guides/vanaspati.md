# Vanaspati

Status: generated guide; unreviewed. Retrieved 2026-08-09.

## Stable identity

- Content Finder Condition: 789 — Vanaspati; normal dungeon, level 85, minimum item level 510.
- Territory: 970. Exact CFC banner image: 112437.
- Tracking: `sequence`. Objective indexes deliberately omitted: the authoring packet cannot verify
  them.
- Targets: Terminus snatcher — BNpcName 10717; Terminus wrecker — 10718; Svarbhanu — 10719. These are verified from the local BNpcName sheet and BossMod CFC module `NameID`s, not OIDs.

## Prioritized claims

| Encounter         | Reaction cue                                                   | Action                                                                              | Evidence                                         | Confidence |
| ----------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------ | ---------- |
| Terminus Snatcher | Speaking and closed mouths; raised arm                         | Use a closed mouth on the side opposite the raised arm.                             | Console Games Wiki, Prima, BossMod               | High       |
| Terminus Snatcher | Spinning hand from Lost Hope                                   | Wait until it points toward safety, then make one deliberate move.                  | Console Games Wiki, Prima, BossMod               | High       |
| Terminus Wrecker  | Fire or water siphon after water bubbles                       | Fire: use an unoccupied bubble. Water: stay central and be knocked between bubbles. | Console Games Wiki, Prima, Gamer Guides, BossMod | High       |
| Svarbhanu         | Personal red circle or blue triangle over matching floor lanes | Stand on the opposite color.                                                        | Console Games Wiki, Prima, BossMod               | High       |
| Svarbhanu         | Three meteors leave one of four lanes open                     | Read and take the open lane for each wave.                                          | Console Games Wiki, Prima, BossMod               | High       |

## Cast audit

The local action sheet verifies timed casts for names including What Is Left/Right, Lost Hope, Aether Siphon, Aether Spray, Aetherial Disruption, and Crumbling Sky. No `castBar` fields are published: the available sources establish mechanics and player-visible non-cast cues, but do not establish that an exact English cast bar is the useful reaction cue. Instant visual helpers in the final encounter are explicitly not treated as cast-bar evidence.

## Geometry and conflicts

No arena visual is published. The final fight sources describe lanes from a player-view perspective, but the normalized north/boss-facing frame and all hazard orientations have not been live-verified.

The fire-bubble wording differs slightly: the primary sources agree that each player needs an unoccupied bubble for the fire Aether Spray, while the local module establishes bubbles as safe for that cast. The guide uses the common, conservative instruction. The BossMod module's water knockback geometry supports central positioning, but no directional diagram is inferred.

## Sources

- [Console Games Wiki — Vanaspati](https://ffxiv.consolegameswiki.com/wiki/Vanaspati) — current mechanics summary, objectives, and encounter cues; retrieved 2026-08-09.
- [Prima Games — Vanaspati guide](https://primagames.com/gaming/final-fantasy-xiv-endwalker-vanaspati-guide) — independent player-facing mechanics and simultaneous-cue context; retrieved 2026-08-09.
- [Gamer Guides — Terminus Wrecker](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/vanaspati/terminus-wrecker-boss-vanaspati) — independent water/fire bubble guidance; retrieved 2026-08-09.
- Local `.repos/BossMod/BossMod/Modules/Endwalker/Dungeon/D03Vanaspati/` at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — action identities, shapes, and CFC `NameID` mapping.
- Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` and `BNpcName.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, territory, and BNpcName identity.

## Still to check in the game

- Confirm live objective indexes and whether target signals advance the dungeon rail at each boss.
- Confirm current cast-bar visibility and whether a cast name improves reaction speed over the selected visual cue.
- Confirm meteor lane direction and all final-arena orientation before adding any diagram.
- Check current duty behavior after any future dungeon mechanic rework.
