# Alexander - The Fist of the Father

Research date: 2026-08-09. Scope: **Alexander - The Fist of the Father** normal mode only (CFC 112 / A1N), not Savage.

## Stable identity and tracking

- Content Finder Condition `112`: **Alexander - The Fist of the Father**; territory `442`; normal raid; level 60; minimum item level 170; banner image `112095`.
- The local duty packet's AutoDuty route has Faust followed by a single Oppressor node. The exact verified boss fallback is `Oppressor`, `BNpcName` `3747`.
- Tracking is `single-boss`, with Faust as prep. The packet has no objective-index evidence, so the guide deliberately has none. Both the original and Oppressor 0.5 use the same target name identity; no phase trigger is invented.
- The deterministic packet found no BossMod CFC module and no parsed action rows. It therefore supplies no action IDs or cast-bar evidence.

## Prioritized evidence matrix

| Claim                                                     | Player-visible tell                                   | Action                                               | Consequence                                                                               | Evidence                                               | Confidence |
| --------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------- |
| Pink Alarum puddles shrink 3000-Onze Missiles             | Blue missile beams, then tethered Alarums             | Kill each Alarum beneath a beam                      | An uncovered missile causes catastrophic raid damage; two cannot be survived              | FFXIV Pocket Guide, Gamer Escape, vGamerz, FFXIV Guild | High       |
| The two Oppressors must remain separated and die together | Siren / red flash; Oppressor 0.5 arrives              | Tanks split them; balance HP before committing kills | Nearby bosses gain Damage Up; the survivor's Self-destruct wipes                          | FFXIV Pocket Guide, Gamer Escape, vGamerz, FFXIV Guild | High       |
| Quick Landing is proximity damage                         | Both bosses fly up; landing circles pulse on one side | Move to the opposite side                            | Standing near the landing side is high damage and can compound with the paired-boss reset | FFXIV Pocket Guide, vGamerz, FFXIV Guild               | High       |
| Faust's dolls need a dedicated off-tank while Faust dies  | Sturm Dolls repeatedly spawn around Faust             | Burn Faust; off-tank holds dolls                     | Accumulating dolls strengthen / overwhelm the encounter                                   | FFXIV Pocket Guide, vGamerz                            | Medium     |

## Cast and geometry audit

- No `castBar` is published. The sources establish visible blue beams, alarms, arrival, and landing
  circles as better reaction cues, but do not corroborate exact current English cast-bar
  presentation. The authoring packet has no relevant action/cast records.
- No arena visual is published. Although sources consistently describe the entrance and opposite-side landing response, they do not establish a stable player-entry coordinate frame or the random missile-beam positions necessary for a reliable diagram.

## Editorial decisions

- The Alarum/missile conversion is the lead because it has a visible, time-sensitive coordination cue and an immediate wipe outcome.
- Dual-boss separation and simultaneous deaths remain visible support because they are the duty's persistent deadlock condition.
- Quick Landing is included because it is a direct visible proximity reaction and its aftermath requires tanks to re-separate the bosses.
- Routine line, circle, frontal, raidwide, and repeated-damage marker mechanics are omitted from this sparse guide: their telegraphs are conventional and the selected cards cover the normal-mode wipe and death risks.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 112 --format md` (2026-08-09); local revisions:
  ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`, BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Alexander: The Fist of the Father (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/hw/a1)
- [Alexander - The Fist of the Father — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Fist_of_the_Father)
- [FFXIV: Alexander Raid - The Fist of the Father Guide — vGamerz](https://vgamerz.com/ffxiv-alexander-raid-the-fist-of-the-father-guide/)
- [FFXIV Alexander (Normal): quick strategy guide — FFXIV Guild](https://ffxivguild.com/ffxiv-alexander-normal-quick-strategy-guide/)
- [FFXIV data sheets, pinned revision](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm that targeting the original Oppressor advances the single-boss surface exactly once with `BNpcName` 3747, and that Oppressor 0.5 does not retrigger it.
- Confirm current English in-client cast names and whether any cast is a better on-screen cue than the selected beams, alarms, or landing circles.
- Confirm the duty completion event after the paired kill, since no objective index is published.
- Confirm missile coverage requirements and puddle duration in a synced current-client run.
