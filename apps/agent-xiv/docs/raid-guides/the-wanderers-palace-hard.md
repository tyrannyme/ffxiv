# The Wanderer's Palace (Hard)

Research date: 2026-08-09. Generated, unreviewed guide for CFC 30 only; this is not the
level-50 normal Wanderer's Palace.

## Stable identity and tracking

| Field                    | Value                        | Evidence                                           |
| ------------------------ | ---------------------------- | -------------------------------------------------- |
| Content Finder Condition | `30` (`cfc:30`)              | Local `ContentFinderCondition` row and duty packet |
| English name             | The Wanderer's Palace (Hard) | Exact CFC row                                      |
| Territory                | `188`                        | Exact CFC row and duty packet                      |
| Type / difficulty        | Dungeon / hard               | Duty packet                                        |
| Required level / iLvl    | `50` / `90`                  | Exact CFC row; current ConsoleGamesWiki            |
| Banner                   | `112078`                     | Exact CFC row                                      |

Tracking is `sequence`, with no `objectiveIndex` values. The verified boss target identities are
Frumious Koheel Ja (`BNpcName` `3091`), Slithy Zolool Ja (`3093`), and Manxome Molaa Ja Ja
(`3095`). The current route and ConsoleGamesWiki objectives agree on that order, but no live bridge
observation establishes the exact Duty Information rows.

## Prioritized claims

| Encounter           | Tell                          | Reaction                                              | Consequence                                                         | Evidence / confidence                                          |
| ------------------- | ----------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------- |
| Frumious Koheel Ja  | Targetable Sacred Spear lands | Kill it immediately                                   | Living spears stack party-wide burn pressure                        | ConsoleGamesWiki, FFXIV Info, GameSkinny; high                 |
| Slithy Zolool Ja    | Colored totems appear         | Identify effects; avoid stacking fire resistance down | Totem colors randomize per instance; debuff stacks make fire lethal | ConsoleGamesWiki, FFXIV Info, Eorzean Tavern; high             |
| Manxome Molaa Ja Ja | `Soul Douse` begins           | Face away; heal Doom to full if applied               | Doom kills at expiry                                                | ConsoleGamesWiki, FFXIV Info, Eorzean Tavern; high             |
| Manxome Molaa Ja Ja | Sacred Idol tethers to boss   | Kill it immediately                                   | The tether preserves the boss's empowerment                         | ConsoleGamesWiki, FFXIV Info, Eorzean Tavern, GameSkinny; high |

The final-boss card also distinguishes ordinary Sacred Standards: move the boss out of their circles
rather than spending damage on them. The sourced Rotting Gas / Rotting Lung positioning advice is
kept out of this deliberately sparse pass because its exact current naming and visual sequence were
not independently verified.

## Cast audit

Local current Action data verifies the exact English names and `Cast100ms` values below. Timed casts
alone do not establish UI presentation.

| Action             |     ID | Cast100ms | Decision                                                                              |
| ------------------ | -----: | --------: | ------------------------------------------------------------------------------------- |
| Blazing Angon      | `3213` |      `24` | Omitted: the targetable Sacred Spear is the clearer reaction cue.                     |
| Sacred Standard    | `3220` |      `24` | Omitted: totem appearance is the useful cue.                                          |
| Standard Retrieval | `3221` |      `24` | Omitted: no single reaction exceeded the sparse threshold.                            |
| Toad               | `3219` |      `24` | Omitted: no current source confirms a useful cast-bar reaction beyond totem handling. |
| Rot Gas            | `3228` |      `24` | Omitted pending a current visual/name confirmation.                                   |
| Tyrannic Blare     | `3229` |      `24` | Omitted pending a current visual/name confirmation.                                   |
| Soul Douse         | `3230` |      `24` | Included: current sources explicitly describe reacting as the boss starts casting.    |

## Conflicts and boundaries

- Source wording differs on Frumious's spear ability (`Fire Angon` versus `Blazing Angon`); the
  published card names the visible target instead and carries no cast bar.
- Totem colors are explicitly randomized per instance, so no color mapping is published.
- GameSkinny is legacy (2015) and is corroboration only; current wiki/article sources determine the
  published advice.
- No arena visual: no orientation, coordinate frame, or geometry verification was performed.
- No trash, interrupt, stun, or sleep card: focused sources did not establish a high-consequence,
  current, player-visible trash cue.

## Sources

- [The Wanderer's Palace (Hard) — ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/The_Wanderer%27s_Palace_%28Hard%29)
  — current duty objectives and primary mechanic cross-check.
- [The Wanderer's Palace (Hard) Dungeon — FFXIV Info](https://www.ffxivinfo.com/dungeons/the-wanderers-palace-hard)
  — boss mechanics, totem effects, Doom removal, and add priority.
- [Wanderer's Palace (Hard) Guide — Eorzean Tavern](https://eorzeantavern.com/the-wanderers-palace-hard/)
  — current independent mechanic cross-check.
- [FFXIV: The Wanderer's Palace (Hard) Dungeon Guide — GameSkinny](https://www.gameskinny.com/tips/ffxiv-the-wanderers-palace-hard-dungeon-guide/)
  — legacy corroboration for named actions and idol behavior.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, territory,
  BNpcName, and Action identity/cast data.
- Local AutoDuty route revision `b0547001a582587ded977d08cb4c54fce7d42df7` — boss order only.

## Still to check in the game

- Confirm the three `BNpcName` targets enter their sections exactly once and map direct Duty
  Information objective rows before adding `objectiveIndex` values.
- Confirm `Soul Douse` has the exact current English cast-bar presentation and that facing away
  prevents its Doom in the live client.
- Verify the actual current Rotting Gas / Rotting Lung visual sequence and Tyrannic Blare telegraph
  before adding either as a reaction card.
