# AAC Light-heavyweight M1

## Stable identity

- **Duty:** AAC Light-heavyweight M1 — CFC 985; normal raid; level 100; item level 685; territory 1225; banner image 112567.
- **Encounter:** Black Cat — `BNpcName` 12686. This is a single-boss duty. No Duty Information objective index was established.
- **Scope:** Normal only. CFC 986 is separately named **AAC Light-heavyweight M1 (Savage)** and has its own territory (1226); Savage-only clone/assignment advice is excluded.

## Prioritized cards

| Card                   | Player-visible cue              | Action                                               | Consequence / confidence                         | Evidence               |
| ---------------------- | ------------------------------- | ---------------------------------------------------- | ------------------------------------------------ | ---------------------- |
| Mouser                 | Red square route telegraphs     | Take a tile hit at most once; do not land on cracks. | A second hit breaks the tile. High.              | Icy Veins; Prima Games |
| Elevate and Eviscerate | Tether and landing arrow        | Aim the arrow at an intact tile.                     | A cracked landing tile breaks. High.             | Icy Veins; Prima Games |
| One-two Paw            | Claws glow in sequence          | Take the second side first, then cross.              | Half-arena cleaves resolve in shown order. High. | Icy Veins; Prima Games |
| Predaceous Pounce      | Pawprints and circle telegraphs | Reuse a cleared early space after starting late.     | Ordered lines/circles, then spreads. High.       | Icy Veins; Prima Games |
| Shockwave              | Centre-out knockback cast       | Land on a safe outer tile or use immunity.           | Broken floor can turn the push lethal. High.     | Icy Veins; Game8       |

## Cast-bar audit

The selected cards use casts as useful recognition cues. Exact English cast names are `Mouser`, `Elevate and Eviscerate`, `One-two Paw` (with `Leaping One-two Paw` as an alternate), `Predaceous Pounce`, and `Shockwave`. Practitioner sources explicitly present these named mechanics/casts and their associated visual tells/actions. Action IDs are intentionally omitted: the packet could not establish normal-mode action identity, and an ID alone would not prove a visible cast.

## Sources

1. [Icy Veins — AAC Light-heavyweight M1 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m1-normal-raid-guide), Lyra, 2024-07-16; retrieved 2026-08-09. Normal-mode mechanic order, tile behavior, tells, and actions.
2. [Prima Games — FFXIV AAC Light-heavyweight M1 raid guide](https://primagames.com/gaming/ffxiv-aac-light-heavyweight-m1-raid-guide-all-mechanics-and-rewards-explained), Diego Perez, 2024-07-16; retrieved 2026-08-09. Independent normal-mode corroboration of tile, landing-arrow, cleave, and pounce behavior.
3. [Game8 — M1 Raid Guide (Normal)](https://game8.co/games/Final-Fantasy-XIV/archives/463087), Game8 Walkthrough Team, 2024-08-09; retrieved 2026-08-09. Independent normal-mode corroboration of Shockwave and immunity use.
4. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 985/986, `BNpcName` 12686, and the Action sheet.

## Still to check in the game

- Verify target and completion transitions using Agent Bridge in the normal instance; objective rows were not established.
- Verify each selected cast-bar cue and actual normal-mode Action IDs live before adding `castActionIds`.
- No arena visual is included: entry orientation and coordinate frame were not verified.
