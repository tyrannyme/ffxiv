# Mistwake

## Stable identity

- CFC 1064 — **Mistwake**; territory 1314; level 100 normal dungeon; minimum item level 735; banner image 112634.
- Guide: `mistwake-en-generated-1`, English Duty Finder, schema v3, generated and unreviewed.
- Tracking is `sequence`. Objective indexes are deliberately omitted: the packet cannot establish the live Duty Information rows.
- Boss target identities from current data: Treno Catoblepas `BNpcName` 14270, Amdusias 14271, Thundergust Griffin 14288.

## Prioritized claims

| Encounter           | Player-visible cue                                                          | Reaction                                                                      | Consequence / confidence                                                                               | Evidence                |
| ------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------- |
| Treno Catoblepas    | **Bedeviling Light** cast after lightning circles                           | Hide behind an intact rock.                                                   | Without cover, Stone Curse plus the immediate Earthquake can kill; preserve rocks. High, corroborated. | CGWiki; Thonky; BossMod |
| Treno Catoblepas    | **Thunder II** puts circles on players and the floor                        | Spread on open floor, away from rocks.                                        | Circles can destroy the cover needed next. High, corroborated.                                         | CGWiki; Thonky; BossMod |
| Amdusias            | **Galloping Thunder** lays sequential lanes through poison bubbles          | Avoid the first lane, then take a bubble's cleared space after its explosion. | Charged bubbles detonate after the line passes. High, corroborated.                                    | CGWiki; Thonky; BossMod |
| Amdusias            | **Thunderclap Concerto** leaves one orb-free side                           | Take the open front or rear cone; later, spread in that gap.                  | Everything outside the opening is hit. High, corroborated.                                             | CGWiki; Thonky; BossMod |
| Thundergust Griffin | **Fulgurous Fall** line and outward arrows                                  | Stand near the line so the following knockback lands inward.                  | The first Thunderspark makes the edge hazardous. High, corroborated.                                   | CGWiki; Thonky; BossMod |
| Thundergust Griffin | **High Volts** circles turn into orbs; **Thundering Roar** adds line arrows | Spread, then choose a gap between all lines.                                  | Overlap and line hits are avoidable and costly. High, corroborated.                                    | CGWiki; Thonky; BossMod |

## Cast audit

All published reaction cards have a `castBar`. Exact English cast names and action IDs are current local Action/BossMod data; current guides describe the cast or the associated on-screen tell.

| Card                         | Cast-bar evidence                    | Local action IDs              |
| ---------------------------- | ------------------------------------ | ----------------------------- |
| Bedeviling Light             | Bedeviling Light                     | 43330                         |
| Thunder II                   | Thunder II                           | 43331 / 43332 / 43333         |
| Galloping Thunder            | Galloping Thunder                    | 45346 / 45347 / 45349         |
| Thunderclap Concerto         | Thunderclap Concerto                 | 45341 / 45336 / 45342 / 45337 |
| Fulgurous Fall               | Fulgurous Fall → Electrifying Flight | 45301 / 45302 / 47022         |
| High Volts → Thundering Roar | High Volts → Thundering Roar         | 45292 / 45295 / 45296–45298   |

## Sources

- [Console Games Wiki, “Mistwake”](https://ffxiv.consolegameswiki.com/wiki/Mistwake), retrieved 2026-08-09, revision `oldid 1488780`. Confirms duty objectives and mechanics, including the rock failure condition, Amdusias lanes/bubbles, and Griffin edge hazard.
- [Thonky, “Mistwake — Dungeon Guide”](https://www.thonky.com/final-fantasy-xiv/duties/mistwake), retrieved 2026-08-09. Independent reaction-oriented confirmation for all published cards.
- Local `.repos/BossMod` `D12Mistwake` modules, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Confirms BNpcName mappings, action names/IDs, cast durations, and shapes; it is not treated as the sole authority for priority or cast-bar usefulness.
- Authoring packet: `pnpm guides:packet -- --cfc 1064 --format md`, generated 2026-08-09 from
  `ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Conflicts and checks left

- No material source conflict found. The published guide avoids competing claims about exact arena orientation.
- Still to check live: confirm the exact Duty Information objective indexes and Agent Bridge
  progression; validate that the named primary casts are visibly useful on the live cast bar;
  confirm the Fulgurous Fall → Electrifying Flight timing and all final-boss combined sequences on
  current client.
- No arena visual is included: north/entry orientation and all combined hazard positions were not verified from video or live play.
