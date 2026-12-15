# The Gilded Araya

## Stable identity

- **Published artifact:** CFC 944 only — `The Gilded Araya`, normal trial, level 90, minimum iLvl 625, territory 1136, banner image 112536.
- **Boss tracking:** `BNpcName` 12351 = `Asura`; use the defensive target name `Asura` plus that verified row ID. There are no trustworthy Duty Information objective indexes in the packet, so tracking is `single-boss` without an objective index.
- **Duplicate explicitly excluded:** `ContentFinderCondition` **69** is also named `The Gilded Araya`, but its data row is distinct: territory 509, no minimum iLvl, and the same banner. It predates CFC 944's 6.55 live-duty row (the community reference identifies the encounter as originally playable at 2023–24 Fan Festivals). It is not an alias and must not be used by this guide's `dutyId`, catalog binding, territory, or tracking signal. This artifact binds **CFC 944** exclusively.

Local evidence: `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, `ContentFinderCondition.csv` rows 944 and 69; `BNpcName.csv` row 12351; `Action.csv` for named casts. BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` assigns `GroupID = 944` and `NameID = 12351` in `T08Asura.cs`.

## Prioritized reaction claims

| Priority | Tell and player action                                                                                                                                    | Consequence / evidence                                                                                                                                                               | Confidence         |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| Lead     | **Six-bladed Khadga:** read the six sequential half-room wedges; move into the half that just resolved.                                                   | Both practitioner sources call this the difficult sequence; the wiki says the final three cleaves repeat the first three. BossMod verifies cast 35976 and six uncast half-room hits. | High, corroborated |
| Support  | **Iconography:** resolve Asura's point-blank / donut / line, then react to the tethered giant clone's larger repeat: away / toward / sides, respectively. | Both practitioner sources agree on all three paired responses. BossMod verifies the three Iconography casts, their shapes, and the clone follow-ups.                                 | High, corroborated |
| Support  | **Faces:** after the red/blue arena split and mask, stand on the opposite color.                                                                          | Both practitioner sources give the same color rule; BossMod confirms the opposite-color snapshot relationship. The mask/floor is a better cue than cast text.                        | High, corroborated |
| Support  | **Asuri Chakra:** find a ring gap; in the later version, also separate marked circles.                                                                    | Both practitioner sources describe concentric rings and later player circles; BossMod verifies cast 35994 and concentric ring geometry.                                              | High, corroborated |

Deliberately omitted from the sparse guide: ordinary raidwides and the telegraphed tankbuster (`Cutting Jewel`), plus secondary clone, cone, and line sequences. They are documented by the sources but do not outrank the four reaction cards above for normal-duty first clear support.

## Cast-bar audit

| Card              | Exact player-visible cast cue                                                                                                                        | Evidence / decision                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Six-bladed Khadga | `Six-bladed Khadga` (35976)                                                                                                                          | Published as `castBar`; the named cast starts the six-wedge sequence and is supported by the wiki, Destructoid, and BossMod.                                                   |
| Iconography       | `Iconography: Pedestal Purge` (35969), `Iconography: Wheel of Deincarnation` (35971), `Iconography: Bladewise` (35973); follow-up `Iconic Execution` | Published as primary, alternates, and follow-up. The exact English names come from game data/BossMod and both practitioner sources make the cast-to-response mapping explicit. |
| Asuri Chakra      | `Asuri Chakra` (35994)                                                                                                                               | Published as `castBar`; sources connect it to the player-visible ring telegraphs.                                                                                              |
| Faces             | none                                                                                                                                                 | No cast bar published: the actionable cue is the arena color plus appearing mask. Do not imply cast text alone selects the safe half.                                          |

## Geometry and source conflicts

- No arena visual: cardinal orientation, entry-facing relationship, and clone position after its later relocation were not independently verified. The guide therefore uses relative geometry only.
- Destructoid describes the clone's Pedestal Purge follow-up as a half-circle, while the wiki calls it a massive point-blank AoE and BossMod models `PedestalPurge` as a circle. The card only instructs players to move away from the clone, which is shared and safe across the descriptions.
- Destructoid says `Many Faces` rotates a straight cleave; the wiki describes the mask/color resolution. The published card is limited to the shared mask-color rule and does not claim an unverified movement pattern.

## Sources and checks left

1. [FFXIV game data](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` (local mirror).
2. [BossMod T08 Asura](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Trial/T08Asura), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (local mirror).
3. [The Gilded Araya — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Gilded_Araya), permanent revision `oldid=1439322`, retrieved 2026-08-09.
4. [Destructoid: Asura trial guide](https://www.destructoid.com/the-gilded-araya-ffxiv-trial-guide/), updated 2024-02-06, retrieved 2026-08-09.

Open questions: verify Duty Information has no usable objective index; confirm the exact target
name/ID emitted by Agent Bridge; observe whether all named casts render in the player cast bar;
verify late Iconic Transcendence clone relocation and the final Chakra-spread timing.
