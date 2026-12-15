# The Cloud Deck (Extreme)

Scope: CFC **782**, **The Cloud Deck (Extreme)** only. This is the synced level 80 Extreme trial;
it does not cover CFC 781 Normal.

## Stable identity and tracking

- Authoring packet: CFC 782 is The Cloud Deck (Extreme), territory **951**, trial/extreme, level 80,
  minimum iLvl **510**, banner **112430**.
- Tracking is `single-boss`, entered by the defensive target-name fallback `the Diamond Weapon`.
  The packet supplied no verified Extreme BNpcName candidate, action-to-CFC linkage, or Duty
  Information objective index, so no numeric target identity or phase trigger is published.
- The boss has distinct armored and unarmored portions, but their stable live signals need testing.
  This guide keeps their advice on one boss surface rather than pretending to track
  transitions.

## Prioritized reaction claims

| Placement | Visible cue                              | Command                                                                   | Consequence                                                        | Evidence                       | Confidence |
| --------- | ---------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------ | ---------- |
| Lead      | 1–8 Flood Ray markers                    | Odds blue, evens red; resolve the numbered sequence                       | Overlapping cones and Magic Vulnerability quickly cascade          | AkhMorning, Console Games Wiki | High       |
| Support   | Burning claw / afterburners              | Teleport off that platform; then read chest or shoulders for stack/spread | The claw side is cleaved and the follow-up overlaps party movement | AkhMorning, Console Games Wiki | High       |
| Support   | Tethered Bits and blue knockback circles | Use knockback to separate from your Bit; preserve teleport for Bane       | A wrong knockback or destroyed platform kills players              | AkhMorning, Console Games Wiki | High       |
| Support   | Chasing circles plus Articulated Bits    | Bait outside, cross through a clear teleporter, then take a tower         | Chasers, beams, and unsoaked towers compound                       | AkhMorning, Console Games Wiki | High       |
| Support   | Flare markers on top enmity              | Tanks isolate and mitigate; party stays away                              | Tankbusters and line autos punish the party                        | AkhMorning, Console Games Wiki | High       |

The `4–4` light-party split and platform priorities are included as a duty note: they reduce Diamond
Rain damage and make the 20-second teleporter lockout predictable. No fixed north, color-side, or
diagram is published beyond source-supported relative instructions.

## Cast-bar audit

| Card                                                                     | Exact action                                               | Published cast bar? | Rationale                                                                                                            |
| ------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Adamant Purge                                                            | Adamant Purge (local Action rows 24474–24477, 24482–24485) | Yes                 | Both practitioner guides identify its cast window and the visible claw as the early reaction cue.                    |
| Flood Ray                                                                | Flood Ray                                                  | No                  | The useful cue is the numbered markers and pre-agreed sequence, not its cast bar.                                    |
| Photon Burst / Bits / Airship's Bane / Diamond Shrapnel / Adamant Sphere | Named mechanics                                            | No                  | The useful reactions are flare, tether, platform, chase-circle, and tower visuals. No cast presentation is asserted. |

Timed Action data is corroboration only; it does not prove a cast bar. No `castActionIds` or phase
watch casts are emitted because the duty packet could not establish their CFC 782 linkage.

## Sources and conflicts

- [AkhMorning: Diamond Weapon (Ex)](https://www.akhmorning.com/raids/diamond-weapon/), retrieved
  2026-08-09. Detailed current strategy, visual tells, light-party handling, and phase sequence.
- [Console Games Wiki: The Cloud Deck (Extreme)](https://ffxiv.consolegameswiki.com/wiki/The_Cloud_Deck_%28Extreme%29),
  retrieved 2026-08-09. Independent ability descriptions, platform/teleporter behavior, Flood Ray
  order, and tower handling.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` confirms CFC 782
  identity and supplies action-name/cast-duration leads. The packet has no CFC-specific BossMod
  module, AutoDuty route, BNpcName candidate, or parsed actions.
- Sources describe equivalent light-party color labels and position macros. The guide uses only
  blue/odd and red/even where both sources agree, and uses boss-relative positions elsewhere.

## Still to check in the game

- Confirm the live target name and exact BNpcName for CFC 782; replace the name fallback only then.
- Confirm CFC 782 action IDs for Code Chi-Xi-Stigma and its armored return before adding phase watches.
- Confirm `Adamant Purge` remains a visible, useful cast bar in the current synced client.
- Confirm teleporter availability and lockout timing during the Bit knockback into Airship's Bane.
- Verify all orientation-sensitive Auri Arts / Vertical Cleave advice live before adding those cards or
  any arena visual.
