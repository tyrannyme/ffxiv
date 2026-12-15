# Urth's Fount

Researched 2026-08-09 for the level 50 normal Odin trial only. This is not the
open-world Steel Reign FATE or Lunar Odin.

## Stable identity and tracking

- CFC 82: **Urth's Fount**; trial, normal, level 50, minimum item level 95;
  territory 394; `ContentFinderCondition.Image` 112065.
- The authoring packet maps Odin to BNpcName 887. BossMod has no CFC 82 module; no OID, BNpcBase ID,
  or nearby Lunar Odin action has been substituted.
- Use `single-boss`: enter on target Odin / name ID 887. No objective index is
  published: the packet cannot verify a live Duty Information row.

## Prioritized claims

| Priority | Visible tell                            | Player action                                                      | Evidence / confidence                                                                                                                    |
| -------- | --------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Three players receive large red circles | Place them apart at the edge; immediately kill the Gungnir spears. | Current Console Games Wiki and GameSkinny agree that the drops produce persistent raidwide Bleeding and require quick add removal. High. |
| Support  | **Sanngetall** appears on the cast bar  | Tank mitigation; planned groups swap after the hit.                | Both sources identify the heavy tank hit; the current wiki states a three-second cast and post-hit Provoke/Shirk option. High.           |
| Support  | **Shin-Zantetsuken** starts casting     | Use remaining burst to finish Odin.                                | Both sources identify it as an encounter-ending DPS check. The current wiki provides the 15%/six-minute trigger and long cast. High.     |

## Cast audit and omissions

- The packet found no CFC-scoped action IDs, so no `castActionIds` are emitted.
  Local `Action.csv` has name collisions and does not establish which rows
  belong to this encounter.
- **Sanngetall** and **Shin-Zantetsuken** receive `castBar` because the current
  wiki confirms those named timed casts and the cast is the useful reaction cue.
- Gungnir, Hall of Stone, and Gagnrath use visible markers/model effects rather
  than a confirmed useful cast-bar cue; no `castBar` is asserted for them.
- Hall of Stone's visible circles and Gagnrath's visible lanes are omitted as familiar telegraph
  responses. Einherjar, Hall of Sorrow, Hall of Lead, and Valknut are also omitted from the
  primary surface. Their effects are corroborated, but they do not outrank the
  positional, add-removal, tank, and hard-enrage traps above.
- No arena visual: sources establish relative edge/center hazards but not a
  verified orientation, coordinate frame, or reliable full layout.

## Conflict and checks left

- The current wiki calls the tankbuster **Sanngetall**, while its rotation list
  contains **Sanngetal**. GameSkinny uses **Sanngetall**; verify the exact live
  English cast-bar spelling.
- Verify the target watcher advances only once; Gungnir target count, safe
  placement at current sync, Hall of Stone's successive-set timing, Gagnrath's
  visual telegraph and follow-up timing, and the exact Shin-Zantetsuken HP/time
  trigger in live play.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 82 --format md` (generated 2026-08-09); game data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (no matching module).
2. [Urth's Fount — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Urth%27s_Fount), oldid 1439670, retrieved 2026-08-09.
3. [FFXIV: Urth's Fount – Odin Primal Battle Guide — GameSkinny](https://www.gameskinny.com/tips/ffxiv-urths-fount-odin-primal-battle-guide/), retrieved 2026-08-09.
