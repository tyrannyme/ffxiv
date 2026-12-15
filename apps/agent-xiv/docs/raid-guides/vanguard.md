# Vanguard

## Stable identity

- CFC 831: **Vanguard**; territory 1198; normal dungeon; level 97; minimum item level 645; banner image 112557.
- Tracking is `sequence`. Objective indexes are intentionally omitted: the authoring packet cannot
  verify Duty Information rows.
- BNpcName identities: Vanguard commander R8 12750; Protector 12757; Zander the Snakeskinner 12752. These are BNpcName rows, not BossMod OIDs.

## Prioritized reaction claims

| Encounter             | Claim and player-visible tell                                                                                       | Reaction                                       | Confidence / evidence                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------- |
| Vanguard commander R8 | Enhanced Mobility's marked route and wingblade indicate the initial safe region; a follow-up hits the vacated side. | Dodge the first sweep, then move through.      | High; Game8, Icy Veins, BossMod.         |
| Vanguard commander R8 | Dispatch creates edge sentries whose lines or circle sequence constrains movement.                                  | Use a line gap, then move for circles.         | Medium; Game8, Icy Veins, BossMod.       |
| Protector             | Motion Sensor applies an Acceleration Bomb while turret lasers resolve.                                             | Stop moving before the countdown expires.      | High; Thonky, Game8, BossMod.            |
| Protector             | Heavy Blast Cannon marks a player for shared line damage.                                                           | Stack in line with the marked player.          | High; Thonky, BossMod.                   |
| Zander                | Soulbane Saber leaves a delayed damaging half after its line.                                                       | Dodge the line, then cross to the unlit half.  | High; Game8, Icy Veins, Thonky, BossMod. |
| Zander                | Syntheslither shows a path with sword positions that each cleave.                                                   | Take the opposite side of each cone.           | High; Game8, Icy Veins, Thonky, BossMod. |
| Zander                | Foreguard / Rearguard combines its named front/rear cleave with Soulbane's delayed half.                            | Clear the named cleave, then cross the flames. | High; Game8, Icy Veins, Thonky, BossMod. |

## Cast and geometry audit

- Every card uses action IDs verified in BossMod. No `castBar` is emitted: local action timing and text guides establish casts/mechanics but do not independently establish that the exact English cast bar is the best live reaction cue. The published `see` cues are visible geometry, markers, or a personal debuff.
- No arena visual is emitted. The local route confirms encounter locations but not the player's entry-facing/north relationship or the exact orientation of every hazard pattern.
- No objective indexes are emitted; live Duty Information verification is outstanding.

## Sources

- Game8, [Vanguard Dungeon Guide](https://game8.co/games/Final-Fantasy-XIV/archives/463187), revised 2024-11-29; retrieved 2026-08-09.
- Icy Veins, [Vanguard Full Dungeon Guide](https://www.icy-veins.com/ffxiv/vanguard-full-dungeon-guide), revised 2024-06-29; retrieved 2026-08-09.
- Thonky, [Vanguard — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/vanguard), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and Action sheets.
- Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `D04Vanguard` encounter modules.

## Still to check in the game

- Verify objective ordering, encounter target presentation, and single-tab tracking advancement in a live duty.
- Confirm whether cast labels are consistently visible and materially faster than the visual cues before adding `castBar` data.
- Confirm Enhanced Mobility and Dispatch geometry from gameplay/video before adding an arena diagram.
