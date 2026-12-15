# The Minstrel's Ballad: Hydaelyn's Call

## Stable identity

- CFC 791 — **The Minstrel's Ballad: Hydaelyn's Call**; territory 996; Endwalker extreme trial; level 90; minimum item level 560; CFC image 112446.
- The encounter target is **Hydaelyn**, `BNpcName` 10453. This is confirmed by the CFC 791 BossMod module's `NameID` and the English `BNpcName` sheet. Do not use OID `0x34ED` as a live tracking ID.
- Tracking is `single-boss`. No verified alternate target/phase identity or Duty Information objective index is available, so no phases or objective indexes are authored.

## Prioritized claims

| Priority  | Player-visible tell                               | Action                                                                                             | Evidence / confidence                                                                  |
| --------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Lead      | `Crystallize` cast plus colored weapon            | Resolve the weapon attack first; then Water light parties, Ice spread, or Earth full stack.        | AkhMorning, Icy Veins, Console Games Wiki (CGW), BossMod/action sheet; high.           |
| Support   | Six crystals, one side glowing, two Echoes        | Kill glowing crystals first and keep Echoes away; mitigate their autos.                            | AkhMorning, CGW, Icy Veins; high.                                                      |
| Support   | First Lightwave and four crystals                 | Use line of sight, then assign tank/healer/DPS crystals for Infralateral Arc.                      | AkhMorning, Icy Veins, CGW; high.                                                      |
| Support   | Second Lightwave, center crystal, corner crystals | Use center LoS for the first four; final LoS is behind Hydaelyn after Heros's Glory.               | AkhMorning, Icy Veins, CGW; high.                                                      |
| Support   | Aureole / Lateral Aureole cast                    | Normal: sides; lateral: front or back. Resolve it before delayed Crystallize.                      | AkhMorning, Icy Veins, CGW, BossMod; high.                                             |
| Reference | Three Parhelion chakram sets                      | Water light parties resolve with the first cross-arena line; move through chakrams in spawn order. | AkhMorning, Icy Veins, CGW; medium—exact party positioning remains strategy-dependent. |
| Support   | Lightwave III lanes and `Echoes`                  | Soak together in the wide corner; tanks pair center, non-tanks spread, then center is safe.        | AkhMorning, Icy Veins, CGW; high.                                                      |

Weapon truth is confirmed by all three practitioner sources and BossMod: red chakrams are a donut, green staff is point-blank, and blue sword is a cardinal cross. BossMod confirms the weapon-change event is uncast, so the guide deliberately has no `castBar` for it.

## Cast audit

The English `Action` sheet gives these relevant timed casts (tenths of seconds): `Crystallize` 26010/11/12/13/14/28373 (4.0); `Lightwave` 26259/60/61 (4.0); `Infralateral Arc` 26217 (4.9); `Heros's Glory` 26024 (5.0); `Aureole` 27793/28433 (5.0); `Lateral Aureole` 26053/28435 (5.0); `Parhelion` 26032 (5.0); `Subparhelion` 27734 (5.0); and `Echoes` 26037/38/39 (5.0).

Each guide `castBar` is retained because practitioner guides identify that cast as a usable reaction cue. `Mousa's Scorn` and `Bright Spectrum` appear as follow-up cues only; they are not independently promoted. `Job Change`/weapon change has no cast bar. No cast bar is inferred merely from an action ID.

## Geometry and conflicts

- No arena diagram. Although BossMod uses a circular 20-yalm arena centered at `(100, 100)`, the
  arena-visual standard requires verified north/entry orientation and visual comparison for every
  diagram; those are not established here.
- Lightwave I role-to-crystal assignments and exact Lightwave II walking patterns vary by party strategy. The guide preserves only invariant line-of-sight, role-separation, and final-behind-boss advice.
- Add tanks may intentionally hold Echoes together for damage efficiency, but AkhMorning notes this gives them Damage Up and raises healing demand. The guide therefore recommends keeping them away from glowing crystals, not a particular stacking strategy.

## Sources

1. [AkhMorning — The Minstrel's Ballad: Call](https://www.akhmorning.com/raids/call/) — practitioner guide; retrieved 2026-08-09.
2. [Icy Veins — Hydaelyn's Call Extreme Trial Guide](https://www.icy-veins.com/ffxiv/hydaelyns-call-extreme-trial-guide) — independent mechanic guide; retrieved 2026-08-09.
3. [Console Games Wiki — The Minstrel's Ballad: Hydaelyn's Call](https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Hydaelyn%27s_Call) — independent mechanic summary; retrieved 2026-08-09.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, `BNpcName`, and `Action` sheets.
5. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — `Ex2Hydaelyn` CFC module, action IDs, cast order, and geometry behavior.

## Still to check in the game

- Confirm a live target reports `BNpcName` 10453 and only one guide transition occurs.
- Confirm whether Duty Information exposes objective rows; no index is authored.
- Check cast text and timing in the English client, especially that the same displayed `Lightwave` text is useful for both authored cards.
