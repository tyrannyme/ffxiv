# Saint Mocianne's Arboretum

Status: generated and unreviewed, 2026-08-09. Scope is exactly the Heavensward normal duty
**Saint Mocianne's Arboretum**, CFC `41`, not Saint Mocianne's Arboretum (Hard), CFC `788`.

## Stable identity and tracking

The local duty packet establishes CFC `41`, territory `511`, dungeon/normal, level `60`, minimum
item level `170`, item-level sync `240`, and banner `112116`. The English CFC sheet names the duty
exactly. The route has three boss stops in the expected order. Exact `BNpcName` rows, verified from
the local English sheet, are Rose Garden `4653`, queen hawk `4656`, and Belladonna `4658`.

The guide uses target-only `sequence` tracking. Although current practitioner material lists the
six Duty Information objectives, the zero-based live row mapping was not verified; no
`objectiveIndex` values are authored.

## Prioritized evidence matrix

| Encounter   | Visible tell and response                                                                 | Consequence                                                                      | Evidence                                 | Decision        |
| ----------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------- | --------------- |
| Rose Garden | Balloon-like Rose Hips appear after the rotating breath; kill all of them.                | A surviving hip explodes in heavy room-wide damage.                              | Console Games Wiki, Ludens               | High; lead      |
| Rose Garden | Boss and seedlings rotate frontal breath cones; circle behind the sweep.                  | The breath applies poison, paralysis, and slow.                                  | Console Games Wiki, Nyacchi, Ludens      | High; support   |
| Queen Hawk  | Tethered Knight Hawks appear while Queen Hawk is invulnerable; burn them.                 | Repeated room-wide damage grows stronger until the add check ends.               | Console Games Wiki, Nyacchi, Ludens      | High; lead      |
| Queen Hawk  | Two edge groups of bees form; take their gap.                                             | Their untelegraphed crossing columns hit across the arena.                       | Console Games Wiki, Nyacchi, Ludens      | High; support   |
| Belladonna  | Frond Fatale casts while Bloated Bulbs paint yellow circles; face away and avoid circles. | Gaze charm walks players into circle damage and stacking Magic Vulnerability Up. | Action sheet, Console Games Wiki, Ludens | High; lead      |
| Belladonna  | Three Lilies of the Saint appear; kill before Decay.                                      | Survivors add room-wide damage and Magic Vulnerability Up.                       | Gamer Escape, Zona MMORPG                | Medium; support |

## Cast-bar audit

Only `Frond Fatale` is published as a cast bar. The local Action sheet confirms exact English name,
action `5216`, and a four-second cast; the current Console Games Wiki explicitly identifies it as
the player reaction cue for the gaze. `Atropine Spore` (`5215`, four seconds) and `Decay` (`5223`,
twelve seconds) are real casts, but their visible player-facing timing was not independently
established for this guide, so they receive no `castBar` field. The first two bosses' valuable
cues are add/tether/formation states rather than a sufficiently evidenced exact cast bar.

No action ID is assigned to a card without an exact local match. No arena visual is authored:
none of the commands requires compass-relative geometry, and no screenshot/video orientation pass
verified one.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 41 --format md`; datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [Console Games Wiki: Saint Mocianne's Arboretum](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Saint_Mocianne%27s_Arboretum&oldid=1497076)
  — current objectives and detailed boss tells.
- [Nyacchi strategy notes](https://www.nyacchi.com/mociannes-arboretum/) — independent current
  confirmation of Rose Garden and Queen Hawk responses.
- [Ludens mechanic guide](https://www.ludens.com.tw/ff14-saint-mociannes-arboretum-guide/) — current
  independent synthesis of all three priority mechanics.
- [Gamer Escape: Saint Mocianne's Arboretum](https://ffxiv.gamerescape.com/wiki/Saint_Mocianne%27s_Arboretum)
  and [Zona MMORPG guide](https://www.zonammorpg.com/2016/05/09/final-fantasy-xiv-saint-moccianes-arboretum-guia/)
  — independent corroboration for the Lily/Decay add check; retain medium confidence pending a
  current synced run.
- [FFXIV datamining Action sheet](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv)
  and [BNpcName sheet](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv)
  — exact English action and target identities.

## Still to check in the game

- Verify each target watch advances exactly once in territory `511`, and only then map objective
  indexes to the live Duty Information list.
- Confirm the exact visible cast-bar presentation and timing for Frond Fatale on a current synced
  client; it is published because the current local data and practitioner evidence agree.
- Verify whether the Lily add check remains consequential at current item-level sync before raising
  it above medium confidence.
- Test Queen Hawk's edge-bee lane timing and the tethered-add damage ramp in a current synced run.
- No live-game or UI visual pass was available while authoring.
