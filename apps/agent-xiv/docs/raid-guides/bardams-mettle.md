# Bardam's Mettle

## Stable identity

- **Duty:** Bardam's Mettle — Content Finder Condition **240**; territory **1143**; normal dungeon; level 65; minimum item level 250; banner image 112228.
- **Tracking:** `sequence`, with no `objectiveIndex` values. The authoring packet cannot establish
  Duty Information ordering, so target watches are the safe guide advancement signals.
- **Target identities:** Garula — `BNpcName` 6173; hunter of Bardam — 6180; yol — 6155. These are current local `BNpcName` rows, not BossMod OIDs.

## Prioritized claims

| Encounter        | Tell                                                        | Reaction                                                                                       | Evidence / confidence                                                                     |
| ---------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Garula           | Charge line fixes on a player                               | Target runs far from Garula; party clears the lane.                                            | Current Console Games Wiki, Samurai Gamers, and BossMod (`Rush`, 10-second charge); high. |
| Hunter of Bardam | Encounter begins with actions disabled                      | Treat it as a survival trial; two failures disable a player and a fully disabled party resets. | Console Games Wiki, ff14a, Samurai Gamers; high.                                          |
| Hunter of Bardam | Three Sacrifice towers                                      | Cover one tower each.                                                                          | Console Games Wiki, ff14a, BossMod tower definition; high.                                |
| Hunter of Bardam | Looming Shadow's meteor sequence and a surviving Star Shard | Get behind the surviving shard for Meteor Impact.                                              | Console Games Wiki, ff14a, BossMod line-of-sight implementation; high.                    |
| Yol              | Personal red Flutterfall markers                            | Spread the circles.                                                                            | Console Games Wiki, ff14a, BossMod icon spread; high.                                     |
| Yol              | Eye on Yol                                                  | Turn away while continuing to read feather lanes.                                              | Console Games Wiki, ff14a, BossMod gaze definition; high.                                 |
| Yol              | Yol returns on an arena edge during eagle adds              | Leave its untelegraphed flight line.                                                           | Console Games Wiki, ff14a, ARUTORA; high.                                                 |

## Cast audit and geometry

- `Rush` (7929), `Sacrifice` (7937), `Meteor Impact` (9602), `Flutterfall` (7947/7952), and `Eye of the Fierce` (7949) have timed local actions. This guide does **not** expose `castBar` for them: available practitioner evidence establishes the player-visible marker, actor, or arena state, but does not independently establish the exact English cast bar as the fastest safe cue. Action IDs are not used as tracking triggers.
- No arena visual is emitted. The local modules establish circular arenas and some shapes, but do not establish player-entry orientation or a safely normalized north/boss-facing diagram.
- No trash card is emitted. Local route data identifies packs but not a sufficiently distinctive, independently corroborated reaction worth displacing the encounter advice.

## Sources

1. Authoring packet (`pnpm guides:packet -- --cfc 240 --format md`), generated 2026-08-09; records
   CFC/territory/action data and pinned local revisions.
2. BossMod, pinned revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `D031Garula.cs`, `D032HunterOfBardam.cs`, `D033Yol.cs`.
3. [Console Games Wiki: Bardam's Mettle](https://ffxiv.consolegameswiki.com/wiki/Bardam%27s_Mettle), retrieved 2026-08-09.
4. [攻略:ark: Bardam's Mettle](https://ff14a.net/dungeons-bardams-mettle), retrieved 2026-08-09.
5. [SAMURAI GAMERS: Bardam's Mettle](https://jp.samurai-gamers.com/finalfantasy/ff14/ff14-bardamsmettle/), retrieved 2026-08-09.
6. [ARUTORA: Bardam's Mettle](https://arutora.com/12839), retrieved 2026-08-09.

## Still to check in the game

- Confirm target-name normalization and target-watch entry behavior with Agent Bridge, particularly the lowercase `hunter of Bardam` and `yol` sheet names.
- Confirm Duty Information objective order before adding `objectiveIndex` values.
- Verify the current Content Support encounter sequence after the 6.4 dungeon changes, including Garula's animal follow-up and Yol's exact add/dive timing.
- Verify player-facing cast bars in game before adding any `castBar` data, and verify trial reset/disable behavior live.
