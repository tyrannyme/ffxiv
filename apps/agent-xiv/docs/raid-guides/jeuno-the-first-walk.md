# Jeuno: The First Walk

## Stable identity

- CFC 1015: **Jeuno: The First Walk**; territory 1248; normal alliance raid; level 100; minimum item level 695; CFC banner image 112585.
- Tracking is `sequence`. Duty Information objective indexes were not verified, so sections advance only from defensive target triggers.
- Verified `BNpcName` rows from the local English sheet: Prishe of the Distant Chains 13351; Fafnir the Forgotten 13662; Ark Angel GK 13641; Shadow Lord 13653. Ark Angel GK is the BossMod primary actor for the council module; the other Ark Angels are deliberately not substituted as target IDs.

## Prioritized claims

| Encounter   | Claim / player-visible tell                             | Action                                             | Consequence                                                                  | Evidence                                                                   | Confidence |
| ----------- | ------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------- |
| Prishe      | **Asuran Fists** cast; central multi-hit tower          | Fill the tower and mitigate together.              | Insufficient participation causes avoidable group damage across eight hits.  | Icy Veins; BossMod `AsuranFists` tower model (8 required).                 | High       |
| Fafnir      | **Hurricane Wing**; large tornadoes and advancing rings | Rotate with the large tornadoes, then dodge rings. | A large tornado kills caught players; repeated raid damage compounds losses. | Icy Veins; Destructoid; BossMod `HurricaneWingAOE`.                        | High       |
| Ark Angels  | **Mijin Gakure** cast with Ark Shield                   | Kill the shield, then interrupt the cast.          | HM is invulnerable while shielded; successful cast is an enrage/wipe.        | Icy Veins; Destructoid; BossMod `MijinGakure` marked interruptible enrage. | High       |
| Ark Angels  | **Meteor** cast by TT                                   | Interrupt immediately.                             | Heavy catastrophic raidwide if allowed to resolve.                           | Icy Veins; Destructoid; BossMod action 41098 marked interruptible.         | High       |
| Shadow Lord | **Damning Strikes**; three towers                       | Split eight players into every tower.              | An unsoaked tower triggers raidwide damage with bleed.                       | Icy Veins; BossMod `DamningStrikes` models towers as min/max 8.            | High       |

The guide intentionally omits ordinary avoidance patterns, predictable raidwides, and unverified trash advice. No arena visual: orientation was not independently verified.

## Cast-bar audit

All published cards use an exact cast as the reaction cue, corroborated by practitioner text and local BossMod code.

| Card                    | Exact cast      | Action ID(s) | Why it is a useful visible cue                                                 |
| ----------------------- | --------------- | -----------: | ------------------------------------------------------------------------------ |
| Prishe tower            | Asuran Fists    |        40956 | Boss self-cast creates the center tower.                                       |
| Fafnir tornadoes        | Hurricane Wing  |        40817 | Boss self-cast precedes the repeated raidwide and concentric/tornado sequence. |
| Ark Angels shield check | Mijin Gakure    |        41100 | Long, interruptible 30-second boss cast after shield handling.                 |
| Ark Angels interrupt    | Meteor          |        41098 | Long, interruptible 11-second TT cast.                                         |
| Shadow Lord towers      | Damning Strikes | 40791, 41054 | Boss visual cast starts the three-tower sequence.                              |

## Sources

1. [Icy Veins — Jeuno: The First Walk Alliance Raid Guide](https://www.icy-veins.com/ffxiv/jeuno-the-first-walk-alliance-raid-guide), retrieved 2026-08-09. Independent mechanic explanations for all five published claims.
2. [Destructoid — FFXIV Alliance Raid Guide: Jeuno: The First Walk](https://www.destructoid.com/ffxiv-alliance-raid-guide-jeuno-the-first-walk/), retrieved 2026-08-09. Independent confirmation for Hurricane Wing, Mijin Gakure, and Meteor; explicitly calls Mijin Gakure a wipe if not handled.
3. Local `.repos/BossMod`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `A11Prishe`, `A12Fafnir`, `A13ArkAngels`, and `A14ShadowLord` modules. Verified target identity, action IDs, cast duration, tower counts, and interrupt/enrage flags.
4. Local `.repos/ffxiv-datamining/csv/en/BNpcName.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: verified target `BNpcName` row IDs.

## Conflicts and checks left

- Icy Veins describes Asuran Fists as a "multi-hit stack tower" without an explicit participant
  count; BossMod supplies the 8-player tower configuration. A live test should confirm the intended
  player-facing count is still eight.
- The authoring packet did not expose verified Duty Information objective rows; no `objectiveIndex`
  is emitted.
- A live test should confirm all four target transitions, Ark Angel GK's observed `BNpcName` in the
  bridge, cast-bar visibility/localization, and whether a failed Damning Strikes tower's bleed
  remains lethal at current item levels.
