# Deltascape V3.0

## Stable identity

| Field                    | Value                                                   | Evidence                                                          |
| ------------------------ | ------------------------------------------------------- | ----------------------------------------------------------------- |
| Content Finder Condition | `254`, Deltascape V3.0; Normal raid; level 70; iLvl 295 | Local `ContentFinderCondition` row 254                            |
| Territory                | `693`                                                   | Local `ContentFinderCondition` row 254                            |
| Boss watch               | Halicarnassus, `BNpcName` `5633`                        | BossMod O3N module `NameID`; local `BNpcName` sheet               |
| Tracking                 | `single-boss`                                           | One targetable boss; no independently verified phase-three signal |

The assigned duty is Normal only. CFC 258, **Deltascape V3.0 (Savage)**, was excluded.

## Prioritized claims

| Priority  | Tell                                                     | Player action                                                 | Consequence                                                                     | Confidence |
| --------- | -------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------- |
| Lead      | `the Playing Field` makes shield, cross, and sword tiles | Take the tile matching tank/healer/DPS role before `the Game` | Wrong or empty tiles deal heavy damage and apply Vulnerability Up / Damage Down | High       |
| Support   | `Ribbit` cast and boss facing                            | Go behind the boss; deliberately take it only for frog panels | Broad frontal turns players into frogs; frog panels require frog form           | High       |
| Support   | Blue/dark board plus Mindjack direction                  | Face to finish Forced March on blue                           | Queen's Waltz hits dark tiles directly after the march                          | High       |
| Reference | Great Dragon appears from `Place Token`                  | Tank it and aim its frontal away                              | Frost Breath is an untelegraphed, significant frontal cleave                    | High       |

The board/role solve is the lead because it is group-wide, role-specific, and heavily punishes an
empty or mismatched tile. No arena visual: evidence establishes tile safety but not a sufficiently
verified player-facing north/orientation.

## Cast audit

Local Action data and the BossMod O3N module verify the following timed casts: `the Playing Field`
(`8960`, 3.0s), `the Game` (`9325`, 5.0s), `Ribbit` (`9318`, 4.0s), `Panel Swap` (`8964`, 3.0s),
and `Place Token` (`8955`, 3.0s). Practitioner sources describe each as a visible reaction cue, so
the guide includes cast-bar treatment. `Mindjack` is named only as the observable directional march;
its exact English action ID was not established locally and is not used for tracking or cast metadata.

`Frost Breath` is intentionally plain text: BossMod identifies it as an uncast add frontal. The later
desert escape, phase-three reapers, and frog-board sequence are omitted from this sparse guide:
they are lower frequency in contemporary overgeared Normal runs, and the available local module does
not establish all phase-three action identities.

## Sources and conflicts

- Local: `ContentFinderCondition.csv`, `BNpcName.csv`, `Action.csv`; BossMod revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `O3NHalicarnassus.cs`.
- [FFXIV Pocket Guide — Normal](https://ffxiv.guide/sb/o3): role/frog boards, forced march, dragon,
  current Normal phase ordering.
- [FFXIV Console Games Wiki — Normal](https://ffxiv.consolegameswiki.com/wiki/Deltascape_V3.0):
  tile effects, blue-board safety, dragon, and phase-three exceptions.
- [NowFF14 — Normal Duty Finder strategy](https://nowff14.blogspot.com/2020/11/Deltascape-V3-0.html):
  current-Duty-Finder framing and cast-visible cues.
- [Accomp Normal guide](https://accomp.me/omega-deltascape-guide-normal/) and
  [FFXIV Guild Normal quick guide](https://ffxivguild.com/ffxiv-current-raid-normal-difficulty/):
  independent concise corroboration.

Sources agree on the published reactions. They vary in phase count and how much of the older,
longer sequence a modern Duty Finder group sees; the guide consequently avoids phase labels and
unverified phase tracking.

## Still to check in the game

- Verify the bridge reports CFC 254 and target `BNpcName` 5633 for the live Halicarnassus actor.
- Confirm the action names remain English cast-bar text in a live client, especially lowercase
  `the Playing Field`, `the Game`, and `Panel Swap`.
- Confirm whether phase changes can be tracked without causing a manual-reader page jump; no phase
  tracking is published until that signal is verified.
- Test frog-board timing after Ribbit and role-board failure behavior at current item level.
