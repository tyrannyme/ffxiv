# Halatali

Research date: 2026-08-09. Scope: the current normal level 20 dungeon after its Patch 7.1 boss
rework, not Halatali (Hard).

## Stable identity

| Field                    | Verified value                                  | Evidence                                         |
| ------------------------ | ----------------------------------------------- | ------------------------------------------------ |
| Content Finder Condition | `7`                                             | Current English `ContentFinderCondition` row     |
| Duty name                | `Halatali`                                      | CFC row and Lodestone                            |
| Territory                | `1245`                                          | CFC `TerritoryType` relationship                 |
| Banner                   | `112004`                                        | CFC `Image` relationship                         |
| Content                  | Normal dungeon, level 20, no minimum item level | CFC row (`ContentType` 2, `ItemLevelRequired` 0) |
| Expansion                | A Realm Reborn                                  | Territory/CFC game data                          |

Verified `BNpcName` target identities:

| Encounter          | BNpcName row | English singular     |
| ------------------ | ------------ | -------------------- |
| Firemane           | `1194`       | `Firemane`           |
| Thunderclap Guivre | `1196`       | `thunderclap guivre` |
| Tangata            | `1197`       | `Tangata`            |

These are `BNpcName` rows from the current English sheet, not BNpcBase IDs or model/object
identities. AutoDuty's current territory-1245 route independently confirms the three encounter names
and their order.

Tracking uses `sequence`. The current Duty Information objectives are:

1. Clear the Hall of the Cesti.
2. Activate the chain winch (five times).
3. Clear the Hall of the Secutores.
4. Defeat Tangata.

This maps Firemane to `objectiveIndex: 0`, Thunderclap Guivre to `objectiveIndex: 2`, and Tangata to
`objectiveIndex: 3`. The objective list is source-verified but has not yet been observed through the
live Agent Bridge.

## Current-version boundary

The official Patch 7.1 notes say that all three Halatali boss battles were adjusted when Duty Support
was added. Current practitioner sources agree on the replacement scripts. Legacy advice about
Firemane's Damantus/Noxius waves and Thunderclap Guivre's Lightning Sprite invulnerability phases is
therefore excluded. Practitioner discussion reports no trash or layout change in 7.1; the Gas Bomb
and chain-winch advice is additionally present on the current wiki and current Crystal Universe
guide.

## Evidence matrix

| Claim                                                                        | Player-visible tell                                        | Player action                                              | Consequence                                          | Evidence                                                    | Confidence |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------- | ---------- |
| Gas Bombs Self-destruct in a wide circle and a chain winch may spawn one     | Bomb swells in a large orange circle; `Self-destruct` cast | Leave the circle; do not chase a winch bomb                | The explosion is the one notable lethal trash hazard | Current wiki, Crystal Universe, FF14 Beginner trash section | High       |
| Fireflow resolves two sets of four cones                                     | Two four-cone sets around Firemane                         | Wait outside the first, then cross into it                 | Remaining still is hit by the second set             | Current wiki, Crystal Universe, Poppoco, Action sheet       | High       |
| Hydroelectric Shock electrifies the entire pool                              | Water crackles and glows purple during the cast            | Move onto any dry dirt slope                               | Staying in water takes the discharge                 | Current wiki, Crystal Universe, Poppoco, Action sheet       | High       |
| Burning Ward makes Tangata invulnerable and sends wisps from two lit torches | Boss gains ward; torches ignite; wisps approach            | Kill wisps before they reach Tangata                       | A reaching wisp explodes across the party            | Current wiki, Crystal Universe, Poppoco, Action sheet       | High       |
| Plain Pound is center circle, then two expanding donut rings                 | Three staged floor telegraphs                              | Wait outside the circle, then move into its cleared center | Staying out is caught by a later donut               | Current wiki, Crystal Universe, Poppoco, Action sheet       | High       |

## Cast-bar audit

The current English `Action` sheet verifies these IDs and positive cast times:

