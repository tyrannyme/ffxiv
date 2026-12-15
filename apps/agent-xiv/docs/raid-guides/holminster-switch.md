# Holminster Switch

## Stable identity

- CFC 676 — **Holminster Switch**; normal dungeon, level 71, item level 370, territory 837. The
  CFC row has banner image 112342.
- Sequence tracking. Objective indices are deliberately omitted: the six Duty Information rows mix
  route and clear objectives, but their live ordering has not been verified.
- Boss tracking identities from `BNpcName`: forgiven dissonance 8299, Tesleen, the Forgiven 8300,
  and Philia 8301. The lower-case first name is the current sheet text; the title-case fallback is
  retained for bridge display variation.

## Prioritized reaction claims

| Encounter           | Tell and action                                                                                                                                          | Evidence / confidence                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Forgiven Dissonance | **Brazen Bull** creates orb cross-lines; use a gap, then respond to **Thumbscrew** and the following **Wooden Horse** cone by moving to the boss's side. | Pocket Guide, Console Games Wiki, Twinfinite; BossMod verifies the casts and cross/charge/cone shapes. High.     |
| Tesleen             | 1–4 markers during **Fevered Flagellation** define charge order; spread so no other player shares a charge lane.                                         | Pocket Guide, Console Games Wiki, Twinfinite; BossMod verifies the numbered-icon bait sequence. High.            |
| Tesleen             | **Exorcise** is a line stack amid four circles, leaving bleeding puddles; stack at a clear edge and leave afterward.                                     | Console Games Wiki, Twinfinite; BossMod verifies stack, circles, and persistent voidzones. High.                 |
| Philia              | **Chain Down** fetters a marked non-tank. Kill the Iron Chain before **Aethersup** repeatedly cones that player.                                         | Console Games Wiki, Pocket Guide; BossMod verifies chain target priority and the repeated 120-degree cone. High. |
| Philia              | The raised arm and **Left / Right Knout** name identify the unsafe side; take the opposite side.                                                         | Console Games Wiki; BossMod verifies each 210-degree cone. High.                                                 |
| Philia              | **Fierce Beating** combines outward circles, a center puddle, and rotating rear cones; follow the moving safe wedge.                                     | Console Games Wiki, Twinfinite; BossMod verifies the rotating sequence and outward circles. High.                |

No trash card is published. Local route data establishes encounter order only, and the available
practitioner evidence does not establish a sufficiently specific, high-consequence trash action.

## Cast-bar audit

`Action.Cast100ms` and current BossMod confirm positive casts for Brazen Bull (3.0 s), Thumbscrew
(4.8 s), Wooden Horse (5.0 s), Fevered Flagellation (8.0 s), Exorcise (5.0 s), Chain Down (5.0 s),
Aethersup (15.0 s), and both Knouts (5.0 s). Practitioner sources use those named casts as readable
reaction cues, so the corresponding cards include `castBar`. Fierce Beating remains plain: its
useful cue is the visible rotating, multi-pulse floor sequence rather than its initial cast.

## Geometry and tracking limits

No arena visual is included. Although BossMod provides local arena bounds, no source here establishes
an unambiguous north/entry orientation for every lane and rotation. No objective index is assigned;
test the bridge's six Duty Information rows before mapping them.

## Sources

- [FFXIV Pocket Guide: Holminster Switch](https://ffxiv.guide/shb/holminster-switch) — current
  player-facing boss summaries; accessed 2026-08-09.
- [Console Games Wiki: Holminster Switch](https://ffxiv.consolegameswiki.com/wiki/Holminster_Switch)
  — independent mechanic descriptions and objective list; accessed 2026-08-09.
- [Twinfinite: Holminster Switch Dungeon Guide](https://twinfinite.net/guides/ffxiv-shadowbringers-holminster-switch-dungeon-guide/)
  — independent descriptions of the first two bosses and Fierce Beating; 2019-06-30, accessed
  2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, BNpcName,
  and Action identity/cast duration.
- Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` —
  `D011ForgivenDissonance.cs`, `D012TesleentheForgiven.cs`, and `D013Philia.cs` for action shapes,
  icons, target priority, and sequence behavior.

## Still to check in the game

- Verify real client target strings for Forgiven Dissonance casing and that the three target IDs
  advance the sequence once each.
- Verify Duty Information objective rows before adding `objectiveIndex` values.
- Confirm the exact safe placement for the Dissonance combo and the preferred spread formation in a
  synced run; the guide intentionally keeps both as general reaction advice.
- Confirm Chain Down's live warning timing and whether Aethersup remains unsafe after the Iron Chain
  dies, so the final card can distinguish freeing the player from later cone avoidance if needed.
