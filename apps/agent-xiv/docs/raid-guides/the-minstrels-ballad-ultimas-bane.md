# The Minstrel's Ballad: Ultima's Bane

Research date: 2026-08-09. Scope: CFC `68`, the original level-50, eight-player Extreme trial.
This is neither the current four-player _The Porta Decumana_ (CFC `830`) nor the level-90 Unreal
variant.

## Stable identity and tracking

| Field                    | Verified value                               | Evidence                              |
| ------------------------ | -------------------------------------------- | ------------------------------------- |
| Content Finder Condition | `68`                                         | Current duty packet                   |
| Duty / territory         | The Minstrel's Ballad: Ultima's Bane / `348` | Current duty packet                   |
| Content                  | Extreme trial, level 50, iLvl 61             | Current duty packet; Eorzean Tavern   |
| Target                   | The Ultima Weapon, `BNpcName` `2137`         | Current duty packet; BossMod `NameID` |
| Banner                   | `112032`                                     | Current duty packet                   |

Track the fight as `single-boss`. The only stable encounter entry is The Ultima Weapon target,
and the local BossMod module specifically does not model its changing primal sequences as separate
phases. No Duty Information objective index is published: the packet cannot establish one. Duty
completion closes tracking.

## Prioritized evidence matrix

| Priority  | Visible cue                                       | Reaction                                               | Consequence                          | Evidence                                                | Confidence |
| --------- | ------------------------------------------------- | ------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------- | ---------- |
| Lead      | Active tank reaches 3 Viscous Aetheroplasm stacks | Tanks swap; everyone else stays off the front          | A fifth stack kills the holder       | ConsoleGamesWiki, Eorzean Tavern, BossMod               | High       |
| Support   | Knockback resolves; tethered orb pairs converge   | Regroup and intercept every pair                       | Any pair collision wipes the party   | ConsoleGamesWiki, Eorzean Tavern, BossMod               | High       |
| Support   | Final set has four very short tethered pairs      | Use Tank LB3 if ready and clear all pairs quickly      | Final all-or-nothing collision check | ConsoleGamesWiki, Eorzean Tavern, XIV JP Raids, BossMod | High       |
| Reference | Long Ultima cast at ten minutes                   | Finish the burn; spend a remaining LB if it secures it | Hard enrage wipes the party          | ConsoleGamesWiki, Eorzean Tavern, BossMod               | High       |

Ifrit's visible plume/charge sequence, Diffractive Laser facing, Tank Purge, standard floor telegraphs, Magitek Ray, tracking orbs, and Magitek Bit lasers are
corroborated but omitted from the guide cards. They do not outrank the swap, orb collision,
and final-check advice. This single-boss trial has no trash, interrupts, stuns, or Sleep calls.

## Cast audit

`Cast100ms` or a timed BossMod cast component is not by itself proof that a cast bar is a useful
player reaction cue.

| Included mechanic                | IDs                    | Cast-bar decision                                                                                                                           |
| -------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Viscous Aetheroplasm             | `1503`, `1546`         | No cast bar. The useful cue is the tank's visible stack count; the hit is uncast.                                                           |
| Aetheric Boon / orb interception | `1511`, `1512`, `1513` | No cast bar. The card reacts to the resolved knockback and visibly converging tethers; published sources use inconsistent Boom/Boon naming. |
| Ifrit plumes and charge          | `1521`, `1525`         | No cast bar. Floor plumes and Ifrit's movement are the reaction cues.                                                                       |
| Diffractive Laser                | `1506`                 | No cast bar. It is explicitly uncast.                                                                                                       |
| Ultima enrage                    | `1516`                 | Present. ConsoleGamesWiki identifies the long, named Ultima cast as the hard-enrage warning; BossMod verifies an 11-second cast.            |

No arena visual is authored. The source set describes relative locations and several viable Party
Finder strategies, but does not establish a reviewed player-entry/north coordinate frame. Exact
Boons are intentionally described as assignments rather than directions or lane geometry.

## Sources

- [Eorzea Database: The Minstrel's Ballad: Ultima's Bane](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/0de44d2eccf/)
- [ConsoleGamesWiki: The Minstrel's Ballad: Ultima's Bane](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad:_Ultima%27s_Bane)
- [Eorzean Tavern: Ultima's Bane Extreme Guide](https://eorzeantavern.com/ultimas-bane-extreme/)
- [XIV JP Raids: Ultima EX Party Finder notes](https://xivjpraids.com/2.0_a_realm_reborn/extreme_trials/ultima/)
- [BossMod Ex1Ultima modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex1Ultima)

## Still to check in the game

- Confirm the English in-client cast-bar text for `Ultima` in a synced run.
- Confirm the named `Ultima` cast remains the hard-enrage cue after current patch scaling.
- Confirm target acquisition for `BNpcName` `2137` advances the tracker exactly once.
