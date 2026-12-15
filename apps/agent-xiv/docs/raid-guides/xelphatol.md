# Xelphatol

## Stable identity and tracking

- **Duty:** Xelphatol; CFC `182`; territory `1113`; normal dungeon; level `60`; minimum item level
  `210`; ContentFinderCondition image `112186`.
- **Tracking:** Target-driven `sequence`. The locally verified English `BNpcName` rows are Nuzal
  Hueloc `5265`, Dotoli Ciloc `5269`, and Tozol Huatotl `5272`, in that route order.
- **Objectives:** Omitted. Current practitioner sources list Duty Information objectives, but the
  authoring packet cannot verify the zero-based live objective-index mapping.

## Prioritized evidence matrix

| Encounter     | Visible tell and response                                                             | Consequence                                                                                       | Evidence                                          | Decision             |
| ------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------- | -------------------- |
| Warballoons   | A balloon docks on an outer platform; kill it before the ground pack.                 | A docked balloon adds more enemies to the pull.                                                   | FFXIV Pocket Guide, Console Games Wiki            | High; lead duty note |
| Nuzal Hueloc  | Airstones tether to Nuzal or a turret; clear tethered stones, then the turret.        | The tether protects its target; a four-stone turret must be unlocked before its landing sequence. | Console Games Wiki, FFXIV Pocket Guide, BossMod   | High; lead           |
| Nuzal Hueloc  | Defeated turret begins its final blast; stand beneath the airborne boss.              | The blast brings Nuzal down; missing it repeats the air phase.                                    | Console Games Wiki, FFXIV Pocket Guide, BossMod   | High; support        |
| Dotoli Ciloc  | Dotoli centers and casts **On High**; use a clear barrier to stop the push.           | The spiked edge damages players; a whirlwind on the landing path is also unsafe.                  | Action sheet, Console Games Wiki, Thonky, BossMod | High; lead           |
| Tozol Huatotl | Hawk produces either a stack or personal-circle markers; stack or spread accordingly. | Unshared stack damage or overlapping circles damages the party.                                   | Console Games Wiki, BossMod                       | High; lead           |

## Cast-bar audit

Only **On High** is published as `castBar`. The local Action sheet gives exact English name,
action `6607`, and a three-second cast. Independent current guides describe the cast, central move,
and barrier response, so it is a useful reaction cue.

`Hot Blast` (`6604`) and `Hawk` (`6614`) have local timed action records, but are not published as
cast bars. The useful reaction for Hot Blast is the post-defeat turret state, and the useful Hawk
cue is its resulting marker. The Nuzal sources also conflict on whether to call the turret ability
“Hot Blast” or “Hot Air”; no action ID or cast bar is attached to that card.

No arena visual is authored. Barrier, whirlwind, and knockback geometry are relevant but no
orientation/screenshot pass establishes a dependable coordinate frame.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 182 --format md`; ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`,
  BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- Local BossMod modules: `.repos/BossMod/BossMod/Modules/Heavensward/Dungeon/D15Xelphatol/`.
- [Xelphatol — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Xelphatol), retrieved
  2026-08-09.
- [Xelphatol (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/hw/xelphatol), retrieved
  2026-08-09.
- [Xelphatol — Thonky](https://www.thonky.com/final-fantasy-xiv/duties/xelphatol), retrieved
  2026-08-09.
- Local [Action](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv)
  and [BNpcName](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv)
  sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm each target watch advances exactly once in territory `1113`; only then map objective
  indexes to the live Duty Information list.
- Confirm the currently visible final-turret ability name and the exact timing of standing under
  Nuzal. The action sheet says Hot Blast; practitioner sources also use Hot Air.
- Verify whether Hawk still always presents the documented stack/spread marker split in a current
  synced run.
- No live-game or UI visual pass was available while authoring.
