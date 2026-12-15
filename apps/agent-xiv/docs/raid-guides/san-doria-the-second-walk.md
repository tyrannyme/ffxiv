# San d'Oria: The Second Walk

## Stable identity

- CFC 1058; territory 1304; normal level 100 alliance raid; minimum item level 725; banner image 112614.
- Sequence tracking is target-driven. Objective indexes are intentionally omitted: the authoring
  packet cannot establish their live order.
- Verified `BNpcName` IDs: Faithbound Kirin 14053, Omega, the One 14230, Ultima, the Feared 14231, Kam'lanaut 14043, and Eald'narche 14086.

## Prioritized claims

| Encounter        | Tell                                                                    | Action                                                                     | Consequence                                                                  | Confidence |
| ---------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------- |
| Faithbound Kirin | Kirin is untargetable; two Chiseled Arms spawn; Kirin Captivator begins | Kill both arms, then handle tank towers                                    | The adds must die before the enrage completes                                | High       |
| Ultima and Omega | Ultima draw-in/stun and the green landing zone                          | Cross to the next airship while dodging                                    | The current airship is destroyed; stragglers die                             | High       |
| Kam'lanaut       | Illumed Estoc lines followed by Shield Bash                             | Take the safe side and use the knockback to reach a platform, or immune it | Failing the line/knockback sequence causes deaths/falls                      | High       |
| Eald'narche      | Marked card and swapping tiles                                          | Avoid its cardinal cross and the moved missing tile                        | The cross damages players; standing on the missing tile falls from the arena | High       |

This strict guide excludes ordinary spreads, raidwides, tankbusters, and low-consequence telegraphs. No trash pull had corroborated alliance-wipe or deadlock advice. No visual is published because a stable north/entry/orientation reference was not established.

## Cast audit

- **Kirin Captivator** (action 44467) is a 30-second boss cast in BossMod and is a useful add-check cue in the practitioner guide; published as a cast bar.
- **Shield Bash** (44222) is a 7-second boss cast, explicitly described as the knockback cue; published as a cast bar.
- **Duplicate** (44407) establishes the card-cross danger, followed by **Visions of Paradise** (44405), a 7-second boss cast that cues the phase-two tile swap and is published as the useful cast bar.
- The airship transfer is keyed to the visible draw-in/stun and green destination rather than a single safe cast-bar cue, so it has no `castBar`.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 1058 --format md` (FFXIV datamining
   `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`).
2. [Icy Veins — San d'Oria: The Second Walk Alliance Raid Guide](https://www.icy-veins.com/ffxiv/san-d-oria-the-second-walk-alliance-raid-guide), retrieved 2026-08-09. Corroborates each published mechanic and player action.
3. [Console Games Wiki — San d'Oria: The Second Walk](https://ffxiv.consolegameswiki.com/wiki/San_d%27Oria:_The_Second_Walk), retrieved 2026-08-09. Corroborates duty identity, boss order, and duty objectives.

## Still to check in the game

- Confirm live Duty Information row ordering before adding `objectiveIndex` values.
- Confirm whether a straggler at the airship transfer can prevent the next segment from progressing versus only dying individually; the published card states only the directly evidenced death risk.
- Confirm the exact in-game capitalization of `Ultima, the Feared` in the target watcher and whether an independently verified `BNpcName` ID is exposed live.
- Verify the platform geometry and fall boundary in live play before adding an arena visual.
