# Dzemael Darkhold

Research date: 2026-08-09. Scope: the current normal level 44 dungeon after its Patch 7.4 Duty
Support rework. Pre-7.4 Crystal Veil and All-seeing Eye advice is historical and is not valid for
the current territory.

## Stable identity

| Field                    | Verified value                                  | Evidence                                                   |
| ------------------------ | ----------------------------------------------- | ---------------------------------------------------------- |
| Content Finder Condition | `13`                                            | Current English `ContentFinderCondition` row               |
| Duty name                | `Dzemael Darkhold`                              | CFC row and Lodestone                                      |
| Territory                | `1330`                                          | CFC `TerritoryType` relationship; AutoDuty's current route |
| Banner                   | `112013`                                        | CFC `Image` relationship                                   |
| Content                  | Normal dungeon, level 44, no minimum item level | CFC row (`ContentType` 2, `ItemLevelRequired` 0)           |
| Expansion                | A Realm Reborn                                  | CFC/Lodestone game data                                    |

Verified `BNpcName` target identities:

| Encounter      | BNpcName row | English singular |
| -------------- | ------------ | ---------------- |
| All-seeing Eye | `1397`       | `All-seeing Eye` |
| Taulurd        | `1415`       | `Taulurd`        |
| Batraal        | `1396`       | `Batraal`        |

These are current `BNpcName` rows, not BossMod OIDs or `BNpcBase` IDs. AutoDuty's territory-1330
route independently confirms the three names and their encounter order.

Tracking uses `sequence`. The current Duty Information objectives are:

1. Open the Grand Hall gate.
2. Clear the Feasting Hall.
3. Deactivate the level IV magitek field.
4. Defeat Batraal.

This maps All-seeing Eye to `objectiveIndex: 0`, Taulurd to `objectiveIndex: 1`, and Batraal to
`objectiveIndex: 3`. Objective row 2 belongs to the forced trash clear before Batraal, not a boss
section. The list is current-source verified but has not yet been observed through the live Agent
Bridge.

## Current-version boundary: Crystal Veil is gone

Official Patch 7.4 notes say the dungeon mechanics and all three boss battles were adjusted for Duty
Support. Current field tests and the current wiki establish the consequential break from legacy
guides:

- Purple crystal light no longer appears anywhere in the opening route and no longer grants Crystal
  Veil. The former damage reduction is unavailable.
- The All-seeing Eye no longer patrols the opening route. Its crystal vulnerability/invulnerability
  loop, adds, Cursed Gaze, and Dread Gaze were removed. It now waits in a circular boss arena and is
  always damageable.
- The missing walls allow roughly six packs to be gathered before the first boss. Current tank and
  healer reports disagree on whether a strong group should take the full pull, but agree that the
  old light no longer mitigates it. The published command is therefore conditional rather than a
  universal ban.
- Magitek terminals were removed. The last magitek field now drops after the room is cleared.
- Taulurd's Firewater circles are fixed-position sets rather than player baits; Boulderdash is now
  simultaneous party damage.
- Batraal retains the tethered Corrupted Crystal loop and Desolation, but Grim Halo now has a cast
  and telegraph, and the old final-phase puddles are gone.

The local BossMod module at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` is stale for this
rework: it still encodes Crystal Veil positioning, the All-seeing Eye's old invulnerability, action
IDs `512`/`513`/`951`, and old Batraal IDs, and it has no Taulurd module. It is useful only as
explicitly rejected legacy evidence.

## Evidence matrix

| Claim                                                                        | Player-visible tell                               | Player action                                             | Consequence                                                | Evidence                                                   | Confidence |
| ---------------------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------- |
| The opening route has no wall or Crystal Veil and can gather about six packs | Uninterrupted route; no purple light              | Split the route unless the group can sustain a full pull  | A full pull can kill a synced group before it settles      | Post-7.4 field test, current pull reports, current wiki    | High       |
| Physical Vulnerability Up is removable and worsens physical damage           | Debuff on the tank                                | Esuna promptly; tank continues mitigation                 | Large pulls become substantially less stable               | Current Pocket Guide, current pull reports, Status row 56  | High       |
| Void Matter is an outer-wave sequence ending with a center circle            | Outer overlapping circles during `Void Matter`    | Hold center, then cross into the first cleared outer wave | Remaining in center is hit by the final circle             | Current wiki, post-7.4 field test, Action rows 45567/45568 | High       |
| Taulurd's ledge adds are untargetable and place four fixed Firewater circles | Four ledge adds cast `Firewater` at set positions | Ignore the adds and leave the circles                     | Firewater hits; instant Boulderdash then damages the party | Current wiki, post-7.4 field test, Action rows 45575/45576 | High       |
| Batraal becomes invulnerable while tethered to a Corrupted Crystal           | Purple beam to one crystal; boss damage stops     | Destroy the linked crystal                                | Attacking Batraal cannot progress the fight                | Current wiki, current post-7.4 accounts, Action row 45581  | High       |
| The marked player controls Desolation's long line                            | Crosshair marker and `Desolation` cast            | Point away from the group and sidestep                    | The line deals very heavy damage to anyone caught          | Current wiki, Action row 45582                             | High       |

The Pocket Guide associates the current Alpgrot Orobon data with Physical Vulnerability Up, while
community reports sometimes describe the applicator as a different spiked trash enemy. The card
therefore keys on the debuff itself and does not publish an uncertain creature name.

## Cast-bar audit

Current English `Action` data at datamining revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc` verifies the rework's action block:

