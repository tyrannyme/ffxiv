# AAC Heavyweight M4

## Stable identity

- CFC 1074: **AAC Heavyweight M4**; normal raid, level 100, item level 745, territory 1326. The exact CFC row carries banner image 112643.
- The encounter is Lindwurm. Local `BNpcName` contains two same-name candidates, 14378 and 14379; neither is selected as an ID. Name-only target tracking is intentional.
- Tracking is `single-boss`. No Duty Information objective index, phase trigger, cast action ID, or live action-to-target mapping was verified.

## Published reaction cards

| Priority  | Claim and tell                                                                                          | Player action                                                                          | Evidence                       |
| --------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------ |
| Lead      | A dragon-head arm identifies the Serpentine Scourge half-room cleave and the later Ravenous Reach cone. | Take the untransformed half, then get behind the extended head; leave growing puddles. | Icy Veins; Console Games Wiki. |
| Support   | Cruel Coil binds the party in a rotating central death zone.                                            | Wait for the following rotating gap and leave immediately.                             | Icy Veins; Console Games Wiki. |
| Support   | Feral Fission telegraphs tail paths that destroy platform sections.                                     | Start off marked paths; later read line heads and spread.                              | Icy Veins; Console Games Wiki. |
| Support   | Grotesquerie later combines arrow knockbacks and directed cones.                                        | Land safely on-platform, then point the cone outward.                                  | Icy Veins; Console Games Wiki. |
| Reference | After regeneration, Mindless Flesh marks five columns; a green-poison arm indicates the wide follow-up. | Dodge columns, spread, then take the edge opposite poison.                             | Icy Veins; Console Games Wiki. |

## Cast audit

- No `castBar` or `castActionIds` are published. The local Action sheet contains several same-name actions but the packet could not map them to normal-mode Lindwurm or prove their player-visible cast-bar use.
- The reaction cards use visible arm, platform, telegraph, debuff, and poison cues described by two independent normal-mode sources.

## Boundaries and checks left

- Normal only: this guide excludes CFC 1075, territory 1327, all Savage mechanics, assignments, and checkpoint behavior.
- No arena visual: north, entry orientation, platform geometry, and safe-zone orientation were not verified against live capture.
- Confirm live that the normal target appears as Lindwurm, name-only entry advances once, the boss regeneration does not duplicate the section, and duty completion closes the run.
- Resolve which, if either, of `BNpcName` 14378/14379 is the normal target before replacing name-only tracking; map normal cast action IDs before adding cast bars.

## Sources

- [Icy Veins — AAC Heavyweight M4 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-heavyweight-m4-normal-raid-guide), retrieved 2026-08-09.
- [Final Fantasy XIV Online Wiki — AAC Heavyweight M4](https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M4), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.
