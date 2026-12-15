# The Minstrel's Ballad: Shinryu's Domain

Scope: **The Minstrel's Ballad: Shinryu's Domain** only: the eight-player, level-70 Stormblood
Extreme trial. This explicitly excludes the story-mode **The Royal Menagerie**, the level-100
**Shinryu's Domain (Unreal)**, and unrestricted farming. The guide is written for a synced party.

## Stable identity and tracking

- The local CFC 278 row verifies territory **730**, trial/extreme, level **70**, minimum iLvl
  **320**, and banner **112258**. The independently retrieved Console Games Wiki page matches the
  Extreme duty, sync level, iLvl, and distinguishes it from The Royal Menagerie.
- `BNpcName` has `5640, Shinryu` and `6271, the worm's heart`, but the duty packet found no
  instance-tied candidate list. The guide therefore uses the defensive displayed target name `Shinryu`,
  with no fabricated name-ID trigger. Add tracking is intentionally editorial only.
- Tracking is `single-boss`: the fight changes arenas and health bands, but the packet supplied no
  verified phase action or target identity safe enough to make tracking depend on it. The name-only
  trigger should continue through the entire duty.

## Prioritized claims

| Placement | Visible cue                           | Player action                                                    | Consequence                                                     | Evidence                              | Confidence |
| --------- | ------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------- | ---------- |
| Lead      | The Worm's Heart target appears       | Kill it before Corrupted Aether resolves                         | A Corrupted Aether attack with the Heart alive wipes            | Console Games Wiki, Clees, HungryChad | High       |
| Support   | Green Tail Slap marker                | Bait the tail to a safe outer tile; preserve center              | Destroying the center tile wipes                                | Console Games Wiki, Clees, HungryChad | High       |
| Support   | Aether gauge / waterspout / puddles   | Resist Tidal Wave; puddle for Hellfire, avoid for Judgement Bolt | Knockback or wrong water treatment kills groups                 | Console Games Wiki, Clees, HungryChad | High       |
| Support   | Five third-wave Meteor Impact circles | Put impacts apart, kill adds before Protostar                    | Overlap or full Protostar gauge wipes                           | Console Games Wiki, Clees, HungryChad | High       |
| Support   | Atomic Ray stacks with Burning Chains | Break chains, give every DPS one partner, then resolve ice pair  | Solo stacks, paired stacks, or wrong freeze choice kill players | Console Games Wiki, Clees, HungryChad | High       |
| Support   | Jump pads and three long casts        | Kill wings in cast order, then finish Shinryu                    | Any completed wing cast or Tidal Wave wipes                     | Console Games Wiki, Clees, HungryChad | High       |

The guide intentionally omits a fixed Tail Slap route and any arena visual. Sources recommend
specific waymarks but disagree in particulars and no video/screenshot verification established the
application's north and coordinate frame. It also omits routine spread, stack, and raidwide cards when
they do not add a wipe-specific decision.

## Cast-bar audit

| Card / mechanic            | Local action identity                                | Publish `castBar`? | Rationale                                                                                                                   |
| -------------------------- | ---------------------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| The Worm's Heart           | No exact CFC-bound action from packet                | No                 | The target appearance, not a cast bar, is the actionable cue.                                                               |
| Tail Slap                  | Multiple same-name Action rows; no CFC binding       | No                 | Green marker and tile state begin the decision before a named resolution.                                                   |
| Corrupted Aether responses | Multiple Tidal Wave / Hellfire / Judgement Bolt rows | No                 | Sources establish mechanics, but local data cannot bind a precise action row or independently prove the player-visible bar. |
| Add phase / Protostar      | Multiple Protostar rows; no CFC binding              | No                 | Meteor circles and the accumulating duty gauge are the necessary early cue.                                                 |
| Atomic Ray / Ice Storm     | Multiple same-name rows; no CFC binding              | No                 | Pair markers and the spell combination are the reaction cue; no exact cast identity is published.                           |
| Wings enrage               | No exact CFC-bound wing action                       | No                 | Visible pads and concurrent long casts are sufficient; a card must not claim unverified exact cast presentation.            |

## Sources and conflict notes

- [Console Games Wiki: The Minstrel's Ballad: Shinryu's Domain](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Shinryu%27s_Domain), retrieved 2026-08-09, corroborates identity, center-tile wipe, Heart priority, water/knockback responses, add-phase wipe conditions, phase-three pairing, and wing enrage.
- [Clees: Shinryu EX](https://clees.me/guides/shinryu-ex/), retrieved 2026-08-09, independently corroborates dual tank autos, Heart priority, water interactions, Tail Slap consequences, meteor/add handling, Atomic Ray pairing, and final-wing burn.
- [HungryChad: Shinryu (Extreme) Guide](https://www.hungrychad.com/2020/01/final-fantasy-xiv-shinryu-extreme-guide.html), retrieved 2026-08-09, independently corroborates the tailored tail roles, water/knockback choices, add waves, phase-three ice choices, and cast-order wing kill.
- Local game data revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` verifies the CFC row and generic `Shinryu` / `the worm's heart` name rows. The packet could not safely bind those identities or any same-name action rows to CFC 278.

## Still to check in the game

- Confirm whether BNpcName 5640 and 6271 are exactly the live boss/Heart in territory 730 before adding name-ID triggers.
- Verify a name-only `Shinryu` target trigger enters once and remains stable through the add platform, wings, and completion.
- Verify current synced Tail Slap tile behavior and capture a north-oriented screenshot before publishing an arena visual or fixed safe-tile route.
- Verify the exact visible cast labels/durations for Corrupted Aether attacks, Atomic Ray, and wing enrage before adding `castBar` or `castActionIds`.
