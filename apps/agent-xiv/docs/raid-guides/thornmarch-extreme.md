# Thornmarch (Extreme)

Research date: 2026-08-09. Scope is exactly **Thornmarch (Extreme)**, CFC `67`: the original level-50 Extreme add-control trial. It excludes the current reworked **Thornmarch (Hard)**, CFC `66`.

## Stable identity and tracking

| Field                  | Value                                                 | Evidence                                 |
| ---------------------- | ----------------------------------------------------- | ---------------------------------------- |
| Duty / CFC             | Thornmarch (Extreme) / `67`                           | Authoring packet                       |
| Territory              | `364`                                                 | Authoring packet; exact CFC row        |
| Content                | Trial / extreme / level 50 / minimum iLvl 80          | Authoring packet                       |
| Banner                 | `112050`                                              | Exact CFC row in authoring packet      |
| King target identities | Good King Moggle Mog XII, `BNpcName` `725` and `2752` | Authoring packet; local `BNpcName.csv` |

The guide uses stable `single-boss` tracking. Both exact King `BNpcName` candidates from the packet are accepted defensively. No phases are published: no local evidence establishes a stable target/cast transition that would help the live surface. The Mogglesguard remain advice within the one King encounter.

## Prioritized current claims

| Priority      | Player-visible cue                                              | Action / consequence                                                                                                                                                                              | Confidence and evidence                                                                                             |
| ------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Lead          | All seven Mogglesguard become active after the King reaches 90% | Balance all guards at roughly 10%, then deliberately kill a pair. Each death makes the King sacrifice HP to restore the guards; an early kill wastes that reduction. No fixed Extreme kill order. | High — CGWiki and FFXIV Info agree on the HP-balance/revival model and lack of a fixed order.                       |
| Wipe risk     | Pukla Puki begins Pom Flare                                     | Attack the black mage add five times to disrupt it. A resolution wipes; do not kill her while her disruption can still be required.                                                               | High — CGWiki, FFXIV Info, and Eorzean Tavern.                                                                      |
| Role-critical | Paladin/Warrior add stacks reach three                          | Tanks pre-assign the two tank adds and swap the King before a fourth Royal Rouse stack.                                                                                                           | High — CGWiki gives the three-stack swap procedure; FFXIV Info corroborates the two-add split and forced King swap. |
| Role-critical | Pom Holy/Moogle-Go-Round pairing; chain or red debuffs          | Healers immediately Esuna affected players; maintain distance from the Paladin to avoid being selected for charm.                                                                                 | High — CGWiki and FFXIV Info; Eorzean Tavern corroborates that uncleansed restraint is normally lethal.             |
| Final failure | A guard dies during final burn and Memento Moogle begins        | Kill all remaining guards and the King before the cast completes; this is the hard enrage.                                                                                                        | High — CGWiki, FFXIV Info, and Eorzean Tavern.                                                                      |

## Visible-cast audit

No `castBar` is published. The sources name Pom Flare, Pom Holy, and Memento Moogle as casts/mechanics, but none independently confirms their English cast bars as the useful reaction cue. The guide still uses their on-screen events in `see` text, without inferring visible cast-bar presentation from local Action IDs. The packet returned no CFC 67 action mapping, so no action IDs or cast phase triggers are manufactured.

## Hard-rework separation

The current **Hard** trial was reworked in patch 6.1: it has guard waves, removes the former kill-order requirement, and uses red Pom Meteor circles that are soaked. Those facts must not be copied into CFC 67. Extreme instead retains its original multi-add HP-balancing / King-revival loop, final synchronized burn, and two-wave Pom Meteor dodge pattern. The distinction remains in the evidence boundary rather than consuming space on the player surface.

## Conflicts and exclusions

- Older sources prescribe numbered marks and sometimes imply a rigid order. Current CGWiki says any two can be killed after balancing and explicitly says there is no specific Extreme DPS order; the lead teaches the invariant HP plan, not arbitrary marks.
- Sources disagree on some phase labels and whether the King must be separated/held by a particular tank. The guide keeps only the shared add split plus three-stack King-swap assignment.
- Pom Meteor's familiar two-wave circle dodge, Moogle-Go-Round safe geometry, Delta attack coverage, Rain of Death falloff, and meteor lane positions are deliberately omitted: no orientation or exact safe geometry was verified from current video/live play.
- No arena visual is included. North, entry orientation, and every safe area remain unverified.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 67 --format md` — CFC identity, territory, banner,
   exact King `BNpcName` candidates, route, and pinned local revisions.
2. [Console Games Wiki — Thornmarch (Extreme)](https://ffxiv.consolegameswiki.com/wiki/Thornmarch_%28Extreme%29) — currently maintained player-facing add, pairing, balance, and enrage strategy; retrieved 2026-08-09.
3. [FFXIV Info — Thornmarch (Extreme) Trial](https://www.ffxivinfo.com/trials/thornmarch-extreme) — independent phase, add-role, HP-balance, charm, and enrage account; retrieved 2026-08-09.
4. [Eorzean Tavern — Thornmarch (Extreme) Guide](https://eorzeantavern.com/thornmarch-extreme/) — current high-level corroboration for disruptions, restraint cleansing, meteor patterns, and the final hard enrage; retrieved 2026-08-09.
5. [Thonky — Thornmarch (Hard) Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/thornmarch-hard) and [Console Games Wiki — Thornmarch (Hard)](https://ffxiv.consolegameswiki.com/wiki/Thornmarch) — current Hard rework / Pom Meteor comparison; retrieved 2026-08-09.
6. Local `ffxiv-datamining`, pinned revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — exact CFC and `BNpcName` data.

## Still to check in the game

- Confirm which King `BNpcName` candidate (`725` or `2752`) appears in territory `364`, and whether target tracking begins at the intended pull moment.
- Confirm each named mechanic's exact English cast-bar presentation. Add `castBar` only if it is player-visible and a useful reaction cue.
- Verify the current synced thresholds for each balance/revival loop and the exact final Memento Moogle trigger.
- Verify the current charm icon, Moogle-Go-Round debuff timing, and whether the three-stack Royal Rouse swap needs a tighter handoff at minimum item level.
