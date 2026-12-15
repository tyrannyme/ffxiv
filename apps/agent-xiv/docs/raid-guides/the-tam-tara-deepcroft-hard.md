# The Tam–Tara Deepcroft (Hard)

**Status:** unreviewed AI guide  
**Retrieved:** 2026-08-09  
**Scope:** CFC 24 only; this is not the level-16 normal Tam–Tara duty.

## Stable identity

| Field                            | Value                                               | Evidence                                |
| -------------------------------- | --------------------------------------------------- | --------------------------------------- |
| Content Finder Condition         | 24 — The Tam–Tara Deepcroft (Hard)                  | Local `ContentFinderCondition` row 24   |
| Territory                        | 373                                                 | Local CFC row; AutoDuty territory route |
| Type / difficulty / requirements | Dungeon / hard / level 50 / iLvl 70                 | Local CFC row; Console Games Wiki       |
| Banner                           | 112059                                              | Local CFC row                           |
| Tracking identities              | Liavinne 2852; spare body 2855; Avere Bravearm 2860 | Local `BNpcName` sheet; duty packet     |
| Route order                      | Liavinne → Spare Body → Avere Bravearm              | AutoDuty route; Console Games Wiki      |

Tracking is `sequence`. Objective indexes are deliberately omitted: the current Duty Information row mapping was not live-verified.

## Prioritized claims

| Priority | Claim / visible tell                                                              | Player action                                                                 | Consequence                                                            | Evidence / confidence                                               |
| -------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1        | Liavinne's zombies chase a non-tank; another player receives the red/orange arrow | Kite the zombies and take the marked AoE into them; do not kill them directly | Direct kills apply a stacking party damage-down debuff                 | Console Games Wiki, Gamer Escape, Eorzean Tavern — high             |
| 2        | Purple orbs leave Spare Body's edge portals toward Paiyo Reiyo                    | Body-block small orbs; kill the two large orbs                                | Paiyo takes damage, Spare Body gains strength, and Paiyo's death wipes | Console Games Wiki, Gamer Escape, Eorzean Tavern — high             |
| 3        | Grooms-to-be crawl from final-boss portals toward Edda                            | Kill them before the center                                                   | Each arrival lights a rune and strengthens Red Wedding                 | Console Games Wiki, Gamer Escape, Eorzean Tavern, FFXIV Info — high |
| 4        | Spare Body's large tank puddle                                                    | Keep it and the boss at the edge, away from Paiyo and orbs                    | Puddle applies Bleeding; boss contact with orbs increases its damage   | Console Games Wiki, Gamer Escape, Eorzean Tavern — high             |
| 5        | Final-boss portal gargoyles telegraph line/circle AoEs                            | Find the safe gap while preserving room to kill Grooms-to-be                  | Overlapping damage competes with required add control                  | Console Games Wiki, Gamer Escape, FFXIV Info — medium               |

## Cast audit

No `castBar` fields are published. The sources name **Rotting Arrow**, **Cloudcover**, and **Red Wedding**, but the current guide has not independently verified each one as an exact, player-visible cast-bar cue that materially improves reaction time. The guide instead keys each card to a visible marker, orb, add, puddle, or portal event. No action IDs were supplied by the duty packet.

## Conflicts and editorial calls

- Older FFXIV Info wording is uncertain whether Paiyo must survive; current Console Games Wiki, Gamer Escape, and Eorzean Tavern agree that his death wipes. The guide treats this as high-confidence current behavior.
- Sources differ on whether the final runes spell Avere's or Edda's name. That visual detail is not useful for the player action and is omitted.
- The source descriptions establish hazard types but not stable north, camera-facing orientation, or reliable normalized geometry. No arena visual is included.

## Sources

- [Console Games Wiki: The Tam-Tara Deepcroft (Hard)](<https://ffxiv.consolegameswiki.com/wiki/The_Tam-Tara_Deepcroft_(Hard)>) — current mechanic descriptions; notes the duty received modern visual indicators in patch 6.1.
- [Gamer Escape: The Tam-Tara Deepcroft (Hard)](<https://ffxiv.gamerescape.com/wiki/The_Tam-Tara_Deepcroft_(Hard)>) — independent boss, add, and named-attack descriptions.
- [Eorzean Tavern: Tam-Tara Deepcroft (Hard) Dungeon Guide](https://eorzeantavern.com/dungeons/a-realm-reborn/the-tam-tara-deepcroft-hard/) — recent (2026) independent synthesis of visible priorities.
- [FFXIV Info: The Tam-Tara Deepcroft (Hard) Dungeon](https://www.ffxivinfo.com/dungeons/the-tam-tara-deepcroft-hard) — corroborates final-boss portal and Groom-to-be handling; used cautiously where it conflicts with newer sources.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC and BNpcName identity.
- Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7` — encounter route order only.

## Still to check in the game

- Verify the exact Duty Information objective indexes and that target-name detection advances each section once.
- Confirm the exact in-game cast-bar presentation and action IDs for Rotting Arrow, Cloudcover, Red Wedding, and final-boss portal attacks before adding any `castBar` or cast-trigger metadata.
- Verify whether Spare Body's named boss target appears with lowercase `spare body` exactly as the BNpcName sheet currently provides.
- Confirm whether direct zombie kills apply Damage Down, Vulnerability Up, or both in the current client; the card uses the consistently reported practical outcome without naming a status.
- Play-test stack position and final-boss safe-gap readability at duty sync. No arena orientation or visual is asserted.
