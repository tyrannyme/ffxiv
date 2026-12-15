# The Second Coil of Bahamut - Turn 2

## Stable identity

- CFC 99: **The Second Coil of Bahamut - Turn 2**; normal raid, level 50, iLvl 95; territory 356;
  banner `112039`. Local `ContentFinderCondition` row and generated duty catalog agree.
- Single boss: Melusine, exact `BNpcName` row **2610**. The deterministic packet finds no verified
  BossMod module and no Duty Information objective indexes.
- Tracking is therefore `single-boss`, using the defensive target name and verified BNpcName ID;
  no objective indexes or speculative phase transitions are published.

## Prioritized synced claims

| Priority | Tell                                | Action                                                          | Consequence                                                   | Evidence                                           |
| -------- | ----------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------- |
| Lead     | Cursed Voice countdown              | Aim its cone away; use it to stone a Renaud                     | Party petrification or permanent Damage Up on Melusine/lamiae | Console Games Wiki; FFXIV Info                     |
| Support  | Cursed Shriek countdown (80%+)      | Stand behind a stoned Renaud, with a gap from its target circle | Arena-wide petrification if its line of sight is unblocked    | Console Games Wiki; FFXIV Info                     |
| Support  | Later adds / purple Discipline ring | Burn adds; leave the ring before its burst                      | Add damage or delayed floor burst overwhelms the party        | Console Games Wiki; FFXIV Info                     |
| Support  | Petrifaction cast; Allagan Venom    | Look away; healer Esunas Venom                                  | Petrification or continuing party damage                      | Console Games Wiki; FFXIV Info; local Action sheet |

The guide keeps unsynced play in its own prep section. Its only shortcut is to burn Melusine and
react only to mechanics that appear; it must not override the synced instructions if a threshold is
reached.

## Cast-bar audit

- **Petrifaction**: published with `castBar`. The current mechanic reference explicitly describes a
  cast followed by a gaze reaction, and local Action row 1969 confirms the exact English action name.
- **Cursed Voice** and **Cursed Shriek**: no `castBar`. Their useful reaction cue is the affected
  player's visible countdown, not the boss cast; local action rows 1964 and 1967 are retained only
  as corroborating identity evidence.
- **Discipline**, add attacks, and cleaves: omitted from cast-bar presentation. The selected cards
  react to floor color, add appearance, or positioning instead.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 99 --format md` (generated 2026-08-09), based on
   ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; it verifies CFC, territory,
   Melusine BNpcName candidate, and reports the lack of BossMod CFC module.
2. [The Second Coil of Bahamut - Turn 2 — Console Games Wiki](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Second_Coil_of_Bahamut_-_Turn_2&oldid=1467197), retrieved 2026-08-09.
3. [Second Coil of Bahamut Turn 2 Raid — FFXIV Info](https://www.ffxivinfo.com/raids/second-coil-of-bahamut-turn2), retrieved 2026-08-09.
4. Local `.repos/ffxiv-datamining/csv/en/Action.csv`: rows 1964 (`Cursed Voice`), 1967 (`Cursed
Shriek`), and 1969 (`Petrifaction`).

## Conflicts and checks left

- Older sources disagree in detail about Renaud handling and phase thresholds; the published cards
  retain only the shared safe actions. No arena visual is included: north, entry, and a reliable
  coordinate frame were not verified.
- A live test still needs to confirm target acquisition and completion advance in Agent Bridge,
  whether any Duty Information objective index is exposed, and the in-client visibility/timing of
  the Petrifaction cast bar.
- This is the normal CFC 99 guide only. Savage CFC 102 uses materially different Renaud and phase
  behavior and is intentionally excluded.
