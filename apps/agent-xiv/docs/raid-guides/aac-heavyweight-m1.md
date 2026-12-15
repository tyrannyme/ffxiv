# AAC Heavyweight M1

## Stable identity

- **Duty:** AAC Heavyweight M1 — CFC 1068; normal raid; level 100; item level 745; territory 1320; banner image 112637.
- **Encounter:** Vamp Fatale — `BNpcName` 14300. This is a single-boss duty; no Duty Information objective index was established.
- **Scope:** Normal only. CFC 1069 is separately named **AAC Heavyweight M1 (Savage)**; no mechanics, timings, assignments, or action IDs from it were used.

## Prioritized cards

| Card                   | Player-visible cue                                | Action                                                               | Consequence / confidence                                                            | Evidence              |
| ---------------------- | ------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | --------------------- |
| Coffinmaker            | Add lands in the north row after Sadistic Screech | Dodge its column lines and kill it before it advances.               | Its row is lethal; Dead Wake steadily removes the remaining safe tiles. High.       | Icy Veins; FFXIV Wiki |
| Half Moon              | Vamp Fatale kicks her orb to one side             | Start opposite the orb, then cross after the first half-room cleave. | The next cleave hits the opposite half immediately. High.                           | Icy Veins; FFXIV Wiki |
| Vamp Stomp             | Central circle plus bats                          | Reuse space behind each bat-circle wave.                             | The expanding ring triggers middle, then middle-outer, then outside bat AoEs. High. | Icy Veins; FFXIV Wiki |
| Aetherletting          | Four spread markers and circle telegraphs         | Spread at the edge; then dodge the + or X cracks.                    | The spread remnants subsequently fire cross-shaped lines. High.                     | Icy Veins; FFXIV Wiki |
| Plummet + Barbed Burst | Two towers and moving sawblades                   | Soak towers, then kill the spawned Fatal Flails.                     | A missed tower explodes; an unchecked long cast deals high raidwide damage. High.   | Icy Veins; FFXIV Wiki |

## Cast-bar audit

The external normal-mode guides name `Half Moon`, `Vamp Stomp`, `Aetherletting`, and `Barbed Burst` as encounter mechanics and attach them to the visible tells/actions above. The local normal-CFC BossMod module independently records timed casts with those exact English action names; its CFC group is 1068 and `NameID` is 14300. These are useful recognition cues, so they have `castBar` entries. `Coffinmaker` is a phase/add-state cue rather than a verified cast-bar cue, so it has none. Action IDs are deliberately omitted from cards: they do not themselves establish visible cast-bar presentation.

## Sources

1. [Icy Veins — AAC Heavyweight M1 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-heavyweight-m1-normal-raid-guide), Lyra, updated 2025-12-19; retrieved 2026-08-09. Normal-mode mechanic order, visible tells, actions, and add/tower consequences.
2. [FFXIV Wiki — AAC Heavyweight M1](https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M1), revision `oldid=1493646`; retrieved 2026-08-09. Independent normal-mode corroboration of arena changes, bat ordering, add phase, Aetherletting, towers, and adds.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 1068, territory 1320, banner 112637, item level 745, and `BNpcName` 14300 (`Vamp Fatale`).
4. Local BossMod normal-CFC module `Dawntrail/Raid/RM09VampFatale.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: CFC group 1068, `NameID` 14300, action names, cast durations, and encounter-shape implementation. It is used as technical corroboration, not as editorial priority.

## Still to check in the game

- Verify normal-instance target, completion, and add-phase transitions through Agent Bridge; objective rows were not established.
- Verify each selected cast-bar cue live before adding `castActionIds`.
- No arena visual is included: entry orientation and a normalized coordinate frame were not verified.
