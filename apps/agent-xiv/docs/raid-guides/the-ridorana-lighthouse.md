# The Ridorana Lighthouse

## Stable identity

- CFC 550 — **The Ridorana Lighthouse**; territory 776; normal alliance raid; level 70; item level 335; CFC banner image 112286.
- Tracking is `sequence`. The published Duty Information order verifies boss objective indexes: Famfrit 0, Belias 2, Construct 7 4, Yiazmat 6. Transit objectives occupy indexes 1, 3, and 5.
- Verified `BNpcName` rows: Famfrit, the Darkening Cloud 7245; Belias, the Gigas 7223; Construct 7 7237; Construct 7.1 7244; Yiazmat 7070. These are sheet rows, not OIDs.

## Prioritized claims

| Encounter   | Tell and action                                                                                                 | Consequence                                                                         | Evidence                               |
| ----------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------- |
| Famfrit     | During **Tsunami**, read the water-filled amphora and leave its aimed quadrant after the knockback.             | Repeated knockback/large hit near a damaging edge.                                  | Console Wiki, Pocket Guide, Lodestone  |
| Famfrit     | On **Darkening Rainfall**, split onto and kill Dark Rain adds.                                                  | Unresolved add cast causes heavy raid damage and Magic Vulnerability Up.            | Pocket Guide, GameSkinny               |
| Belias      | During **Time Eruption**, begin on a slow clock; after fast clocks explode, take their cleared space.           | Players are hit by one of the two detonation waves.                                 | Pocket Guide, GameSkinny, Lodestone    |
| Belias      | A Hand of Time tether should be stretched from its nail without crossing another tether.                        | Crossing stuns; failure leaves the tethered player badly positioned for follow-ups. | Pocket Guide, Lodestone                |
| Construct 7 | During **Computation Mode**, add a 1–4 pad only if needed to meet the displayed divisibility/prime instruction. | Computation Error before the follow-up Incinerate.                                  | Console Wiki, GameSkinny, Lodestone    |
| Construct 7 | When it begins rotating for **Dispose**, remain at its rear and move with the rotation if struck.               | The untelegraphed rotating cleave is lethal/repeatedly damaging.                    | Console Wiki, Lodestone                |
| Yiazmat     | On **Magnetic Lysis**, take the floor half opposite the personal polarity and clear levitation.                 | Remaining levitated makes the later Cyclone fatal.                                  | Console Wiki, Pocket Guide, Lodestone  |
| Yiazmat     | **White Breath** is safe inside the hitbox.                                                                     | The platform outside Yiazmat is hit.                                                | Console Wiki, Pocket Guide, GameSkinny |
| Yiazmat     | Separate Archaeodemons, then destroy the Heart of the Dragon.                                                   | Adjacent demons gain invulnerability; the Heart phase has a mana timer.             | Console Wiki, GameSkinny               |

## Cast audit

The current English Action sheet confirms positive cast times for the card cues: Tsunami (11336), Darkening Rainfall (11327), Time Eruption (11486), the Hand of Time (11493), Computation Mode (11351), Divide by Three/Four/Five and Indivisible (20677–20680), Dispose (11359), Magnetic Lysis (11306), and White Breath (11313). The practitioner sources above use those casts or their visual sequence as reaction cues, so they receive `castBar` treatment. The later math instruction is stored as a follow-up cast rather than a second card.

No arena visual is published: while sources establish local safe areas and boss-relative movement, north/entry orientation and a stable coordinate frame were not verified.

## Conflicts and current-version scope

- Current community commentary reports that Construct 7's second and third Computation variants are now rarely seen because of modern alliance damage. The core first computation remains the concise, high-value card; no assumed later pattern is authored.
- Sources disagree in emphasis on Famfrit add assignment, but agree that Dark Rain must be killed before its cast. The guide says “normally” rather than assigning a fixed alliance.
- No reliable local BossMod module or AutoDuty route exists for territory 776. They are therefore not used as mechanic authority.

## Sources

1. [Console Games Wiki — The Ridorana Lighthouse](https://ffxiv.consolegameswiki.com/wiki/The_Ridorana_Lighthouse), retrieved 2026-08-09.
2. [FFXIV Pocket Guide — The Ridorana Lighthouse (Normal)](https://ffxiv.guide/sb/the-ridorana-lighthouse), retrieved 2026-08-09.
3. [Tiercel Noire — Condensed Raid Guides VI: Ivalice + Omega](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4025957/), retrieved 2026-08-09.
4. [GameSkinny — FFXIV Ridorana Lighthouse Raid Guide](https://www.gameskinny.com/tips/ffxiv-ridorana-lighthouse-raid-guide/), retrieved 2026-08-09.
5. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Still to check in the game

- Confirm Agent Bridge renders the seven objective rows in this published order and one-time target transitions fire for all four IDs.
- Confirm the action-to-actor mapping in a live normal run, especially the selected Time Eruption and Divide/Indivisible action variants.
- Confirm whether modern Duty Finder damage consistently skips the Archaeodemon/Heart phase; retain it unless live testing proves it is no longer reachable.
