# AAC Light-heavyweight M3

## Scope and stable identity

- **Scope:** AAC Light-heavyweight M3 normal only (M3N); Savage material is excluded.
- **CFC:** 989 — `AAC Light-heavyweight M3`; raid / normal; level 100; minimum item level 685; territory 1229; ContentFinderCondition image 112571.
- **Encounter:** Brute Bomber; verified `BNpcName` row 13356. Tracking uses `single-boss` with a defensive name-and-ID target trigger.
- **Not asserted:** Duty Information objective index, action IDs, cast-bar visibility, and arena orientation. The source packet has no BossMod module or parsed action data for CFC 989.

## Evidence and prioritized cards

| Card                         | Player-visible tell                           | Reaction                                                       | Consequence / confidence                               | Evidence                                                   |
| ---------------------------- | --------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| Fuses of Fury (lead)         | Eight bombs with short or long fuses          | Begin near long fuses; move into exploded short-fuse spaces    | Bomb explosions; high                                  | Console Games Wiki, Gamer Escape, StingKnight normal video |
| Barbarous Barrage            | Four soak towers                              | One per tower; land safely, then get behind for Murderous Mist | Fire border and frontal follow-up; high                | Console Games Wiki, Gamer Escape                           |
| Brutal Lariat / Lariat Combo | Charged arm; Combo adds a second lariat       | Take the safe flank; only re-read the arm for Combo            | Cleave / damage-over-time and positional failure; high | Console Games Wiki, Gamer Escape, StingKnight normal video |
| Infernal Spin                | Rotating cone with expanding center-out rings | Follow the cone while alternating through ring gaps            | Cone, rings, and later ground circles; high            | Console Games Wiki, Gamer Escape, StingKnight normal video |

## Cast audit

No `castBar` fields are published. The sources name the mechanics but do not independently establish an exact, player-visible cast bar as the useful reaction cue. Advice is instead tied to visible boss, bomb, tower, and marker tells. No action IDs are inferred.

## Conflicts and exclusions

- Both primary written sources describe the same normal encounter and agree on the selected reactions. Gamer Escape adds that Lariat Combo's second hit can require either staying or crossing, while Brutal Lariat is only the initial one-arm cleave.
- The normal video’s chapters corroborate the normal ability set and ordering, but its page fetch was unavailable; its title, publication date, description, and chapter list were captured in search results.
- Savage guides were found during discovery but deliberately omitted: their added phases, transformations, assignments, damage expectations, and timing are not evidence for this normal-mode guide.

## Sources

1. Local `ffxiv-datamining` sheets: `ContentFinderCondition.csv` CFC 989 and `BNpcName.csv` row 13356, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` (read 2026-08-09).
2. [Final Fantasy XIV Online Wiki — AAC Light-heavyweight M3](https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M3) (read 2026-08-09).
3. [Gamer Escape — FFXIV Dawntrail Guide: AAC Light-heavyweight M3](https://gamerescape.com/2024/07/21/ffxiv-dawntrail-guide-aac-light-heavyweight-m3/) by Michelle “Xenedra” Folts, 2024-07-21 (read 2026-08-09).
4. [StingKnight — AAC Light-Heavyweight M3 | Brute Bomber | Normal Raid Guide](https://www.youtube.com/watch?v=bKmbRjWwhrU), 2024-07-16 (search metadata read 2026-08-09).

## Still to check in the game

- Confirm target acquisition and completion behavior with a live normal-duty run.
- Confirm whether an objective index is exposed to Agent Bridge.
- Verify cast-bar presentation and exact action IDs before adding cast-trigger tracking or `castBar` metadata.
- Verify all arena geometry and north / boss-facing orientation before adding an arena visual.
