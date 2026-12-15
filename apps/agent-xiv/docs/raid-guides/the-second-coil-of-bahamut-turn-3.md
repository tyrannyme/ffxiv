# The Second Coil of Bahamut - Turn 3

**Scope:** unreviewed guide for CFC 100, normal raid. Authored 2026-08-09.

## Stable identity and tracking

- **Duty:** The Second Coil of Bahamut - Turn 3; CFC **100**; territory **357**; level 50; minimum iLvl 100; normal raid; banner image **112040**. Confirmed from local `ContentFinderCondition.csv` and authoring packet.
- **Boss:** The Avatar, `BNpcName` **2611**. Use a `single-boss` target watch with name and ID. Objective indexes are intentionally omitted: the packet cannot verify Duty Information rows.
- **Action identity:** local `Action.csv` confirms Allagan Field 1988, Gaseous Bomb 1990, Homing Missile 1991, Ballistic Missile 1994–1997, and the mine/tower actions. These IDs identify abilities, not publishable cast bars.

## Prioritized synced reactions

| Claim / player-visible tell                                       | Player action                                                                           | Consequence                                                                           | Confidence / evidence                                                         |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Two bound players have small or large circles (Ballistic Missile) | Make the small circle contain exactly two people, large exactly three.                  | A wrong count kills the people in the circle.                                         | High; Console Games Wiki, MTQcapture video, local action data.                |
| A non-tank gains 30-second Allagan Field                          | Carrier takes no damage, separates, and stays shielded; plan tower damage after expiry. | The expiry converts taken damage to a raidwide explosion.                             | High; Console Games Wiki; Pocket Guide status description; local action data. |
| Homing Missile tether appears                                     | Intercept it and take it away. In phase 3, take it off the Field carrier.               | The Field carrier cannot safely take the missile; proximity damage can hit the group. | High; Console Games Wiki; MTQcapture video; local action data.                |
| Edge Biotowers gain charges                                       | Use assigned tower charges; do not cap two simultaneously.                              | Two simultaneous caps cause the Atomic Ray wipe.                                      | High; Console Games Wiki; MTQcapture video.                                   |
| East-tower mines appear then turn invisible                       | Detonate them one at a time; keep the Field carrier clear.                              | Remaining mines force-detonate shortly afterward.                                     | High; Console Games Wiki; MTQcapture video.                                   |

## Cast-bar and visual audit

- **No `castBar` published.** Local action data has timing/action identities but does not establish live, player-visible cast-bar usefulness. The published cards react to bound circles, a debuff, tether, visible towers, and mines instead.
- **No arena visual published.** The sources establish cardinal tower effects but not a sufficiently verified player entry/north orientation and coordinate frame for a diagram.

## Synced versus common unsynced behavior

- Synced parties must plan tower charges, Ballistic Missile counts in phase 2, and Allagan Field handling in phase 3.
- Common high-level unsynced parties skip phase 2 by crossing 45% while towers are charging. A solo player must force that skip: allowing phase 2 starts an unresolvable Ballistic Missile. This is reference-only guidance, not a tracking phase transition.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 100 --format md`; local ffxiv-datamining revision
   `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. [Console Games Wiki — The Second Coil of Bahamut - Turn 3](https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_3), retrieved 2026-08-09. Current mechanic and phase reference.
3. [FFXIV Pocket Guide — Turn 3 (Normal)](https://ffxivguide.akurosia.org/arr/the-second-coil-of-bahamut-turn-3.html), retrieved 2026-08-09. Independent status/action naming and duration reference.
4. [MTQcapture — Second Coil Turn 3 raid guide](https://www.youtube.com/watch?v=IeUiwRI6rqM), retrieved 2026-08-09. Independent visual/order reference; published 2014, so treated as corroboration rather than current authority.

## Still to check in the game

- Confirm target-watch behavior and whether a single boss section advances on target acquisition and duty completion.
- Observe every eligible cast in game before adding cast bars; especially Ballistic Missile, Allagan Field, and Homing Missile.
- Verify tower edge orientation, player entry, and all diagram coordinates before adding an arena visual.
- Confirm the exact solo/unsynced damage threshold behavior at current level caps; the safe guide wording is intentionally limited to skipping phase 2 while towers charge.