| Included card or audited mechanic | Action ID | Cast time | Cast-bar decision                                                                                                         |
| --------------------------------- | --------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| Void Matter setup                 | `45567`   | 7.5s      | Present as `Void Matter`; it is the useful warning for the sequence                                                       |
| Void Matter resolution            | `45568`   | 8.0s      | Included in `castActionIds`, but not duplicated in cast-bar metadata because its exact English name is also `Void Matter` |
| Eyes on Me                        | `45569`   | 5.0s      | Omitted as a standard raidwide                                                                                            |
| Blustering Blink                  | `45570`   | 3.0s      | Omitted because the visible rectangular line is self-explanatory                                                          |
| Double Smash                      | `45571`   | 3.0s      | Omitted as a standard frontal cone                                                                                        |
| Elbow Drop                        | `45572`   | 3.0s      | Omitted as a standard frontal cone                                                                                        |
| Firewater                         | `45575`   | 4.0s      | Present; exact cast is the useful reaction cue for the fixed circles                                                      |
| Boulderdash                       | `45576`   | No cast   | Mentioned only in detail and healer role note; no `castBar`                                                               |
| Grim Halo                         | `45579`   | 5.0s      | Omitted because its circle telegraph is self-explanatory after 7.4                                                        |
| Hellssend                         | `45580`   | 3.0s      | Omitted as a phase damage-up cue that does not change the immediate response                                              |
| Corrupted Crystals                | `45581`   | No cast   | Lead card keys on the visible tether and invulnerability; no `castBar`                                                    |
| Desolation                        | `45582`   | 3.0s      | Present; the exact cast and crosshair are useful warnings for the baited line                                             |
| Aetherial Surge                   | `45583`   | 3.0s      | Omitted as a standard circle telegraph around a crystal                                                                   |

No card infers a visible cast from an action ID. The trash pull and vulnerability cards use route
and status cues; the Batraal lead uses an instant action plus a visible tether. All reaction-relevant
positive-time casts that remain in the artifact receive exact `castBar` metadata.

## Trash and crowd-control audit

- The opening pull is the only route-level wipe risk that cleared the current-evidence bar. The
  danger is the combination of a roughly six-pack path, loss of Crystal Veil, low-level healer kits,
  and a dispellable physical vulnerability status.
- The guide splits pull pacing from the healer's debuff response. The tank command remains
  conditional because current practitioners report both successful and fatal full pulls depending
  on group readiness.
- The post-second-boss room must be cleared to open the remaining field, but this is ordinary
  progression rather than a reaction card.
- No current source verifies a high-value interrupt, stun, Sleep, or Repose target after the 7.4
  changes. No crowd-control advice is published speculatively.
- Current field notes report that enemies after the second boss were moved away from the explosive
  crystals. Legacy line-of-sight and crystal-explosion routes are not promoted without a live check.

## Editorial decisions

- Void Matter is the All-seeing Eye lead because it is the fight's only nontrivial movement
  sequence. The current action block and practitioner accounts confirm that the old gazes are gone.
- Firewater leads Taulurd. “Ignore the ledge adds” is supporting anti-trap detail rather than the
  command. Boulderdash has no cast and is included only as healer anticipation.
- The tethered Corrupted Crystal leads Batraal because ignoring it stalls all damage. Desolation is
  support because it remains dangerous during the target swap and asks the marked player to act
  differently.
- Standard cones, raidwides, and post-7.4 Grim Halo are omitted.
- No arena visual is published. Text is enough for the selected reactions, and the research did not
  verify north, entry, and a stable coordinate frame for all three arenas.
- All cards are `ai-synthesized`; the generated artifact remains `unreviewed`.

## Sources

- [Eorzea Database: Dzemael Darkhold](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/4a36cbca533/)
- [Patch 7.4 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068/)
- [Dzemael Darkhold — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/Dzemael_Darkhold)
- [Legacy Dungeon Changes — 7.4 Edition](https://www.reddit.com/r/ffxivdiscussion/comments/1pnzu1y/legacy_dungeon_changes_74_edition/)
- [Current Dzemael Darkhold pull discussion](https://www.reddit.com/r/TalesFromDF/comments/1r7b6dn/im_sorry_that_i_cant_split_packs/)
- [Dzemael Darkhold (Normal) — FFXIV Pocket Guide](https://ffxivguide.akurosia.org/arr/dzemael-darkhold.html)
- [FFXIV English game sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [AutoDuty territory 1330 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281330%29%20Dzemael%20Darkhold.json)
- [FFXIV Simplified — Dzemael Darkhold (Patch 7.4 Updated)](https://www.youtube.com/watch?v=1-bMCp0TOqU)
  was identified as a current practitioner run, but YouTube did not expose a transcript in this
  environment. It was not used for fine-grained cast, sequence, or geometry claims.

## Independent critique

A read-only Grok 4.5 pass agreed with the sparse boss priorities and the rejection of stale BossMod
data. It prompted three changes incorporated here: split pull pacing from the debuff response, lead
Taulurd with Firewater rather than “ignore adds,” and keep instant Boulderdash in healer support
rather than treating it as a cast cue. Grok was used only as editorial critique, not evidence.

## Still to check in the game

- Confirm CFC 13, territory 1330, the 90-minute timer, and all three `BNpcName` values through the
  Agent Bridge.
- Confirm the rendered four-objective list and its zero-based mapping, especially the non-boss
  objective at index 2.
- Confirm targeting each boss advances exactly once and earlier targets cannot replay transitions.
- Confirm the English client displays `Void Matter`, `Firewater`, and `Desolation` exactly as
  authored and that each is visible on the enemy list/target cast surface used by players.
- Identify the exact trash action and actor applying Physical Vulnerability Up before naming either
  in the guide. Confirm Esuna removal live.
- Confirm Boulderdash has no visible cast and determine whether its damage merits a standalone
  healer support card after player review.
