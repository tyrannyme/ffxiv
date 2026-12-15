# The Pool of Tribute

Retrieved 2026-08-09. This note is scoped to the level 63 story trial, CFC 243,
not The Pool of Tribute (Extreme).

## Identity and tracking

- Authoring packet and current game sheets identify CFC 243 as **The Pool of Tribute**: normal
  trial, level 63, territory 674, banner 112242. The required item level is absent from the CFC row.
- The verified live-target identity is Susano, `BNpcName` 6221. This is one encounter, so tracking
  is `single-boss`; its sword intermission is not a second encounter. No Duty Information objective
  index is asserted.
- Local Action rows verify `the Sealed Gate` 8229 (15.0-second cast) and Stormsplitter 8227
  (5.0-second cast). The other related action IDs are deliberately omitted: the packet could not
  establish which variant is the normal-trial cast or that it is a useful cast-bar cue.

## Evidence matrix

| Priority  | Tell                                                     | Reaction                                                                           | Consequence                                                                              | Evidence                                          | Confidence |
| --------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------- | ---------- |
| Lead      | A flower crystal appears as Susano takes the giant sword | Tank claims it and maintains the active-time input; party destroys Ame-no-Murakumo | The Clashing player dies or the sword completes its cast, wiping the party               | ConsoleGamesWiki; FFXIV Pocket Guide              | High       |
| Support   | A player is marked after the “seas part” line            | Use the resulting narrow safe lane, then stack on the same player                  | The platform hit and unshared follow-up inflict heavy damage / Lightning Resistance Down | ConsoleGamesWiki; FFXIV Pocket Guide              | High       |
| Support   | Purple orbs appear during the clash; red line follows it | Free tank intercepts orbs; all leave the central red line                          | Orbs damage the party; the line kills players standing in it                             | ConsoleGamesWiki; FFXIV Pocket Guide              | High       |
| Support   | A chained prison shuffles with two empty stones          | Retain and destroy the marked prison before the Sealed Gate                        | The trapped player dies                                                                  | ConsoleGamesWiki; FFXIV Pocket Guide; Action 8229 | High       |
| Reference | Stormsplitter cast                                       | Mitigate and aim its line away                                                     | Heavy line tankbuster                                                                    | ConsoleGamesWiki; FFXIV Pocket Guide; Action 8227 | High       |

## Cast and geometry audit

- `the Sealed Gate` is presented as a cast bar because both practitioner sources identify it as the
  prison's failure timer and the current English Action sheet confirms its 15.0-second cast.
- Stormsplitter is presented as a cast bar because the Pocket Guide calls it a tankbuster and current
  Action data confirms a 5.0-second cast. ConsoleGamesWiki independently confirms its line shape.
- Assail, Brightstorm, the sword's lethal cast, and phase labels are intentionally plain text.
  Available sources call Assail untelegraphed, identify Brightstorm by the preceding player marker,
  or do not establish an exact normal-trial Action variant as a useful reaction cast.
- No arena visual is published. The sources establish a narrow safe lane and center line but not a
  reviewed north/player-entry coordinate frame or exact normalized geometry.

## Conflicts and checks left

- The Pocket Guide calls the story trial “Hard,” while the current CFC row and ConsoleGamesWiki call
  it normal; the artifact follows game data (`normal`) and CFC 243.
- Confirm live whether the free tank's Shock Orb interception is practical when no off-tank is
  designated, and whether the enemy-list ordering cue for the prison remains reliable.
- Confirm that the bridge observes no objective rows, the `Susano` 6221 target advances Prep once,
  and duty completion closes the run.

## Sources

- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining), revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`
- [ConsoleGamesWiki: The Pool of Tribute](https://ffxiv.consolegameswiki.com/wiki/The_Pool_of_Tribute)
- [FFXIV Pocket Guide: The Pool of Tribute](https://ffxiv.guide/sb/susano)
