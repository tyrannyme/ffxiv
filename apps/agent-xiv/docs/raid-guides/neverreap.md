# Neverreap

## Stable identity

- CFC 33: **Neverreap**; territory 420; normal dungeon; level 60; minimum item level 145; banner image 112093.
- Sequence targets verified from `BNpcName.csv`: Nunyenunc 3726, Canu Vanu 3734, waukkeon 3740.
- The local AutoDuty route orders those three bosses. No Duty Information objective indexes were established, so the guide deliberately tracks only target identity.

## Prioritized claims

| Encounter | Visible cue                                | Action                                        | Consequence                                         | Confidence / evidence                                                        |
| --------- | ------------------------------------------ | --------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------- |
| Nunyenunc | Boss vanishes; mist fills the room         | Find and kill Nunyenunc's Shadow first        | The real boss does not return until the shadow dies | High, corroborated by Console Games Wiki, Gamer Escape, and Cavendish Quests |
| Canu Vanu | Purple field appears around dropped totems | Carry totems out before Totem Chant finishes  | Totems become adds and make the boss immune         | High, corroborated by Console Games Wiki, Gamer Escape, and Cavendish Quests |
| Waukkeon  | Three Divine Gales and a boss shield       | Kill Gales, then move to Waukkeon for Turbine | The knockback can throw players off permanently     | High, corroborated by Gamer Escape and Cavendish Quests                      |

## Cast audit

- **Totem Chant** — Action 4110, 2.4-second cast in local `Action.csv`; both current guide sources identify its purple-field interaction. Included as a player-visible reaction cast.
- **Turbine** — Action 4116, 2.4-second cast in local `Action.csv`; Gamer Escape identifies it as the post-Gale knockback. Included as a player-visible reaction cast.
- **Feather Squall** — Action 3884, 2.4-second cast; corroborated as a ground AoE, but omitted because it is conventional avoidable damage rather than a distinctive control, wipe, or permanent-death check.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 33 --format md` (generated 2026-08-09); local
  datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
  `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [Console Games Wiki: Neverreap](https://ffxiv.consolegameswiki.com/wiki/Neverreap), oldid 1488941, retrieved 2026-08-09.
- [Gamer Escape: Neverreap](https://ffxiv.gamerescape.com/wiki/Neverreap), retrieved 2026-08-09.
- [Cavendish Quests: Heavensward Endgame Dungeons](https://cavendishquests.wordpress.com/instances/dungeons/heavensward-endgame-dungeons/), retrieved 2026-08-09.

## Still to check in the game

- Verify target acquisition and tracking advancement through a live Agent Bridge session; no live objective indexes were published.
- Confirm that Totem Chant and Turbine retain their player-visible cast bars at the current client patch.
- Verify the exact safe knockback positioning for Turbine before adding an oriented arena visual or more prescriptive positioning language.
