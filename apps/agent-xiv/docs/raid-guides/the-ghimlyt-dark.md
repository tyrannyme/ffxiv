# The Ghimlyt Dark

## Stable identity

- CFC **611**: The Ghimlyt Dark; territory **1174**; normal dungeon; level 70; minimum item level 360; duty banner `112333`.
- The guide uses `sequence` tracking without objective indexes. The authoring packet does not verify
  Duty Information rows; the external objective listing also splits each boss across arrival/clear
  rows, so target identities are more stable.
- Verified `BNpcName` IDs from local `BNpcName.csv`: Mark III-B magitek colossus **7855**, Prometheus **7856**, Julia quo Soranus **7857**. Annia is an alternate target name in the final encounter, but no unverified ID is emitted.

## Prioritized claims

| Encounter         | Tell                                                        | Reaction                                                      | Evidence                                                                    | Confidence |
| ----------------- | ----------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------- |
| Battlefield event | Kan-E-Senna calls after **Unbreakable Cermet Blade** starts | Get inside her barrier                                        | Gamer Escape dialogue; local BossMod safe circle after Elemental Blessing   | High       |
| Mark III-B        | First Magitek Slash cone and rotation arrows                | Wait beside it, then follow its cleared wedge                 | Console Games Wiki, Gamer Escape, local BossMod rotating cones              | High       |
| Prometheus        | Burrow, glowing wall, and later four edge proximities       | Center for proximities; dodge the glowing-wall charge         | Console Games Wiki, Gamer Escape, local BossMod line and proximity geometry | High       |
| Julia / Annia     | Thin Crosshatch lines                                       | Move through gaps; spread for the later Covering Fire overlap | Console Games Wiki, local BossMod sequential lines                          | High       |

Secondary cards retain only Oil Shower's front safe spot, the Mark III-B stack/spread pair, and the final Imperial Authority wipe cast. Routine tankbusters and ordinary roomwides are omitted.

## Cast-bar audit

- Published: **Magitek Slash**, **Magitek Ray**, **Wild Fire Beam**, **Oil Shower**, and **Imperial Authority**. Their exact names and timed casts are supported by local BossMod; their reaction use is corroborated by the cited current guides.
- Not published: **Tunnel** and **Crosshatch**. Their useful cues are the glowing wall and narrow floor lines, not a dependable player-facing cast bar. **Unbreakable Cermet Blade** is likewise a scripted NPC-barrier reaction rather than a cast-bar card.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 611 --format md` (generated 2026-08-09); local
  revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`, BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Eorzea Database: The Ghimlyt Dark](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/33a05f144e4/) — current official duty identity and requirements.
- [Console Games Wiki: The Ghimlyt Dark](https://ffxiv.consolegameswiki.com/wiki/Ghimlyt_Dark) — current encounter tells and player actions.
- [Gamer Escape: The Ghimlyt Dark](https://ffxiv.gamerescape.com/wiki/The_Ghimlyt_Dark) — independent dungeon descriptions, NPC dialogue, and current objectives.
- Local `.repos/BossMod/BossMod/Modules/Stormblood/Dungeon/D15GhimlytDark/` at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — action IDs, cast durations, geometry, safe-circle behavior, and final sequence. Public mirror: [BossMod source](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D15GhimlytDark).

## Rework and checks left

Square Enix's Patch 6.5 notes say all three boss battles were adjusted for Duty Support. Current wiki pages and current BossMod were used rather than pre-6.5 video memory.

Still to check live: verify target acquisition recognizes Annia when she is the initial target (the
watch also contains Julia's verified ID), check sequence rail transitions against the live Duty
Information order, and confirm the player-visible cast bar on **Wild Fire Beam** in the current
client.
