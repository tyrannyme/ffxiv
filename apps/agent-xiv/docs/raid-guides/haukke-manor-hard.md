# Haukke Manor (Hard)

Research date: 2026-08-09. Scope: the current optional level 50 hard-mode dungeon only.

## Stable identity and normal-mode boundary

| Field                    | Verified hard-mode value                                | Evidence                                    |
| ------------------------ | ------------------------------------------------------- | ------------------------------------------- |
| Content Finder Condition | `19`                                                    | Current CFC game data                       |
| Duty name                | `Haukke Manor (Hard)`                                   | CFC row and Lodestone                       |
| Territory                | `350`                                                   | CFC relationship and current AutoDuty route |
| Banner                   | `112026`                                                | CFC `Image` relationship                    |
| Content                  | Hard dungeon, level 50, minimum item level 48, sync 110 | CFC and Lodestone                           |
| Expansion                | A Realm Reborn                                          | CFC and Lodestone                           |

This is not normal Haukke Manor: that duty is CFC `6`, territory `1040`, level 28, banner `112006`,
and was reworked for Duty Support in Patch 6.1. The hard duty retains the original level-50 boss
sequence **Manor Jester → Ash → Halicarnassus**. Advice for normal-mode Manor Claviger, the paired
Jester/Steward encounter, and Lady Amandine as the final boss does not apply here.

Current `BNpcName` target identities, not OIDs or `BNpcBase` rows:

| Hard-mode actor   | `BNpcName` row | Notes                                                                              |
| ----------------- | -------------- | ---------------------------------------------------------------------------------- |
| Manor Jester      | `426`          | Shared English name identity; CFC 19 scopes the hard encounter                     |
| Ash               | `2341`         | Hard-mode action/enemy block; local Blue Mage data also binds Ash to territory 350 |
| Halicarnassus     | `2346`         | Level-50 hard-mode row; `5633` is the later Deltascape actor and is excluded       |
| Manor Sentry      | `2335`         | First Halicarnassus add; normal Haukke's same-name row is `428`                    |
| Manor Maidservant | `633`          | Shared name identity; two appear in the second add wave                            |
| Lady Amandine     | `2917`         | Level-50 add; normal Haukke's boss is row `422`                                    |
| Manor Butler      | `2340`         | Manor Jester add                                                                   |

Tracking uses `sequence`. Current Duty Information has exactly three rows: Clear the White Hall,
Clear the Red Hall, and Defeat Halicarnassus. They map to boss `objectiveIndex` values `0`, `1`, and
`2`. AutoDuty's territory-350 route independently confirms the three boss names and order. The
objective mapping and target rows have not yet been observed through the live Agent Bridge.

## Evidence matrix

| Claim                                                                                            | Player-visible tell                                      | Player action                                                          | Consequence                                                                                | Evidence                                                                            | Confidence |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ---------- |
| The purple-lit corridor before Ash repeatedly fires line attacks and hides enemies in side rooms | Purple wall lights and enemies joining from both sides   | Run to the corner; do not settle in the corridor                       | Line hits overlap a roughly seven-enemy pull; extending farther requires strong mitigation | Current Japanese practitioner route; Gamer Escape enemy/route context               | Medium     |
| Manor Jester's `Void Blizzard` can be interrupted or stunned and otherwise applies Slow          | Visible `Void Blizzard` cast on a party member           | Stop the cast; otherwise Esuna Slow                                    | Damage and Slow while persistent ice circles and adds are active                           | Current Japanese guide, current wiki, FFXIV Info, Action row 1697                   | High       |
| Ash centers for radial blue lines, then a grid, while spinning scythes persist                   | `Abyssal Charge`; center relocation and blue floor lines | Take a radial gap, then re-read the grid                               | Repeated line hits, with scythes complicating movement                                     | Current Japanese guide, Gamer Escape, current wiki, Action row 1706                 | High       |
| Halicarnassus summons add waves at 80%, 60%, and 40%                                             | Sentry, two Maidservants, then Lady Amandine             | Stop boss damage and reduce each add to its HP floor                   | Remaining add HP is converted into Blood Rain damage                                       | Current wiki, Gamer Escape, current Japanese guide, practitioner reports            | High       |
| Pushing the boss through Lady Amandine's wave can force an immediate high-HP absorption          | Lady Amandine appears as the boss reaches 40%            | Hold Halicarnassus near 40%; burst Amandine, using DPS LB if available | A full-health final absorption can wipe the party                                          | Current wiki, Gamer Escape, Japanese guide, official-forum and Reddit field reports | High       |
| `Beguiling Mist` charms the party inward before a targeted `Void Fire IV`                        | Arena-wide cast after the final add wave                 | Spread away from the boss before the charm                             | Following circles can overlap while movement is forced                                     | Current wiki, Gamer Escape, Japanese guide, Action rows 1719/1717                   | High       |

## Halicarnassus thresholds and conflicts

The current sources agree on add spawns at **80%, 60%, and 40% boss HP**. Gamer Escape documents
forced absorptions below **65%, 45%, and 25%**, or after a timer, or when an add reaches its `0.1%`
HP floor. One experienced Reddit explanation instead reports **70%, 50%, and 30%**; the current
Japanese guide describes the final trigger as roughly 25%, while Console Games Wiki says the common
failure occurs below roughly 30%. No exact forced-absorption threshold is therefore published in the
guide. The safe command—stop attacking Halicarnassus when Lady Amandine appears at 40%—is supported
across the conflicting sources and preserves ample distance from either reported trigger.

