# A Relic Reborn: the Chimera

Research date: 2026-08-09. Current-version, generated/unreviewed guide. This sparse
single-boss guide places the two Voices first because they are the immediate wipe-risk lesson.

## Stable identity and tracking

| Field                     | Value                             | Evidence                                                            |
| ------------------------- | --------------------------------- | ------------------------------------------------------------------- |
| Content Finder Condition  | `74` (`cfc:74`)                   | Authoring packet from current local duty catalog              |
| English duty name         | A Relic Reborn: the Chimera       | Packet; current wiki                                                |
| Territory                 | `368`                             | Packet; AutoDuty route file `(368) A Relic Reborn the Chimera.json` |
| Content type / difficulty | Trial / normal                    | Packet; current wiki                                                |
| Required level / iLvl     | 50 / 52                           | Packet; current wiki                                                |
| Banner image              | `112053`                          | Exact CFC row in packet                                             |
| Boss target               | Dhorme Chimera, `BNpcName` `2162` | Packet exact BNpcName candidate; current wiki                       |

Tracking mode is `single-boss`. The packet found no verified Duty Information objective index, so
the guide enters only on the Dhorme Chimera target name and ID. It has no cast trigger: the packet
could not associate a specific Voice action variant with this target.

## Prioritized evidence matrix

| Mechanic | Useful player-visible tell | Command | Consequence | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| The Ram's Voice | Exact cast name | Get out | Heavy point-blank ice hit and Frostbite | Current wiki; action sheet | High |
| The Dragon's Voice | Exact cast name | Get in | Heavy lightning donut and Paralysis outside melee range | Current wiki; action sheet | High |
| Voice interrupts | Flashing Voice cast | Tank/physical ranged may Interject either; everyone still moves | Avoids either Voice, but missed/late interrupts are unsafe to depend on | Two forum reports, one naming both casts | Medium |
| Cacophony | Electrical orb chases a player | Target separates | Target-and-nearby explosion with Paralysis | Current wiki | High |
| The Ram's Keeper | Large circle under a player | Leave the circle and the ice | Heavy hit, Frostbite, Heavy, persistent ice patch | Current wiki; action sheet | High |
| Breath / sting positioning | Boss front or rear | Favor the side | Front cones inflict Paralysis/Heavy; rear cone inflicts Poison | Current wiki | Medium |

The guide teaches exact cast names instead of eye-color flavor text: they are the earlier, clearer
cue and transfer to other chimeras. The reactions remain deliberately distinct: **Ram = out;
Dragon = in**. Ram's Keeper and ordinary front/rear positioning remain documented here but are
omitted from the surface as conventional telegraph/facing responses.

## Cast audit

| Ability                      | Local Action evidence                                                   | Useful cast-bar card? | Decision                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------- |
| The Ram's Voice              | Action `1104`, `Cast100ms` `30`                                         | Yes                   | Primary `castBar`; movement is out.                                                                       |
| The Dragon's Voice           | Action `1105` and similarly named variant `1442`, each `Cast100ms` `45` | Yes                   | Alternate `castBar`; movement is in. IDs omitted because the exact Dhorme variant is not packet-verified. |
| The Ram's Keeper             | Action `1106`, `Cast100ms` `30`                                         | No                    | Its large ground indicator is the direct reaction cue; no cast-bar claim is published.                    |
| Cacophony                    | Action `1107`, `Cast100ms` `0`                                          | No                    | Instant action; the chasing orb is the cue.                                                               |
| Gelid Charge / Static Charge | Action `1284` / `1283`, `Cast100ms` `0`                                 | No                    | Instant buffs; omitted rather than imply a player-reactable cast.                                         |

## Interrupt and reaction boundary

The current wiki says Breath attacks can be interrupted/stunned, while the official forum has two
separate 2019 practitioner reports: one directly tested **Ram's Voice** with Interject and another
says both **Ram's Voice** and **Dragon's Voice** were interrupted after the system change. The guide
therefore presents Interject as an optional, role-specific mitigation for both flashing Voice casts,
never as the party's required solution. No interruption claim is made for Ram's Keeper, Cacophony,
Gelid Charge, or Static Charge.

## Sources

- [A Relic Reborn: The Chimera — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn%3A_The_Chimera)
  — current duty identity, ability effects, ground indicator, Cacophony, and positioning.
- [Square Enix official forum: Interrupt/Silence?](https://forum.square-enix.com/ffxiv/threads/401186-Interrupt-Silence)
  — reports of direct Interject testing on Ram's Voice and both Voice casts.
- Local `ffxiv-datamining` English `Action.csv`, revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — exact names and cast-duration candidates.
- Authoring packet: `pnpm guides:packet -- --cfc 74 --format md` — exact CFC, territory, banner,
  target candidate, and route order.

## Still to check in the game

- Verify in the current client whether Dhorme Chimera uses action `1105`, `1442`, or another
  Dragon's Voice variant before attaching `castActionIds`.
- Confirm target trigger `BNpcName` `2162` advances the single-boss section exactly once.
- Re-test Interject on both Voices in a level-synced run and confirm whether their casts display the
  standard flashing interrupt treatment; movement remains the fallback regardless.
- Confirm precise timing/visual of the Ram's Keeper indicator and its ice persistence.
