# Thok ast Thok (Extreme)

## Stable identity

- Content Finder Condition 87: **Thok ast Thok (Extreme)**; trial/extreme; level 60; minimum item level 175; territory 446; banner image 112107.
- The encounter target is **Ravana**, BNpcName row 3660. Moon Gana (3661), Spirit Gana (3662), Ravana's will (3663), and Chandrahas (3664) are local name rows, but only Ravana is used as a tracking identity.
- Tracking: `single-boss`, using Ravana's verified name and BNpcName ID. The packet provides no verified objective index, BossMod CFC module, or phase-safe action identity. No phase triggers are asserted.

## Prioritized claims

| Priority | Tell                                                                            | Player action                                                         | Consequence                                                                                         | Evidence                                            | Confidence         |
| -------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------ |
| Lead     | Ganas spawn and begin `Falling Laughter`                                        | Kill every Gana before its cast finishes                              | Each completed cast leaves a sword; Bloody Fuller uses swords for additional hits before Chandrahas | Console Games Wiki; Eorzean Tavern                  | High, corroborated |
| Support  | `the Seeing Right`, `the Seeing Left`, or `the Seeing Wings` and three barriers | Attack only from the open side                                        | Barrier contact damages, knocks back, and slows                                                     | Console Games Wiki; Eorzean Tavern                  | High, corroborated |
| Support  | `Liberation`, then Ravana's jump and clones                                     | Start behind Ravana; read the first clone and move around its charges | Hits inflict a long stacking vulnerability                                                          | Console Games Wiki; Eorzean Tavern; Aspects of Love | High, corroborated |
| Support  | `Pillars of Heaven` with broken outer fence                                     | Stand beside a surviving fence                                        | The raidwide knockback can send players from the platform                                           | Console Games Wiki; Aspects of Love                 | High, corroborated |
| Support  | Prey marker before repeated `Surpanakha` cones                                  | Pass Prey to a tank and keep the cone clear                           | Ravana repeatedly faces and cones the marked target                                                 | Console Games Wiki; Eorzean Tavern                  | High, corroborated |
| Support  | Numbered blue sword markers during `Swift Liberation`                           | Use the party's numbered positions, then vacate charge paths          | Ordered charges and cross-shaped ground effects punish unassigned movement                          | Console Games Wiki; Eorzean Tavern                  | High, corroborated |

## Cast audit

- Local Action rows confirm timed casts for `Falling Laughter` (10.0s), `the Seeing Right`, `the
  Seeing Left`, and `the Seeing Wings` (1.5s each), `Liberation` (16.0s), `Pillars of Heaven`
  (3.0s), and `Swift Liberation` (17.0s). The authoring packet did not connect these rows to a
  BossMod CFC module, so no action IDs are emitted.
- `Falling Laughter` is a decisive visible add-check timer; Console Games Wiki explicitly says each Gana casts it and must die before it finishes. It receives `castBar` treatment.
- Console Games Wiki explicitly describes the three exact Seeing casts and their safe side. Those casts receive `castBar` treatment, including the two alternate exact names.
- `Liberation` and `Swift Liberation` are explicitly described as casts whose telegraphs/markers determine the reaction. `Pillars of Heaven` is named by independent sources as the relevant knockback. All receive `castBar` treatment.
- `Surpanakha` is keyed to the earlier Prey marker, which is the useful player reaction cue; it deliberately has no `castBar`.

## Conflicts and omitted material

- The sources agree on the mandatory Gana check and core stance mechanics, but party-specific waymark assignments for Liberation variants are strategy-dependent. The guide asks players to follow their party's numbered positions and contains no cardinal prescription.
- `Final Liberation`, `Prelude to Liberation`, `Warlord Shell`, Rose mechanics, and tank-sharing variations are omitted from the guide surface. They are consequential, but adding them without a live strategy context would make the reaction surface less sparse and invite unsafe shorthand.
- The fence layout changes during the fight. North/boss-facing orientation and reliable surviving-fence positions were not established, so no arena visual or directional geometry is included.
- The guide is for **Extreme** only. Its Gana check, three Seeing variants, Liberation sequence, and Prey handoff must not be inferred from the CFC 86 Hard guide.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 87 --format md`, generated 2026-08-09. It
   establishes CFC/territory identity, empty BossMod CFC-module matches, and the absence of
   objective/cast-visibility claims.
2. Local sheets: `ContentFinderCondition` row 87, `BNpcName` rows 3660–3664, and `Action` rows 3730, 3738, 3744–3746, 3751, 3756, 3776 in `.repos/ffxiv-datamining/csv/en/`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
3. [Console Games Wiki — Thok ast Thok (Extreme)](https://ffxiv.consolegameswiki.com/wiki/Thok_ast_Thok_%28Extreme%29), retrieved 2026-08-09.
4. [Eorzean Tavern — FFXIV Ravana Extreme Guide](https://eorzeantavern.com/thok-ast-thok-extreme/), retrieved 2026-08-09.
5. [Aspects of Love — Heavensward Extremes](https://aspectsof.love/docs/ffxiv/extremes/heavens/), retrieved 2026-08-09.

## Still to check in the game

- Confirm Ravana's name and BNpcName ID arrive through Agent Bridge at pull and enter the fight once only.
- Confirm all published cast names, including lowercase `the Seeing` names, exactly match current English client cast bars.
- Confirm the timed Action rows named in the cast audit belong to this current Extreme encounter before emitting `castActionIds` or phase triggers.
- Test a synced run to review the relative prominence of Gana adds versus Liberation for a first-time player, and confirm the party's current Prey handoff convention.
