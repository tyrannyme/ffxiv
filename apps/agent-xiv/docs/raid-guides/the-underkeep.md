# The Underkeep

## Stable identity

- CFC 1027: **The Underkeep**; territory 1266; normal level-100 dungeon; minimum item level 705; duty banner 112592.
- Tracking mode: `sequence`. Objective indexes are deliberately omitted: the authoring packet cannot
  verify them.
- Ordered targets: Gargant — BNpcName 13753; Soldier S0 — 13757; Valia Pira — 13749. Each target ID is confirmed by the CFC-bound BossMod module, not inferred from an OID.

## Prioritized, reaction-first claims

| Encounter  | Tell                                                          | Action                                        | Consequence / confidence                         | Evidence                                                                 |
| ---------- | ------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------ |
| Gargant    | It vanishes into a pipe behind sand.                          | Track its pipe and leave the re-entry lane.   | The charge is hidden until the final pipe; high. | Icy Veins, Digital Phablet, BossMod (`42542`, `42543`)                   |
| Gargant    | Sand spheres, then player circles.                            | Use a sphere gap, then spread.                | The sequence can overlap the charge; high.       | Icy Veins, Digital Phablet, BossMod (`42544`, `43135`, `43160`)          |
| Soldier S0 | Clones disappear in order; the last has a glowing sword side. | Take the final clone's safe half.             | Only the final clone cleaves; high.              | Icy Veins, Digital Phablet, BossMod (`42562`, `42563`, `42566`, `42567`) |
| Soldier S0 | Cannon lanes and player cones appear together.                | Use the open corner while aiming cones apart. | Safe positioning must solve both layers; high.   | Icy Veins, Digital Phablet, BossMod (`42572`–`42575`)                    |
| Valia Pira | Purple spheres travel toward pink grid orbs.                  | Move out of each imminent collision cross.    | Final fight's most consequential read; high.     | Icy Veins, Digital Phablet, BossMod (`42513`, `42514`, `42737`)          |
| Valia Pira | Floor and player cone telegraphs expand after delay.          | Claim a wide gap and spread.                  | Overlap clips nearby players; high.              | Icy Veins, Digital Phablet, BossMod (`42519`, `42521`, `43261`)          |
| Valia Pira | Line-stack marker.                                            | Stack and mitigate.                           | Shared line damage; high.                        | Icy Veins, Digital Phablet, BossMod (`42540`)                            |

## Cast audit and geometry

- Action IDs and timed casts are verified from the current local BossMod revision. They are not alone evidence that the named cast bar is a useful visible player cue.
- No `castBar` fields are published in this guide. Practitioner sources name the mechanics but do not independently establish their exact live cast-bar presentation; visual tells are faster and sufficient for every included card.
- No arena visuals: no source independently establishes north/player-entry orientation for Gargant's pipes, Soldier S0's corner pattern, or Valia Pira's grid. The guide uses orientation-free commands.

## Conflicts and deliberately omitted advice

- Icy Veins calls Gargant's attack **Aerial Ambush**, while one secondary article calls it **Aerial Assault** in prose; current action data and the published guide use _Aerial Ambush_, so that exact name is retained.
- Icy Veins specifies Deterrent Pulse's marker as healer-targeted; the secondary source only calls it a marked-player line stack. The guide intentionally uses the behavior-safe, role-neutral instruction.
- The final trash's Bygone Roadripper frontal is stun-capable according to Icy Veins, but its exact target identity is not established in the duty packet. It is omitted rather than publishing an untracked, low-frequency card.

## Sources

- [Icy Veins — The Underkeep Full Dungeon Guide](https://www.icy-veins.com/ffxiv/the-underkeep-full-dungeon-guide), Lyra, updated 2025-03-28; retrieved 2026-08-09.
- [Digital Phablet — Completing the Underkeep Dungeon Guide](https://www.digitalphablet.com/gaming/completing-the-underkeep-dungeon-guide-for-final-fantasy-xiv/), Emily Smith, 2025-03-26; retrieved 2026-08-09.
- Local `.repos/BossMod/.../D10Underkeep` at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; linked upstream in the guide source.
- Local FFXIV datamining at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; packet generated with `pnpm guides:packet -- --cfc 1027 --format md`.

## Still to check in the game

- Confirm all three target triggers and the Duty Information objective indexes in live Agent Bridge data.
- Confirm the player-visible cast bar for every named action before adding any `castBar` field.
- Confirm the fourth-corner geometry during Ordered Fire + Static Force and the exact orientation of Valia Pira's grid before authoring diagrams.
- Recheck whether Deterrent Pulse always targets the healer in current Duty Finder behavior.
