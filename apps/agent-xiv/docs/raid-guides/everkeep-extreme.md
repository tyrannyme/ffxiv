# Everkeep (Extreme)

Retrieved 2026-08-09. This note is strictly for the synced level 100 Extreme trial, CFC 996;
it does not cover CFC 995 Everkeep (Normal), an unsynced strategy, or the pre-fix Projection of
Turmoil wall exploit.

## Identity and tracking

- CFC 996 is **Everkeep (Extreme)**: territory 1201, trial/extreme, level 100, minimum item level
  690, and banner image 112565 (local generated duty catalog packet).
- The targetable encounter is Zoraal Ja, `BNpcName` 12882. BossMod's `Ex2ZoraalJa` registers CFC
  996 with `NameID` 12882; this is the BNpcName ID, not its OID `0x42B5`.
- Track as `single-boss`: Zoraal Ja is the only stable target. Distorted-grid sections, platform
  changes, and the return to the normal arena have no separately verified target identity or safe
  phase trigger, so this guide deliberately has no inferred phases or objective indexes.
- The duty is synced-only: the community wiki lists unsyncing as unavailable. Completion must use
  the bridge duty-complete event because objective-row behavior has not been live-tested.

## Prioritized evidence matrix

| Priority  | Tell                                                | Reaction                                                                 | Consequence                                                                  | Evidence                                                          | Confidence |
| --------- | --------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------- |
| Lead      | Cross lines plus a glowing sword                    | Dodge lines, then take the Forward/Backward Half safe quarter            | A cross and cleaves overlap; wrong quarter is lethal/high damage             | Icy Veins, ConsoleGamesWiki, BossMod AIDs 37794/37755–58/39322–25 | High       |
| Support   | Outer sword tiles and blue Sync links               | Find a central tile safe from both linked patterns, then honor Half Full | Tile hits and the arena edge punish incorrect copying                        | Icy Veins, ConsoleGamesWiki, BossMod AIDs 37719/37721             | High       |
| Support   | Swords moving through coloured gateways             | Read normal, expanded, and knockback lanes before spreading              | Fire expands to three tiles; wind shifts a player                            | Icy Veins, ConsoleGamesWiki, BossMod AID 37727                    | High       |
| Support   | Traveling ring/orb rows enter the 4×4 sword grid    | Alternate for donut and point-blank resolutions                          | Repeated sequence later overlaps a Half mechanic                             | Icy Veins, ConsoleGamesWiki, BossMod AID 37770                    | High       |
| Support   | Southbound stack-marker line and Projection debuffs | Resolve stacks in the party's agreed order while moving with the line    | Each resolution is shared damage with vulnerability                          | Icy Veins, ConsoleGamesWiki, BossMod AID 39560                    | High       |
| Support   | Two-person enumeration markers                      | Pair correctly and aim the partner knockback to safety                   | A missing partner or bad launch is punishing; repeated tornado use is lethal | Icy Veins, ConsoleGamesWiki, BossMod AID 37774                    | High       |
| Support   | Linear stack marker                                 | Stay together through four increasing hits                               | Leaving early fails the multi-hit stack                                      | Icy Veins, ConsoleGamesWiki, BossMod AID 37748                    | High       |
| Reference | Fire tether between a support and DPS               | Separate to break the tether                                             | Failing to break causes damage while platform movement can constrain paths   | Icy Veins, ConsoleGamesWiki, BossMod AID 37781                    | High       |
| Reference | Tank tethers or Bitter Whirlwind cast               | Tanks separate tethers; swap or invuln the triple buster                 | Tethers are heavy damage; repeated buster applies vulnerability              | Icy Veins, ConsoleGamesWiki, BossMod AIDs 39227/39229             | High       |

## Cast and geometry audit

- Every reaction card keyed to a named cast carries `castBar` with its exact English Action name and
  corroborating Icy Veins/ConsoleGamesWiki evidence. BossMod independently confirms the relevant
  action IDs and timed casts. `Forward Half` and `Backward Half` are sequential cast names after
  Multidirectional Divide. Regicidal Rage and Bitter Whirlwind remain separate cards because their
  timing and player actions differ.
- No arena visual is authored. BossMod verifies mechanics in a rotated rectangular arena and changes
  its bounds during platform sequences, but there is no reviewed video/screenshot establishing
  the Raid Mode north, entry, and normalized coordinate frame. The cards use visible tiles, links,
  rows, and sword positions instead.
- Party assignments for Projection of Turmoil, Drum of Vollok, Chasm of Vollok, and tankbusters are
  intentionally not hard-coded as a universal Party Finder diagram. Sources establish their required
  interactions but groups use different valid position plans.

## Conflicts and checks left

- Early community guides describe a Projection of Turmoil wall strategy. It relied on a documented
  launch issue; ConsoleGamesWiki records it as patched, so it is excluded.
- Still to check live: confirm the bridge sees Zoraal Ja as `BNpcName` 12882 in CFC 996, confirm
  whether the trial exposes Duty Information objective rows, and verify one-time Prep-to-fight and
  duty-complete transitions in a synced run.

## Sources

- [Icy Veins — Everkeep (Extreme) Trial Guide](https://www.icy-veins.com/ffxiv/everkeep-extreme-trial-guide), Lyra, updated 2024-07-01.
- [ConsoleGamesWiki — Everkeep (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Everkeep_(Extreme)>).
- [BossMod — Ex2ZoraalJa](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex2ZoraalJa), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- Local FFXIV datamining sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action`.
