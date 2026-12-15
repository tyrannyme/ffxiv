# Containment Bay Z1T9 (Extreme)

Status: AI-authored, unreviewed guide. Researched 2026-08-09.

## Stable identity

- CFC 224 — **Containment Bay Z1T9 (Extreme)**; trial/extreme, level 60, minimum item level 250.
- Territory 638; `ContentFinderCondition.Image` 112213.
- Zurvan is `BNpcName` 5567. The deterministic packet found no CFC-specific BossMod module or action mapping, so target identity—not a guessed OID—is the sole tracking trigger.

## Tracking

- `single-boss`, entering on target `Zurvan` / `BNpcName` 5567.
- No objective index or phase triggers: the packet cannot establish Duty Information rows, and no live bridge verification was available.
- No arena visual: Soar orientation depends on Zurvan's facing and group waymarks. The available sources describe alternate patterns but do not establish a universal, player-facing coordinate frame.

## Prioritized claims

| Priority | Observable cue                                                                 | Action                                                                                                                             | Consequence / evidence                                                                                                     |
| -------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Eight red/blue Broken Seal towers while same-color Fire/Ice tethers are active | Keep tether pairs close and soak empty towers matching the debuff. Read cross / inner ring / outer ring for behind / edge / close. | Empty towers are raid damage; wrong-color towers are likely lethal. Console Games Wiki and FFXIV Pocket Guide agree. High. |
| Support  | Soar lanes, then Flame Halberd circles                                         | Use the agreed safe spots, avoid Twin Spirit lanes, and do not overlap marked players.                                             | A high-cost combined lane/spread check. Console Games Wiki, Pocket Guide, and XIV JP Raids agree. High.                    |
| Support  | Southern Cross cast and the ice-attack names                                   | Stack behind during Southern Cross, rotate out together, then resolve Biting = behind, Tail = edge, Ciclicle = close.              | The puddles and large AoEs inflict high damage/Vulnerability Up. Console Games Wiki and Pocket Guide agree. High.          |
| Support  | Wit begins Meteor; Wile readies gaze                                           | Kill Wit before Meteor and face away from Wile; tanks split Wills.                                                                 | Meteor is a wipe; Fear can run players out. Console Games Wiki, Pocket Guide, and XIV JP Raids agree. High.                |
| Support  | One healer stack marker plus the other healer's Cool Flame                     | Stack everyone except the Cool Flame target.                                                                                       | Resolves concurrent stack/spread. Console Games Wiki and Pocket Guide agree. High.                                         |
| Support  | Main tank is knocked back and stunned; line marker follows                     | Aim knockback inward; off-tank fronts the line share.                                                                              | Prevents an edge death and stabilizes the wild charge. Console Games Wiki and Pocket Guide agree. High.                    |

## Cast audit

- **Southern Cross** and **Biting Halberd** publish a `castBar`: Console Games Wiki explicitly identifies Southern Cross as a cast-resolution cue and Biting Halberd as a five-second cast; current Action data contains matching rows 7260 and 7257. Both names are useful reactions in the ice sequence.
- **Meracydian Meteor** publishes a `castBar`: it is a long, wipe-causing cast that is the sole priority cue for Execrated Wit. **Meracydian Fear** is retained as its follow-up gaze name, not a standalone priority.
- No `castBar` is published for Soar, Broken Seal, Demonic Dive, Cool Flame, or The Demon's Claw. Their useful player cues here are lanes, towers, role markers, or the knockback/line marker; the packet does not map their exact Extreme action IDs or prove cast-bar presentation.

## Normal versus unsynced

- This artifact is **Extreme-only** (CFC 224). Do not apply its tether/tower, Soar, add, or combined-mechanic advice to normal mode (CFC 223).
- At unrestricted levels, groups often skip Soar, add waves, or later rotations through damage. The guide intentionally describes the synced / minimum-item-level failure points; skipped mechanics are not evidence that they are absent.

## Sources

- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — `ContentFinderCondition` 224, territory 638, banner 112213, `BNpcName` 5567, and matching Action rows.
- [Console Games Wiki: Containment Bay Z1T9 (Extreme)](https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_Z1T9_%28Extreme%29) — current Extreme mechanic, cast, and role-resolution reference, retrieved 2026-08-09.
- [FFXIV Pocket Guide: Containment Bay Z1T9 (Extreme)](https://ffxiv.guide/hw/zurvan-extreme) — independent Soar, tower, ice, add, and knockback guidance, retrieved 2026-08-09.
- [XIV JP Raids: Zurvan EX](https://xivjpraids.com/3.0_heavensward/extreme_trials/zurvan/) — contemporary party-position shorthand for Soar, adds, Southern Cross, and Broken Seal, retrieved 2026-08-09.

## Still to check in the game

- Confirm target detection for Zurvan advances once on a synced Extreme pull.
- Confirm the exact in-game cast presentation of Southern Cross, Biting Halberd, and Meracydian Meteor, including whether the listed historical Action rows are the active Extreme IDs.
- Confirm Soar's current safe-lane geometry, boss-facing relationship, and the party's preferred regional waymark plan before adding a visual.
- Confirm post-revive Fire/Ice/tower handling and live phase thresholds at level sync.
