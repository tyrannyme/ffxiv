# Amdapor Keep (Hard)

Status: unreviewed, generated 2026-08-09. Scope is exactly **Amdapor Keep (Hard)**, CFC `29` — not
normal Amdapor Keep (CFC 14).

## Stable identity and tracking

- CFC `29`; territory `189`; level `50`; minimum item level `90`; dungeon/hard; banner `112077`.
- The three ordered bosses are Anchag, Boogyman, and Ferdiad. Local route data and the current
  Console Games Wiki duty page agree on that ordering.
- Verified BNpcName candidates: Anchag `3272`; boogyman `3274` and `3275`; Ferdiad `3280`.
- Tracking is `sequence` through target watches only. Objective indexes are deliberately omitted:
  the duty objectives establish order but do not verify the live zero-based Duty Information row.

## Prioritized claims and cast audit

| Encounter | Claim / visible reaction                                                                                                        | Evidence                                                          | Confidence |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------- |
| Anchag    | A red target marker precedes Yggr; the marked player hides behind an intact statue. Preserve statues by keeping attacks clear.  | Console Games Wiki; FFXIV Info; GameSkinny                        | High       |
| Anchag    | Valfodyr is a following rectangular charge that can destroy statues; bait it away.                                              | Console Games Wiki; FFXIV Info; GameSkinny                        | Medium     |
| Boogyman  | Kill Luminescence, take its ground buff, and let it expire by an invisible boss to reveal it. At the split, reveal both copies. | Console Games Wiki; FFXIV Info; BossMod visibility implementation | High       |
| Boogyman  | Prioritize the Bloodmoon Martyr in the later add set.                                                                           | Console Games Wiki; Gamer Escape                                  | Medium     |
| Ferdiad   | Wild Card tethers adds while an expanding AoE grows; kill all adds, with late Troubadour first.                                 | FFXIV Info; GameSkinny; Eorzean Tavern                            | High       |
| Ferdiad   | Suppuration traps a player as Jester's Reep's frontal cone comes; free the target then dodge.                                   | FFXIV Info; GameSkinny; Nyacchi                                   | High       |

No `castBar` fields or action IDs are published. The available sources name abilities but do not
independently demonstrate an exact, visible cast bar that is a useful reaction cue; each card instead
uses a player-visible marker, disappearance, add/tether, or telegraph. No arena visual is included:
orientation and geometry were not verified.

## Source notes

- Authoring packet: `pnpm guides:packet -- --cfc 29 --format md` (2026-08-09); game-data revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`;
  BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Console Games Wiki duty page](https://ffxiv.consolegameswiki.com/wiki/Amdapor_Keep_%28Hard%29)
  was current when retrieved and confirms duty identity, boss order, Anchag's statue response, and
  Boogyman's visibility/add behavior.
- [FFXIV Info guide](https://www.ffxivinfo.com/dungeons/amdapor-keep-hard) supplies independent
  mechanic details for all three bosses.
- [GameSkinny guide](https://www.gameskinny.com/tips/ffxiv-the-amdapor-keep-hard-dungeon-guide/)
  corroborates Anchag and Ferdiad details; it is a patch-2.5 source and should be live-checked.
- [BossMod Boogyman module](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D31AmdaporKeepHard/D312Boogyman.cs)
  corroborates the Invisible, Irradiated, and Luminescence relationship but does not establish
  player-facing cast presentation.

## Still to check in the game

- Verify whether both Boogyman BNpcName variants can appear as targetable boss identities.
- Confirm target watches advance in a live duty and map their objective indexes only if the bridge
  exposes a verified row mapping.
- Confirm the red marker / Yggr timing and whether Valfodyr's travel reduction is still meaningful
  at current sync.
- Check Ferdiad's later add priority under a current synced run, especially the interaction of a
  trapped DPS with Troubadour's tether.
