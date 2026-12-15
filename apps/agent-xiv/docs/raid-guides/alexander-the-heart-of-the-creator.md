# Alexander - The Heart of the Creator

## Stable identity

- CFC 188 — **Alexander - The Heart of the Creator**; territory 582; Normal raid;
  level 60; minimum item level 230; banner `112190`.
- This is A11, not **The Soul of the Creator** (A12) or any Savage duty.
- Authoring packet: `pnpm guides:packet -- --cfc 188 --format md` on 2026-08-09.
- Cruise Chaser BNpcName candidates: `5186` and `9218`. Both are verified in the
  local `BNpcName` sheet and are used defensively in the target watch.

## Tracking

- `single-boss`: only Cruise Chaser has a stable local target identity.
- Duty Information has a pre-boss Power Supply Line objective and then Cruise
  Chaser, but its objective indexes are intentionally omitted: the packet cannot
  verify them for live tracking.

## Prioritized claims

| Priority | Tell                                       | Player action                                | Consequence                                           | Evidence                            | Confidence |
| -------- | ------------------------------------------ | -------------------------------------------- | ----------------------------------------------------- | ----------------------------------- | ---------- |
| Lead     | Center teleport, knockback, transformation | Click a duct; press the timed red-bar button | Missing the interaction can wipe                      | ConsoleGamesWiki; Cavendish         | High       |
| Support  | Propeller Wind with round bunkers          | Line-of-sight behind a bunker                | Heavy hit and Confusion                               | ConsoleGamesWiki; Cavendish; Reddit | High       |
| Support  | Optical Sight circles/lights               | Spread, leave center, or follow cleared ring | Damage and Vulnerability Up                           | ConsoleGamesWiki                    | High       |
| Support  | Four Lapis Lazuli Orbs during immunity     | Kill all before Eternal Darkness             | Surviving orb wipes                                   | ConsoleGamesWiki                    | High       |
| Support  | Plasma Shield after Limit Cut              | Attack from its front                        | Otherwise the follow-up charge occurs                 | ConsoleGamesWiki; Cavendish         | High       |
| Support  | Late red prey marker                       | Leave party; heal between three splashes     | Splash deaths, especially without between-hit healing | ConsoleGamesWiki; Cavendish; Reddit | High       |

## Cast audit

Local Action data identifies Normal-era action names including `Optical Sight`,
`Propeller Wind`, `Limit Cut`, `Eternal Darkness`, and `Photon`, but the packet
does not establish a player-visible cast bar. No card publishes `castActionIds`
or `castBar`: the online sources corroborate mechanics and tells, but do not
independently verify exact on-screen cast-bar presentation. This is deliberate
under the cast policy, not an assertion that these abilities are instant.

## Geometry and conflicts

- No arena visual: the sources establish a clockwise Optical Sight sequence and
  bunkers, but not a verified entry orientation or coordinate frame.
- Optical Sight has multiple variants. The guide keeps their player-visible
  response in one compact card rather than assigning unverified action IDs.
- A community post calls the line-of-sight attack “Whirlwind”; current wiki and
  the local action sheet call it `Propeller Wind`. The guide uses the latter and
  records the former only as corroborating behavior.

## Sources

1. Local generated packet (CFC 188), ffxiv-datamining revision
   `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. [ConsoleGamesWiki: Alexander - The Heart of the Creator](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Heart_of_the_Creator), oldid 1335449; retrieved 2026-08-09.
3. [Cavendish Quests: Alexander – Normal](https://cavendishquests.wordpress.com/instances/raids/alexander-normal/); retrieved 2026-08-09.
4. [r/ffxiv: How to avoid wipes in Alexander raids (Normal modes)](https://www.reddit.com/r/ffxiv/comments/blrnc0/how_to_avoid_wipes_in_alexander_raids_normal_modes/); retrieved 2026-08-09. Treated as community corroboration, not sole authority.

## Still to check in the game

- Confirm which of BNpcName `5186` and `9218` appears in each targetable state.
- Confirm the live Duty Information objective indexes and one-time advancement.
- Verify the exact cast-bar visibility and action IDs for each reaction card before
  adding any `castBar` or cast watch.
- Test whether late-or-overgeared Duty Finder runs still reach each support card.
