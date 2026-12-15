# AAC Cruiserweight M4

## Scope and stable identity

- **Scope:** AAC Cruiserweight M4 normal only (M8N); Savage material is excluded.
- **CFC:** 1025 — `AAC Cruiserweight M4`; raid / normal; level 100; minimum item level 715; territory 1262; ContentFinderCondition image 112603.
- **Encounter:** Howling Blade. `BNpcName.csv` has rows 13843 and 13844 with the same name, but the
  authoring packet cannot attribute either uniquely to CFC 1025. Tracking therefore uses only a
  defensive `Howling Blade` target-name trigger.
- **Not asserted:** Duty Information objective index, a boss name ID, action IDs, cast-bar visibility, and arena orientation. The packet has no AutoDuty route, BossMod module, or parsed actions for CFC 1025.

## Evidence and prioritized cards

| Card                 | Player-visible tell                                 | Reaction                                                                     | Consequence / confidence                      | Evidence                      |
| -------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------- | ----------------------------- |
| Wolves' Reign (lead) | Clone circles, then the boss jumps to one clone     | Dodge circles; stay near his landing edge and outside the center-facing cone | Dash / knockback failure; high                | Icy Veins, Console Games Wiki |
| Bare Fangs           | Two ordered waves of Gleaming Fang lines            | Start on the second wave, then move into the first wave's cleared space      | Line hits plus following ground circles; high | Icy Veins, Console Games Wiki |
| Wolf adds            | Wolf of Wind and Wolf of Stone with Saber Intensity | Tanks take one each; group them and defeat both before 100                   | Adds-phase failure; high                      | Icy Veins, Console Games Wiki |
| Terrestrial Titans   | Three pillars are cut after Titanic Pursuit         | Read each cut and avoid the fall direction                                   | Untargeted pillar-line hits; high             | Icy Veins, Console Games Wiki |

## Cast audit

No `castBar` fields or action IDs are published. Local Action rows include identically named abilities across this normal and related content, while the duty packet cannot bind an action to CFC 1025. The written sources establish reaction tells but do not independently establish an exact on-screen cast bar as the player-facing cue. The guide uses clone, fang, add, and pillar visuals instead.

## Conflicts and exclusions

- The two selected normal-mode guides agree on the chosen mechanics and reactions. Icy Veins supplies the ordered Bare Fangs movement; Console Games Wiki independently describes the normal encounter and phase-two pillar fall rule.
- Search also found M4 Savage pages. They were excluded: its altered arena, new phases, added attacks, assignments, timing, and damage expectations are not evidence for M8N.

## Sources

1. Local `ffxiv-datamining` sheets: `ContentFinderCondition.csv` CFC 1025 and `BNpcName.csv` rows 13843–13844, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` (read 2026-08-09).
2. [Icy Veins — AAC Cruiserweight M4 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-cruiserweight-m4-normal-raid-guide) by Lyra, 2025-03-27 (read 2026-08-09).
3. [Final Fantasy XIV Online Wiki — AAC Cruiserweight M4](https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M4) (read 2026-08-09).

## Still to check in the game

- Confirm target acquisition and completion behavior in a live normal-duty run.
- Resolve which Howling Blade `BNpcName` row belongs to normal mode before adding `bossNameId` or ID tracking.
- Confirm whether an objective index is exposed to Agent Bridge.
- Verify cast bars, exact action identities, and all arena geometry before adding cast-trigger tracking, `castBar`, or an arena visual.
