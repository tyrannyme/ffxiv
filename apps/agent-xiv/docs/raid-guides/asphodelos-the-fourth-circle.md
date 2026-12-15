# Asphodelos: The Fourth Circle

## Stable identity

- CFC 800: **Asphodelos: The Fourth Circle**; Normal raid, level 90, minimum item level 565; territory 1008; banner image 112454.
- The CFC row is distinct from CFC 801, _Asphodelos: The Fourth Circle (Savage)_. This guide covers CFC 800 only.
- One targetable encounter, Hesperos. `BNpcName` has two rows named Hesperos (10742 and 10744), but
  the authoring packet cannot associate either with territory 1008. Tracking therefore uses the
  defensive English-name trigger only.
- Tracking: `single-boss`. No verified Duty Information objective index.

## Prioritized claims

| Priority | Tell                                         | Player action                                                                                                              | Evidence                                    | Confidence |
| -------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------- |
| Lead     | Elemental well(s) and the **Pinax** cast     | Lightning: edge/corner; water: near center or immune knockback; poison: spread; fire: stack. Stay out of elemental fields. | Icy Veins; Gamer Guides; Console Games Wiki | High       |
| Support  | Direction marker with sword or cloak         | At its edge, sidestep the sword cone; stand directly in front of the cloak to be knocked toward center.                    | Icy Veins; Console Games Wiki               | High       |
| Support  | Crossed-out role icons on four center towers | Take a tower barred to another role.                                                                                       | Icy Veins; Gamer Guides; Console Games Wiki | High       |
| Support  | Role-barred, player-tethered orbs            | Pop/match an orb barred to another role; do not reach three Thrice-come Ruin stacks.                                       | Icy Veins; Gamer Guides; Console Games Wiki | Medium     |

## Cast audit

- **Pinax** is a player-visible, reaction-useful cast: all three normal-mode guides identify it as the moment that activates the visible elemental setup. It is the sole `castBar` treatment.
- No action IDs are emitted. The local normal packet has no encounter module or parsed actions; nearby P4S code is intentionally excluded rather than used to infer normal tracking or action identities.
- Other cards are keyed to the visible arena/role marker rather than an asserted cast bar.

## Geometry and conflicts

- The arena is square and its wall/spikes kill players. Sources agree on relative safe geometry for Pinax and Shift, but none establishes a durable north, player entry, or normalized coordinate frame. No arena visual is published.
- Sources describe Belone Bursts slightly differently (pairing compatible orbs versus independently popping permitted ones). The published command retains only the shared invariant: use a non-barred role orb and avoid the third Thrice-come Ruin stack.

## Sources

1. Square Enix, [Eorzea Database: Asphodelos: The Fourth Circle](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8766feb6d35/) (retrieved 2026-08-09).
2. Lyra, [The Fourth Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-fourth-circle-normal-raid-guide) (retrieved 2026-08-09).
3. Ben Chard, [P4N Hesperos — Asphodelos: Fourth Circle](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p4n-hesperos-asphodelos-fourth-circle) (retrieved 2026-08-09).
4. [Asphodelos: The Fourth Circle](https://ffxiv.consolegameswiki.com/wiki/Asphodelos:_The_Fourth_Circle), Console Games Wiki (retrieved 2026-08-09).
5. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Still to check in the game

- Confirm the actual Hesperos `BNpcName` row for CFC 800 and add it only after live observation.
- Verify the exact normal-mode action IDs if cast/action tracking later needs them.
- Observe whether Duty Information exposes a usable objective row; do not infer one from another normal raid.
