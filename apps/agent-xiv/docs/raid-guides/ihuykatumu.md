# Ihuykatumu

## Stable identity

- **Duty:** Ihuykatumu — CFC 826, territory 1167, normal dungeon, level 91, item level 630; banner image 112554.
- **Tracking:** `sequence`; live Duty Information objective indexes were not verified, so the guide tracks three boss targets only.
- **Boss BNpcName rows:** Prime Punutiy 12723, Drowsie 12716, Apollyon 12711. These come from the local `BNpcName` sheet and agree with BossMod's `NameID`; no OID or BNpcBase value was substituted.

## Prioritized claims

| Encounter     | Player-visible tell → command                                                     | Consequence                                                              | Evidence / confidence                                                           |
| ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Prime Punutiy | Resurface moves the boss to the edge → dodge debris, then stand by the flytrap.   | The follow-up donut makes the flytrap center safe.                       | Console Games Wiki, Icy Veins, Thonky; BossMod action/shape audit. High.        |
| Drowsie       | Vine target rings after Drowsy Dance → read their facing and take the gap twice.  | Vines grow, may turn, and use a wider second line AoE.                   | Console Games Wiki, Icy Veins, Thonky; BossMod action/shape audit. High.        |
| Apollyon      | Lightning puddles after Levinsickle → dodge the first cones, then move into them. | Successive cone sets fire from the persistent pools.                     | Console Games Wiki, Icy Veins, Thonky, Game8; BossMod action/shape audit. High. |
| Apollyon      | Moving tornado starbursts → stay between its line telegraphs.                     | Tornado contact, repeated lines, boss line AoE, and spreads can overlap. | Console Games Wiki, Icy Veins, Thonky; BossMod action/shape audit. Medium.      |

## Cast audit

Published reaction cards use exact English cast names. Local action data establishes timed casts: Resurface 36494 (5.0s), Decay 36505 (7.0s), Drowsy Dance 36477 (3.5s), Wallop 36479/36482 (7.0s), Levinsickle 36348 (4.5s), Wing of Lightning 36351 (8.0s), and Windwhistle 36359 (4.0s). Practitioner sources corroborate these as readable sequence cues. Cutting Wind 36360 is instant, so it is only described as a visible telegraph and is not presented as a cast-bar cue.

## Conflicts and omissions

- No arena visual: orientation and normalized coordinate frame were not live-verified.
- No trash card: Widowmaker's heavy untelegraphed tank hit has only one practitioner source, so it does not clear the evidence threshold.
- No objective indices: public objective text is insufficient to establish live Agent Bridge indexing.

## Sources

1. [Console Games Wiki: Ihuykatumu](https://ffxiv.consolegameswiki.com/wiki/Ihuykatumu) (retrieved 2026-08-09).
2. [Icy Veins: Ihuykatumu Dungeon Guide and Loot List](https://www.icy-veins.com/ffxiv/ihuykatumu-dungeon-guide) (retrieved 2026-08-09).
3. [Thonky: Ihuykatumu - Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/ihuykatumu) (retrieved 2026-08-09).
4. [Game8: Ihuykatumu Dungeon Guide](https://game8.co/games/Final-Fantasy-XIV/archives/463181) (retrieved 2026-08-09).
5. Local `ffxiv-datamining` English sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` and local BossMod D01Ihuykatumu modules at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Still to check in the game

- Verify target-trigger behavior, boss name presentation, and tracking advance once in the live bridge.
- Verify each cast-bar cue in the current client, especially the exact presentation of sequence visual casts.
