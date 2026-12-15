# The Aitiascope

First-pass evidence note for `cfc:786`; authored 2026-08-09. This is an unreviewed, sparse guide: it omits ordinary dungeon pulls and routine tankbusters rather than inflate the reaction surface.

## Stable identity

| Field       | Value                                       | Evidence                                                                        |
| ----------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| Duty        | The Aitiascope                              | CFC `786`, territory `978`, normal dungeon, level 89, iLvl 520, banner `112439` | local CFC packet / game data |
| Tracking    | `sequence`; no objective indexes            | Duty Information indexes were not established by the packet                     | authoring packet                 |
| Encounter 1 | Livia the Undeterred — BNpcName `10290`     | BossMod NameID and `BNpcName.csv` agree                                         | BossMod, game data           |
| Encounter 2 | Rhitahtyn the Unshakable — BNpcName `10292` | BossMod NameID and `BNpcName.csv` agree                                         | BossMod, game data           |
| Encounter 3 | Amon the Undying — BNpcName `10293`         | BossMod NameID and `BNpcName.csv` agree                                         | BossMod, game data           |

## Prioritized claims

| Encounter | Tell / response                                                                        | Consequence                                         | Evidence                                     | Confidence |
| --------- | -------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------- | ---------- |
| Livia     | Aglaea Climb cone plus aethershot lines: take cone-safe side, then weave the line gaps | overlapping cone and lanes                          | NowFF14, BossMod                             | High       |
| Livia     | Odi et Amo circles: leave original positions, then stack for Ignis Odi                 | avoidable circle damage / failed stack              | NowFF14, BossMod                             | High       |
| Rhitahtyn | Shield Skewer: enter the first-drained crystal's empty alcove                          | center-line damage with walls restricting movement  | Icy Veins, NowFF14, BossMod                  | High       |
| Rhitahtyn | Shrapnel Shell overlaps the wall phase: use the safe alcove not covered by shells      | repeated large ground AoEs can remove one safe side | Icy Veins, NowFF14, BossMod                  | High       |
| Amon      | Curtain Call: dodge circles, then line-of-sight behind center ice                      | fatal hit; reported to bypass invulnerability       | ConsoleGamesWiki, Icy Veins, Thonky, BossMod | High       |
| Amon      | Thundaga Forte: take proximity at edge; shift into the lane that already fired         | proximity plus staged cone lanes                    | Icy Veins, NowFF14, BossMod                  | High       |
| Amon      | Left/Right Firaga Forte: while facing Amon, the named side is safe                     | half-arena cleave                                   | ConsoleGamesWiki, NowFF14, BossMod           | High       |

## Cast audit

Every published reaction card is tied to a player-visible, timed cast and uses a `castBar` cue. Action IDs were verified in the packet and BossMod; the practitioner sources corroborate the cast-to-response mapping.

| Card                        | Exact cast cue                             | Action IDs                | Notes                                                                        |
| --------------------------- | ------------------------------------------ | ------------------------- | ---------------------------------------------------------------------------- |
| Livia lanes                 | `Aglaea Climb` → `Aglaea Shot`             | `25666`, `25667`, `25669` | Livia's cast is the useful start cue; external aethershots create the lanes. |
| Livia circles / stack       | `Odi et Amo` → `Ignis Odi`                 | `25675`, `25677`          | Amoris circles are its paired ground effects.                                |
| Rhitahtyn crystal safe spot | `Shield Skewer`                            | `25678`, `25680`          | `Vexillatio` creates side walls before the line cast.                        |
| Rhitahtyn overlap           | `Shrapnel Shell` → `Shield Skewer`         | `25682`, `25684`, `25680` | The visual cast cues the added safe-side constraint.                         |
| Amon cover                  | `Curtain Call`                             | `25702`, `25704`, `27756` | `Dreams of Ice` creates the line-of-sight blocker.                           |
| Amon lanes                  | `Thundaga Forte`                           | `25690`, `25691`, `25692` | The latter actions are the staged cone lane resolves.                        |
| Amon half-room cleave       | `Left Firaga Forte` / `Right Firaga Forte` | `25696`, `25697`          | Game data and guides use these exact localized cast names.                   |

## Conflicts and omissions

- The current ConsoleGamesWiki page is recent; Icy Veins and Thonky are launch-era guides. Their overlapping advice is corroborated with current BossMod encounter modules, but live duty confirmation remains outstanding.
- No objective indexes are published: target watches provide all tracking identity.
- No arena visual: the exact player-facing orientation for Rhitahtyn's alcoves and Amon's changing safe lanes was not independently video-verified.
- No trash card: Icy Veins describes the pulls as generally non-threatening. No sufficiently specific current evidence found for a high-consequence interrupt, crowd-control action, or role trap.
- Routine tankbusters and raidwides were omitted because their telegraphs are self-explanatory and did not outrank the listed reaction checks.

## Sources

1. [ConsoleGamesWiki — The Aitiascope](https://ffxiv.consolegameswiki.com/wiki/The_Aitiascope), retrieved 2026-08-09. Current mechanic descriptions for Amon, including Curtain Call and Firaga Forte.
2. [Icy Veins — The Aitiascope Full Dungeon Guide](https://www.icy-veins.com/ffxiv/the-aitiascope-full-dungeon-guide), Lyra, 2021-12-10; retrieved 2026-08-09. Rhitahtyn safe-alcove, Shrapnel Shell, and Amon lane/cover descriptions.
3. [Thonky — The Aitiascope Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-aitiascope), retrieved 2026-08-09. Independent Curtain Call cover description.
4. [NowFF14 — The Aitiascope dungeon guide](https://nowff14.blogspot.com/2022/01/The-Aitiascope.html), revised 2023-03-06; retrieved 2026-08-09. Livia sequence and Rhitahtyn/Amon mechanic descriptions.
5. BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, local `.repos/BossMod/BossMod/Modules/Endwalker/Dungeon/D05Aitiascope/`. Action IDs, cast timing, shapes, and CFC group identity.
6. FFXIV datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, local `BNpcName.csv` and `Action.csv`. Localized BNpcName and action-name confirmation.

## Still to check in the game

- Confirm the target watches advance once for each exact BNpcName in a live run.
- Confirm the Duty Information objective sequence and add indexes only if verified.
- Confirm all cast bars are exposed to players at normal UI settings, especially the Livia paired sequence.
- Re-check Rhitahtyn's “first drained” crystal timing and Amon's lane-resolution phrasing in live play.
