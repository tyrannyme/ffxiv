# Emanation (Extreme)

## Stable identity and scope

- Content Finder Condition 264 is **Emanation (Extreme)**: Stormblood Extreme trial,
  level 70, item level 300, territory 720, and banner image 112246. The deterministic
  packet was generated with `pnpm guides:packet -- --cfc 264 --format md`.
- This is a `single-boss` guide for Lakshmi. The packet supplied no exact `BNpcName`
  candidate and no Duty Information objective index, so tracking deliberately uses only
  the verified display-name fallback `Lakshmi` and claims no phase trigger.
- This guide is for a synced Extreme progression/clear. An unsynced group can burn
  through and skip rotations; it must still use Vril if one of the listed mechanics resolves.
  Normal Emanation's single-charge/orb handling is not substituted for Extreme's
  three-charge, limited-restoration economy.
- No arena visual is published: source diagrams use party-specific marker positions,
  but north, entry, and a reusable coordinate frame were not independently verified.

## Prioritized claims

| Priority  | Tell                                     | Player action                                            | Evidence                                            | Confidence |
| --------- | ---------------------------------------- | -------------------------------------------------------- | --------------------------------------------------- | ---------- |
| Lead      | Blue and black flames surround Lakshmi   | Spend Vril only on the player-targeted enhanced hit      | Pocket Guide; Console Games Wiki                    | High       |
| Support   | Lakshmi centers during Chanchala         | Everyone uses Vril and moves close for Divine Denial     | Pocket Guide; Console Games Wiki; Action 9349       | High       |
| Support   | Puddle under Lakshmi with an inward pull | Use Vril and stay away from the center for Divine Desire | Pocket Guide; Console Games Wiki; Action 8523       | High       |
| Support   | Center movement after Chanchala          | Use Vril and pre-pair for Divine Doubt                   | Pocket Guide; Console Games Wiki; Action 8522       | High       |
| Support   | Blue bubbles inside large AoEs           | Refill Vril, then exit the resolving AoE                 | Pocket Guide; Console Games Wiki; Actions 8532/8534 | High       |
| Reference | Cross columns or growing circle markers  | Place them at clear platform edges                       | Pocket Guide; Console Games Wiki; Action 9352       | High       |

The opening Dreaming Kshatriya are intentionally omitted from the card surface. They
gate Lakshmi's targetability, but the Vril budget is more immediate and wipe-critical
for a synced Extreme guide.

## Cast audit and tracking

- `Divine Denial` is Action 9349 in the local English Action sheet (8.0-second cast);
  its exact cast name is retained as an action identity only, not `castBar`. The evidence
  supports center movement and the mechanics, but does not independently prove player
  cast-bar visibility as the useful reaction cue.
- `Divine Desire` (8523, 5.0 seconds), `Divine Doubt` (8522, 6.0 seconds), and the
  relevant `Blissful Spear` variants (8532/8534) likewise have local action identities
  without a published `castBar`: their useful cue is the resulting puddle, control
  setup, or bubble AoE, respectively.
- `Alluring Arm` is represented by Action 9352 (7.0 seconds). The card reacts to
  player markers instead of assuming its cast is visible or useful.
- The CFC 264 packet found no BossMod CFC module, parsed action data, or exact
  `BNpcName` candidate. Do not promote normal-mode Lakshmi name ID 6385 to Extreme
  tracking without a territory-specific confirmation.

## Sources

1. [FFXIV Pocket Guide: Emanation (Extreme)](https://ffxiv.guide/sb/sri-lakshmi-extreme), retrieved 2026-08-09. Chanchala flames, Vril economy, Divine mechanics, restoration, and marker handling.
2. [Console Games Wiki: Emanation (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Emanation_(Extreme)>), retrieved 2026-08-09. Independent ability descriptions, Vril behavior, phase rotation, target roles, and add context.
3. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; published upstream as [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining). Identity plus exact action names and cast durations.
4. Authoring packet for CFC 264, generated 2026-08-09. Stable duty identity, territory, and explicit
   tracking/action-data gaps.

## Conflicts and checks left

- Sources agree that Chanchala-enhanced mechanics need Vril, but the exact party
  charge assignments vary with strategy; this guide names only the broadly mandatory
  individual and all-party responses.
- Live-test the Extreme territory's Lakshmi `BNpcName` ID, duty objective behavior,
  exact Vril restoration patterns, cast-bar presentation, and the current unsynced
  skip points. Confirm whether a post-add target reacquisition needs a separate phase
  signal before adding it to tracking.
