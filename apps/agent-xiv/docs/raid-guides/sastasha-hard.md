# Sastasha (Hard)

**Research date:** 2026-08-09  
**Artifact status:** Generated, unreviewed guide  
**Scope:** Current Sastasha (Hard), CFC 28 / territory 387

## Stable identity and tracking

The local CFC row identifies **Sastasha (Hard)** as a level-50 hard dungeon with minimum item level
80, territory 387, and banner image 112067. The AutoDuty route orders its encounters as Karlabos,
Captain Madison, then Kraken. The selected ARR-era `BNpcName` identities are Karlabos 3014, Captain
Madison 3015, and Kraken 2904. The current Console Games Wiki objective list supports
the zero-based objective indexes 0, 2, and 4 respectively; these need live bridge verification.

| Encounter       | BNpcName | Objective index | Evidence                                         |
| --------------- | -------: | --------------: | ------------------------------------------------ |
| Karlabos        |     3014 |               0 | Current `BNpcName` sheet; current objective list |
| Captain Madison |     3015 |               2 | Current `BNpcName` sheet; current objective list |
| Kraken          |     2904 |               4 | Current `BNpcName` sheet; current objective list |

`Kraken` also has the much newer BNpcName 14071. The packet intentionally reports both exact-name
candidates; 2904 is selected because it belongs to the same ARR content cohort as this duty and is
also the Kraken identity used by contemporary ARR encounter data. Confirm it live rather than
widening the trigger to an unrelated same-name actor.

## Prioritized evidence matrix

| Claim                                              | Visible cue                                   | Action                          | Consequence                                                          | Evidence                                    | Confidence |
| -------------------------------------------------- | --------------------------------------------- | ------------------------------- | -------------------------------------------------------------------- | ------------------------------------------- | ---------- |
| Karlabos’s Slime must be cleared before Tail Screw | Aqua Ball applies Slime                       | Esuna immediately               | Tail Screw leaves a target at critical health; Slime can finish them | Console Games Wiki, FFXIV Info, Esuna guide | High       |
| Madison’s gunfire ends to sufficient damage        | Player is marked and Madison fires repeatedly | Burn Madison                    | His damage increases during the sequence                             | Console Games Wiki, FFXIV Info              | High       |
| Repeated Guard sets must not accumulate            | Captain's Guards spawn                        | Gather and AoE                  | Later sets can overwhelm the party                                   | Console Games Wiki, FFXIV Info              | High       |
| Arms outrank tentacles at Kraken                   | Arms and tentacles rise around Kraken         | Kill arms, then resume boss     | A surviving arm uses World's End; tentacles return                   | Console Games Wiki, FFXIV Info              | High       |
| Ink Jet causes Blind                               | Wide black ink area                           | Leave it; Esuna Blind if needed | Blind reduces damage reliability                                     | FFXIV Info; Console Games Wiki              | Medium     |

## Cast audit

No `castBar` metadata is shipped. Current evidence names abilities, but does not independently
establish an exact, player-visible cast bar as the useful cue for any selected card. Action IDs from
the local sheet would not prove cast-bar presentation. In particular, Madison’s useful cue is the
mark and gunfire sequence, Karlabos’s is the Slime debuff, and Kraken’s is add priority / visible
ink rather than a confirmed cast bar.

No arena visual is included: the current sources do not establish the entry edge, coordinate frame,
or orientation of the Kraken platform.

## Sources

- [Console Games Wiki: Sastasha (Hard)](https://consolegameswiki.com/wiki/Sastasha_%28Hard%29),
  retrieved 2026-08-09. Current objective list and boss-specific priorities.
- [FFXIV Info: Sastasha Seagrot (Hard) Dungeon](https://www.ffxivinfo.com/dungeons/sastasha-seagrot-hard),
  retrieved 2026-08-09. Independent boss mechanic and add-priority descriptions.
- [Console Games Wiki: Esuna Necessity Guide](https://ffxiv.consolegameswiki.com/wiki/Esuna_Necessity_Guide),
  retrieved 2026-08-09. Independently flags Sastasha (Hard) Slime as mandatory Esuna use.
- Local `ContentFinderCondition.csv` and `BNpcName.csv` at ffxiv-datamining revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Local AutoDuty path `(387) Sastasha (Hard).json` at revision
  `b0547001a582587ded977d08cb4c54fce7d42df7` (route order only).

## Still to check in the game

- Confirm target identities 3014, 3015, and 2904 and that each target trigger advances exactly once.
- Confirm duty-objective rows 0, 2, and 4 are exposed by the live bridge and align to boss entry.
- Confirm whether any selected ability has a visible cast bar that is a better reaction cue; add one
  only with direct current evidence.
- Verify Kraken platform orientation before adding an arena visual.
