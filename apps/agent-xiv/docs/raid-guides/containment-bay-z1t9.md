# Containment Bay Z1T9

Status: AI-authored, unreviewed guide. Researched 2026-08-09.

## Stable identity

- CFC 223 — **Containment Bay Z1T9**; trial, normal, level 60, minimum item level 235.
- Territory 637; `ContentFinderCondition.Image` 112212.
- The Lodestone’s current duty entry independently confirms the level, party composition, time limit, and normal-duty identity.
- Zurvan is `BNpcName` 5567. The Execrated add identities are present in current local game data (`will` 5569, `wit` 5570, `wile` 5571, `thew` 5572), but only Zurvan is used as a watch trigger.

## Tracking

- `single-boss`, entering on target `Zurvan` / `BNpcName` 5567.
- No objective index: the packet cannot verify Duty Information rows.
- No phase triggers: normal-mode phase action identities and live behavior were not verified by the packet.

## Prioritized claims

| Priority | Observable cue                                                         | Action                                                            | Evidence / confidence                                                                                                  |
| -------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Lead     | Infinite Fire or Infinite Ice assignment followed by red/white meteors | Soak the meteor matching the assigned color.                      | Console Games Wiki’s normal guide is explicit. High.                                                                   |
| Support  | Starting platform quarters fall                                        | Exit the falling quarter; tanks face Metal Cutter away.           | Both sources describe the lethal platform collapse and frontal cleave. High.                                           |
| Support  | Ice beneath Zurvan and named ice attacks                               | Behind for Biting Halberd; close for Ciclicle; edge for Tail End. | Console Games Wiki gives the normal sequence; Fandom distinguishes normal’s telegraphed versions from Extreme. Medium. |
| Support  | Execrated Wit appears with Wills                                       | Kill Wit first while tanks hold Wills.                            | Console Games Wiki’s normal add-wave instructions. High.                                                               |

## Cast audit

No `castBar` fields were published. Local Action data has same-named historical actions, but the CFC packet has no normal-mode action mapping, and the researched reaction cues are visible debuffs, telegraphs, adds, and platform state rather than a confirmed useful cast bar. No cast action IDs were published for the same reason.

## Sources

- Square Enix, [Eorzea Database: Containment Bay Z1T9](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8ff3c52798c/) — current normal-duty identity (Patch 7.51), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — `ContentFinderCondition` 223, `TerritoryType` 637, and `BNpcName` IDs.
- [Console Games Wiki: Containment Bay Z1T9](https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_Z1T9) — normal-mode mechanic and add guidance, retrieved 2026-08-09.
- [Final Fantasy Wiki: Containment Bay Z1T9](https://finalfantasy.fandom.com/wiki/Containment_Bay_Z1T9) — normal versus Extreme telegraph comparison and mechanics cross-check, retrieved 2026-08-09.

## Still to check in the game

- Verify normal-mode target-spawn behavior and whether target detection advances exactly once.
- Verify the player-facing color/debuff presentation and meteor soak behavior at level sync.
- Verify which normal casts are visibly presented and useful enough for future `castBar` fields.
- Verify platform-collapse timing, north/orientation, and all geometry before adding a visual.
