# Amaurot

**Scope:** CFC 652, current unreviewed guide. Researched 2026-08-09.

## Stable identity

- **Content Finder Condition:** 652 — Amaurot; territory 838; normal dungeon; level 80; minimum item level 410; CFC banner image 112347.
- **Tracking:** `sequence`, without objective indexes. The six displayed Duty Information objectives are documented externally, but their zero-based mapping to boss progression was not live-verified.
- **Boss BNpcName identities:** The First Beast `8201`; Terminus Bellwether `8202`; Therion `8210`.
- **Local revisions:** ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`.

## Prioritized claims

| Encounter           | Tell                                                       | Player action                                                                       | Consequence                                                                                              | Evidence                        | Confidence |
| ------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------- |
| Terminus trash      | Detonator or Roiler tethers a player                       | Pull it into the pack and AoE it                                                    | Tether adds vulnerability pressure; kiting loses AoE                                                     | CGWiki, Eorzean Tavern          | High       |
| The First Beast     | Meteor Rain circles, then The Final Sky from an arena edge | Leave boulders spread apart, hide behind one, then move to the opposite narrow lane | The Final Sky is lethal without boulder cover; collapsing building heavily damages the rest of the arena | CGWiki, Eorzean Tavern, BossMod | High       |
| Terminus Bellwether | Boss leaves for incoming waves                             | Kill tethering adds before they accumulate                                          | Vulnerability tethers and concurrent ground AoEs overload the group                                      | CGWiki, Eorzean Tavern, BossMod | High       |
| Terminus Bellwether | Long Burst cast and growth                                 | Burn before stacks, heal immediately on death                                       | Bloated amplifies damage; Burst still makes a death raidwide                                             | CGWiki, Eorzean Tavern, BossMod | High       |
| Therion             | Apokalypsis line and pink-cracked side ledge               | Use the intact side outcropping                                                     | The cracked ledge collapses next cast and drops players to death                                         | CGWiki, Eorzean Tavern, BossMod | High       |
| Therion             | Faces line both sides                                      | Keep health high and cross after the first side fires                               | No first-side warning; the second ray catches premature movement                                         | CGWiki, Eorzean Tavern, BossMod | High       |

## Cast audit

- **Burst** (`15568`) has a 45-second cast in the Action sheet and is named as the actionable slow cast by CGWiki; published as a cast-bar cue.
- **Apokalypsis** (`15575`) has a 6-second cast and is named as the player reaction cue by CGWiki; published as a cast-bar cue.
- **Meteor Rain**, **The Final Sky**, and **Deathly Ray** have timed actions locally, but the player-facing cue used in this guide is the marker/arena state rather than a confirmed cast-bar read. They intentionally remain plain mechanic names.

## Geometry and conflicts

- No arena diagram: source descriptions establish safe side outcroppings and “opposite the boss” for the First Beast, but do not establish a screen/north coordinate frame or entry orientation.
- Eorzean Tavern describes Bellwether as a wave-control fight and CGWiki identifies the tethering enemies; neither conflicts with the local module’s adds or Burst implementation.
- BossMod’s use of an action proves the shape/timing implementation, not that its cast bar is visually useful; cast-bar inclusion above additionally relies on CGWiki.

## Sources

1. [Console Games Wiki — Amaurot](https://ffxiv.consolegameswiki.com/wiki/Amaurot), oldid `1485564`, retrieved 2026-08-09. Current mechanic descriptions, player actions, and duty identity.
2. [Eorzean Tavern — Amaurot Dungeon Guide](https://eorzeantavern.com/amaurot/), retrieved 2026-08-09. Independent current practitioner descriptions of encounter consequences and priority.
3. Local `.repos/BossMod/BossMod/Modules/Shadowbringers/Dungeon/D06Amaurot/` at `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. BNpcName mappings, action IDs, shapes, cast durations, and platform state handling.
4. Local `.repos/ffxiv-datamining/csv/en/` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. CFC, territory, image, and Action-sheet identity.

## Still to check in the game

- Verify boss target display names in the bridge; IDs are authoritative and names are defensive fallbacks.
- Verify each objective index against a live Duty Information run before adding `watch.objectiveIndex`.
- Verify actual cast-bar text/visibility for Burst and Apokalypsis in client UI.
- Verify The First Beast’s post-Final Sky safe lane in a live run before adding a visual.
