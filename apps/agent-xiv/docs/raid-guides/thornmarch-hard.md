# Thornmarch (Hard)

Research date: 2026-08-09. Scope is exactly the current **Thornmarch (Hard)** eight-player trial, CFC `66`; it excludes normal/Legacy Thornmarch and **Thornmarch (Extreme)**.

## Stable identity and tracking

| Field                  | Value                                                 | Evidence                                    |
| ---------------------- | ----------------------------------------------------- | ------------------------------------------- |
| Duty / CFC             | Thornmarch (Hard) / `66`                              | Authoring packet                          |
| Territory              | `1067`                                                | Authoring packet                          |
| Content                | Trial / hard / level 50 / minimum iLvl 54             | Authoring packet                          |
| Banner                 | `112031`                                              | Exact CFC row in authoring packet         |
| King target identities | Good King Moggle Mog XII, `BNpcName` `725` and `2752` | Authoring packet; BossMod CFC 66 confirms `725` |

The guide uses `single-boss` tracking. Both exact King `BNpcName` candidates from the packet (`725`, `2752`) are accepted defensively; BossMod independently binds CFC 66 to `725`. No phase trigger is published because the packet cannot prove a reliable live transition signal. The first guard waves stay in the same single encounter section.

## Prioritized current claims

| Priority  | Player-visible cue                                   | Action / consequence                                                                                                                                          | Confidence and evidence                                                                                                                                                |
| --------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead      | Four red Pom Meteor circles and falling moogle heads | Put one player in each; unsoaked heads inflict raid damage. Repeats during decree three.                                                                      | High — Thonky and Console Games Wiki (CGWiki); BossMod corroborates Pom Meteor action identity and tower resolution.                                                   |
| Important | Guard waves before the King                          | Clear the waves, but do not impose the old kill order: patch 6.1 removed it. When revived in phase two, guard moogles are untargetable—keep hitting the King. | High — Thonky explicitly records the 6.1 change; CGWiki describes the current targetable/untargetable flow.                                                            |
| Important | Second-decree Moogle-Go-Round circles                | Begin in the last circle to appear, then follow the cleared space.                                                                                            | High — Thonky and CGWiki; BossMod corroborates separate King/add casts and 20-yalm circles.                                                                            |
| Support   | Pom Stone III center/edge sequence                   | After either marker resolves, move into its cleared band before the middle donut.                                                                             | Medium — Thonky and CGWiki agree on the safe-space sequence; BossMod confirms circle/donut variants, but a test in the game should verify wording against the current telegraphs. |

## Visible-cast audit

Each published mechanic uses a named cast only where current practitioner sources describe that cast as the player cue. `castBar` is supplied for **Pom Meteor**, **Moogle-Go-Round**, and **Pom Stone III**. BossMod's timed action data is corroboration only; it is not treated as proof that a cast bar is visible. Twin Pom Meteor's familiar dual-tank marker and Mog Comet's familiar moving circles remain verified but are omitted from the surface. No cast bar is published for the wave-flow note, because its useful cue is targetable guard entering the arena.

## Conflicts and exclusions

- Legacy sources prescribe a strict Moogle kill order and a different multi-target phase. Thonky identifies patch 6.1 as removing that requirement, and current CGWiki describes the reworked target flow; the legacy instruction is deliberately excluded.
- CGWiki calls Mog Stone IV a single stack while Thonky describes multiple targets. This pass omits it rather than give possibly misleading stack guidance.
- No arena visual is included: north, entry orientation, and all safe-zone geometry were not independently verified from current video/live play.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 66 --format md` — current CFC identity, territory,
   banner, `BNpcName`, action table, and pinned local revisions.
2. [Thonky — Thornmarch (Hard) Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/thornmarch-hard) — current rework note and player-facing mechanics; retrieved 2026-08-09.
3. [Console Games Wiki — Thornmarch (Hard)](https://ffxiv.consolegameswiki.com/wiki/Thornmarch_%28Hard%29) — decree order and current mechanic sequence; retrieved 2026-08-09.
4. Local BossMod, pinned revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `.repos/BossMod/BossMod/Modules/RealmReborn/Trial/T08ThornmarchH/T08ThornmarchH.cs` — CFC group, King `NameID`, action IDs, casts, and shapes.
5. Local `ffxiv-datamining`, pinned revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC and `BNpcName` source data.

## Still to check in the game

- Confirm CFC 66 enters territory `1067`, which King `BNpcName` candidate is live (`725` or `2752`), and target tracking begins only when he becomes targetable.
- Confirm every named cast in the guide appears as an English cast-bar cue in the live client; remove any `castBar` that is only an action animation.
- Verify Pom Stone III's exact current telegraph timing and the Mog Comet → Pom Meteor handoff at level sync.
