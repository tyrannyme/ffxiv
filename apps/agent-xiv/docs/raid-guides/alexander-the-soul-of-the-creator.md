# Alexander - The Soul of the Creator

## Stable identity and tracking

- CFC 189 — Alexander - The Soul of the Creator; territory 583; normal level 60 raid; minimum item level 230; duty banner 112191. This is A12N, not CFC 193, the Savage duty.
- The guide uses `single-boss` tracking. Alexander Prime is the targetable encounter signal: local `BNpcName` row 5193, with `Alexander Prime` as a defensive name fallback. A second same-named row (9220) exists in the current sheet but was not published because the duty packet cannot establish it for CFC 189.
- No Duty Information objective index or phase trigger is published. The normal duty has one objective, `Defeat Alexander Prime: 0/1`, but its zero-based bridge ordering requires live confirmation.

## Prioritized, published reactions

| Claim and player-visible tell                                                   | Action / consequence                                                                                                                                                                      | Evidence                           | Confidence |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ---------- |
| The add waves finish and `Judgement` begins.                                    | Use Tank LB3; this unavoidable hit wipes the party without it. Kill one or two General's Wings early in their wave to reduce repeated `Almost Holy` raid damage.                          | Console Games Wiki; Eorzean Tavern | High       |
| Before `Temporal Stasis`, a stack marker and two green personal markers appear. | Pre-position before the freeze: stack for `Plaint of Solidarity`; the two `Plaint of Severity` targets stay out. Bad overlap can kill players. Clear the aimed Sacrament as time resumes. | Console Games Wiki; Eorzean Tavern | High       |
| Four Time Gate adds run from Alexander to outer portals.                        | One player follows each into a portal, kills it, then helps; an uncleared add causes a wipe.                                                                                              | Console Games Wiki; Eorzean Tavern | High       |
| Wide lines form a cross from Alexander's front, back, and sides.                | Take a near-hitbox diagonal; a hit gives Damage Down and Vulnerability Up.                                                                                                                | Console Games Wiki; Eorzean Tavern | High       |

## Cast audit

- No `castBar` is published. The local Action sheet contains timed A12-family actions, including `Sacrament` (6635), `Almost Holy` (6647), `Temporal Stasis` (6651), and `Timegate` (6659), but that proves only a timed action, not a player-readable cast-bar cue for normal CFC 189.
- `Judgement` deliberately has no cast-bar treatment: its publishable cue is the visible end of the add phase and the required Tank LB response. Neither practitioner source explicitly confirms its cast-bar presentation.
- `Temporal Stasis` deliberately has no cast-bar treatment: assignments placed before the freeze, rather than a cast name, are the reaction cue.
- `Sacrament` deliberately has no cast-bar treatment: the visible cross geometry is the reaction cue.

## Conflicts and excluded material

- The two current practitioner sources corroborate the normal-mode mechanics and wipe checks. They do not establish exact action IDs for CFC 189, so no `castActionIds` or cast watch triggers are published.
- `Divine Spear`, `Punishing Heat`, `Mega Holy`, and `Blazing Scourge` are omitted as routine facing, mitigation, raidwide, or standard spread responses. `Gravitational Anomaly`, `Incinerating Heat`, and `Communion` are omitted from this sparse guide because the four published cards cover the distinctive wipe/death checks.
- No arena visual: arena north, player entry, and a complete coordinate frame for every hazard are not verified.

## Still to check in the game

- Confirm that local `BNpcName` 5193 is reported for the normal-duty target throughout all targetable phases, and tracking advances once from Prep.
- Confirm the bridge's Duty Information objective order before adding `objectiveIndex: 0`.
- Confirm whether Judgement's normal-mode cast is visible in the player cast bar, and map any observed CFC 189 action IDs before publishing cast IDs or cast triggers.
- At minimum item level, confirm the timing margin for Tank LB3, Time Gate completion, and the post-Stasis Sacrament escape window.

## Sources

- Local CFC, `BNpcName`, `BNpcBase`, and `Action` sheets from `.repos/ffxiv-datamining` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; retrieved 2026-08-09.
- [Console Games Wiki — Alexander - The Soul of the Creator](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Soul_of_the_Creator), oldid 1338767 (page last edited 2026-06-15); retrieved 2026-08-09.
- [Eorzean Tavern — A12N Alexander Prime guide](https://eorzeantavern.com/a12n-alexander-prime/); retrieved 2026-08-09.
