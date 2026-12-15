# Yuweyawata Field Station

## Stable identity

- Content Finder Condition `1008`; territory `1242`; normal level 100 dungeon; minimum item level 690; banner image `112584`.
- Tracking mode: `sequence`. Duty Information objective indexes were not verified, so tracking is by target identities only.
- Boss BNpcName IDs: Lindblum Zaghnal `13623`, Overseer Kanilokka `13634`, Lunipyati `13610`.
- Local route order (AutoDuty): Lindblum Zaghnal → Overseer Kanilokka → Lunipyati.

## Prioritized claims

| Encounter          | Tell                                                        | Action                                                 | Consequence                                                                       | Evidence                                  | Confidence |
| ------------------ | ----------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------- | ---------- |
| Lindblum Zaghnal   | Raw Electropes appear with filling progress bars            | Kill the most-filled add first while dodging circles   | Two completed Electrifies can wipe the group                                      | ConsoleGamesWiki, Game8, BossMod          | High       |
| Overseer Kanilokka | Spinning hand and edge paths during Lost Hope → Necrohazard | Tap movement into a clear path; reach the wall         | The large central proximity hit is lethal or near-lethal without maximum distance | ConsoleGamesWiki, Game8, NowFF14, BossMod | High       |
| Lunipyati          | Boss proximity marker followed by circling ring AoEs        | Move far for the hit, then sprint ahead of the circles | Hits stun/knock up; the arena center is a death pit after Crater Carve            | ConsoleGamesWiki, Game8, NowFF14, BossMod | High       |

## Cast audit

- **Lost Hope** (`40645`) is a verified five-second boss cast and a useful cue for the hand-controlled movement sequence; **Necrohazard** (`40646`) follows it. The published card exposes both names.
- **Beastly Roar** (`40610`) is a verified eight-second boss cast and a useful cue for the proximity/ring sequence. The published card exposes it.
- **Electrify** (`40634`) is a 16-second Raw Electrope cast, but the useful player cue is the add's visible filling progress bar, not its cast bar; no cast-bar field is published.
- Other current-action names and shapes were checked against the local BossMod modules, but omitted from this deliberately sparse guide.

## Evidence and conflicts

- [ConsoleGamesWiki: Yuweyawata Field Station](https://ffxiv.consolegameswiki.com/wiki/Yuweyawata_Field_Station) — current duty and boss mechanic summaries; retrieved 2026-08-09.
- [Game8: Yuweyawata Field Station guide](https://game8.jp/ff14/641319) — independent current encounter walkthrough; retrieved 2026-08-09.
- [NowFF14: Yuweyawata Field Station guide](https://nowff14.blogspot.com/2024/11/FF14-Yuweyawata-Field-Station.html) — independent cast/tell walkthrough; retrieved 2026-08-09.
- Local `.repos/BossMod/BossMod/Modules/Dawntrail/Dungeon/D09Yuweyawata/` at `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — target identity, action IDs, cast durations, and shape support.

No material mechanic conflicts among the sources were carried into the guide. The publications describe the Lunipyati ring movement from different player-relative perspectives; the card deliberately uses the unambiguous instruction to stay ahead of the incoming circles.

## Still to check in the game

- Confirm current Duty Information objective indexes and whether live tracking advances exactly once per boss.
- Confirm live cast-bar visibility for Lost Hope and Beastly Roar on the current client.
- No arena visual was authored: its orientation is not independently verified.
