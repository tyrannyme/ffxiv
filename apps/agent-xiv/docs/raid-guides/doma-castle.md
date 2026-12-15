# Doma Castle

## Stable identity

- Content Finder Condition: **241 — Doma Castle**; normal dungeon, level 67, minimum item level 255; territory **1144**; banner image **112229**.
- Local sources: `ContentFinderCondition.csv`, `BNpcName.csv`, `Action.csv`, AutoDuty route `(1144) Doma Castle.json`, and BossMod `D04DomaCastle` at the revisions in the guide provenance.
- Tracking is `sequence`. No Duty Information objective indexes were verified, so every encounter advances by a defensive name-and-BNpcName target trigger.

| Encounter            | BNpcName row | Trigger              |
| -------------------- | -----------: | -------------------- |
| magitek rearguard    |         6200 | target name + row ID |
| magitek hexadrone    |         6203 | target name + row ID |
| Hypertuned Grynewaht |         6205 | target name + row ID |

## Prioritized claims

| Encounter | Tell                                   | Command                              | Evidence / confidence                           |
| --------- | -------------------------------------- | ------------------------------------ | ----------------------------------------------- |
| Rearguard | Directional arrow for Garlean Fire     | Sidestep the arrow path              | Pocket Guide + Eorzean Tavern + BossMod; high   |
| Rearguard | Edge bits and crossing mines           | Route around mines and lit bit lanes | Pocket Guide + Eorzean Tavern + BossMod; medium |
| Hexadrone | Floor tower                            | Occupy it before it resolves         | Pocket Guide + Eorzean Tavern + BossMod; high   |
| Hexadrone | Orange Chain Mine lanes / stack marker | Avoid lanes; stack on marker         | Pocket Guide + Eorzean Tavern + BossMod; high   |
| Grynewaht | A player is lined by Gunsaw            | Aim it through empty space           | Pocket Guide + Eorzean Tavern + BossMod; high   |
| Grynewaht | Prey tracking circle                   | Drop it at a clear edge, then leave  | Pocket Guide + Eorzean Tavern + BossMod; high   |
| Grynewaht | Red Delay-action Charge circles        | Spread them                          | Pocket Guide + Eorzean Tavern + BossMod; medium |

## Cast audit

Action data confirms timed casts for Garlean Fire (8350/8351), Circle of Death (8354), Magitek Missiles (8356/8357), Chainsaw (8360), Thermobaric Charge impact (8367), and Clean Cut (8369). No card has `castBar`: the current practitioner sources establish player-visible arrows, towers, markers, and spawned hazards, but do not independently establish that the exact English cast name is the useful reaction cue. The remaining published cards are driven by instant actions, markers, or spawned actors. `castActionIds` remain identity references only.

## Conflicts and exclusions

- Older guides describe the Rearguard's and Hexadrone's bits with varying terminology. Current Pocket Guide and Eorzean Tavern agree on the player action, while BossMod verifies the lane geometry and knockback/tower handling; the guide intentionally uses generic visual language.
- No trash card: local route data establishes route order but not a sufficiently specific, current, high-consequence trash response.
- No arena visual: local BossMod supplies arena bounds but not verified player entry, north, or a stable visual orientation.

## Sources

- Local game data revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` and BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [FFXIV Pocket Guide: Doma Castle](https://ffxiv.guide/sb/doma-castle), retrieved 2026-08-09.
- [Eorzean Tavern: Doma Castle Dungeon Guide](https://eorzeantavern.com/doma-castle/), retrieved 2026-08-09.

## Still to check in the game

- Confirm in a live current-client run that each target trigger advances exactly once and in route order.
- Verify the exact cast-bar presentation for the timed actions above before adding any `castBar` fields.
- Check whether the tower requires one player or benefits from the entire party; the card safely requires occupation only.
