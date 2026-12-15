# Ala Mhigo

## Stable identity

- **Duty:** Ala Mhigo — CFC 247; territory 1146; normal dungeon; level 70; minimum item level 280; banner image 112231.
- **Tracking:** `sequence`. No Duty Information objective indices were established, so every section uses a target trigger only.
- **Boss BNpcName IDs:** `6037` magitek scorpion; `6038` Aulus mal Asina; `6039` Zenos yae Galvus. These are BNpcName rows, not BossMod OIDs.

## Prioritized claims

| Encounter        | Tell                                           | Player action                                                                  | Evidence                         | Confidence |
| ---------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------- | ---------- |
| magitek scorpion | Target Search circles overlap Tail Laser       | Bait circles at the edge, then keep out of the front/rear laser lanes.         | Thonky; Game8; BossMod           | High       |
| Aulus mal Asina  | Magitek Disruptor then Mindjack tether         | Return along the tether to the body while dodging Bit attacks.                 | Thonky; Game8; BossMod           | High       |
| Aulus mal Asina  | Bits activate while Demimagicks marks everyone | Spread, then resolve the Bit circle/donut pattern without overlapping markers. | Thonky; Game8; BossMod           | High       |
| Zenos yae Galvus | Aether Transfer gauge and three swords         | Destroy all swords before the gauge fills while handling their telegraphs.     | Thonky; Game8; Dr Coker; BossMod | High       |
| Zenos yae Galvus | Art of the Swell cast                          | Move close enough to avoid the damaging outer edge after knockback.            | Thonky; Game8; BossMod           | High       |
| Zenos yae Galvus | Art of the Sword cast                          | Spread to avoid overlapping player-targeted lines.                             | Thonky; Game8; BossMod           | High       |
| Zenos yae Galvus | Lightless Spark tether and cast                | Tether target baits the cone away; party avoids its direction.                 | Thonky; Game8; BossMod           | High       |

## Cast audit

The published reaction cards use exact English action-sheet names and only timed casts that practitioner sources identify as encounter cues:

- `Target Search` (8262, 3.0s) → `Tail Laser` (8264, 2.0s; later variants also exist).
- `Magitek Disruptor` (8272, 3.0s) → `Mindjack` (8270, 3.0s).
- `Order to Fire` (8280, 3.0s) → Bit casts `Aetherochemical Grenado` (8282, 3.5s) and `Integrated Aetheromodulator` (8283, 3.0s).
- `Art of the Swell` (8293, 6.0s), `Art of the Sword` (8296, 5.5s), and `Lightless Spark` (8299, 3.0s).

The Aether Transfer card intentionally has no cast bar: its useful cue is the untargetable boss, swords, and duty gauge rather than a verified cast-bar cue.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 247 --format md` (generated 2026-08-09), from FFXIV
  Datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, BossMod revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, and AutoDuty revision
  `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [Thonky — Ala Mhigo Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/ala-mhigo), retrieved 2026-08-09 (page updated 2023-10-05).
- [Game8 — Ala Mhigo guide](https://game8.jp/ff14/328344), retrieved 2026-08-09 (updated 2026-03-12): current practitioner corroboration.
- [Dr Coker Gaming — Ala Mhigo (Duty)](https://drcokergaming.com/ffxiv/dungeons/Ala%20Mhigo%20%28Duty%29), retrieved 2026-08-09.
- Local BossMod modules: `.repos/BossMod/BossMod/Modules/Stormblood/Dungeon/D06AlaMhigo/`.

## Conflicts and checks left

- Older guide wording describes enemies during Mindjack differently; current Game8 evidence describes Bits and the 6.4 rework note reports Deathclaw removal. The guide therefore avoids naming the uncertain adds and says “Bits.”
- Confirm in live play: cast-bar visibility and exact sequencing of the listed casts; target case/name behavior in Agent Bridge; duty completion and automatic advancement; whether Target Search puddle placement at the edge ever obstructs the intended overlap safe space.
- No arena diagram is included: the player entry/north reference and all hazard orientations were not verified from live footage.
