# The Bowl of Embers (Extreme)

Researched 2026-08-09 for the level 50 **Extreme** trial only. This is not
The Bowl of Embers, The Bowl of Embers (Hard), or The Weapon's Refrain
(Ultimate).

## Stable identity and tracking

- CFC 63: **The Bowl of Embers (Extreme)**; trial, extreme, level 50; minimum
  item level 70; territory 295; `ContentFinderCondition.Image` 112028.
- The packet maps the CFC 63 BossMod module to Ifrit BNpcName 1185. It also
  lists 9288 as an identically named candidate, but the CFC-specific module
  uses NameID 1185; the guide uses only 1185.
- Use `single-boss`: Ifrit is the only stable verified target trigger. Nail
  spawns do not have a verified BNpcName identity or reliable player-visible
  phase trigger for tracking.

## Prioritized claims

| Priority  | Visible tell                                       | Player action                                                               | Evidence / confidence                                                                                                                                |
| --------- | -------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead      | Nails spawn and Ifrit becomes unavailable          | Kill them individually, and finish every Nail before Hellfire.              | Current Console Games Wiki, FFXIV Info, and BossMod agree that Nail death causes raidwide damage/vulnerability and the check ends in Hellfire. High. |
| Support   | The active tank builds Suppuration from Incinerate | Tanks swap before the maximum-HP reduction becomes unsafe; face Ifrit away. | Console Games Wiki, Eorzean Tavern, and BossMod corroborate stacking Suppuration and Incinerate's frontal cleave. High.                              |
| Support   | A healer has Searing Wind                          | That healer separates from all allies, including through overlaps.          | Console Games Wiki, FFXIV Info, and BossMod corroborate the healer target, repeated nearby-ally blast, and knockback. High.                          |
| Support   | A DPS and off-tank are tethered                    | Keep the tether short while preserving the tank-swap lane.                  | Console Games Wiki, FFXIV Info, and BossMod corroborate distance scaling and the usual pair. High.                                                   |
| Reference | No Nails appear before another Hellfire            | Kill Ifrit before that cast resolves.                                       | Current Console Games Wiki, FFXIV Info, and BossMod identify the final Hellfire as enrage. High.                                                     |

The guide deliberately says that Nail waves escalate and identifies the final
13-Nail wave with its large central Nail. It does not publish a number for the
second wave: practitioner sources say seven, while current local BossMod state
code says eight.

## Cast audit and deliberate omissions

- Local encounter code identifies Inferno Howl (2.0s), Eruption (2.2s / 3.0s),
  Hellfire (2.0s), Radiant Plume (2.2s / 3.0s), and Crimson Cyclone (3.0s) as
  timed casts. It identifies Incinerate, Searing Wind, Infernal Surge, and
  Infernal Fetters as uncast.
- No card publishes `castBar`. The independent sources establish useful visual
  reaction cues (Nail spawn, debuff, tether, clone lineup), but do not confirm
  that an exact named cast bar is the best readable cue; code-only cast timing
  is insufficient under the visible-cast policy.
- Crimson Cyclone lanes, Eruption, and Radiant Plume floor markers are omitted because their response
  is familiar telegraph avoidance. Their meaningful overlap with isolated
  Searing Wind is covered by the healer card.
- No arena visual: source safe-spot descriptions use relative positions and
  conflict across phases; north, entry orientation, and coordinates were not
  verified.

## Conflicts and checks left

- Verify the second Nail wave live. Console Games Wiki and FFXIV Info say seven
  small Nails; the current BossMod state machine labels it eight. Confirm its
  count, spawn layout, and a safe ordered-kill path before adding a count or
  geometry to the guide.
- Confirm CFC 63's Ifrit target emits only NameID 1185 in live tracking and
  advances once.
- Confirm the Searing Wind reassignment timing through Nail/Hellfire
  transitions and whether Inferno Howl's named cast bar is consistently visible
  enough to add as a cue.
- Confirm the evolving post-Hellfire Plume safe spots before publishing a
  location-specific command or visual.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 63 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [The Bowl of Embers (Extreme) — FFXIV Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers_%28Extreme%29), oldid 1439246, retrieved 2026-08-09.
3. [Ifrit (Extreme) Trial — FFXIV Info](https://www.ffxivinfo.com/trials/ifrit-extreme), by Xenor, retrieved 2026-08-09.
4. [The Bowl of Embers (Extreme) Guide — Eorzean Tavern](https://eorzeantavern.com/the-bowl-of-embers-extreme/), retrieved 2026-08-09.
5. [BossMod Extreme Ifrit module](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex4Ifrit), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
