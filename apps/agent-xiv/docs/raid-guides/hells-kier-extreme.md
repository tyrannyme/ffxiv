# Hells' Kier (Extreme)

Retrieved 2026-08-09. Scope is exactly CFC 597, the level 70 **Extreme** trial. This is not
CFC 596, Hells' Kier (Normal), and it is not the later Unreal duty. It is written for a
level-synced party; an unrestricted/unsynced group can skip or trivialize portions of the rotation
and must not use that as evidence that a synced mechanic is optional.

## Identity and tracking

- Local CFC data verifies `597`, territory `811`, trial/extreme, level `70`, item level `370`, and
  banner image `112322`. Patch 4.4 notes separately confirm the eight-player Extreme entry and its
  item-level requirement.
- `BNpcName` row `7702` is `Suzaku`; target tracking uses that verified row and defensive name.
- Tracking is `single-boss`. The local CFC 597 packet has no AutoDuty route, BossMod module,
  action packet, objective index, or verified phase signal. Suzaku transformations and dance/add
  sequences therefore stay within one target-tracked encounter; duty completion closes the trial.

## Prioritized evidence matrix

| Priority | Tell                                                       | Reaction                                                                                       | Consequence                                                                                                 | Evidence                                | Confidence |
| -------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------- | ---------- |
| Lead     | Small plumes appear among large feathers; DPS get Rekindle | Kill your assigned small plume, revive only your assigned Lady, then kill it with your partner | A Lady alive after 15 seconds casts `Ashes to Ashes`, a wipe; feather AoEs can revive/buff another corpse   | ConsoleGamesWiki; HungryChad            | High       |
| Support  | Eight lotus circles, arrows, incoming orbs                 | Occupy a circle and face every arrow before its orb                                            | Each miss adds four Scarlet Melody units; `Scarlet Fever` scales from that gauge and can be fatal           | ConsoleGamesWiki; Final Fantasy Insider | High       |
| Support  | Color/rune quadrants and the outside phoenix's icons       | Read eruption order; start beside the first tile and enter it after eruption                   | Erupting a quadrant deals heavy damage, knock-up, and vulnerability; center and outer edge are fall hazards | ConsoleGamesWiki; HungryChad            | High       |
| Support  | Four cardinal towers, Rekindle marks, and a knockback      | Unmarked players take towers; marked players spread away                                       | An empty tower damages the party; Fire Resistance Down II makes marked players unsafe in towers             | ConsoleGamesWiki; HungryChad            | High       |

## Cast and geometry audit

- The local Action sheet contains the exact English names `Phoenix Down`, `Eternal Flame`,
  `Scarlet Fever`, `Scarlet Hymn`, and `Incandescent Interlude` (including duplicate action rows).
  The CFC 597 packet cannot map those rows to this duty variant or establish a useful, player-visible
  cast cue. **No `castActionIds` or `castBar` metadata is published.**
- No arena visual: sources establish local cardinal towers, a changing quadrant order, a center hole,
  and an unsafe outside edge, but do not establish a north/boss-facing coordinate frame sufficient
  for a normalized diagram.

## Boundaries and conflicts

- Normal mode has a materially different Phoenix Down handling pattern. The normal guide's broad
  "kill revived Ladies" advice is insufficient for synced Extreme, where individual DPS/plume/Lady
  assignments and paired kills are the cited strategy.
- The ConsoleGamesWiki Extreme strategy says the unmarked group is knocked into cardinal towers;
  HungryChad adds commonly used assigned intercardinal locations for Rekindle-marked players. The
  guide preserves the shared role split and leaves precise clock spots to party setup.
- `Rout`, `Cremate`, `Well of Flame`, `Phantom Flurry`, `Scathing Net`, and forced march are omitted
  from this sparse pass. They are real, but the assigned add check, dance, quadrants, and tower split
  are more wipe-critical and need more immediate coordinated action.

## Still to check in the game

- Confirm live target reports `BNpcName` `7702`, advances from prep exactly once, and remains stable
  across Suzaku's transitions.
- Verify cast visibility and exact Extreme action IDs before adding cast-bar treatment.
- Verify Party Finder assignment variants at current level sync, including whether a tank may cover a
  tower while Rekindle-marked; retain the conservative marked/unmarked split unless reviewed.

## Sources

- [Square Enix: Patch 4.4 Notes](https://eu.finalfantasyxiv.com/lodestone/topics/detail/70df23d56f34c6616e72133cdf7baed4c601a293)
- [ConsoleGamesWiki: Hells' Kier (Extreme)](https://ffxiv.consolegameswiki.com/wiki/Hells%27_Kier_%28Extreme%29)
- [HungryChad: Suzaku (Extreme) Guide](https://www.hungrychad.com/2020/01/final-fantasy-xiv-suzaku-extreme-guide.html)
- [Final Fantasy Insider: Suzaku FFXIV Guide](https://finalfaninsider.com/game-guides/suzaku-ffxiv-guide/)
- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining), local revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`
- Authoring packet: `pnpm guides:packet -- --cfc 597 --format md`
