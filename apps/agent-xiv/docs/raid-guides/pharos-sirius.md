# Pharos Sirius

Research date: 2026-08-09. This is a current-version, generated/unreviewed guide for the
original level-50 dungeon, not Pharos Sirius (Hard).

## Stable identity

Current XIVAPI game version `c3f948214b90e498` verifies the assignment:

| Field                     | Value            | Evidence                                     |
| ------------------------- | ---------------- | -------------------------------------------- |
| Content Finder Condition  | `17` (`cfc:17`)  | Current English `ContentFinderCondition[17]` |
| English name              | Pharos Sirius    | CFC row and current Lodestone duty page      |
| Territory                 | `160`            | `ContentFinderCondition[17].TerritoryType`   |
| Content type / difficulty | Dungeon / normal | CFC content type; no hard-mode suffix        |
| Required level            | 50               | CFC and Lodestone                            |
| Minimum item level        | 48               | CFC and Lodestone                            |
| Banner image              | `112027`         | Exact CFC row's `Image`                      |

Verified target identities are current `BNpcName` rows, not BossMod OIDs or `BNpcBase` rows:

| Encounter             | BNpcName row | Current English singular |
| --------------------- | -----------: | ------------------------ |
| Symond the Unsinkable |       `2259` | Symond the Unsinkable    |
| Zu                    |       `2261` | zu                       |
| Tyrant                |       `2264` | Tyrant                   |
| Siren                 |       `2265` | siren                    |

The local AutoDuty route for territory 160 independently confirms the encounter order. Tracking is
therefore `sequence`. Current wiki and Gamer Escape pages expose five Duty Information rows, but
their text does not prove which of the four non-name objectives completes on each boss kill. The
guide deliberately omits `objectiveIndex` until the live bridge observes that mapping.

## Current-version boundary

No current source or official patch search found a recent Pharos Sirius rework. The strongest
survival checks are the current game sheets, the Pocket Guide page updated 2026-06-02, a 2026 Duty
Finder account that reports wipes to both Banish III and egg mismanagement, and current community
wiki pages. Older practitioner explanations are used only where these current sources retain the
same enemy, action, status, or failure mode.

BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` has no Pharos Sirius module. It was not
used to invent action-to-actor bindings or tracking IDs.

## Evidence matrix

| Candidate                         | Recognizable tell                                           | Reaction                                                             | Consequence                                                   | Evidence                                                                                   | Confidence / decision                               |
| --------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| Corrupted Sprite — Banish III     | Long visible cast on a Sprite                               | Stun or interrupt; focus it otherwise                                | Heavy party-wide damage can wipe a synced pull                | Current Duty Finder report, 2022 practitioner forum, Pocket Guide, current Action row 1664 | High corroborated; trash lead                       |
| Bhoot — Paralyze III              | Five-second cast                                            | Interrupt if possible; healer can cleanse afterward                  | Party paralysis disrupts healing and mitigation               | Pocket Guide, older practitioner account, Action row 1662                                  | Medium; omitted pending live interruptability check |
| Zombie Barber                     | Distinct zombie healer in early packs                       | Focus it                                                             | Heals other zombies and prolongs the pull                     | Lodestone practitioner guide and historical accounts only                                  | Medium; omitted from sparse surface                 |
| Falling debris / explosive aether | Environmental damage during traversal and valve interaction | Avoid marked danger and interact from the side                       | Damage and vulnerability pressure                             | 2022 practitioner discussion; local AutoDuty route note                                    | Low current cue confidence; omitted                 |
| Symond — Corrupted Crystal        | Debuff reaches three stacks                                 | Move away from the party                                             | Explosion damages nearby players and applies Vulnerability Up | Current wiki, Gamer Escape, FFXIV Info, Pocket Guide status data                           | High corroborated; boss lead                        |
| Symond — Crystalline Shot         | One or two expanding crystal puddles                        | Leave puddles and spread between safe pockets                        | Touching puddles adds Corrupted Crystal stacks                | Same practitioner sources; Action row 1501                                                 | High verified; support                              |
| Zu — eggs threaten to hatch       | System warning, purple-glowing eggs, and `Hatch` cast       | Break at most one glowing egg, preferably spotted; or let them hatch | Multiple destroyed eggs enrage Zu and cause deadly body slams | Current wiki, Gamer Escape, FFXIV Info, 2026 Duty Finder account, Action row 1545          | High verified; boss lead                            |
| Zu — indiscriminate AoE           | Eggs remain targetable around arena edge                    | Avoid wide attacks that clip eggs                                    | Several eggs may die at once                                  | Current wiki specifically warns Dancer; current roulette account corroborates              | High; detail on lead                                |
| Tyrant — Bombination              | Three-second point-blank cast                               | Leave circle; cleave adds with boss                                  | Avoidable damage/Slow while numerous Sailors attack           | Current wiki, Gamer Escape, FFXIV Info, Action row 1674                                    | High verified; sparse lead                          |
| Siren — Siren Song                | Debuff appears on one player                                | Heal target completely before expiry                                 | Target becomes Confused and attacks allies                    | Four practitioner/reference sources plus current status data                               | High verified; final-boss lead                      |
| Siren — Storm Sergeants           | Slow crawling add fixates a player                          | Kill before contact                                                  | Death Throes prevents actions and movement until add dies     | Current wiki, Gamer Escape, FFXIV Info, Pocket Guide                                       | High corroborated; support                          |
| Siren — Lunatic Voice             | Four-second party-wide cast below half health               | Interrupt; Esuna Reduced Immunity if it resolves                     | Healing reduction complicates Siren Song recovery             | Current wiki, two practitioner guides, Action row 1485                                     | High verified; support                              |
| Siren reappearance                | Boss returns at center or edge after vanishing              | Center: stay inside donut; edge: leave middle lane                   | Charm/Siren Song from Cadenza or charge damage from Lunge     | Current wiki, Gamer Escape, FFXIV Info, Action rows 1487/1484                              | High verified; reference                            |

## Conflicts and editorial choices

- Egg guides disagree over whether the safest default is to kill exactly one glowing egg or to kill
  none and clean up both chicks. Both avoid the actual failure: destroying multiple eggs during one
  hatch set. The command therefore caps egg kills at one and the detail presents either safe branch.
- Sources call Siren's mind-control setup `Deathly Verse`, `Siren Song`, `Siren's Song`, or `Charm`.
  The current Action row is `Deathly Verse`; the applied status is `Siren Song`. The lead keys on the
  status because that is the healer's useful reaction cue.
