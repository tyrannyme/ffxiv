# Abyssos: The Sixth Circle

## Stable identity

- Content Finder Condition: **880 — Abyssos: The Sixth Circle**; normal raid, level 90, minimum item level 585, territory 1083, banner 112486. The adjacent CFC 881 is Savage and is excluded.
- Encounter: **Hegemone**, BNpcName **11381**. Tracking is `single-boss`; there are no verified Duty Information objective indexes or separately targetable phases.
- Local sheets: `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`, ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized normal-mode claims

| Claim                                                     | Recognizable tell                        | Player action                   | Evidence                                                 | Confidence |
| --------------------------------------------------------- | ---------------------------------------- | ------------------------------- | -------------------------------------------------------- | ---------- |
| Aetheric Polyominoid marks floor-grid danger              | Spikes land at grid corners; tiles pulse | Stand on an unlit tile          | Console Games Wiki; Icy Veins                            | High       |
| Transmission locks facing at expiry                       | Green tether, parasite, timer            | Face an arena edge              | Console Games Wiki; Icy Veins                            | High       |
| Strophe Ixou sweeps around the boss                       | Arrows show its rotation                 | Move with the safe gap          | Console Games Wiki; Icy Veins                            | High       |
| Aetherial Exchange moves the grid pattern                 | Paired Sigma spikes tether, then swap    | Take a tile safe after the swap | Console Games Wiki; Icy Veins; Lodestone community guide | High       |
| Synergy hits both tanks in small lethal-to-others circles | Both tanks are targeted                  | Mitigate and isolate            | Console Games Wiki; Icy Veins                            | High       |

No arena visual: exact north, entry orientation, and a normalized grid coordinate frame have not been video-verified.

## Cast audit

The local action sheet identifies the names and normal encounter action IDs below. Practitioner sources describe these as boss casts and use the observable effects as reaction cues; they support publishable `castBar` entries. IDs identify the encounter action, not cast-bar display by themselves.

| Cast                                   | Action IDs in guide | Published cue                    |
| -------------------------------------- | ------------------- | -------------------------------- |
| Aetheric Polyominoid                   | 30803               | Grid spikes and pulsing tiles    |
| Transmission                           | 30799               | Parasite tether and expiry timer |
| Strophe Ixou                           | 31249, 31250        | Rotating front/back cones        |
| Aetherial Exchange → Polyominoid Sigma | 30797, 30806        | Tethered spike swap              |
| Synergy                                | 30811               | Both tanks targeted              |

## Source and mode boundaries

- [Console Games Wiki — Abyssos: The Sixth Circle](https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Sixth_Circle), retrieved 2026-08-09; normal-mode mechanics and strategy.
- [Icy Veins — The Sixth Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-sixth-circle-normal-raid-guide), Lyra, 2022-08-24, retrieved 2026-08-09; independent normal-mode mechanic summary.
- [Lodestone condensed normal guide](https://eu.finalfantasyxiv.com/lodestone/character/1039312/blog/5340624), Tiercel Noire, retrieved 2026-08-09; independent succinct confirmation of safe tiles, facing out, rotation, and post-swap tiles.
- Local ffxiv-datamining evidence above.

Savage sources and mechanics (including Pathogenic Cells, Exchange of Agonies, Cachexia, and Savage-only tank handling) were deliberately excluded.

## Still to check in the game

- Confirm the live target text exactly resolves as BNpcName 11381 in Agent Bridge.
- Confirm the selected action IDs occur in current normal mode and that each named cast is visible in the client at normal sync.
- Confirm whether the boss casts only the listed normal variants; do not add a visual until arena orientation is directly checked.
