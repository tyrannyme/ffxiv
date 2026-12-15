# Eden's Promise: Anamorphosis

## Stable identity

- CFC 751: **Eden's Promise: Anamorphosis**; territory 944; normal raid; level 80; minimum iLvl 485; banner image 112411.
- Single-boss tracking. `Fatebreaker` is BNpcName 9707, verified from the local `BNpcName` sheet. No Duty Information objective index was asserted.
- This is normal mode only, not CFC 752 / Anamorphosis (Savage).

## Prioritized, reaction-first claims

| Priority | Tell                                                       | Player action                                                                                          | Evidence                               | Confidence |
| -------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------- | ---------- |
| Lead     | Burnt Strike's line plus red/fire or blue/lightning aura   | Fire: start close for knockback; lightning: start far from the line. Light later leaves personal AoEs. | ConsoleGamesWiki, Gamepur, Prima Games | High       |
| High     | Bound of Faith tether plus red/fire or blue/lightning aura | Stack the fire tether; heal the lightning target through its heavy DoT.                                | ConsoleGamesWiki, Gamepur, HungryChad  | High       |
| High     | Fire/lightning halos during Turn of the Heavens            | Avoid the halos matching the active aura; use an open gap.                                             | Prima Games, HungryChad                | High       |
| High     | Powder Mark's tank hit and timed debuff                    | Mitigate; marked tank separates for the delayed AoE.                                                   | ConsoleGamesWiki, Gamepur              | High       |
| Medium   | Fog after clones depart                                    | Read edge clone-line telegraphs and take an open lane. Fixed orientation intentionally omitted.        | HungryChad                             | Unverified |

## Cast audit

No `castBar` was published. The useful reaction cues are elemental auras, floor lines, tethers, halos, the tank debuff, and clone telegraphs—not an exact cast name. `Burnt Strike`, `Bound of Faith`, `Turn of the Heavens`, `Powder Mark`, `Prismatic Deception`, and `Blasting Zone` exist in the local Action sheet, but an action row or listed ability name does not independently prove a useful player-visible cast-bar cue.

## Conflicts and omissions

- One community source says the lightning Bound of Faith target should move to the edge; the two independent sources agree on healing a heavy DoT but do not support that positioning instruction. The guide therefore gives only the corroborated healing action.
- The clone/fog mechanic lacks corroborated, orientation-safe geometry. The guide tells players to react to visible edge lines and deliberately omits a visual, cardinal callout, and fixed safe spot.
- Shifting Sky's chained details were not published: the available sources did not provide enough corroborated, reaction-safe advice for a sparse normal-mode guide.

## Sources

- [ConsoleGamesWiki — Eden's Promise: Anamorphosis](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Anamorphosis) (retrieved 2026-08-09)
- [Gamepur — How to beat Eden's Promise: Anamorphosis (Normal)](https://www.gamepur.com/guides/how-to-beat-edens-promise-anamorphosis-normal-in-final-fantasy-xiv) (retrieved 2026-08-09)
- [Prima Games — Eden's Promise: Anamorphosis guide](https://primagames.com/gaming/final-fantasy-xiv-edens-promise-anamorphosis-guide) (retrieved 2026-08-09)
- [HungryChad — E11 normal guide](https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-anamorphosis-e11-guide.html) (retrieved 2026-08-09)
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`

## Still to check in the game

- Confirm target trigger behavior for BNpcName 9707 in the live Agent Bridge.
- Confirm the exact visual timing of the named casts before adding any `castBar`.
- Confirm fog/clone line order and any safe-lane geometry before adding an arena visual.
