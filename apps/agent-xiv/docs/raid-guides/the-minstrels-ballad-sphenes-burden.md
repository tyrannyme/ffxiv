# The Minstrel's Ballad: Sphene's Burden

Retrieved 2026-08-09. This note covers CFC 1017, the level 100 Extreme trial, not the normal-duty
version of Queen Eternal.

## Identity and tracking

- `ContentFinderCondition` 1017 is _The Minstrel's Ballad: Sphene's Burden_: territory 1243, trial,
  Extreme, level 100, item level 710, and banner image 112588.
- The local `BNpcName` sheet identifies Queen Eternal as row 13029. BossMod maps its CFC 1017 module
  to the same name ID. The module swaps from a P1 actor to a P2 actor during the intermission, but
  both belong to this one encounter surface.
- Track as `single-boss`: target `Queen Eternal` / `BNpcName` 13029 opens the fight. No objective
  index is authored; the packet cannot verify Duty Information rows. Duty completion closes the run.

## Prioritized evidence matrix

| Priority | Tell                                                     | Reaction                                                    | Consequence                                                               | Evidence                                             | Confidence |
| -------- | -------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------- | ---------- |
| Lead     | A third of the floor visibly warps during `Aethertithe`  | Leave the cone, then light-party stack the healer lines     | The cone pulls players off the arena; overlapping/shared lines are costly | Icy Veins, ConsoleGamesWiki, BossMod AID 40972/40977 | High       |
| Support  | `Laws of Wind`; healer stack markers                     | Light-party stack and leave twisters away from travel lanes | Twisters persist and punish later movement                                | Icy Veins, ConsoleGamesWiki, BossMod AID 40995/40997 | High       |
| Support  | One hand rises first during `Legitimate Force`           | Dodge through the first half, then cross to the other       | Both half-room cleaves resolve in order                                   | Icy Veins, ConsoleGamesWiki, BossMod AID 40990/40992 | High       |
| Support  | Two platforms and their glowing wells in `Laws of Earth` | Float to cross; land for towers                             | Falling is lethal; airborne players cannot soak                           | Icy Veins, ConsoleGamesWiki, BossMod AID 41000       | High       |
| Support  | `Weighty Blow` after meteor boulders land                | Ground yourself and line-of-sight behind a boulder          | The targeted hit is lethal without cover                                  | Icy Veins, ConsoleGamesWiki, BossMod AID 41011       | High       |
| Support  | `Absolute Authority` starts repeated puddle baits        | Walk baits along an edge, then resolve assigned marker      | Puddles constrain the arena before flare/stack, pairs, and knockback      | Icy Veins, ConsoleGamesWiki, BossMod AID 41025       | Medium     |
| Support  | `Laws of Ice` gives Freezing Up                          | Move at expiry and use bridges one at a time                | Deep Freeze prevents the follow-up; overloaded bridges break              | Icy Veins, ConsoleGamesWiki, BossMod AID 41013/41014 | High       |
| Support  | Background rotation during `Radical Shift`               | Take its selected platform, then spread                     | The wrong platform is removed and the spread follows immediately          | MmoGah, ConsoleGamesWiki, BossMod AID 41039/41040    | High       |

## Cast audit and editorial decisions

- Published cast bars are `Aethertithe` (40972, 3.0s), `Laws of Wind` (40995, 4.0s), `Legitimate
Force` (40990/40992, 8.0s), `Laws of Earth` (41000, 4.0s), `Weighty Blow` (41011, 5.0s), `Absolute
Authority` (41025, 10.0s), `Laws of Ice` (41013, 4.0+1.0s), and `Radical Shift` (41039, 11.0s).
  Practitioner sources establish each named cast as a useful player cue; the local Action sheet and
  BossMod corroborate its identity and timing.
- `Aethertithe` leads because avoiding its off-platform pull while immediately forming healer lines
  is the opening, repeated reaction test. The other cards cover the arena-shape mechanics most likely
  to kill or strand a player without attempting to prescribe a Party Finder clock spot.
- No arena visual is authored. Wind, earth, ice, and phase-two platforms use several coordinate and
  rotation frames; no reviewed player-entry/north frame was verified. Text is intentionally relative
  to the visible tell.
- `Prosecution of War`, `Divide and Conquer`, `Coronation`, `Rush`, `Drear Rising`, `Tyranny's
Grasp`, and `Royal Banishment` are real mechanics but omitted from this sparse guide. They need
  a subsequent player-strategy review before publishing positional shorthand for current PF.

## Conflicts and checks left

- Absolute Authority has materially different published strategies: conventional flare/stack splits
  and a stack-together mitigation solution. The guide deliberately gives only the shared bait-then-
  marker principle and marks its editorial confidence medium.
- Validate live that the P2 Queen Eternal target still exposes `BNpcName` 13029 to the Agent Bridge;
  the local BossMod module confirms a new actor, not a second known BNpcName identity.
- Confirm live Duty Information has no stable objective row before adding `objectiveIndex`; none is
  claimed here. Also validate first-run tracker transition and duty-complete closure.

## Sources

- [Eorzea Database: The Minstrel's Ballad: Sphene's Burden](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/aa6e7d00035/)
- [Icy Veins: Sphene's Burden Extreme Trial Guide](https://www.icy-veins.com/ffxiv/sphenes-burden-extreme-trial-guide)
- [ConsoleGamesWiki: The Minstrel's Ballad: Sphene's Burden](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Sphene%27s_Burden)
- [MmoGah: FFXIV Patch 7.1 Sphene's Burden Trial Guide](https://www.mmogah.com/news/ffxiv/ffxiv-patch-71-minstrels-ballad-sphenes-burden-trial-guide)
- [BossMod Ex3Sphene encounter module](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex3Sphene)
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: English
  `ContentFinderCondition` 1017, `BNpcName` 13029, and Action rows cited above.