The adds cannot be killed normally; reducing one to its HP floor triggers or minimizes the
absorption. During the two-Maidservant wave, sources recommend taking one to the floor before
switching so Halicarnassus cannot select a full-health maid. Lady Amandine has much more HP, making
the third wave the overgearing trap and the best use of a DPS Limit Break. If a healthy add is
absorbed, practitioner reports corroborate Reprisal plus Tank Limit Break as an emergency salvage,
not the primary plan.

## Cast-bar audit

Current English `Action` data at game version `c3f948214b90e498` and datamining revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc` provides the relevant original action block:

| Included or audited mechanic | Action ID     | Cast time | Decision                                                           |
| ---------------------------- | ------------- | --------- | ------------------------------------------------------------------ |
| Void Blizzard                | `1697`        | 2.5s      | Cast bar included; exact visible cast is the interrupt cue         |
| Icefall                      | `1698`        | No cast   | Mentioned only as lingering ice circles; no cast bar               |
| Abyssal Swing                | `1701`        | No cast   | Standard frontal cleave; omitted                                   |
| Abyssal Transfixion          | `1702`        | 1.0s      | Cast is too short to be the useful cue; healer reacts to Paralysis |
| Tenebrous Missile            | `1704`        | 1.0s      | Scythe placement is a visual movement cue, not a useful cast cue   |
| Abyssal Charge               | `1706`        | 3.0s      | Cast bar included; it warns of the radial-to-grid sequence         |
| Dark Mist                    | `1716`        | 3.0s      | Self-explanatory point-blank circle; omitted                       |
| Void Fire IV                 | `1717`        | 3.5s      | Listed as the verified follow-up to Beguiling Mist                 |
| Beguiling Mist               | `1719`        | 4.5s      | Cast bar included; spreading before the charm changes the outcome  |
| Blood Rain                   | `1720`–`1722` | 2.5s      | No cast bar; prevention must happen during the preceding add wave  |

`Fatal Allure` has a positive-time Action row, but no locally reviewed encounter module ties its
row unambiguously to this duty. More importantly, seeing its cast is too late for the guide's
preventive action. The lead remains keyed to add spawns and boss HP, with no inferred cast metadata.

## Trash and crowd-control audit

- The purple-lit corridor is the only trash section that cleared the consequence and current-source
  threshold. Its repeated wall lines punish stopping in the hall, while hidden side-room enemies can
  make an extended pull spike sharply.
- The current Japanese route advises strong mitigation when extending beyond the corner to the
  sealed door. The guide keeps that as a conditional tank note rather than universally ordering a
  maximum pull.
- No current independent source identifies a specific high-value trash interrupt, stun, Sleep, or
  Repose target. Older Haukke advice about interrupting Manor Maidservant `Dark Mist` commonly refers
  to the normal level-28 duty and is not promoted into this hard-mode guide.
- Manor Jester's interruptible `Void Blizzard` and the first Halicarnassus add's interruptible
  Stoneskin are encounter mechanics, not route trash. Only Void Blizzard is published because its
  exact current action identity and reaction cue were corroborated strongly enough.

## Editorial and visual decisions

- The corridor card is route-level wipe prevention. Its wording does not assume an arena direction.
- Manor Jester leads with `Void Blizzard` because it gives tanks/ranged a useful interrupt and
  healers a fallback. Routine add damage and puddles stay in detail.
- Ash leads with `Abyssal Charge`; its two-stage line pattern is more surprising than the frontal
  cleave or removable Paralysis.
- Halicarnassus leads with add discipline and the 40% stop because it prevents the duty's notorious
  full-health Blood Rain wipe. `Beguiling Mist` is support for the final burn.
- No arena visual is published. The research did not verify north, entry edge, and a stable
  coordinate frame for every selected hazard.
- All cards are `ai-synthesized`; the schema-v3 generated artifact remains `unreviewed`.

## Sources

- [Eorzea Database: Haukke Manor (Hard)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/61c74c68e00/)
- [Haukke Manor (Hard) — Final Fantasy XIV Online Wiki](<https://ffxiv.consolegameswiki.com/wiki/Haukke_Manor_(Hard)>)
- [Haukke Manor (Hard) — Gamer Escape](<https://ffxiv.gamerescape.com/wiki/Haukke_Manor_(Hard)>)
- [Haukke Manor (Hard) strategy — FF14 Beginner](https://ff14beginnersite.com/dungeons-haukke-manor-hard/)
- [Haukke Manor (Hard) Dungeon Guide — FFXIV Info](https://www.ffxivinfo.com/dungeons/haukke-manor-hard)
- [Official forum: Haukke Manor (Hard) — Halicarnassus](https://forum.square-enix.com/ffxiv/threads/466096-Haukke-Manor-%28Hard%29-Halicarnassus)
- [Practitioner PSA: final boss over-DPS wipe and mitigation](https://www.reddit.com/r/ffxiv/comments/wgh7vb/psa_to_everyone_sick_of_wiping_to_the_final_boss/)
- [Current English FFXIV game sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [AutoDuty territory-350 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28350%29%20Haukke%20Manor%20%28Hard%29.json)

## Still to check in the game

- Confirm CFC 19 enters territory 350 and the bridge exposes the three rendered objective rows.
- Confirm hard-targeting BNpcName rows `426`, `2341`, and `2346` advances each section exactly once.
- Confirm the English client displays `Void Blizzard`, `Abyssal Charge`, `Beguiling Mist`, and
  `Void Fire IV` exactly as authored on the player-visible cast surface.
- Confirm live spawn/forced-absorption thresholds, especially whether the first two forced triggers
  are 65/45 or 70/50. Keep the guide's safe 40% hold regardless unless the fight changes.
- Test the purple-lit corridor at item-level sync and determine whether a shorter pull merits a more
  prescriptive route card.
