# The Qitana Ravel

## Stable identity

- Content Finder Condition 651: **The Qitana Ravel**, territory 823, normal dungeon, level 75,
  minimum item level 380, banner image 112344.
- Tracking mode: `sequence`. Objective indexes are deliberately omitted: the authoring packet cannot
  verify Duty Information ordering.
- Confirmed BNpcName rows: Ronkan Dreamer 8639; Lozatl 8231; Batsquatch 8232; Eros 8233.
- Action names and cast durations were checked against the English Action sheet and BossMod revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized claims

| Encounter      | Tell                                                       | Action                                                                       | Evidence                                                       | Confidence |
| -------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------- |
| Ronkan Dreamer | It tethers to glowing statues.                             | Put a short wall between yourself and their firing directions.               | Thonky, Console Games Wiki, BossMod                            | High       |
| Lozatl         | A statue glows and one arm heats up.                       | Take the overlap safe space: away from the statue half and glowing arm half. | Console Games Wiki, Digital Trends, MmoSuno, BossMod           | High       |
| Batsquatch     | Subsonics drops rock circles; large rocks leave pillars.   | Dodge rocks, then leave the eventual pillar fall cones.                      | Console Games Wiki, Digital Trends, MmoSuno, BossMod           | High       |
| Eros           | Poison puddles, Inhale, then Heaving Breath.               | Plan the eventual knockback landing and pull path clear of poison.           | Console Games Wiki, Digital Trends, Raven's Reminders, BossMod | High       |
| Eros           | Side or center heads gain orbs during Confession of Faith. | Side heads: stack in front; center head: separate at sides.                  | Console Games Wiki, Eorzean Tavern, Raven's Reminders, BossMod | High       |

## Cast-bar audit

- **Wrath of the Ronka** (17223, 6.0s): published. Thonky identifies the cast as the statue-tether
  cue; BossMod verifies the statue lane sequence.
- **Heat Up** (15501/15502, 3.0s) → **Lozatl's Fury** (15503/15504, 4.0s): published. Current
  guides identify the heated arm as the safe-side cue; the action data confirms both timed casts.
- **Subsonics** (15507, 6.0s) → **Soundwave** (15506, 3.0s): published. Sources describe the
  falling-rock and subsequent pillar-collapse sequence; BossMod confirms the casts and shapes.
- **Inhale** (17168, 4.0s) → **Heaving Breath** (15520, 3.5s): published. Sources explicitly
  describe this poison-routing sequence; BossMod confirms pull then forward knockback.
- **Confession of Faith** (15524/15521, 5.0s): published. The head-orb visual decides the follow-up
  stack/spread and cone safe area; BossMod confirms the variants.

## Conflicts and deliberate omissions

- No arena diagrams: the local coordinate frame and player-facing orientation have not been checked
  against video/screenshot evidence.
- Tankbusters and ordinary raidwides are omitted as lower-priority, self-explanatory calls.
- The Dreamer's exact cast visibly cues the statue tether in practitioner evidence; the statues'
  resulting attacks are instant, so they are follow-through rather than separate cast-bar labels.

## Sources

- [Thonky — The Qitana Ravel](https://www.thonky.com/final-fantasy-xiv/duties/the-qitana-ravel)
- [Console Games Wiki — The Qitana Ravel](https://ffxiv.consolegameswiki.com/wiki/The_Qitana_Ravel)
- [Digital Trends — Qitana Ravel dungeon guide](https://www.digitaltrends.com/gaming/final-fantasy-xiv-qitana-ravel-dungeon-guide/)
- [MmoSuno — Qitana Ravel dungeon guide](https://mmosumo.com/ffxiv-qitana-ravel-dungeon-guide/)
- [Raven's Reminders — Qitana Ravel](https://ravensreminders.com/tldrguide/qitana-ravel-the/)
- [Eorzean Tavern — Qitana Ravel](https://eorzeantavern.com/dungeons/shadowbringers/the-qitana-ravel/)
- Local BossMod module path: `.repos/BossMod/BossMod/Modules/Shadowbringers/Dungeon/D03QitanaRavel/`

## Still to check in the game

- Confirm the target signals and sequence progression in a live CFC 651 run.
- Verify the Dreamer's BNpcName 8639 is present for both mini-bosses in the bridge stream.
- Confirm Duty Information objective rows before adding `objectiveIndex` values.
- Compare any future arena diagram against a live screenshot/video for orientation and entry side.
