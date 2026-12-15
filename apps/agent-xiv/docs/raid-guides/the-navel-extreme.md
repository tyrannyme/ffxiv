# The Navel (Extreme)

Retrieved 2026-08-09. This guide is scoped exclusively to CFC 64, **The Navel (Extreme)**
(level 50, item level 67, territory 296)—not the Normal, Hard, or Unreal Titan duties.

## Identity and tracking

- The local CFC packet verifies CFC 64, territory 296, trial/extreme, banner image 112029, and
  `BNpcName` 1801 for Titan. The Lodestone corroborates the level, party size, and item level.
- `BNpcName` 1802 is Titan's Heart. BossMod's `Ex3Titan` maps CFC 64 to Titan name ID 1801 and
  models the Heart as a targetable phase within the one encounter.
- Tracking is `phased-single-boss`: target Titan to enter the fight and target Titan's Heart for the
  damage-check phase. No Duty Information objective indexes were asserted; duty completion closes it.

## Prioritized evidence matrix

| Priority  | Tell                                             | Reaction                                                                                | Consequence                                                                                     | Evidence                                                         | Confidence |
| --------- | ------------------------------------------------ | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------- |
| Lead      | DPS and healer receive linked Gaol marks         | DPS under Titan, healer at edge; break DPS, then knock into healer's Gaol with Upheaval | Strengthened Gaols or a badly timed release can kill a trapped player to the following sequence | ConsoleGamesWiki, FFXIV Info, Lodestone community guide, BossMod | High       |
| Support   | Titan vanishes and Heart appears                 | Burn the Heart before the third Weight; free Gaols only as needed                       | Earthen Fury wipes if the Heart survives                                                        | ConsoleGamesWiki, FFXIV Info, Eorzean Tavern, BossMod            | High       |
| Support   | Bombs land in an order while Landslide begins    | Dodge Landslide; move into the first exploded space                                     | Bomb explosions and Landslide can remove players from the platform                              | ConsoleGamesWiki, FFXIV Info, Eorzean Tavern, BossMod            | High       |
| Support   | Titan turns to the active tank between mechanics | Mitigate Mountain Buster and swap at 2–3 stacks                                         | Uncast frontal cleave applies stacking Physical Vulnerability Up                                | ConsoleGamesWiki, Eorzean Tavern, BossMod                        | High       |
| Reference | Two Granite Gaolers appear after the Heart       | Off-tank them aside and kill them before their death puddles constrain movement         | Add damage and persistent hazards compound the final-phase patterns                             | FFXIV Info, Lodestone community guide, BossMod                   | Medium     |

## Cast audit

| Card                      | Exact action / source                                          | Cast-bar treatment                                                                                |
| ------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Granite Gaol → Upheaval   | Upheaval (AID 1466), five-second cast in BossMod and game data | `castBar` included: it is the useful cue to stack close and aim the knockback at the healer Gaol. |
| Bomb Boulders + Landslide | Landslide (AID 1467; helper AID 1468) has a 2.2-second cast    | `castBar` included for Landslide; bomb order is a visible spawn cue, not a cast-bar cue.          |
| Mountain Buster           | AID 1464 is explicitly uncast in BossMod                       | No `castBar`; this is intentionally written as a role-aware reference action.                     |
| Titan's Heart             | Targetability transition, then uncast Earthen Fury             | No `castBar`; the Heart appearing is the reaction cue.                                            |
| Granite Gaolers           | Add spawn and persistent voidzone after death                  | No `castBar`; no verified useful player-visible cast was found for the placement decision.        |

## Conflicts and checks left

- Current sources agree on the Gaol ordering, Upheaval interaction, Heart deadline, and bomb order.
  Sources differ in exact cardinal assignments and static safe spots, so the guide intentionally uses
  only relational positioning and no arena visual.
- `BNpcName` 8350 is another Titan row in local sheets, but BossMod's exact CFC 64 module declares
  name ID 1801; the guide tracks 1801 only.
- A live test should verify that target selection sees the Heart as `BNpcName` 1802 in the Agent
  Bridge, that the two phase changes advance once, and that the cast names appear in English as
  written.
- A live test should also confirm whether current synced parties still need a hard swap at two
  stacks or can safely take a third with mitigation; the card preserves the corroborated 2–3-stack
  guidance.

## Sources

- [Eorzea Database: The Navel (Extreme)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/589c727302e/)
- [ConsoleGamesWiki: The Navel (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Navel_(Extreme)>)
- [FFXIV Info: Titan (Extreme) Trial](https://www.ffxivinfo.com/trials/titan-extreme)
- [Eorzean Tavern: Titan Extreme Guide](https://eorzeantavern.com/the-navel-extreme/)
- [Lodestone: Mentor Roulette Macros — ARR Extremes](https://na.finalfantasyxiv.com/lodestone/character/41205131/blog/5298901/)
- [BossMod Ex3Titan](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex3Titan)
- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining)
