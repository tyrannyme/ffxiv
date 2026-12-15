# Abyssos: The Eighth Circle

## Scope and identity

- Assigned duty: **Abyssos: The Eighth Circle**, CFC 883 only; normal raid, not Savage.
- Local `ContentFinderCondition` data: territory 1087, level 90, minimum item level 585, banner image 112490.
- Encounter surface: one boss, Hephaistos. Tracking is `single-boss` with the exact target-name fallback `Hephaistos`.
- The packet found no territory-associated `BNpcName` candidate. `BNpcName` has several Hephaistos rows (11399–11402), but none was proven to belong to territory 1087, so no name ID is published. Objective index is likewise unknown.

## Prioritized normal-mode claims

| Priority  | Tell / cast                                                  | Player action                                                                                | Evidence              | Confidence |
| --------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | --------------------- | ---------- |
| Lead      | `Sunforge`; serpent or phoenix appears                       | Serpent: move to a side. Phoenix: move to center.                                            | Icy Veins; FFXIV Wiki | High       |
| Support   | `Fourfold Fires` corner markers, then `Cthonic Vent` tethers | Begin center, then follow each serpent to a puddle it has not visited.                       | Icy Veins; FFXIV Wiki | High       |
| Support   | `Into the Shadows` Gorgon gaze markers                       | Face away as they emerge; kill both before `Gorgoneion`; dodge concurrent `Gorgospit` lines. | Icy Veins; FFXIV Wiki | High       |
| Support   | `Blazing Footfalls` landing sequence                         | Aim forced knockbacks into the next safe landing; immunity does not stop them.               | Icy Veins; FFXIV Wiki | High       |
| Reference | `Volcanic Torches` plus personal `Hemitheos's Flare`         | Take the untraced quarter and spread.                                                        | Icy Veins; FFXIV Wiki | High       |
| Reference | `Flameviper`                                                 | Target tank mitigates and faces out; party clears its line and healers cover bleed.          | Icy Veins; FFXIV Wiki | High       |

Unavoidable raidwides (`Genesis of Flame`, `Ektothermos`, `Rearing Rampage`) are deliberately omitted from the guide cards: the normal-mode sources agree they are damage events, but no distinct player positioning action outranks the reaction cards above.

## Cast audit

Every published card has a named, player-visible cast described by the two normal-mode sources. The local Action sheet corroborates the names and timed casts but does not establish cast-bar presentation; action IDs are intentionally omitted. `Fourfold Fires → Cthonic Vent` and `Volcanic Torches → Hemitheos's Flare` use documented sequential casts, so the latter appears as `followupAbilityNames` rather than a separate low-priority card.

## Sources

1. Local FFXIV datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` row 883, `TerritoryType` row 1087, `BNpcName`, and `Action` sheets; inspected 2026-08-09.
2. [Icy Veins — The Eighth Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-eighth-circle-normal-raid-guide), Lyra, updated 2022-08-24; retrieved 2026-08-09.
3. [FFXIV Wiki — Abyssos: The Eighth Circle](https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Eighth_Circle); retrieved 2026-08-09.

## Conflicts and checks left

- The sources agree on the reaction advice. The FFXIV Wiki gives more detail on later repetitions; this guide avoids timing/order claims beyond the cue-and-response sequences.
- Verify in live normal mode that the `Hephaistos` target-name fallback reliably enters the boss section and identify the exact active BNpcName row before replacing it with an ID.
- Verify phase/objective signals, cast-bar visibility for every included named cast, and the precise later-cycle number of Cthonic Vent jumps and Footfalls landings.
- No arena diagram is included: orientation and safe-zone coordinates were not independently video-verified.
