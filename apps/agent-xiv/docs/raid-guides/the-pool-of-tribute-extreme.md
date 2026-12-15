# The Pool of Tribute (Extreme)

## Stable identity

- CFC 244: **The Pool of Tribute (Extreme)**; territory 677; Stormblood level 70 Extreme trial; minimum item level 300; banner image 112245.
- Live target identity: Susano is `BNpcName` 6221. The sword is `Ame-no-Murakumo`, `BNpcName` 6225. The deterministic packet found no AutoDuty route or BossMod CFC module, so no BossMod OID or BNpcBase identity was substituted.
- Tracking is `phased-single-boss`: Susano target → Ame-no-Murakumo target → action 8226 (`Ame-no-Murakumo`) for the post-sword split arena. No Duty Information objective index is claimed.

## Prioritized synced claims

| Claim                                                                       | Player-visible tell                               | Action                                                                     | Consequence                                                                    | Evidence                                            | Confidence |
| --------------------------------------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------- | ---------- |
| Extreme has two sword clashes; the clash tank and orb tank swap             | Giant sword and Blade's Shadow interaction appear | Tank starts ATM; other tank takes orbs NE, SE, SW, NW; kill each sword     | Failed ATM or surviving sword wipes; clash debuff prevents one tank doing both | Console Games Wiki, Pocket Guide, Accomp            | High       |
| Churning punishes moving or acting at expiry                                | Die countdown appears at 3 seconds                | Sheathe and stop completely; in puddle overlap, move once, stop, then move | Heavy damage and Lightning Resistance Down                                     | Console Games Wiki, Pocket Guide                    | High       |
| Yata-no-Kagami sets a thin Seasplitter safe lane and is followed by a stack | Red-arrow target / quoted line                    | Use the line to the knocked-back player, then stack                        | Seasplitter damage and resistance down; failed Brightstorm stack               | Console Games Wiki, Pocket Guide                    | High       |
| Stormsplitter needs mitigation and a swap                                   | `Stormsplitter` cast                              | Take it alone, mitigate, swap after                                        | High tank damage and Slashing Resistance Down II                               | Console Games Wiki, Pocket Guide, local Action data | High       |
| Levinbolt asks either marked players or the rest of party to cross          | Purple markers on a split arena                   | Normal: marked cross; stun variant: unmarked cross                         | Lightning AoEs hit the marked half                                             | Console Games Wiki, Pocket Guide, Accomp            | High       |
| Hidden Gate needs the correct prison broken                                 | Trapped DPS's prison shuffles with decoys         | Track / mark the prison and break it                                       | Sealed Gate kills the prisoner                                                 | Console Games Wiki, Pocket Guide                    | High       |

## Normal and unrestricted boundary

The level 63 normal fight has one sword sequence; CFC 244 adds Dark Levin, a second clash, and tank responsibility rotation. The synced guide is therefore not a normal-mode walkthrough. Unrestricted entry allows greater damage but does not remove the forced sword sequence; no solo strategy is asserted.

## Cast audit

- `Stormsplitter` (Action 8227) is a 2.4-second cast in the local English Action sheet and both practitioner guides describe it as the tankbuster; it is the only card given cast-bar treatment.
- Churn/Churning, Yata-no-Kagami, Blade Shadow, Levinbolt, the Hidden Gate, and the sword phase are keyed to visible markers, targetable actors, or mechanic state instead of claimed cast bars. `Ame-no-Murakumo` action 8226 is only a phase-tracking trigger, not a cast-bar cue.

## Sources

1. [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining), local revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC, territory, `BNpcName`, and Action sheets.
2. [Console Games Wiki — The Pool of Tribute (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Pool_of_Tribute_(Extreme)>), oldid 1511366, retrieved 2026-08-09: phase sequence, obligations, and final-phase variations.
3. [FFXIV Pocket Guide — The Pool of Tribute (Extreme)](https://ffxiv.guide/sb/susano-extreme), retrieved 2026-08-09: player-facing tells, orb order, cast cue, and final-phase actions.
4. [Accomp — Susano Extreme Guide](https://accomp.me/ffxiv-susano-extreme-guide/), retrieved 2026-08-09: independent tank/orb/Levinbolt confirmation.

## Still to check in the game

- Confirm Agent Bridge emits action 8226 reliably at the post-sword transition; fall back to manual phase browsing if it does not.
- Confirm the targetable `Ame-no-Murakumo` live object uses BNpcName 6225 in CFC 244, and that phase navigation advances only once through both sword appearances.
- Verify the restricted run in-game, including target timing, ATM failure/recovery behavior, and the late Levinbolt/Thunderhead/Seasplitter overlaps. No arena diagram is supplied because a stable north/boss-facing frame was not verified.
