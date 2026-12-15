# The Abyssal Fracture

## Stable identity

- CFC 964 — **The Abyssal Fracture**; Endwalker normal trial, level 90, minimum iLvl 625; territory 1168; banner image 112544.
- Single encounter: Zeromus / Insatiable Vessel. Local `BNpcName` row is **12586** (`Zeromus`). The guide uses `single-boss` tracking with a defensive target name and row ID; no Duty Information objective index was established.
- Authoring packet: `ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized reaction claims

| Priority  | Tell                                                   | Action                                                    | Evidence                                       | Confidence |
| --------- | ------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------- | ---------- |
| Lead      | Abyssal Nox takes the party to 1 HP; rays mark circles | Heal to full to remove Doom, then use an unlit gap        | Console Games Wiki; Thonky; local Action 35575 | High       |
| Support   | Curved claws telegraph perpendicular lines             | Take either small triangular safe spot                    | Console Games Wiki; Thonky; local Action 35581 | High       |
| Support   | Acceleration Bomb expires during the later Whirl       | Remain still, then stack, then spread                     | Console Games Wiki; Thonky; local Action 35587 | High       |
| Support   | Center meteor tethers every player                     | Spread and fully stretch; avoid cracked meteors on repeat | Console Games Wiki; Thonky; local Action 35595 | High       |
| Reference | Rotating arrow line plus growing corner orb            | Stay behind the line and move through its opening         | Console Games Wiki; Thonky; local Action 35689 | High       |
| Reference | Tethered white crack plus personal markers             | Leave the wide line and spread persistent circles         | Console Games Wiki; Thonky; local Action 36089 | High       |
| Reference | Five sequential, non-overlapping cones                 | Step into each newly cleared wedge                        | Console Games Wiki; Thonky; local Action 35622 | High       |

## Cast audit

The guide publishes `castBar` only for Abyssal Nox (35575), Visceral Whirl (35581), and Big Bang (35587): each has a positive local Action-sheet cast duration and practitioner evidence that the cast is a useful reaction cue. Meteor Impact, Black Hole, Flow of the Abyss, and Chasmic Nails remain plain visual-tell cards; neither source set established their cast bar as the reliable cue. Action IDs are deliberately not attached to those cards.

No arena visual is included: north, entry edge, coordinate frame, and all geometry orientation were not independently verified. No phase tracking is included: the target remains Zeromus and no reliable in-game phase trigger was established.

## Sources

1. [Console Games Wiki — The Abyssal Fracture](https://ffxiv.consolegameswiki.com/wiki/The_Abyssal_Fracture), retrieved 2026-08-09. Normal-mode duty identity and mechanic descriptions.
2. [Thonky — The Abyssal Fracture Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-abyssal-fracture), retrieved 2026-08-09. Independent normal-mode mechanic descriptions and reactions.
3. Local `.repos/ffxiv-datamining/csv/en/BNpcName.csv` and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Identity and action-name/cast-duration verification.

## Still to check in the game

- Confirm live Agent Bridge acquisition for BNpcName 12586 and completion behavior.
- Confirm whether each listed cast bar is visibly presented in the current normal duty, rather than only having a positive data-sheet cast duration.
- Verify no current patch has changed the order or relative geometry of the late-phase repetitions.
