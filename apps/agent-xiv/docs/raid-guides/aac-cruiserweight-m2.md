# AAC Cruiserweight M2

## Stable identity

| Field     | Evidence                                                          |
| --------- | ----------------------------------------------------------------- |
| Duty      | AAC Cruiserweight M2 — CFC 1021, normal raid, level 100, iLvl 715 |
| Territory | 1258                                                              |
| Encounter | Sugar Riot — `BNpcName` 13822                                     |
| Tracking  | `single-boss`; target name and ID only                            |
| Banner    | 112599 from the exact CFC row (see the duty catalog)    |

The local authoring packet has no AutoDuty route, BossMod CFC module, exact normal action mapping, or verified objective rows. The guide therefore does not assert action IDs, objective indexes, phases, or arena coordinates.

## Prioritized normal-mode claims

| Claim / player-visible tell                                                          | Action                                                            | Consequence                                             | Evidence                      | Confidence |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------- | ---------- |
| Single Style draws ordinary or winged bombs, arrows, or a target on the north screen | Take the safe space dictated by the object and tether             | Large AoEs / late line telegraphs                       | Icy Veins; Console Games Wiki | High       |
| Desert cacti grow before exploding; quicksand opens afterward                        | Dodge cacti and leave quicksand for a corner                      | Quicksand kills lingering players                       | Icy Veins; Console Games Wiki | High       |
| Double Style shows two of those object tells                                         | Resolve both; use winged-bomb starting positions where applicable | Overlapping large AoEs                                  | Icy Veins; Console Games Wiki | High       |
| River water changes elemental damage                                                 | Thunder spreads stay dry; fire healer stacks stand in water       | Elemental vulnerability makes the wrong position lethal | Icy Veins; Console Games Wiki | High       |
| Flooded river and moving storm cloud                                                 | Avoid water, then cross to the opposite island for each cloud hit | Dropsy, ground lightning, and lethal island strikes     | Icy Veins; Console Games Wiki | High       |

Pudding Party's five-hit party stack and Color Riot's simultaneous tank hits are normal-mode facts, but are omitted from this sparse guide: their action is conventional and the five cards above carry the higher tell-reading and failure risk.

## Cast audit

`Taste of Thunder` and `Taste of Fire` receive cast-bar treatment because the current Action sheet establishes timed logged casts and the visible name directly chooses dry spreads versus water stacks. No action IDs are asserted. Do not transplant IDs or other cast treatment from `RM06SSugarRiot`: that is a Savage module and is intentionally out of scope.

## Sources

1. [Icy Veins — AAC Cruiserweight M2 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-cruiserweight-m2-normal-raid-guide), Lyra, revised 2025-03-27; retrieved 2026-08-09.
2. [Final Fantasy XIV Online Wiki — AAC Cruiserweight M2](https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M2), revision `oldid 1434798`; retrieved 2026-08-09.
3. Local game sheets: `ContentFinderCondition`, `TerritoryType`, and `BNpcName` from
   `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Verify Sugar Riot's live target `BNpcName` during a current normal run.
- Verify whether the duty exposes any Duty Information rows; no objective index is authored.
- Verify the north-screen language, exact cast visibility, and whether any normal action IDs can be mapped without borrowing Savage data.
- No arena diagram: north, entry position, coordinate frame, and each hazard orientation are not all verified.
