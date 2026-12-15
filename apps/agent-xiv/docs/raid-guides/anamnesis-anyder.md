# Anamnesis Anyder

## Stable identity

- CFC 714 — Anamnesis Anyder; territory 898; normal level 80 dungeon; minimum item level 440; CFC banner image 112378.
- Sequence tracking is appropriate. `Unknown` BNpcName 9261, `Kyklops` 9263, and `Rukshs Dheem` 9264 are verified by the local CFC packet and BossMod `NameID` metadata. Duty Information objective indices remain intentionally omitted pending live Bridge verification.

## Prioritized claims

| Encounter    | Tell                                             | Action                                                          | Evidence                                                                 | Confidence |
| ------------ | ------------------------------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- |
| Unknown      | Orbs and the slipping center arrow               | Follow its final stop to the safe gap                           | Console Games Wiki; Eorzean Tavern; BossMod Reflection geometry          | High       |
| Kyklops      | Hammer/blade tile images                         | Start on the second pattern and rotate after the first explodes | Console Games Wiki; Gamer Escape; BossMod tile sequences                 | High       |
| Rukshs Dheem | Rippling vents                                   | Cover a vent; kill any spawned harpooner                        | Console Games Wiki; Gamer Escape; BossMod harpooner/Meat Shield identity | High       |
| Rukshs Dheem | Two groups of Depth Grip hands from side puddles | Use the first side's open end, then cross                       | Console Games Wiki; Gamer Escape; BossMod hand sequence                  | Medium     |

## Cast audit and geometry

- No card publishes `castBar`: the reaction cues are the arrow/orbs, floor images, vents, and hand positions rather than a confirmed useful cast-bar presentation. BossMod verifies the related geometry but cannot establish cast-bar visibility.
- No arena visual: the local geometry establishes shapes and sequences, but not a player-verified north/entry orientation for a normalized diagram.

## Sources

- [Console Games Wiki — Anamnesis Anyder](https://ffxiv.consolegameswiki.com/wiki/Anamnesis_Anyder), retrieved 2026-08-09.
- [Gamer Escape — Anamnesis Anyder](https://ffxiv.gamerescape.com/wiki/Anamnesis_Anyder), retrieved 2026-08-09.
- [Eorzean Tavern — Anamnesis Anyder guide](https://eorzeantavern.com/dungeons/shadowbringers/anamnesis-anyder/), retrieved 2026-08-09.
- Local BossMod modules at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` and the CFC 714 authoring packet.

## Still to check in the game

- Verify Duty Information objective row order before adding `objectiveIndex` values.
- Confirm the in-client display name and cast bar, if any, for Unknown's arrow/orb mechanic (sources use `Scrutiny`; local BossMod action 19311 is `Reflection`).
- Verify Depth Grip's side ordering and open-end phrasing in a current live run; retain this support card at medium confidence until then.
