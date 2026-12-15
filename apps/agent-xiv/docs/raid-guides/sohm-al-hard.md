# Sohm Al (Hard)

Status: unreviewed, generated 2026-08-09. Scope is exactly **Sohm Al (Hard)**, CFC `221`, not the
level-53 normal Sohm Al (CFC `37`).

## Stable identity and tracking

- Local CFC row: territory `617`; dungeon/hard; level `60`; minimum item level `230`; banner `112215`.
- Local AutoDuty route has three boss stops in this order. Its route establishes order only.
- `BNpcName` identities: the Leightonward `5529`, Gowrow `5530`, lava scorpion `5531`.
- Tracking is `sequence`, through these verified target IDs. Objective indexes are intentionally omitted:
  practitioner pages list six Duty Information rows, but the packet cannot verify their live indexes.

## Prioritized claims

| Encounter        | Player-visible cue                                   | Command                                      | Why included                                                          | Confidence |
| ---------------- | ---------------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------- | ---------- |
| The Leightonward | Small sacs, then a large proximity-marked sac        | Dodge small sacs; run far from the large sac | Repeating, escalating proximity and ground-AoE sequence               | High       |
| Gowrow           | Limb/tail/charge poses; red glow after Volcanic Howl | Leave the shown front, rear, or charge line  | The boss has no useful cast bars and hits apply Infirmity             | High       |
| Lava Scorpion    | Red arrow before Flying Press                        | Drop the jump puddle at the edge             | Growing lava puddles permanently restrict the already-shrinking arena | High       |
| Lava Scorpion    | Hiss adds                                            | Kill the Scorpion's Claw first               | Borehole creates another lava puddle; later waves have two Claws      | High       |

## Cast audit

No `castBar` is published. Gowrow's meaningful attacks are explicitly unmarked and pose-telegraphed.
The other published cards are more reliably cued by spawned hazards, target markers, or add appearance;
the local action sheet alone cannot establish a visible, useful cast bar. Action IDs are consequently
also omitted rather than inferred.

## Sources

1. Local `ContentFinderCondition.csv` row 221 and `BNpcName.csv` rows 5529–5531, FFXIV datamining
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. Local AutoDuty route, `(617) Sohm Al (Hard).json`, revision
   `b0547001a582587ded977d08cb4c54fce7d42df7` (route order only).
3. [Console Games Wiki: Sohm Al (Hard)](https://ffxiv.consolegameswiki.com/wiki/Sohm_Al_%28Hard%29),
   retrieved 2026-08-09.
4. [Gamer Escape: Sohm Al (Hard)](https://ffxiv.gamerescape.com/wiki/Sohm_Al_%28Hard%29), retrieved
   2026-08-09.
5. [Game8: Sohm Al (Hard)](https://game8.jp/ff14/327596), retrieved 2026-08-09.

## Still to check in the game

- Confirm hard-targeting IDs `5529`, `5530`, and `5531` advances each section exactly once in CFC 221.
- Confirm the UI preserves the lower-case game-sheet target names while displaying the section labels.
- Confirm no patch-level presentation change has made a named cast bar a better reaction cue than the
  published visual tells.
- No arena diagram: platform orientation and the final boss's safe geometry were not independently
  verified.
