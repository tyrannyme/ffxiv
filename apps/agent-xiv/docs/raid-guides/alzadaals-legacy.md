# Alzadaal's Legacy

## Stable identity

- CFC 844: **Alzadaal's Legacy**; territory 1050; normal dungeon; level 90; minimum item level 560; banner image 112465.
- Generated catalog and local game sheets establish the duty identity. BossMod maps its CFC 844 modules to BNpcName IDs: Ambujam 11241, Armored Chariot 11239, and Kapikulu 11238. These are used as target watches; no objective indexes were found or inferred.
- Tracking mode: `sequence`. This is a three-boss dungeon with a separately useful Rampart trash note.

## Prioritized claims

| Card                               | Player-visible tell                     | Player action                                                           | Evidence                                      | Confidence |
| ---------------------------------- | --------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------- | ---------- |
| Rampart / Reinforcements           | Wall tether and summons                 | Focus the Rampart while cleaving                                        | Thonky; Icy Veins                             | High       |
| Ambujam / Tentacle Dig             | Water ripples trace the buried tentacle | Leave its eventual destination; later read both                         | Thonky; Twinfinite; Icy Veins; BossMod        | High       |
| Armored Chariot / Articulated Bits | Edge-claw order marks and side shields  | Start at a 2-marked corner, then take the first wave's cleared quadrant | Thonky; Twinfinite; Icy Veins; Game8; BossMod | High       |
| Kapikulu / Spin Out                | Spike squares and movement hand         | Steer early and broadly, avoiding every spike and later Basting Blade   | Thonky; Twinfinite; Icy Veins; BossMod        | High       |
| Kapikulu / Wild Weave              | Green/yellow rope tether                | Stand under the opposite color                                          | Thonky; Twinfinite; Icy Veins; BossMod        | High       |

The lead priorities are reaction speed and consequence: Tentacle Dig, Articulated Bits, and Spin Out require spatial reading under time pressure. Rampart is included because it prevents an avoidable expanding pull. Wild Weave is support because its tether rule is short and dependable.

## Cast audit

| Mechanic                 |  Local action ID(s) | Cast-bar decision                                                                                                            |
| ------------------------ | ------------------: | ---------------------------------------------------------------------------------------------------------------------------- |
| Tentacle Dig             |        28501, 28505 | Published as `Tentacle Dig`; Thonky explicitly describes the boss casting it, and BossMod confirms each 3.0s action.         |
| Articulated Bits         |               28441 | Published as `Articulated Bits`; Icy Veins and Thonky explicitly describe the cast, and BossMod confirms a 3.0s action.      |
| Spin Out + Basting Blade |        28515, 28520 | No `castBar`: the useful reaction cue is the hand/spike state and later edge dash, not a corroborated cast-bar presentation. |
| Wild Weave sequence      | 28521, 28522, 28523 | No `castBar`: the visible tether selects the safe rope color; no source establishes a cast name as the useful reaction cue.  |

No arena visual is emitted. The researched safe spaces are relative to dynamic tents, claws, shields, ropes, and spikes; north, entry orientation, and a stable coordinate frame were not verified.

## Sources and conflicts

- Authoring packet: `pnpm guides:packet -- --cfc 844 --format md`; FFXIV datamining revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- [Thonky: Alzadaal's Legacy](https://www.thonky.com/final-fantasy-xiv/duties/alzadaals-legacy) gives the detailed Tentacle Dig, numbered-claw, Spin Out, and rope-color responses.
- [Twinfinite guide](https://twinfinite.net/guides/ffxiv-alzadaals-legacy-dungeon-guide/) independently corroborates ripples, claw order, spikes/spinning, and opposite-color ropes.
- [Icy Veins guide](https://www.icy-veins.com/ffxiv/alzadaals-legacy-full-dungeon-guide) corroborates Rampart priority, Articulated Bits, and the major Kapikulu hazards.
- [Game8 strategy](https://game8.jp/ff14/449322) corroborates that the Armored Chariot safe space must account for both line and reflected cone attacks.
- Local BossMod modules, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, confirm action names, IDs, timing, shapes, and target identity. They do not establish editorial priority or cast-bar visibility by themselves.
- No material conflict: Icy Veins describes `Magnitude Opus` as AoEs on all players while Twinfinite calls `Rotary Gale` spread markers; this guide omits both rather than publishing a possibly misleading shorthand.

## Still to check in the game

- Confirm live Agent Bridge target transition and completion behavior; objective-index ordering remains intentionally absent.
- Confirm the exact player-facing cast-bar timing for Tentacle Dig and Articulated Bits after current live patches.
