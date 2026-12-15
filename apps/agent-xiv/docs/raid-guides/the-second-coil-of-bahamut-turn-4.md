# The Second Coil of Bahamut - Turn 4

Researched 2026-08-09 for the level 50 normal raid only. This is not The
Second Coil of Bahamut (Savage) - Turn 4, nor any Nael appearance in UCoB.

## Stable identity and tracking

- CFC 101: **The Second Coil of Bahamut - Turn 4**; normal raid, level 50,
  minimum item level 105; territory 358; `ContentFinderCondition.Image` 112041.
- The authoring packet identifies Nael deus Darnus as BNpcName 2612. AutoDuty has one `Boss` route
  entry. It finds no CFC-specific BossMod module and no safely attributable action identities.
- Use `single-boss`. Nael is the only verified target trigger. Do not create
  phase triggers: the golem and later-phase identities/action IDs have not been
  verified for live Raid Mode tracking.

## Prioritized synced claims

| Priority | Visible tell                                     | Player action                                                                    | Evidence / confidence                                                                            |
| -------- | ------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Lead     | Yellow or purple Stardust marker                 | Put its comet away from every other comet and leave the landing point.           | Console Games Wiki, FFXIV Guild, and Icy Veins agree nearby comets wipe. High.                   |
| Support  | Purple Meteor Stream arrows                      | Spread, then let the tank separate for Dalamud Dive.                             | Console Games Wiki and Icy Veins agree on the spread hits and lethal tank follow-up. High.       |
| Support  | Three green comets become colored Dalamud Spawns | Separate them, clear comets without feeding four, and kill all before Megaflare. | Console Games Wiki and Icy Veins corroborate merge/overfeed and phase-end wipe conditions. High. |
| Support  | Garrote Twist appears / Ghost dies               | Debuffed players take its white circle after avoiding the death burst.           | Console Games Wiki documents the lethal stack limit and cleansing circles. High.                 |

The guide is intentionally sparse. It omits familiar circle/donut responses,
precise golem feeding plans, Heavensfall geometry, dragon patterns, elemental
orders, and final-phase divebomb positions: none clear the evidence
or orientation threshold for a concise, reliable card.

## Cast audit and deliberate omissions

- The CFC 101 packet has no parsed actions and no current CFC-specific BossMod
  module. Action-name matches in global game data cannot establish a Nael action
  ID.
- No card publishes `castBar` or `castActionIds`. Practitioner sources provide
  marker, spawn, and debuff cues; they do not verify an exact useful named cast
  bar for the selected reactions. Timed-action data alone would not meet the
  visible-cast rule.
- No arena visual: neither cardinal orientation, entry frame, nor the geometry
  of all published safe lanes was verified.

## Synced and unsynced behavior

The mechanic cards describe a synced/minimum-item-level pull. Current sources
note that high-level unrestricted groups can make Phase 1 very short and skip
many mechanics. The reference note makes this distinction explicit rather than
using an unsynced push as the expected timeline.

## Conflicts and checks left

- Verify that Nael consistently appears as NameID 2612 and advances this guide
  only once.
- Verify where current live tracking can safely recognize phase transitions and
  colored Dalamud Spawn identities before adding phases.
- Verify the exact cast-bar visibility of Ravensbeak, Chariot, Dynamo, and
  later casts before adding named cast cues.
- Verify arena north/entry orientation and each chosen safe position before
  publishing any visual or location-specific instruction.
- Recheck the post-65% phase ordering in a synced party: older sources differ in
  terminology and BLU sources deliberately rely on modern burst skips.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 101 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [The Second Coil of Bahamut - Turn 4 — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_4), retrieved 2026-08-09.
3. [FFXIV Turn 9: Nael Deus Darnus Guide — FFXIV Guild](https://ffxivguild.com/ffxiv-turn-9-nael-deus-darnus-guide/), retrieved 2026-08-09.
4. [Blue Mage Raid Guide for Nael deus Darnus — Icy Veins](https://www.icy-veins.com/ffxiv/blue-mage-nael-deus-darnus-raid-guide), Liam Galt, retrieved 2026-08-09. Used only to corroborate underlying mechanics and to distinguish BLU/high-damage skips from synced behavior.
