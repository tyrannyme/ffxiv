# The Royal Menagerie

Retrieved 2026-08-09. This note is scoped to CFC 239, the current level 70 normal story trial,
not The Minstrel's Ballad: Shinryu's Domain, Unreal, or the Dawntrail alliance-raid encounter.

## Identity and tracking

- Local game data identifies CFC 239 as **The Royal Menagerie**: territory 679, normal trial,
  level 70, item level 280, with `ContentFinderCondition.Image` 112244.
- The sole tracked actor is Shinryu, `BNpcName` 5640. The authoring packet has no AutoDuty route,
  BossMod CFC module, or verified alternate targetable phase actor.
- Use `single-boss` tracking: targeting Shinryu moves from Prep to the fight once. Do not infer
  phase transitions from the three visual stages or unverified cast IDs. Duty completion closes it.

## Evidence matrix

| Priority | Tell                                           | Reaction                                     | Consequence                                                | Evidence                                 | Confidence |
| -------- | ---------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------- | ---------- |
| Lead     | Waterspout at an arena edge                    | Stand beside it before Tidal Wave            | The knockback can throw a player off                       | ConsoleGamesWiki, Thonky, Eorzean Tavern | High       |
| Support  | Hellfire or Judgment Bolt while puddles remain | Enter water for fire; leave it for lightning | Water changes the raidwide damage taken                    | ConsoleGamesWiki, Thonky, Eorzean Tavern | High       |
| Support  | Final-phase line marker across tiles           | Leave it, then target Shinryu's tail         | Outer tiles can be lost; killing the tail damages the boss | ConsoleGamesWiki, Thonky, Eorzean Tavern | High       |
| Support  | Diamond Dust freezes the floor                 | Stop moving until it resolves                | Sliding can carry a player from the platform               | ConsoleGamesWiki, Thonky, Eorzean Tavern | High       |

## Cast audit

The current English `Action` sheet verifies these named, timed casts in the normal Shinryu action
cluster: Tidal Wave (8075, 10.0s), Hellfire (8076, 10.0s), Judgment Bolt (8077, 10.0s), Diamond
Dust (8078, 10.0s), and Tail Slap (8083, 3.0s). Practitioner sources explicitly connect each cast
or its distinctive visual cue to the published reaction, so each guide card uses `castBar`.

Earth Breath (8093/8094) is also a timed cast, but is intentionally omitted from this sparse pass:
although independent guides agree on its cone handling, the four cards above are the most decisive
for a normal-duty group's survival and platform preservation.

## Editorial decisions and uncertainty

- Tidal Wave leads: it has a highly visible, short-window position check and a frequent immediate
  fall death. Recent player reports still call it out as the normal trial's common surprise.
- Tail Slap uses the exact English action-sheet name. Some practitioner sources call the same
  mechanic “Tail Slam”; that alternate label is not presented as a cast-bar name.
- No arena visual is authored. The sources confirm a final 3×3 grid and durable center tile, but
  not a north/player-entry frame or a stable orientation for each marked lane. Text does not need
  that geometry.
- No `objectiveIndex` is declared. The authoring packet cannot establish Duty Information rows, and
  no live bridge run was available.

## Sources

- [ConsoleGamesWiki: The Royal Menagerie](https://ffxiv.consolegameswiki.com/wiki/The_Royal_Menagerie)
- [Thonky: The Royal Menagerie - Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-royal-menagerie)
- [Eorzean Tavern: The Royal Menagerie Guide](https://eorzeantavern.com/royal-menagerie/)
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Still to check in the game

- Confirm the active normal-mode Shinryu object reports `BNpcName` 5640 through the Agent Bridge.
- Confirm whether Duty Information exposes objective rows for CFC 239.
- Verify that each listed cast is player-visible in the current client, particularly the final-phase
  Tail Slap presentation; do not promote the guide from unreviewed until this is observed.
