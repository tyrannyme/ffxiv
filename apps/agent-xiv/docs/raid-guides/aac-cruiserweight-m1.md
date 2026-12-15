# AAC Cruiserweight M1

## Stable identity

- **Duty:** AAC Cruiserweight M1 — CFC 1019; raid / normal; level 100; minimum item level 715; territory 1256; CFC banner image 112597.
- **Encounter:** Dancing Green; `BNpcName` 13778. This is the normal encounter (M5N), not **AAC Cruiserweight M1 (Savage)**.
- **Tracking:** `single-boss`. Enter on Dancing Green target name/ID. No Duty Information objective index or phase trigger is asserted.

## Prioritized claims

| Priority | Tell                                                  | Player action                                                                       | Evidence                  | Confidence |
| -------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------- | ---------- |
| Lead     | Moving spotlights and two Burn Baby Burn timers       | Stand in a spotlight at each expiry; move again after the first.                    | Icy Veins; Eorzean Tavern | High       |
| Support  | Rainbow-tile wave on one boss side                    | Count two or four same-side cleaves, then cross for the final opposite-side cleave. | Icy Veins; Eorzean Tavern | High       |
| Support  | Alternating glowing checkerboard and stack marker     | Stack on a safe tile, then keep moving through the tile pattern.                    | Icy Veins; Eorzean Tavern | High       |
| Support  | Frogtourage poses, then Dancing Green tethers to them | Follow the raised-hand order to dodge eight half-room cleaves.                      | Icy Veins; Eorzean Tavern | High       |

## Cast and geometry audit

- The numbered `2-snap Twist` and `4-snap Twist` casts are published as a cast bar because the visible name directly selects the repeated-cleave count. Other cards continue to use animations, arena telegraphs, debuffs, and markers.
- No action IDs are included. The authoring packet contains no normal-mode BossMod module or parsed
  Action data for CFC 1019; the available Dancing Green BossMod module is Savage-only and was
  deliberately not used.
- No arena visual is included. The sources corroborate an 8×8 tiled arena with a lethal border, but the guide does not need an orientation-dependent diagram.

## Sources

1. [Icy Veins — AAC Cruiserweight M1 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-cruiserweight-m1-normal-raid-guide), Lyra, updated 2025-03-27; accessed 2026-08-09. Normal-only mechanic list, spotlights, tile pattern, snap-cleave count, and Frogtourage phase.
2. [Eorzean Tavern — M5N Dancing Green Raid Guide](https://eorzeantavern.com/m5n-dancing-green/), accessed 2026-08-09. Independent normal-mode corroboration of the visual tells and player responses.
3. Local FFXIV data: `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` (CFC 1019) and `BNpcName.csv` (13778), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Conflicts and checks left

- The two normal-mode guides agree on the published cards. Their only minor terminology difference is `X-snap Twist` versus the in-game 2-snap / 4-snap names; the guide uses the latter because it is the player-facing distinction.
- A live test should confirm target detection for `BNpcName` 13778, that no Duty Information
  objective row is needed, and that the second Disco Infernal's overlapping hazards preserve the
  same spotlight-expiry rule.
