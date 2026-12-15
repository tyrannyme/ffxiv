# Anabaseios: The Tenth Circle

## Stable identity

- CFC 938: **Anabaseios: The Tenth Circle**; territory 1149; raid, Normal; level 90; minimum item level 615; banner image 112526.
- The single targetable boss is **Pandæmonium**, `BNpcName` 12354. Do not use BossMod's Savage OID as a tracker identity.
- Tracking is `single-boss`. No verified Duty Information objective index is available.

## Prioritized Normal-mode claims

| Priority  | Claim / player-visible cue                                                                           | Reaction                                                               | Evidence                              | Confidence |
| --------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------- | ---------- |
| Lead      | `Touchdown` follows a web bridge; the main platform is entirely unsafe.                              | Cross the bridge to its connected side platform.                       | Icy Veins, Game8, Action 33421        | High       |
| Support   | `Pandæmoniac Pillars` requires tower soaks, then gives a still point-blank or spinning donut hazard. | Soak, then move out for still / into ring or farther out for spinning. | Icy Veins, Game8, Actions 33373/33408 | High       |
| Support   | `Silkspit` spreads must avoid posts; a post tether must be crossed to sever it.                      | Spread clear of players/posts; cross a tether to rescue.               | Icy Veins, Game8, Actions 33369/33404 | High       |
| Support   | `Parted Plumes` leaves a dangerous center and sequential cone slices.                                | Wait in last-hit space and move into first-cleared space.              | Icy Veins, Game8, Actions 33392/33429 | High       |
| Support   | `Harrowing Hell` is repeated raid damage followed by a frontal knockback that can eject players.     | Mitigate and stand forward; immunity does not work.                    | Icy Veins, Game8, Actions 33386/33423 | High       |
| Reference | `Wicked Step` makes two tank-only towers with a delayed second hit.                                  | Tanks soak one apiece and remain in place.                             | Icy Veins, Actions 33394/33433        | High       |

`Soul Grasp`, `Pandæmoniac Meltdown`, `Entangling Web`, `Pandæmoniac Ray`, and `Ultima` are corroborated Normal mechanics but omitted from the sparse guide: their essential action is either covered by the bridge lead, conventional shared mitigation, or lower reaction value than the published cards.

## Cast-bar audit

The English Action sheet confirms positive cast durations for every selected cast: Touchdown (8.0s), Pandæmoniac Pillars (5.0s), Silkspit (3.0s), Parted Plumes (3.0s), Harrowing Hell (5.0s), and Wicked Step (6.0s). Icy Veins and/or Game8 identify each as a player-facing reaction cue, so each selected card carries a `castBar`. No cast bar is inferred solely from action ID.

## Geometry and Normal/Savage boundary

No arena visual was published: side-platform orientation and every bridge direction have not been verified against a current capture. The guide uses only Normal-mode sources and the matching Normal action block; no Savage-only tower layouts, web assignments, debuff resolutions, or in/out mechanics are included.

## Sources

1. [Icy Veins — The Tenth Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-tenth-circle-normal-raid-guide), retrieved 2026-08-09.
2. [Game8 — Pandæmonium Anabaseios: The Tenth Circle (Normal)](https://game8.jp/ff14/529286), retrieved 2026-08-09.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 938, `BNpcName` 12354, and selected `Action` rows.

## Still to check in the game

- Confirm the live bridge selected after every Entangling Web pattern and that the Normal target packet yields `BNpcName` 12354.
- Confirm whether Duty Information has an objective row; leave `objectiveIndex` absent unless observed.
- Check cast visibility and presentation in the current client, especially whether both historical action IDs per recurring mechanic are observable in Normal.
