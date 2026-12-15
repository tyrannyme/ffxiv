# The Lost City of Amdapor (Hard)

## Stable identity

- CFC 140: **The Lost City of Amdapor (Hard)**; territory 519; Heavensward hard dungeon; level 60; item level 180; CFC image 112124.
- Local CFC, territory, level, item level, and banner came from `ContentFinderCondition.csv`; the deterministic CFC 140 packet confirms them.
- Verified `BNpcName` rows are Achamoth 4744, `winged lion` 4745, and Kuribu 4747. The guide uses these as target-trigger identities and title-cased fallbacks where needed.
- Tracking is `sequence`, with no `objectiveIndex`: the public objective list is not verification of live Agent Bridge ordering.

## Prioritized claims

| Encounter   | Visible tell                                     | Player action                               | Consequence                                                        | Evidence / confidence                       |
| ----------- | ------------------------------------------------ | ------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------- |
| Achamoth    | A toxic cloud tethers to one player              | Kite it around the edge until it disappears | Contact damages, applies Vulnerability Up, and leaves Pollen       | Console Games Wiki and player guide; high   |
| Achamoth    | Player ghosts spawn                              | Face the wall before their cones fire       | The copied facing aims Enthrallment into the arena                 | Console Games Wiki and player guide; medium |
| Winged Lion | It rises, leaving an Arcane Sphere               | Kill the Sphere first                       | Ancient Holy becomes a massive party hit if the Sphere survives    | Console Games Wiki and player guide; high   |
| Winged Lion | An Aero/Stone orb remains in a wall              | Trigger it before it grows to detonation    | Early detonation is moderate; late detonation is massive           | Console Games Wiki and player guide; high   |
| Kuribu      | Cure IV while her status shows normal or Reverse | Soak light; flee dark                       | Normal Cure IV otherwise heals Kuribu; Reverse is proximity damage | Console Games Wiki and player guide; high   |
| Kuribu      | A Putto tethers in the final phase               | Kill it before resuming the boss            | It either heals Kuribu or pressures its tether target              | Console Games Wiki and player guide; medium |

## Cast audit

- **Ancient Holy**: local Action 5577 is an exact named, 2.4-second cast. Both practitioner sources connect the visible cast/flight and Arcane Sphere to the urgent kill. It is a publishable cast-bar cue.
- **Cure IV**: local Actions 5599 and 5600 are exact named, 2.4-second casts. Both practitioner sources describe the normal and Reverse outcomes. It is a publishable cast-bar cue.
- `Neura Squamae / Enthrallment`, elemental orbs, Toxic Squamae, and Decoy remain plain cards. The useful recognition moment is their visible object, tether, or stance state; no cast-bar treatment was inferred from action data alone.

## Conflicts and exclusions

- The CFC packet has no BossMod CFC module, boss candidates, or action rows. It therefore did not supply encounter mechanics or action-to-boss mapping.
- Sources call the second boss `winged lion` / `Winged Lion`; the game sheet preserves the lower-case localized singular. Both forms are tracking fallbacks.
- Sources differ on whether the Reverse Decoy add is named Low or High Putto. The card intentionally says only “Putto” and retains the shared action: kill the tethered add.
- No trash card: local route data establishes progression but not a specific high-consequence, corroborated control interaction.
- No arena visual: the research did not verify orientation, entry edge, or coordinate frame.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`.
2. Local AutoDuty route, `(519) The Lost City of Amdapor (Hard).json`, revision `b0547001a582587ded977d08cb4c54fce7d42df7` (route only).
3. [Console Games Wiki: The Lost City of Amdapor (Hard)](https://ffxiv.consolegameswiki.com/wiki/The_Lost_City_of_Amdapor_%28Hard%29), retrieved 2026-08-09.
4. [Player guide: How To Unlock The Lost City Of Amdapor Hard In FFXIV](https://cobraking.pages.dev/posts/how-to-unlock-the-lost-city-of-amdapor-hard-in-ffxiv-fandomspot/), retrieved 2026-08-09.
5. [Gamer Escape: The Lost City of Amdapor (Hard)](https://ffxiv.gamerescape.com/wiki/The_Lost_City_of_Amdapor_%28Hard%29), retrieved 2026-08-09 (search result corroboration; direct page fetch was access-restricted).

## Still to check in the game

- Verify target watching against live names/IDs and that later boss acquisition advances only once.
- Verify Duty Information row order before adding `objectiveIndex` values.
- Confirm the Ancient Holy source action variant used by Winged Lion in a current live run; 5577 is the named, timed local candidate.
- Confirm cast-bar visibility for Cure IV and Ancient Holy in the live client, including whether the two Cure IV action variants map cleanly to the normal and Reverse outcomes.
