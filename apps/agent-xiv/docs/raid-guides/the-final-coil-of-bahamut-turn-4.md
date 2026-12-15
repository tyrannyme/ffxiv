# The Final Coil of Bahamut - Turn 4

Researched 2026-08-09 for the level 50 normal raid only. This is T13, not The
Unending Coil of Bahamut (Ultimate), which reuses Bahamut Prime mechanics.

## Stable identity and tracking

- CFC 110 is **The Final Coil of Bahamut - Turn 4**: normal raid, level 50,
  minimum item level 123, territory 196, banner image 112072. Local source:
  `ContentFinderCondition` in ffxiv-datamining revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The packet and local `BNpcName` sheet identify **Bahamut Prime** as BNpcName 3210. AutoDuty has one `Boss` route entry. There is no CFC-specific BossMod
  module and the packet found no safely attributable action IDs.
- Tracking is `single-boss` via target name plus `nameIds: [3210]`. Do not emit
  objective indexes, action-ID triggers, or phase entry triggers: none are
  verified for live Raid Mode tracking.

## Prioritized synced claims

| Priority | Visible tell                                             | Player action                                                 | Evidence / confidence                                                                                         |
| -------- | -------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Lead     | Bahamut's long `Teraflare` cast after the final divebomb | Stack in the Storm of Meracydia's Neurolink and use Tank LB3. | Console Games Wiki and FFXIV Guild agree this is the required synced survival plan. High.                     |
| Support  | Dark Aether orbs tether and chase players                | Pop one alone and distribute Suffocated Will stacks.          | Console Games Wiki and Icy Veins agree on the orb, stack, and Rage of Bahamut interaction. High.              |
| Support  | Blue Sin of Meracydia adds                               | Burn them before Evil Eye while separating incompatible adds. | Console Games Wiki and FFXIV Guild agree that high-HP Evil Eye is a wipe threat. High.                        |
| Support  | `Akh Morn` begins casting                                | Off-tank shares with the main tank and both mitigate.         | Console Games Wiki documents the proximity share, escalating hit count, and later invulnerability plan. High. |

The guide intentionally omits the phase-one Megaflare marker assignment, all
divebomb positioning, full add kill order, Tempest Wing tether assignment,
Earthshaker positions, and phase rotation. Those need party conventions or
orientation/marker confirmation that do not clear a sparse guide threshold.

## Cast and geometry audit

- `Teraflare` is published as a `castBar`: both encounter sources describe its
  long final cast and the immediate raid response. `Akh Morn` is also published:
  Console Games Wiki explicitly keys the two-tank response from cast start.
- The authoring packet provides no attributable action IDs, so neither card includes
  `castActionIds`; a name match or timed row elsewhere in Action data would not prove a live T13
  trigger.
- Flare Star and the add card use player-visible tethers/spawns, not a cast bar.
- No arena visual: neither entry orientation nor safe lane geometry has been
  verified against a live run or video. No location-specific diagram is safe.

## Synced and unsynced behavior

The mechanics above describe a synced/minimum-item-level run. An unrestricted,
high-level party can push Bahamut through thresholds or kill him before the add
intermission, which is why the guide puts skips in a separate prep reference
card rather than presenting them as a fixed timeline.

## Conflicts and checks left

- Confirm in the current client that target acquisition reports Bahamut Prime as
  NameID 3210 and advances this guide exactly once.
- Verify the live English cast bars for `Teraflare` and `Akh Morn`, including
  their timing and whether they are targetable throughout the cited responses.
- Verify Duty Information objective rows, phase signals, and any safely
  attributable action IDs before adding runtime phase tracking.
- Recheck current synced add behavior and the exact Neurolink/Tank LB3 timing;
  FFXIV Guild is historical and Icy Veins is Blue Mage-specific corroboration.
- Arena cardinal orientation and divebomb/marker geometry also remain unverified.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 110 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [The Final Coil of Bahamut - Turn 4 — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_4), retrieved 2026-08-09.
3. [FFXIV Turn 13: Bahamut Prime Strategy Guide — FFXIV Guild](https://ffxivguild.com/ffxiv-turn-13-bahamut-prime-guide/2/), retrieved 2026-08-09.
4. [Blue Mage Bahamut Raid Guide — Icy Veins](https://www.icy-veins.com/ffxiv/blue-mage-bahamut-raid-guide), Liam Galt, retrieved 2026-08-09. Used only to corroborate Flare Star and distinguish high-damage/BLU assumptions from a synced party.
