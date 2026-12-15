# The Bowl of Embers

Researched 2026-08-09 for the level 20 normal story trial only. This is not The
Bowl of Embers (Hard), Extreme, or an Ultimate encounter.

## Stable identity and tracking

- CFC 56: **The Bowl of Embers**; trial, normal, level 20; territory 1045;
  `ContentFinderCondition.Image` 112008.
- The local CFC packet maps normal-mode Ifrit to BNpcName 1185 (also named
  Ifrit), and BossMod's CFC 56 module uses NameID 1185. The later Ifrit row
  9288 is not used.
- Use `single-boss`: one targetable encounter, entered on target Ifrit / name
  ID 1185. No objective index: the packet cannot verify the live Duty
  Information row and an index does not improve this one-boss guide.

## Prioritized claims

| Priority | Visible tell                                           | Player action                          | Evidence / confidence                                                                                                                                                                 |
| -------- | ------------------------------------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | An Infernal Nail appears near 50%                      | Target it and kill it before Hellfire. | Console Games Wiki and Thonky agree that an alive Nail makes Hellfire wipe; both say destroying it makes the hit survivable. BossMod confirms the Nail add and Hellfire action. High. |
| Support  | Fiery cracks under a player; later large floor markers | Leave the marked ground.               | Both practitioner sources describe Eruption's player marker and Radiant Plume floor markers; BossMod verifies the named AoE actions. High.                                            |

## Cast audit and omissions

- Local action data has timed casts for Eruption (455/733), Radiant Plume
  (456/734), and Hellfire (458), while Incinerate (453) is uncast.
- No card publishes `castBar`: the useful documented reaction tells are Nail
  spawn and floor markers, not a confirmed, readable cast-bar cue. Timed local
  action data alone is insufficient to assert cast-bar presentation.
- No arena visual: sources establish center/edge marker patterns but not enough
  orientation or coordinate detail for a reliable diagram.
- No card for Vulcan Burst or Incinerate: they lack a meaningful reaction beyond normal healing and
  tank-facing fundamentals, so they do not clear the sparse guide threshold.

## Conflict and checks left

- Current practitioner sources say **an** Infernal Nail; the local BossMod component is configured
  with count 2. The guide deliberately gives no number: it directs the party to swap to any Nail
  that appears. A live test should confirm the exact count and whether that count changes by party
  setup.
- Verify in the live normal duty that all target/watch identity signals advance
  once; confirm Nail timing and the precise Eruption/Plume visual language.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 56 --format md` (generated 2026-08-09); game data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [The Bowl of Embers — FFXIV Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers), oldid 1439245, retrieved 2026-08-09.
3. [The Bowl of Embers — Thonky trial guide](https://www.thonky.com/final-fantasy-xiv/duties/the-bowl-of-embers), retrieved 2026-08-09.
4. [BossMod normal Ifrit module](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T01IfritN/T01IfritN.cs), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
