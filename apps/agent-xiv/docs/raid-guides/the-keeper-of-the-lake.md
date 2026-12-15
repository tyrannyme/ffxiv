# The Keeper of the Lake

Retrieved 2026-08-09. This is a rework-aware, unreviewed guide for CFC 32 only.

## Stable identity

- CFC 32: **The Keeper of the Lake**; dungeon/normal; level 50; item level 90;
  territory 1063; banner image 112076.
- Tracking is `sequence`. Duty Information objective indexes are deliberately omitted:
  the packet cannot verify their live Agent Bridge mapping.
- Boss BNpcName rows: Einhander 3369; magitek gunship 3373 (5559 retained as
  defensive fallback); Midgardsormr 3374 (7641 and 11639 retained as defensive
  fallbacks). These are from current local game sheets and packet, not BossMod OIDs.

## Rework and evidence

The current Console Games Wiki duty page says Duty Support changes to progression and
bosses arrived in patch 6.2. Older pre-rework guides are therefore not used for
mechanic truth. Thonky's current guide and the current wiki independently corroborate
the published player actions; local BossMod corroborates identities, names, action IDs,
and shapes/sequences but does not prove a player-visible cast bar.

| Priority | Claim / tell                                                                            | Reaction                                         | Evidence                | Confidence |
| -------- | --------------------------------------------------------------------------------------- | ------------------------------------------------ | ----------------------- | ---------- |
| 1        | Midgardsormr becomes untargetable; targetable Mirage Dragons and an Aether gauge appear | Kill both dragons before the gauge fills         | CGWiki, Thonky, BossMod | high       |
| 2        | Center fire then two expanding rings                                                    | Wait in middle ring; move center after it clears | CGWiki, Thonky, BossMod | high       |
| 3        | Akh Morn stack marker                                                                   | Stack until all hits finish                      | CGWiki, Thonky, BossMod | high       |
| 4        | Einhander drops tanks; some glow red while cannon attacks resolve                       | Leave glowing tanks and cannon line              | CGWiki, Thonky, BossMod | high       |
| 5        | Gunship's cone remains burning                                                          | Leave it and stay out of the fire                | CGWiki, Thonky, BossMod | high       |

## Cast audit

No `castBar` fields are published. The local code establishes timed actions, but the
available current practitioner sources do not sufficiently establish that an exact
English cast bar is the useful, player-visible reaction cue for these cards. The guide
uses visible state/telegraph descriptions instead. Action IDs remain tracking metadata,
not cast-bar evidence.

## Conflicts and omissions

- Do not carry forward obsolete pre-6.2 interaction mechanics or old boss behavior.
- Thonky's `Blitz` is omitted because it is not corroborated by the current local
  module or current wiki duty mechanics.
- No trash cards: focused sources did not establish a high-consequence, current,
  reaction-specific trash instruction.
- No arena visual: north, entry orientation, and every hazard lane were not verified.

## Sources

1. [The Keeper of the Lake — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Keeper_of_the_Lake), oldid 1490473, retrieved 2026-08-09. Current duty page; explicitly records 6.2 changes and boss mechanics.
2. [The Keeper of the Lake — Thonky Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-keeper-of-the-lake), retrieved 2026-08-09. Independent practitioner-style mechanic actions.
3. Local `.repos/BossMod` modules under `RealmReborn/Dungeon/D29TheKeeperoftheLake`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. IDs, casts, and shape/sequence corroboration.
4. Local `.repos/ffxiv-datamining` CFC/BNpcName sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Stable CFC, territory, banner, and BNpcName identity.

## Still to check in the game

- Verify live Duty Information objective indexes and the target-name fallback rows.
- Confirm each stated visual tell and whether any deserves a `castBar` field.
- Confirm the gunship add target priority under current tuning.
- Confirm no current trash pull has a more consequential interrupt, crowd-control, or role trap.
