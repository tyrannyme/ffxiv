# The Minstrel's Ballad: Thordan's Reign

## Scope and stable identity

- CFC 91 — **The Minstrel's Ballad: Thordan's Reign**; territory 448; level-60,
  i190, eight-player Extreme trial; banner image 112122. It is the Heavensward
  challenge-mode trial, not CFC 90 **The Singularity Reactor**, Thordan Unreal, or
  Dragonsong's Reprise (Ultimate).
- Local `BNpcName` identifies `King Thordan` as 3632. The guide uses only that
  name/ID as its `single-boss` entry trigger. The duty packet supplied no verified
  live phase targets, action IDs, or Duty Information objective indexes.
- No arena visual: north/entry frame and every hazard orientation were not verified
  for a player-facing diagram.

## Synced and unrestricted boundary

- The visible guide is written for synced play, including the assigned clock spots,
  tank jobs, add priorities, and individual responsibility that cause wipes.
- Unrestricted parties can overgear damage, but Thordan locks at 0.1% during the
  opening phase and cannot skip the lengthy Knights phase. The separate prep card
  calls this out; it does not present synced assignments as mandatory for a farm.

## Prioritized claims

| Tell → action                                                                     | Consequence                                                                           | Evidence                         | Confidence |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------- | ---------- |
| Burning Chains/red circles, then towers → spread, break chains, take a safe tower | A missed tower deals heavy party damage and Paralysis                                 | Console Games Wiki; XIV JP Raids | High       |
| Sacred Cross then three edge knights → push Zephirin below 50%, leave lanes       | Sacred Cross scales from Zephirin HP; charges deal heavy damage and massive knockback | Console Games Wiki               | High       |
| Edge Comet Circles plus central Meteor Circle → kill small circles, then center   | Two small comet landings wipe; the center must die next                               | Console Games Wiki; XIV JP Raids | High       |
| Repeated Light of Ascalon → group, shield, mitigate Ultimate End                  | Ultimate End damage rises for every Knights-phase death                               | Console Games Wiki               | High       |
| Marked healer then Zephirin charge → form the ordered interception line           | Any death to Spear of the Fury causes a wipe                                          | Console Games Wiki               | High       |

## Cast-bar and tracking audit

The local Action sheet contains matching historical names, including `Sacred Cross`,
`Spiral Thrust`, `Holy Shield Bash`, and `Heavenly Heel`, but neither it nor the
packet verifies which CFC 91 action instances have a useful player-visible cast.
The published guide therefore has **no `castBar` and no `castActionIds`**.
All reaction cards use a visible state, marker, add, tether, or recurring sequence
instead. This avoids incorrectly treating an Action row as cast-bar evidence.

`single-boss` tracking is intentional. The fight has many temporary Knight actors, but no verified
phase actor identity from the live packet; modelling those as target phases would be unreliable. A
live test must confirm the King Thordan target trigger and one-time transition.

## Sources

1. [Console Games Wiki — The Minstrel's Ballad: Thordan's Reign](https://consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Thordan%27s_Reign), current page retrieved 2026-08-09. Current duty identity, synced/unsynced distinction, detailed add phase, Ultimate End, and final Knight mechanics.
2. [XIV JP Raids — Thordan EX](https://xivjpraids.com/3.0_heavensward/extreme_trials/thordan/), retrieved 2026-08-09. Independent current party-plan corroboration for clock assignments, towers, add positioning, and the one-small-comet survival boundary.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `TerritoryType`, `BNpcName`, and `Action` sheets. CFC/territory/banner identity and King Thordan BNpcName 3632.
4. Local generated packet for CFC 91: route confirms the single-boss shape; no BossMod module, safe BNpcName candidates, or action identities were produced.

## Still to check in the game

- Verify `King Thordan` (BNpcName 3632) target observation and one-time guide advance in a current client run.
- Verify Duty Information before adding an `objectiveIndex`.
- Verify exact CFC 91 cast visibility and source/action identity before adding a cast bar or action ID.
