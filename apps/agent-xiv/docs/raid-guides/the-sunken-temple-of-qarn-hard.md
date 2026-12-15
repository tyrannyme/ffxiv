# The Sunken Temple of Qarn (Hard)

Status: unreviewed AI guide (2026-08-09)  
Artifact: `lib/raid-mode/guides/the-sunken-temple-of-qarn-hard.ts`

## Stable identity

| Field                            | Value                                                                  | Evidence                                           |
| -------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| Content Finder Condition         | 26                                                                     | Local `guides:packet` and `ContentFinderCondition` |
| Territory                        | 367                                                                    | Local `guides:packet`                              |
| Duty                             | The Sunken Temple of Qarn (Hard)                                       | Local CFC row; current practitioner pages          |
| Type / difficulty / level / iLvl | dungeon / hard / 50 / 80                                               | Local CFC row; current community wiki              |
| Banner image                     | 112068                                                                 | Exact CFC row                                      |
| Encounter sequence               | Damaged Adjudicator → Sabotender Emperatriz → Vicegerent to the Warden | AutoDuty route; current sources                    |

Confirmed target `BNpcName` IDs: Damaged Adjudicator 3065; Sabotender Emperatriz 3071; Vicegerent to the Warden 3075. Tracking uses `sequence` and target triggers only. The packet explicitly cannot verify objective indexes, so none are published.

## Prioritized claims

| Encounter                | Tell                                | Player action                             | Consequence                                  | Confidence / evidence                                                           |
| ------------------------ | ----------------------------------- | ----------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------- |
| Damaged Adjudicator      | Bright red orb on a targetable limb | Destroy that limb, then clear the adds    | The phase does not advance on the wrong limb | High; Console Games Wiki, Pocket Guide, FFXIV Info, GameSkinny                  |
| Damaged Adjudicator      | Sand whirlpool under a player       | Leave it immediately                      | Being consumed is fatal                      | High; same four sources                                                         |
| Sabotender Emperatriz    | `100,000 Needles` cast              | Burn boss; remove Guardia/Cactguard first | Resolved cast wipes party                    | High; Console Games Wiki, Pocket Guide, FFXIV Info, GameSkinny; action row 3105 |
| Vicegerent to the Warden | Mummies exit edge sarcophagi        | Take the safe gap                         | Four Curse stacks mummify and remove control | High; Console Games Wiki, Pocket Guide, FFXIV Info, GameSkinny; Status 602      |
| Vicegerent to the Warden | Boss-to-player tether               | Stun boss                                 | Tether repeatedly adds Curse stacks          | High; same four mechanic sources                                                |

No trash card is included: focused research did not establish a current, high-consequence pull or crowd-control call confidently enough for this sparse guide.

## Cast audit

| Card                            | Exact visible cast                                                               | Decision                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Emperatriz `100,000 Needles`    | `100,000 Needles`, Action 3105, 20-second cast in the current local action sheet | Published with `castBar`; practitioner sources specifically describe reacting to its cast. |
| Adjudicator core / sands        | No corroborated useful cast-bar cue                                              | No `castBar`; visual state/hazard is the reaction cue.                                     |
| Vicegerent mummy waves / tether | No exact, corroborated player-useful cast name                                   | No `castBar`; use visible mummies/tether instead.                                          |

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 26 --format md` (generated 2026-08-09); local
  revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [The Sunken Temple of Qarn (Hard) — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Sunken_Temple_of_Qarn_%28Hard%29), current page retrieved 2026-08-09.
- [The Sunken Temple of Qarn (Hard) — FFXIV Pocket Guide](https://ffxiv.guide/arr/the-sunken-temple-of-qarn-hard), current page retrieved 2026-08-09.
- [The Sunken Temple of Qarn (Hard) Dungeon — FFXIV Info](https://www.ffxivinfo.com/dungeons/the-sunken-temple-of-qarn-hard-2), current page retrieved 2026-08-09.
- [Sunken Temple of Qarn (Hard) Dungeon Guide — GameSkinny](https://www.gameskinny.com/tips/ffxiv-sunken-temple-of-qarn-hard-dungeon-guide/), 2014-10-30; used only where corroborated by current pages.

## Still to check in the game

- Confirm target-trigger advancement and any Duty Information objective indexes through the live Agent Bridge.
- Verify whether the 100,000 Needles cast-bar is always visible in the current client at level sync, and confirm its action ID against a live cast event.
- Test the exact timing and safe space for mummy lines; no arena diagram is published because orientation and geometry were not verified.
- Recheck the current encounter after any dungeon/mechanic revisions; this duty's detailed practitioner guides are mostly historical despite current wiki maintenance.
