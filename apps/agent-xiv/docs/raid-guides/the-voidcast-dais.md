# The Voidcast Dais

## Stable identity

- **Assigned duty:** CFC 949, **The Voidcast Dais**; trial, normal, level 90, minimum item level 615, territory 1140, banner image 112522.
- **Target:** Golbez, `BNpcName` 12365. The guide uses the verified name/ID target fallback; no objective index was found.
- **Tracking:** `single-boss`. Golbez remains the targetable encounter actor across the transition; no phase trigger is required for useful player advice.

Local game data: `ContentFinderCondition.csv` row 949 and `BNpcName.csv` row 12365 at `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized claims

| Card                        | Player-visible cue                                  | Action                                                   | Evidence                      | Confidence |
| --------------------------- | --------------------------------------------------- | -------------------------------------------------------- | ----------------------------- | ---------- |
| Gale Sphere                 | Four edge shadows appear in order                   | Remember the order and rotate through the next edge gap. | Thonky; Icy Veins; Twinfinite | High       |
| Dragon's Descent            | Knockback marker plus one- and three-spire towers   | Knock players into towers matching their spire counts.   | Thonky; Icy Veins; Twinfinite | High       |
| Void Stardust               | Corner circle arrows show the path                  | Stand beside the first hit; move into its cleared space. | Thonky; Icy Veins; Twinfinite | High       |
| Terrastorm → Crescent Blade | Orb travels to a corner, then Golbez faces a player | Avoid the orb corner, then take Golbez's rear.           | Thonky; Icy Veins; Twinfinite | High       |
| Void Meteor                 | Two highest-enmity targets receive meteors          | Tanks mitigate and separate; party stays clear.          | Thonky; Icy Veins; Twinfinite | High       |

## Cast audit

- **Gale Sphere**, **Void Stardust**, **Terrastorm**, and **Void Meteor** are published as `castBar` cues: both normal-mode written guides explicitly identify their casts, and their visible mechanics need a pre-resolution reaction.
- **Dragon's Descent** deliberately has no `castBar`: the player cue is the knockback marker/tower geometry, not a verified useful cast cue.
- No `castActionIds` are published. The normal CFC packet did not establish normal-mode action identities; similarly named Extreme encounter code is not treated as normal-mode action evidence.
- No arena visual is published: edge orientation and coordinate frame were not independently verified.

## Sources and conflicts

- [Thonky — The Voidcast Dais](https://www.thonky.com/final-fantasy-xiv/duties/the-voidcast-dais), retrieved 2026-08-09.
- [Icy Veins — The Voidcast Dais Trial Guide](https://www.icy-veins.com/ffxiv/the-voidcast-dais-trial-guide), updated 2023-05-19; retrieved 2026-08-09.
- [Twinfinite — The Voidcast Dais Trial (Normal) Guide](https://twinfinite.net/guides/ffxiv-the-voidcast-dais-trial-normal-guide/), updated 2023-07-06; retrieved 2026-08-09.

These sources agree on the published mechanics. Icy Veins calls the late stack mechanic “Eventime Fall”; Thonky and Twinfinite use “Eventide Fall”. It is not published because it is lower priority than the guide reactions.

## Still to check in the game

- Verify that the target fallback advances exactly once in the live normal duty.
- Verify cast-bar presentation and exact normal action IDs before adding cast triggers or `castActionIds`.
- Verify tower assignment behavior with deaths or missing players, and whether the compact command remains sufficient in Duty Finder.
