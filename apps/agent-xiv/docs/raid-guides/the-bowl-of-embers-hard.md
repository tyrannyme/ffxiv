# The Bowl of Embers (Hard)

Researched 2026-08-09 for the level 50 **hard-mode** trial only. This is not
The Bowl of Embers (CFC 56), The Bowl of Embers (Extreme), or an Ultimate.

## Stable identity and tracking

- CFC 59: **The Bowl of Embers (Hard)**; trial, hard, level 50; minimum item
  level 49; territory 292; `ContentFinderCondition.Image` 112021.
- The packet maps this duty's Ifrit to BNpcName 1185. BNpcName 9288 also has
  the display name Ifrit, but the local CFC 59 BossMod module explicitly uses
  NameID 1185; the guide uses only 1185.
- Use `single-boss`: only one targetable encounter and no verified live
  objective index. The key Nail transition has no verified target or cast
  signal that would make phase tracking stable, so the target-swap lead stays
  visible on the one boss surface.

## Prioritized claims

| Priority | Visible tell                                                        | Player action                                                                     | Evidence / confidence                                                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Four Infernal Nails appear at roughly 50%                           | Swap immediately and kill all four before Hellfire.                               | Console Games Wiki and FFXIV Info independently identify four Nails, the timed DPS check, and a surviving Nail as fatal; BossMod confirms active Nail priority and Hellfire. High.                                                             |
| Support  | Ifrit is at the arena edge in a sprinting pose; later copies appear | Avoid each charge lane; copies charge left-most first, then take the opened lane. | Console Games Wiki and FFXIV Info describe the visible setup, charge sequence, and left-most order; BossMod verifies the 3-second Crimson Cyclone and lane-shaped AoE. High.                                                                   |
| Support  | After Hellfire, Plume circles nearly fill the arena                 | Take the small clear patch by Ifrit.                                              | Console Games Wiki describes this late pattern and its safe spot; FFXIV Info corroborates the broader Plume behavior, and BossMod verifies the Plume AoE action. Medium: live verification should confirm its current safe-patch presentation. |

## Cast audit and deliberate omissions

- Local action data records timed casts for Crimson Cyclone (457, 3.0s),
  Eruption (1355/1358), Radiant Plume (1356/1359), and Hellfire (1357, 2.0s).
  It records Incinerate, Sear, and Vulcan Burst as uncast.
- No card publishes `castBar`. Timed action data does not prove an exact cast
  name is a useful readable player cue; practitioner sources instead describe
  the visible Nail spawn, sprinting bodies, and floor circles.
- Ordinary Eruption and early outer/inner Plume telegraphs are omitted: moving
  out is self-explanatory at modern item levels. Incinerate, Sear, and Vulcan
  Burst are likewise omitted because they add no distinct party action beyond
  normal boss-facing, range, and healing fundamentals.
- No arena visual: while sources describe relative safe areas, there is no
  independently verified orientation or coordinate frame for a reliable map.

## Conflicts and checks left

- Current Console Games Wiki describes this as a level-50 story-mode trial,
  while its infobox labels its difficulty "Normal". Game data is authoritative
  for the product's `hard` duty difficulty; this note uses the exact CFC 59
  name to avoid conflation with Normal and Extreme.
- Confirm live that NameID 1185 advances the guide exactly once, that four
  Nails are present in the current synced duty, and that Hellfire is still
  survivable only after all are destroyed.
- Confirm the exact post-Hellfire Plume clear-patch position and the multiple
  Cyclone charge timing before adding a visual or cast-bar cue.
- The historical stun advice in practitioner sources is intentionally not
  published: its utility is role/action dependent and the same source notes
  diminishing resistance.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 59 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [The Bowl of Embers (Hard) — FFXIV Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers_%28Hard%29), oldid 1439247, retrieved 2026-08-09.
3. [Ifrit (Hard) Trial — FFXIV Info](https://www.ffxivinfo.com/trials/ifrit-hard), retrieved 2026-08-09.
4. [BossMod hard Ifrit module](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T05IfritH/T05IfritH.cs), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
