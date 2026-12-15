# Containment Bay P1T6 (Extreme)

Research date: 2026-08-09
Artifact state: schema v3, generated, unreviewed

## Stable identity and tracking

- **Duty:** Containment Bay P1T6 (Extreme); CFC 184; territory 577; trial/extreme; level 60;
  minimum item level 235; banner image 112202.
- **Tracking:** `single-boss`, name-driven on `Sophia`. The CFC 184 packet exposes no verified
  BNpcName candidate, so no row ID is asserted. Objective indexes are deliberately omitted.
- **Scope:** This is the Extreme duty, not normal CFC 183. The guide is for synced progression;
  unrestricted/unsynced damage can skip the add phase and later rotations.

## Prioritized synced claims

| Mechanic               | Player-visible cue                      | Action                                                             | Consequence                                                                          | Evidence                                                    | Confidence |
| ---------------------- | --------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ----------------------------------------------------------- | ---------- |
| Quasar scales          | `Quasar` cast, colored scale tethers    | Stand opposite the heavier side; use the far edge for a heavy tilt | Fall/large damage from the platform slide                                            | Console Games Wiki, Square Enix forum, local BossMod Unreal | High       |
| Dischordant Cleansing  | Light/dark player rings                 | Pair opposite colors; separate pairs                               | Lone or same-color pairs explode/debuff                                              | Console Games Wiki, Square Enix forum, HungryChad           | High       |
| Thunder III / Aero III | Their cast bars, with no ground markers | In for Thunder III; out for Aero III                               | Vulnerability Up; the same shapes repeat through Execute clones                      | Console Games Wiki, Square Enix forum, local BossMod Unreal | High       |
| Three Demiurges        | Sophia untargetable; three adds spawn   | Second → Third → First                                             | Heals/confusion, puddle pressure, then a wipe if an add remains for Scales of Wisdom | Console Games Wiki, HungryChad, local BossMod Unreal        | High       |
| Arms of Wisdom         | Green wind aura, not a cast             | Mitigate, then swap tanks                                          | Resistance-down makes the outgoing tank unsafe                                       | Console Games Wiki, Square Enix forum                       | High       |

## Strict useful-visible cast audit

The CFC packet has no parsed action rows. Current local BossMod is an **Unreal** module: useful as
mechanic corroboration only, never as an Extreme identity substitute. Current local Action data has
multiple same-named rows, so no action ID is published.

| Exact English ability      | Decision                                                                                                                |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Quasar                     | Included as a cast bar: both independent player guides explicitly describe the cast/tethers as the reaction cue.        |
| Thunder III / Aero III     | Included together as two cast bars cueing the opposite unmarked shapes; both sources describe reacting during the cast. |
| Arms of Wisdom             | Omitted: Console Games Wiki says it has no cast bar; green wind is the useful cue.                                      |
| Dischordant Cleansing      | Omitted: colored rings, not a confirmed useful cast display, are the cue.                                               |
| Gnosis, Execute, Cintamani | Omitted: not needed for this sparse guide surface; no cast bar is inferred from their local action rows.           |

## Deliberate omissions and checks left

- No arena visual: neither player entry/north nor safe coordinates through Quasar + Onrush/Light Dew
  are verified. The AutoDuty route provides only movement positions, not publishable geometry.
- Gnosis positioning, Light Dew/Onrush overlap, clone safe-position geometry, and party mitigation
  cadence are omitted rather than over-specifying an old fight.
- Still to check live: confirm target tracking advances exactly once, all published cast displays in
  a synced Extreme run, add priority against current tuning, normal versus Extreme selection, and
  which mechanics an unrestricted kill commonly skips.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 184 --format md`; local revisions: ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`,
  BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Console Games Wiki: Containment Bay P1T6 (Extreme)](https://ffxiv.consolegameswiki.com/wiki/Sophia_ex),
  retrieved 2026-08-09 — Extreme identity, mode distinction, all published mechanic responses.
- [Square Enix forum: Sophia Extreme reading guide](https://forum.square-enix.com/ffxiv/threads/306724-Sophia-Extreme-Ein-deutscher-Lese-Guide%21?mode=threaded&p=3879448),
  Caitlyn, retrieved 2026-08-09 — independent cast-time, pairing, add, and tank-swap corroboration.
- [HungryChad: Sophia (Extreme) Guide](https://www.hungrychad.com/2020/01/final-fantasy-xiv-sophia-extreme-guide.html),
  retrieved 2026-08-09 — independent phase/overlap and add-order corroboration.
- Local [BossMod Sophia Unreal implementation](https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Unreal/Un3Sophia)
  — current semantic cross-check only; it is not treated as proof of Extreme IDs or geometry.
