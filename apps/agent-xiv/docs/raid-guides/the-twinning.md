# The Twinning

## Stable identity

- CFC 655: **The Twinning**; territory 840; normal dungeon; level 80; item level 410; banner image 112348.
- Sequence tracking. Local AutoDuty route and game-sheet `BNpcName` identities: Alpha Zaghnal
  **8162**, Mithridates **8165**, The Tycoon **8167**. Objective indexes deliberately omitted: the
  authoring packet cannot verify live Duty Information ordering.
- Local local revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (no
  CFC module found).

## Prioritized evidence matrix

| Encounter     | Claim / reaction cue                                                                          | Action                                                       | Confidence / evidence                                                               |
| ------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Alpha Zaghnal | Numbered **Forlorn Impact** lines can break side containment units and free adds.             | Aim each numbered line away from cages and party.            | High; CGWiki and Nyacchi corroborate; Action rows 15713/15718–20 identify the name. |
| Alpha Zaghnal | **Charge Eradicated** is two sequential stacks that leave damaging floor.                     | Stack, then relocate the second hit.                         | High; CGWiki and Nyacchi corroborate; Action 15715 has a 5s cast.                   |
| Mithridates   | **Laserblade** lattice later overlaps orbs and player circles.                                | Start with a line gap, then preserve a spread-safe spot.     | High; CGWiki, Nyacchi, and Now FF14 corroborate; Action 15851 has a 5s cast.        |
| The Tycoon    | **Magitek Crossray** fires outward from outside its hitbox; frozen beams must not be touched. | Use Tycoon’s center and wait out stasis.                     | High; CGWiki, Nyacchi, and Now FF14 corroborate; Action 15864 has a 5s cast.        |
| The Tycoon    | **Defensive Array** reverses the laser direction to inward from edge bits.                    | Rotate camera to identify the safe lane; avoid frozen beams. | High; CGWiki, Nyacchi, and Now FF14 corroborate; Action 15858 has a 5s cast.        |

## Cast audit

- Cast-bar treatment is included only for Charge Eradicated (15715), Laserblade (15851), Magitek Crossray (15864), and Defensive Array (15858): all have positive `Action.Cast100ms` values and practitioner sources describe the corresponding cast as the mechanic onset.
- Forlorn Impact and Allagan Thunder remain plain text. Their useful cues are player numbering / circle markers; the relevant Action rows have zero cast time.
- No arena visual: source descriptions establish local patterns but do not safely establish a fixed north/entry coordinate frame.

## Sources

- [Console Games Wiki — The Twinning](https://ffxiv.consolegameswiki.com/wiki/The_Twinning), accessed 2026-08-09.
- [Nyacchi — The Twinning guide](https://www.nyacchi.com/the-twinning/), revised 2024-06-10; Japanese practitioner guide.
- [Now FF14 — The Twinning guide](https://nowff14.blogspot.com/2020/07/The-Twinning.html), accessed 2026-08-09; Japanese practitioner guide.
- Local `.repos/ffxiv-datamining/csv/en/{ContentFinderCondition,BNpcName,Action}.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Local `.repos/AutoDuty/AutoDuty/Paths/(840) The Twinning.json` at revision `b0547001a582587ded977d08cb4c54fce7d42df7`.

## Conflicts and checks left

- Sources agree on the priority mechanics; English guides call the final boss “Artificial Enigma: The Tycoon,” while the live `BNpcName` is “the Tycoon.” The guide uses the exact live target name.
- Verify in a live run that these three target IDs are emitted unchanged by the bridge and that the first later-boss target advances the sequence exactly once.
- Verify Duty Information objective ordering before adding `objectiveIndex` values. Verify cast-bar visibility in the client if this guide is promoted from the unreviewed guide.