- Older references quote 12 seconds for Siren Song while current observed status data reports up to
  18 seconds. The guide avoids a numeric timer and says to finish the heal before expiry.
- FFXIV Info says Lunatic Voice can be stunned, while the current wiki and current encounter archive
  say it can be interrupted. The guide uses the more specific current `Interject` / `Head Graze`
  language and leaves stun as an unresolved live check.
- Symond's Giga Slash, Zu's ordinary damage, and Tyrant's Aero Blast are real casts but add little
  reaction value beside the selected cards. They remain absent rather than padding the guide.
- No arena visual was authored. The selected reactions are faster as text, and no current video or
  screenshot orientation pass established every arena frame and lane.

## Strict visible-cast audit

Current `Cast100ms` values come from English XIVAPI Action data, game version
`c3f948214b90e498`.

| Mechanic / action                 |       Action ID | `Cast100ms` | Guide treatment                                                                       |
| --------------------------------- | --------------: | ----------: | ------------------------------------------------------------------------------------- |
| Corrupted Sprite — Banish III     |          `1664` |        `50` | Useful five-second CC cue; `castBar` included                                         |
| Bhoot — Paralyze III              |          `1662` |        `50` | Real cast; card omitted pending current CC confirmation                               |
| Symond — Corrupting Shot          |          `1498` |        `22` | Real cast but not selected; stack status is the lead cue                              |
| Symond — Crystalline Shot         |          `1501` |        `25` | Useful puddle warning; `castBar` included                                             |
| Symond — Giga Slash               |          `1502` |        `40` | Real cast; low-priority mechanic omitted                                              |
| Zu Egg — Brood Rage               |          `1544` |         `0` | Instant; no cast-bar treatment                                                        |
| Zu Egg — Hatch                    |          `1545` |       `150` | Useful egg-control cue; `castBar` included                                            |
| Zu — Flying Frenzy                |          `1489` |         `0` | Instant punishment; explained as consequence only                                     |
| Zu — Breath Wing                  |          `1491` |        `25` | Real cast but no meaningful positional reaction; omitted                              |
| Zu — Climb / Alight               | `1493` / `1495` |   `0` / `0` | Instant phase actions; omitted                                                        |
| Zu — Sonic Storm                  |          `1494` |        `12` | Real ground AoE but secondary; omitted                                                |
| Zu — Predatory Swoop / Sonic Boom | `1547` / `1497` |   `0` / `0` | Instant; omitted                                                                      |
| Tyrant — Aero Blast               |          `1672` |        `30` | Real cast but no special reaction; omitted                                            |
| Tyrant — Whipcrack                |          `1673` |         `0` | Instant; omitted                                                                      |
| Tyrant — Bombination              |          `1674` |        `30` | Useful point-blank escape cue; `castBar` included                                     |
| Siren — Deathly Verse             |          `1483` |        `10` | Real one-second cast; lead keys on the resulting Siren Song status, so it stays plain |
| Siren — Song of Torment           |          `1486` |        `15` | Real cast; secondary dispellable bleed omitted                                        |
| Siren — Lunatic Voice             |          `1485` |        `40` | Useful interrupt cue; `castBar` included                                              |
| Siren — Deathly Cadenza           |          `1487` |        `30` | Useful center-reappearance cue; primary `castBar` name                                |
| Siren — Feral Lunge               |          `1484` |        `30` | Useful alternate edge-reappearance cue; alternate cast name                           |
| Siren — Zombify                   |          `1675` |         `0` | Instant status resolution; omitted                                                    |

