# Saint Mocianne's Arboretum (Hard)

## Stable identity

- Exact duty: **Saint Mocianne's Arboretum (Hard)**, CFC `584`; Stormblood level 70 hard dungeon, minimum item level 340; territory `788`; CFC banner image `112310`.
- This is distinct from Saint Mocianne's Arboretum, CFC `41` (the level 60 Heavensward dungeon).
- Tracking is `sequence`, using target-first sections. Objective indexes are intentionally omitted:
  current authoring packet does not verify the bridge's rendered Duty Information ordering.
- Verified BNpcName identities from the local sheet: Nullchu `7659`, Lakhamu `7660`, Tokkapchi `7662`.
- The authoring packet found no BossMod CFC module, so it contributes identity/route evidence only,
  not encounter-mechanic truth.

## Prioritized claims

| Surface         | Tell                                       | Action                                         | Consequence / confidence                               | Evidence                                      |
| --------------- | ------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------ | --------------------------------------------- |
| Muddy trash     | Muddy-buffed enemies beside Water Conduits | Open a conduit and pull them into the spout    | Removes their damage reduction; high                   | CGWiki, Gamer Escape                          |
| Blooming Biloko | `Roly-poly` cast and large circle          | Interrupt it, or keep the pull out             | Korpokkur transfiguration prevents actions; high       | CGWiki, community confirmation, Action 12507  |
| Nullchu         | Rafflesia appears; Nullchu faces it        | Pre-position there, then move behind the boss  | Avoid persistent poison/continuous-damage breath; high | CGWiki, Gamer Escape, Cavendish               |
| Lakhamu         | `Landslip` floor arrows plus Silt Golems   | Plan the push to a gap between Rockslide lanes | Vulnerability hit after unavoidable displacement; high | CGWiki, Gamer Escape, Cavendish, Action 12594 |
| Tokkapchi       | Mud Slime appears at center                | Keep enemy AoEs off it                         | Repeated hits strengthen the eventual Corrupture; high | CGWiki, Gamer Escape, Cavendish               |
| Tokkapchi       | Party circle markers                       | Place them off the solid platforms             | Puddles delete future safe platforms; high             | CGWiki, Gamer Escape, Cavendish               |

## Cast audit

- `Roly-poly` — Action `12507`, Cast100ms `40`; practitioner evidence identifies the cast, circle tell, and interrupt. Published with `castBar`.
- `Landslip` — Action `12594`, Cast100ms `100`; Gamer Escape confirms it as the arrow-floor displacement cue. Published with `castBar`.
- `Devour`, `Mud Pie`, `Quagmire`, and `Quickmire` are intentionally plain text. Their useful cues are Rafflesia/boss movement, the Mud Slime, party markers, and floor bubbling respectively; available evidence did not justify treating the exact cast text as the fastest player cue.

## Conflicts and limits

- CGWiki says the bubbling-floor blast is periodic; Gamer Escape calls the ability `Quickmire`. The guide keys the card to the visible bubbling, not timing.
- Community evidence says Roly-poly can also transfigure other enemies; this is kept only in detail, not as a pull-routing requirement.
- No arena diagram: north, entry orientation, and a verified coordinate frame for Landslip/Rockslide lanes were not established.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 584 --format md` (generated 2026-08-09); local
  revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [Console Games Wiki — Saint Mocianne's Arboretum (Hard)](<https://ffxiv.consolegameswiki.com/wiki/Saint_Mocianne%27s_Arboretum_(Hard)>), oldid 1489641, retrieved 2026-08-09.
- [Gamer Escape — Saint Mocianne's Arboretum (Hard)](<https://ffxiv.gamerescape.com/wiki/Saint_Mocianne%27s_Arboretum_(Hard)>), retrieved 2026-08-09.
- [Cavendish Quests — Stormblood Endgame Dungeons](https://cavendishquests.wordpress.com/instances/dungeons/stormblood-endgame-dungeons/), retrieved 2026-08-09.
- [Community Roly-poly discussion](https://www.reddit.com/r/ffxiv/comments/1arev8g/arr_dungeon_mechanics_or_how_arr_dungeons_had_a/), retrieved 2026-08-09.

## Still to check in the game

- Confirm exact objective-index progression and one-time advancement through a live CFC 584 run.
- Confirm the three target names/BNpcName IDs through Agent Bridge object snapshots.
- Confirm `Roly-poly` and `Landslip` cast-bar presentation in the current client.
- Verify Water Conduit interaction timing/target acquisition during a wall-to-wall pull.