| Included card       | Action IDs | Cast time | Cast-bar treatment                                                                                                                               |
| ------------------- | ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Fireflow            | `40587`    | 6.0s      | `Fireflow` is the named, practitioner-confirmed cue; related `40588` and `40589` actions are not presented as player-visible casts               |
| Hydroelectric Shock | `40593`    | 9.0s      | Exact cast name is the useful warning to leave the water                                                                                         |
| Burning Ward        | `40596`    | 5.0s      | Exact cast name warns that the add/ward phase is starting                                                                                        |
| Plain Pound         | `40599`    | 5.0s      | Only `Plain Pound` is presented; related `Tremblor` (`40600`) and `Earthquake` (`40601`) actions are not established as useful visible cast bars |

`Self-destruct` receives cast-bar treatment because the trash guide explicitly describes finishing
the Gas Bomb or leaving before its cast completes, while the current wiki identifies the ability by
that exact English name. No action ID is attached: the Action sheet has many actions named
`Self-destruct`, and no current encounter-specific source safely selects one for Halatali's Gas Bomb.

Fire II, Burning Bolt, Electrify, Levinfang, Straight Punch, and Firewater all have real casts in the
current action block (`40592`, `40590`, `40595`, `40594`, `40602`, and the reused Firewater action),
but they are omitted because their standard telegraphs/markers are self-explanatory and do not merit
scarce reaction-surface space.

## Trash and crowd-control audit

- Gas Bomb Self-destruct is the only trash hazard that cleared the consequence and evidence bar. A
  patrol can join the opening packs, and a chain winch may spawn a bomb that soon explodes by itself.
- No current source identifies a purple/pulsing interruptible cast in Halatali. The guide therefore
  makes no Interject or Head Graze claim.
- Historical/community advice suggests some bombs or the old Thunderclap Guivre could be stunned,
  but no current Patch 7.1 Halatali evidence verified a dependable stun window. The modern
  Hydroelectric Shock script also replaced the old add phase. No stun instruction is published.
- No current source verifies a worthwhile Sleep/Repose target or lethal multi-enemy cast. Sleep is
  not recommended speculatively, especially because party damage immediately wakes the target.
- The safe universal Gas Bomb response is movement. A live run can later test stun and sleep
  susceptibility without weakening the published instruction.

## Editorial decisions

- Each boss has one lead card. Fireflow, Hydroelectric Shock, and Burning Ward are the least
  intuitive, highest-value reactions in their fights.
- Plain Pound remains Tangata support because the out-then-in sequence can catch a new player, while
  failing Burning Ward produces unavoidable party damage and has higher priority.
- Standard targeted circles and telegraphed tankbusters are omitted.
- The optional Pit Peiste is omitted from encounter tracking because it is not a Duty Information
  objective and most groups bypass its chest area.
- No arena visual is published. Text is sufficient, and the research did not verify north, entry
  edge, or a stable coordinate frame for every arena.
- All cards are `ai-synthesized`; the generated artifact remains `unreviewed`.

## Sources

- [Eorzea Database: Halatali](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/98319325b98/)
- [Patch 7.1 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/4ae80e9471306053afa281e8704dd0ed13ce530a/)
- [Halatali — Final Fantasy XIV Online Wiki, oldid 1487918](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Halatali&oldid=1487918)
- [FFXIV: Dungeon Guide — Halatali — Crystal Universe](https://crystaluniverse.de/guides/final-fantasy/ffxiv-dungeon-guide-halatali/)
- [FF14 7.1: Halatali update information — Poppoco](https://poppoco.com/ff14-7-1-halatali-9079/)
- [Halatali strategy guide — FF14 Beginner](https://ff14beginnersite.com/dungeons-halatali/) (trash only; its boss material predates 7.1)
- [FFXIV English game sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [AutoDuty territory 1245 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281245%29%20Halatali.json)
- [Legacy Dungeon Changes — 7.1 Edition](https://www.reddit.com/r/ffxivdiscussion/comments/1gph8a3/)

## Still to check in the game

- Confirm CFC 7, territory 1245, the 90-minute timer, and all three `BNpcName` values through the
  bridge.
- Confirm the rendered four-objective list and its zero-based mapping.
- Confirm targeting each boss advances exactly once and earlier targets cannot replay transitions.
- Confirm the English client displays `Fireflow`, `Hydroelectric Shock`, `Burning Ward`, `Plain
Pound`, and `Self-destruct` exactly as authored.
- Test whether Gas Bomb Self-destruct can be stunned, whether any trash cast has an interruptible
  flashing bar, and whether any meaningful trash target accepts Sleep/Repose. Do not add CC advice
  until observed.