## Sources

- [Eorzea Database: Pharos Sirius](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a8dd3748467/)
  — official current duty identity, requirements, and presence.
- [XIVAPI ContentFinderCondition 17](https://v2.xivapi.com/api/sheet/ContentFinderCondition/17?fields=Name%2CImage%2CClassJobLevelRequired%2CItemLevelRequired%2CContentType.Name%2CTerritoryType.Name&language=en)
  — exact current CFC, territory, level, item level, and banner; game version
  `c3f948214b90e498`.
- [XIVAPI boss BNpcName rows](https://v2.xivapi.com/api/sheet/BNpcName?rows=2259%2C2261%2C2264%2C2265&fields=Singular&language=en)
  — stable live target identities.
- [XIVAPI reaction-cue Action rows](https://v2.xivapi.com/api/sheet/Action?rows=1483%2C1484%2C1485%2C1486%2C1487%2C1489%2C1491%2C1493%2C1494%2C1495%2C1497%2C1498%2C1501%2C1502%2C1544%2C1545%2C1547%2C1662%2C1664%2C1672%2C1673%2C1674%2C1675&fields=Name%2CCast100ms%2CCastType%2CEffectRange%2CRange%2COmen&language=en)
  — exact English names, action IDs, cast times, and basic shapes.
- [Pharos Sirius — ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/Pharos_Sirius)
  — current objectives and detailed boss actions.
- [Pharos Sirius — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Pharos_Sirius) — independent
  practitioner/reference account of egg limits, Siren Song, adds, and reappearance patterns.
- [Pharos Sirius Dungeon Guide — FFXIV Info](https://www.ffxivinfo.com/dungeons/pharos-sirius) —
  independent detailed walkthrough for all four bosses.
- [Pharos Sirius (Normal) action reference](https://ffxivguide.akurosia.org/arr/pharos-sirius.html)
  — action/status bindings and current page update timestamp of 2026-06-02.
- [Pharos Sirius Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/dungeons/a-realm-reborn/pharos-sirius/)
  — current encounter archive corroborating Siren interrupts and debuffs.
- [Square Enix forum: Appreciation Topic — Pharos Sirius](https://forum.square-enix.com/ffxiv/threads/471123)
  — practitioner account of Banish III CC, dangerous minimum-item-level pulls, and trash hazards.
- [2026 Duty Finder report](https://www.reddit.com/r/TalesFromDF/comments/1q2zfzb/tank_tells_me_to_shut_the_fuck_up_after_i_explain/)
  — current observation of a Banish III wipe and Zu egg failure in roulette.
- Local read-only AutoDuty route
  `.repos/AutoDuty/AutoDuty/Paths/(160) Pharos Sirius.json` — territory-specific boss sequence and
  Aether Valve route note. It is navigation evidence, not BNpcName or mechanic identity evidence.

## Still to check in the game

- Confirm CFC 17 enters territory 160 through the live bridge and hard-targeting `BNpcName` rows
  `2259`, `2261`, `2264`, and `2265` advances each boss exactly once.
- Record the five rendered Duty Information rows during a live run and map each boss to its verified
  zero-based `objectiveIndex` before adding objective tracking.
- Confirm current-client capitalization for lower-case sheet singulars `zu` and `siren`; defensive
  English fallback names intentionally use normal title case.
- Verify that Corrupted Sprite Banish III is both stun-susceptible and interruptible in the current
  duty, and whether Bhoot Paralyze III shares either crowd-control response.
- Confirm whether Lunatic Voice currently flashes as interruptible, remains stunnable, or supports
  both control types.
- Observe whether healing a Siren Song target to full removes the status immediately or only checks
  HP at expiry; the guide's command is safe under either behavior.
- No live game, UI, or current video orientation pass was available during authoring.
