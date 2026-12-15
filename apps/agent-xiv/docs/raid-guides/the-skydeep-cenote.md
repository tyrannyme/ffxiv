# The Skydeep Cenote

## Stable identity

- CFC `829`: The Skydeep Cenote; territory `1194`; normal Dawntrail dungeon; level 95; minimum item level 640; banner image `112556`.
- Tracking uses `sequence`. Duty Information objectives were found as text only; no verified zero-based objective indexes are published.
- Verified local BNpcName rows: Feather Ray `12755`, Firearms `12888`, Maulskull `12728`.

## Prioritized claims

| Encounter   | Tell                                               | Player reaction                                                       | Confidence | Evidence                                   |
| ----------- | -------------------------------------------------- | --------------------------------------------------------------------- | ---------- | ------------------------------------------ |
| Feather Ray | Nuisance timer after Worrisome Wave                | Face away from party until copied cones resolve.                      | High       | Console Games Wiki, Thonky, BossMod        |
| Feather Ray | Bubble grid shifts with an east-to-west current    | Choose a gap after the shift, not before it.                          | High       | Console Games Wiki, Thonky, Game8, BossMod |
| Firearms    | Laser, mirrors, and yellow orbs                    | Follow reflections; leave the final orb and take the opposite side.   | High       | Console Games Wiki, Thonky, Game8, BossMod |
| Firearms    | Orange arrow glyphs                                | Take the tile untouched by their expanding lines; later, then spread. | High       | Console Games Wiki, Thonky, Game8, BossMod |
| Maulskull   | Blue knockback circle with spread or glowing fists | Set a close, inward landing that leaves the next resolution safe.     | High       | Console Games Wiki, Thonky, Game8, BossMod |
| Maulskull   | Sequentially glowing fists                         | Begin on the second fist's side, then cross after the first cleave.   | High       | Console Games Wiki, Thonky, Game8, BossMod |
| Maulskull   | Corner knockback with stack/spread indicator       | Land opposite the circle, then resolve the indicator.                 | High       | Console Games Wiki, Thonky, Game8, BossMod |

## Cast audit

All seven reaction cards publish exact English `castBar` names. Console Games Wiki and Thonky explicitly identify the casts and the player-visible sequence; BossMod independently confirms the action identities and timed cast data. Follow-up casts are recorded for the named sequences; helper-only resolution casts are not presented as player cues.

## Geometry and conflicts

- No arena visual: local encounter code provides arena centers and shapes, but not a verified player-facing north/orientation suitable for normalized diagrams.
- Feather Ray's Rolling Current direction is corroborated as east-to-west by Console Games Wiki. The guide uses that orientation in prose only.
- Maulskull's long knockbacks can kill by dropping players from the arena. Console Games Wiki additionally notes Arm's Length/Surecast can prevent them, but the guide omits role/action advice because the safe landing reaction is more reliable and universal.

## Sources

- Square Enix, [Eorzea Database: The Skydeep Cenote](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/4e74d65ff1b/) (identity cross-check; retrieved 2026-08-09).
- [Console Games Wiki: The Skydeep Cenote](https://ffxiv.consolegameswiki.com/wiki/The_Skydeep_Cenote) (current mechanic reference; retrieved 2026-08-09).
- [Thonky: The Skydeep Cenote - Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-skydeep-cenote) (independent mechanic reference; retrieved 2026-08-09).
- [Game8: The Skydeep Cenote Dungeon Guide](https://game8.co/games/Final-Fantasy-XIV/archives/464232) (independent mechanic reference; retrieved 2026-08-09).
- Local `.repos/BossMod` Dawntrail `D03SkydeepCenote` modules at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (action IDs and shapes).
- Local `ffxiv-datamining` English sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` (CFC and BNpcName identity).

## Still to check in the game

- Verify live Raid Mode target detection for all three BNpcName IDs and progress transitions.
- Verify cast bars versus the chosen visual cues in a current client before upgrading the cards to `verified`.
- Confirm no Dawntrail updates changed these normal-mode sequences after the cited sources.
