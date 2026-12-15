# The Cloud Deck

Scope: **The Cloud Deck** only—CFC 781, level 80 Normal eight-player trial. This excludes CFC 782,
**The Cloud Deck (Extreme)**.

## Stable identity and tracking

- Authoring packet: CFC 781 is The Cloud Deck, territory 950, trial/normal, level 80, minimum iLvl
  495, banner 112429. The Diamond Weapon's confirmed BNpcName is **9953**.
- Tracking is `phased-single-boss`: target acquisition of BNpcName 9953 begins the armored surface;
  the timed `Code Chi-Xi-Stigma` action **24493** begins the unarmored surface. Objective indexes are
  unknown. The boss restores its armor later, but no stable return action identity was established,
  so that transition is intentionally not tracked.
- Local game data confirms timed casts for the reaction cards: Adamant Purge (24474–24477,
  24482–24485), Photon Burst (24488), Articulated Bits (24489), Code Chi-Xi-Stigma (24493), Auri
  Arts (24495), Vertical Cleave (24503), Auri Cyclone (24505), Outrage (24508), and Auri Doomstead
  (24509). Timed data alone does not establish cast-bar publication; practitioner accounts below do.

## Prioritized claims

| Placement | Visible cue                            | Player action                                         | Consequence                                                             | Evidence                                  | Confidence |
| --------- | -------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------- | ---------- |
| Lead      | Red claw on one side of Diamond Weapon | Teleport to the opposite platform                     | The claw-side Adamant Purge is lethal                                   | Console Games Wiki, Prima, Digital Trends | High       |
| Support   | Large circles on both tanks            | Give each tank clear space, preferably the other deck | Photon Burst heavily damages nearby players                             | Console Games Wiki, Prima, Digital Trends | High       |
| Support   | Blue knockback circle                  | Hug its outside edge / use immunity                   | Distance sends players off the deck                                     | Console Games Wiki, Prima, Digital Trends | High       |
| Support   | Zig-zag Auri Arts path                 | Use its open lane; cross after the dashes             | The final dash changes which half is safe                               | Console Games Wiki, Prima, Digital Trends | High       |
| Support   | Two chasing marks                      | Kite separately along edges                           | Repeated and final blasts catch nearby players                          | Console Games Wiki, Prima, Digital Trends | High       |
| Support   | Claws cover half of both decks         | Move to the uncovered half; re-evaluate Adamant Purge | Straight shots and a simultaneous platform cut punish fixed positioning | Console Games Wiki, Prima, Digital Trends | High       |
| Support   | Four meteor circles                    | One player in every circle                            | An unsoaked circle detonates                                            | Console Games Wiki, Prima, Digital Trends | High       |

## Cast-bar audit

| Card                              | Exact timed action       | Published cast bar?   | Rationale                                                                                                                |
| --------------------------------- | ------------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Adamant Purge                     | 24474–24477, 24482–24485 | Yes: Adamant Purge    | The sources identify both the named attack and its hand/claw cue; Prima specifically advises watching the boss cast bar. |
| Photon Burst                      | 24488                    | Yes: Photon Burst     | The named cast is a useful early cue for tanks and party separation.                                                     |
| Auri Cyclone                      | 24505                    | Yes: Auri Cyclone     | The named cast precedes the blue knockback-circle reaction.                                                              |
| Auri Arts                         | 24495                    | Yes: Auri Arts        | The named cast starts the path-reading sequence.                                                                         |
| Articulated Bits                  | 24489                    | Yes: Articulated Bits | The named cast precedes the visible claw lanes.                                                                          |
| Diamond Shrapnel / Adamant Sphere | 24492 / unconfirmed      | No                    | Their useful cues are target or ground markers. Sphere's exact cast identity was not confidently established.            |

Diamond Rain, Diamond Flash, Outrage, Auri Doomstead, Airship's Bane, Vertical Cleave, and Homing
Lasers are corroborated but omitted from the surface: their basic mitigation, stack, evacuation,
knockback, or spread reactions do not outrank the deck-changing and wipe-prone mechanics above.

## Sources and conflicts

- [Console Games Wiki: The Cloud Deck](https://ffxiv.consolegameswiki.com/wiki/The_Cloud_Deck),
  retrieved 2026-08-09, supplies the normal-mode identity and a phase-by-phase mechanic account.
- [Prima Games: Cloud Deck/Diamond Weapon guide](https://primagames.com/gaming/final-fantasy-diamond-weapon-guide),
  retrieved 2026-08-09, independently describes deck swaps, cast-bar awareness, safe-lane timing,
  and the later platform mechanics.
- [Digital Trends: Diamond Weapon normal-mode strategy](https://www.digitaltrends.com/gaming/ffxiv-diamond-weapon-normal-guide-boss-strategy-attacks/),
  retrieved 2026-08-09, corroborates the key tells and resolutions, including Auri Cyclone's tight
  knockback positioning and the Articulated Bits plus Adamant Purge overlap.
- Local game-data revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` supplies the CFC,
  BNpcName, and action-name/cast-duration checks. The packet found no CFC-specific BossMod module
  or AutoDuty route, so no encounter-code geometry is asserted.
- Sources use slightly different wording for the hand/claw colours and Auri Arts placement. The
  guide therefore uses relative, player-visible instructions (opposite the glowing claw; identify
  the open lane) and deliberately omits a fixed-orientation visual.

## Still to check in the game

- Confirm that `Code Chi-Xi-Stigma` 24493 is the exact action received by Raid Mode in CFC 781 and
  advances into the unarmored phase only once.
- Confirm each published cast bar is visible in the current normal-mode client, especially the
  multiple Adamant Purge variants.
- Confirm whether the returned armored form should have a second tracked phase, and obtain its
  stable action identity before adding it.
- Confirm current level-sync behavior for an unsoaked Adamant Sphere and all platform-fall knockback
  edge cases; no static arena visual is published until entry orientation is verified.
