# The Weeping City of Mhach

Research date: 2026-08-09

Artifact: `lib/raid-mode/guides/the-weeping-city-of-mhach.ts`

Scope: current English normal alliance raid, CFC `168`; no Savage/Ultimate or Proto Ozma material.

## Stable identity and tracking

| Field                               | Value                     | Evidence                                                |
| ----------------------------------- | ------------------------- | ------------------------------------------------------- |
| Content Finder Condition            | `168`                     | Local `ContentFinderCondition` row and authoring packet |
| Exact English name                  | The Weeping City of Mhach | CFC row and Lodestone duty page                         |
| Territory                           | `556`                     | CFC `TerritoryType`                                     |
| Content type / difficulty           | alliance-raid / normal    | CFC data                                                |
| Required level / minimum item level | `60` / `205`              | CFC row and Lodestone                                   |
| Banner image                        | `112162`                  | CFC `Image`                                             |
| Tracking                            | `sequence`                | Four bosses, in published Duty Information order        |

Verified current `BNpcName` identities, rather than OIDs or BNpcBase IDs:

| Encounter   | BNpcName row | Objective index | Trigger          |
| ----------- | -----------: | --------------: | ---------------- |
| Arachne Eve |       `4871` |             `1` | target name + ID |
| Forgall     |       `4878` |             `3` | target name + ID |
| Ozma        |       `4896` |             `5` | target name + ID |
| Calofisteri |       `4897` |             `6` | target name + ID |

The current Duty Information list adds three non-boss clears at indexes `0`, `2`, and `4`; the
boss indexes above follow the published list exactly. Headstone is included as an untracked note
between Forgall and Ozma because its Flaring Epigraph is a raid-wipe interaction. Its actor identity
was not established, so no fabricated trigger was emitted.

## Current-version evidence and editorial choices

The current ConsoleGamesWiki page was published two weeks before research and Raven's concise guide
was crawled today. They independently agree on the player actions retained below. Lodestone confirms
current normal-duty identity; local game sheets confirm stable target IDs. Old release-era commentary
was used only as a community check for mechanics that remain common deaths, not to override current
sources.

| Encounter / claim           | Visible cue                                   | Command                                                   | Consequence                                            | Sources                                     | Decision  |
| --------------------------- | --------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------- | --------- |
| Arachne Eve: Widow's Kiss   | Burrow and center pull; pre-placed outer webs | Stand on an outer sticky web                              | Center pull kills unanchored players                   | ConsoleGamesWiki, Raven's, Gamer Escape     | Lead      |
| Forgall: Mega Death         | Necropurge puddles then Mega Death            | Take exactly one green puddle                             | No zombification is instant death                      | ConsoleGamesWiki, Raven's, community report | Lead      |
| Forgall adds                | Succubus casts Beguiling Mist                 | Kill Succubus first; stun cast                            | Seduced players walk to death                          | ConsoleGamesWiki, Raven's                   | Support   |
| Headstone: Flaring Epigraph | Lit circles, then central shield              | Occupy circles, enter shield                              | Unshielded blast kills                                 | ConsoleGamesWiki, Raven's                   | Lead note |
| Ozma: Black Hole            | Alliance platforms and circles                | Keep a player on each circle; kill Echo                   | Empty circle deadlocks other alliances; Doomsday wipes | ConsoleGamesWiki, Raven's                   | Lead      |
| Ozma: Pyramid / Cube        | Form change and die countdown                 | Ring for Pyramid; stop at countdown; stack close for Cube | Lethal action resolution / cleaving lasers             | ConsoleGamesWiki, Raven's, community report | Support   |
| Calofisteri: Entanglement   | Extension traps players                       | Kill tentacle before Garrote                              | Trapped players die                                    | ConsoleGamesWiki, Raven's                   | Lead      |
| Calofisteri: Bijous         | Jewel message and add spawn                   | Kill small Bijous first                                   | Energize strengthens Dancing Mad                       | ConsoleGamesWiki, Raven's                   | Support   |

Obvious telegraphs, ordinary raidwides, and low-consequence trash were omitted. No arena visual was
authored: the Ozma route and orientations are alliance-relative and the player-entry / coordinate
frame was not verified from current video. No action IDs were emitted because the packet establishes
no actor-to-action mappings.

## Strict cast-bar audit

| Card             | Exact cast         | Why it is a cast-bar cue                                                                  | Evidence                  | Action ID policy                                           |
| ---------------- | ------------------ | ----------------------------------------------------------------------------------------- | ------------------------- | ---------------------------------------------------------- |
| Widow's Kiss     | `the Widow's Kiss` | Current wiki labels it a cast and the player must use a prepared web when the pull begins | ConsoleGamesWiki, Raven's | No actor mapping; no ID emitted                            |
| Mega Death       | `Mega Death`       | The cast marks the otherwise counterintuitive requirement to take one puddle              | ConsoleGamesWiki, Raven's | Local sheet has several same-name rows; no mapping emitted |
| Beguiling Mist   | `Beguiling Mist`   | It is the stunnable Succubus failure cast                                                 | ConsoleGamesWiki, Raven's | No actor mapping emitted                                   |
| Flaring Epigraph | `Flaring Epigraph` | It starts the required circle-to-shield sequence                                          | ConsoleGamesWiki, Raven's | No actor mapping emitted                                   |
| Energize         | `Energize`         | Small Bijous resolving it is the add-priority deadline                                    | ConsoleGamesWiki, Raven's | No actor mapping emitted                                   |

Ozma form, Black Hole platform assignment, and Cube lasers deliberately have no `castBar`: current
evidence says many Ozma form actions have no cast bar, and their usable cues are transformation or
arena state. Entanglement is likewise an add-state cue; Garrote is the failure consequence, not the
reaction cue.

## Sources

- [Eorzea Database: The Weeping City of Mhach](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b0a1515fd3d?order=2) — current duty identity, requirements, and alliance composition.
- Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC identity, banner, territory, exact target names, and the conservative action-ID audit.
- [The Weeping City of Mhach](https://ffxiv.consolegameswiki.com/wiki/Weeping_City_of_Mhach) — current objective ordering and detailed mechanic / cast descriptions.
- [Raven's Reminders: Weeping City of Mhach](https://ravensreminders.com/tldrguide/weeping-city-of-mhach-the/) — independent reaction-first corroboration.
- [Gamer Escape: The Weeping City of Mhach](https://ffxiv.gamerescape.com/wiki/The_Weeping_City_of_Mhach) — independent Arachne Eve web corroboration.
- [Community Mega Death discussion](https://www.reddit.com/r/ffxiv/comments/13lrvlt/mechanics_in_this_game_that_someone_always_messes/) and [Ozma duty-finder report](https://www.reddit.com/r/TalesFromDF/comments/jvkcwf/wiping_city_woes/) — retained only as common-failure corroboration.

## Still to check in the game

- Verify a live Agent Bridge run reports CFC `168`, territory `556`, and target `BNpcName` IDs
  `4871`, `4878`, `4896`, and `4897`; confirm each section advances once and never replays on retarget.
- Verify the live Duty Information order and indexes `1`, `3`, `5`, and `6`, including behavior when
  the three preceding trash objectives finish before the boss target is selected.
- Capture actor-specific action mappings before adding IDs for any published cast bar, especially
  Mega Death, Flaring Epigraph, and Beguiling Mist.
- Confirm Headstone's exact target identity if navigation must select it, plus the Flaring Epigraph
  platform/shield timing in a synced run.
- Verify all Ozma form actions against current live behavior, including whether reduced modern damage
  changes only severity rather than the platform-circle deadlock or Doomsday wipe conditions.
