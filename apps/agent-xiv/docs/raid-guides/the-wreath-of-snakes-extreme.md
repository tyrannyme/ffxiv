# The Wreath of Snakes (Extreme)

**Scope:** CFC 638, the level 70 Extreme trial. First-pass guide written 2026-08-09; it is generated and unreviewed. This is not normal CFC 637, nor an unsynced farm guide.

## Stable identity

- `ContentFinderCondition` 638: **the Wreath of Snakes (Extreme)**; territory 825; trial/extreme; level 70; iLvl 380; banner image 112340. Local game-data revision: `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Seiryu's verified `BNpcName` row is 7922. This comes from the local Extreme BossMod module's `NameID`, not its `OID`.
- Tracking is `phased-single-boss`: enter on Seiryu target name/ID, and advance to Outer Water on `Dragon's Wake` Action 14283. Objective rows and live bridge behavior are unverified.
- The BossMod module establishes a phase-1 island radius of 20 and phase-2 arena radius of 38. It also establishes that the surrounding water is unsafe, so no cardinal-orientation arena visual is published.

## Synced-Extreme priority

The external reference explicitly advises a preformed party for synced Extreme and describes Unrestricted Party as an easier separate use case. This guide prioritizes the mechanics that can kill or wipe a level-synced party; it does not claim they are relevant to a high-level unsynced farm.

| Card                      | Player-facing tell → action                                                                              | Evidence                                                                                                                                                                   | Confidence |
| ------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Cursekeeper → Infirm Soul | Curse on highest-enmity tank → swap before the buster and mitigate.                                      | Console Games Wiki says the buster on the cursed player copies stored damage to the party; HungryChad independently calls for the swap; game data confirms the cast names. | High       |
| Summon Shiki              | Adds plus Seiryu's Focus → resolve tethers, interrupt large-add Stoneskin, and stagger Mud Shiki deaths. | Both practitioner sources describe the individual add jobs; Console Games Wiki records the 90-second wipe meter.                                                           | High       |
| Dragon's Wake             | Long transition cast → shield, then leave water for the central island.                                  | HungryChad describes the hit/return; BossMod verifies the 24-second cast and unsafe outer-water state.                                                                     | High       |
| Snakes + Force of Nature  | Snake wall and raised fist → avoid the slam, then use the pushes to remain on land.                      | Both practitioner sources describe the combined knockbacks; BossMod confirms the half-arena Handprint and the island-only safe knockback destination.                      | High       |
| Onmyo Circle + Kuji-kiri  | Sigils then a second line grid → resolve in/out and move into the first grid's old safe lane.            | Both practitioner sources describe sigil order and the second grid; BossMod verifies circle/donut and line geometries.                                                     | High       |
| Serpent Ascending         | Spread markers then towers → spread markers and fill all towers.                                         | Both practitioner sources describe the late-phase split; BossMod verifies targeted 5y spread circles.                                                                      | High       |
| Forbidden Arts            | Two healer line markers → later split two light parties.                                                 | Both practitioner sources distinguish the first whole-party stack from later two-group handling.                                                                           | High       |

## Cast-bar audit

- `Cursekeeper` (14290, 5s) is represented by its debuff tell rather than a cast-bar card: the
  player-facing presentation of that cast remains a open question. `Infirm Soul` is recorded as its
  exact follow-up.
- `Summon Shiki` (14286/14288, 3s/5s) is a useful visible gauntlet start cue.
- `Dragon's Wake` (14283, 24s) is a useful transition cue: shield first, then return to land.
- Snakes, raised fists, sigil animations, markers, towers, and the second Kuji-kiri grid remain visual/sequence cards. No cast-bar treatment is inferred solely from their action IDs.

## Conflict and geometry handling

- Console Games Wiki frames the fight as two phases while HungryChad names a third post-`Blazing Aramitama` phase. The guide uses only the stable arena-change tracker and retains late mechanics in the one Seiryu section; it does not manufacture an additional phase trigger.
- Practitioner positioning diagrams use cardinal directions, but local coordinate evidence does not verify live north or entry orientation. Commands therefore say “toward the snake wall” and do not publish a diagram.
- Normal-mode guide claims and CFC 637 action IDs were excluded. The current Extreme module has distinct action IDs, including `Dragon's Wake` 14283 rather than normal's 14336.

## Sources

1. [FFXIV Online Wiki — The Wreath of Snakes (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Wreath_of_Snakes_(Extreme)>), oldid 1490707, retrieved 2026-08-09.
2. [HungryChad — Seiryu (Extreme) Guide](https://www.hungrychad.com/2020/01/final-fantasy-xiv-seiryu-extreme-guide.html), retrieved 2026-08-09.
3. Local `.repos/BossMod` Extreme module `Modules/Stormblood/Extreme/Ex9Seiryu.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
4. Local `.repos/ffxiv-datamining/csv/en/` sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm the bridge observes Seiryu as `BNpcName` 7922 for CFC 638 and emits `Dragon's Wake` Action 14283 once per run.
- Confirm that `Cursekeeper`, `Summon Shiki`, and `Dragon's Wake` remain player-visible cast-bar cues in the current client.
- Run a synced party through the combined snakes/Force of Nature position and verify the wording is sufficient without a cardinal diagram.
