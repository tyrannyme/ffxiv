# The Cloud of Darkness (Chaotic)

Research date: 2026-08-09. Scope: CFC 1010 only, the Dawntrail Chaotic alliance raid. This is a
24-player high-end alliance raid; it is not treated as a Savage or Ultimate duty.

## Stable identity and tracking

- Content Finder Condition: `1010` — `The Cloud of Darkness (Chaotic)`
- Territory: `1241`; alliance raid / Chaotic; level 100; minimum item level 710; CFC image `112586`
- Primary encounter target: Cloud of Darkness, `BNpcName` row `13624`. This is verified by the English
  `BNpcName` sheet and BossMod's CFC 1010 module `NameID`; it is not an OID (`0x461E`).
- Tracking: `phased-single-boss`. The hard target moves Raid Mode from prep to the encounter exactly
  once. `Deluge of Darkness` action `40449` starts the platform-and-tiles phase. No Duty Information
  objective index is authored: the packet cannot establish one, and a live bridge check is still due.

The CFC, territory, banner, target-name, English cast text, and cast durations were checked from local
generated duty data and `xivapi/ffxiv-datamining` revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`. BossMod revision
`9892d815b520f0f9501ac4fee2d3241b7d13e31d` corroborates the encounter-specific action mapping,
shapes, cast times, and phase transition.

## Prioritized reaction claims

| Claim                                                                       | Player-visible cue                                            | Action                                                      | Consequence                                                                          | Evidence                         | Confidence |
| --------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------- | ---------- |
| Blade safety is determined by arm pose                                      | One low hand versus crossed arms during `Blade of Darkness`   | Go behind the low hand; for crossed arms, leave the boss    | Large AoE and bleed                                                                  | Icy Veins, Console Wiki, BossMod | High       |
| Deluge removes the orange-marked floor                                      | Orange floor panels during `Deluge of Darkness`               | Stand on the remaining floor                                | Falling is lethal; hit also damages the raid                                         | Icy Veins, BossMod               | High       |
| Enaero/Endeath stores the next displacement                                 | `Enaero IV` or `Endeath IV` cast before Blade                 | Pre-plan the post-Blade push/pull                           | The delayed displacement has no new cast cue and can throw players from safe footing | Icy Veins, BossMod               | High       |
| Towers have fixed occupancy counts, but movement allocation is PF-dependent | `Particle Concentration`, followed by center and outer towers | Fill the tower's required count using the agreed priority   | An unfilled tower raidwides                                                          | Icy Veins, BossMod               | High       |
| Curse resolves as a facing cone                                             | `Curse of Darkness` plus its player timer                     | Face the cone away as it expires                            | Hitting allies applies a severe DoT                                                  | Icy Veins, BossMod               | High       |
| Particle Beam cast determines spread or line stack                          | `Diffusive-force` or `Chaos-condensed Particle Beam`          | Diffusive-force spread; Chaos-condensed assigned line stack | Overlaps kill groups; the closest line-stack player takes more damage                | Icy Veins, BossMod               | High       |
| Looming Chaos resets aggro after position swaps                             | Pair tethers during `Looming Chaos`                           | Return to the agreed spot; tanks provoke immediately after  | Uncontrolled autos and adds can kill the alliance                                    | Icy Veins, BossMod               | High       |
| Shadow Flood is interruptible                                               | A Stygian Shadow casts `Flood of Darkness`                    | Interrupt the local Shadow                                  | Uninterrupted add raidwide damages the alliance                                      | Icy Veins, BossMod               | High       |

## Cast-bar audit

Every published reaction cue below has a timed, player-visible cast in the current English Action sheet
and is described by the practitioner guide or encounter code as the relevant recognition event:

- `Blade of Darkness` — action IDs `40443`, `40445`, `40447`; the arm animation differentiates the
  variations, so the card does not claim the shared cast name alone chooses the safe side.
- `Deluge of Darkness` — `40509` and phase-two transition `40449`.
- `Enaero IV` / `Endeath IV` — `40532` / `40531`; their stored push/pull resolves after Blade without a
  second cast bar.
- `Particle Concentration` — `40472`.
- `Curse of Darkness` — `40498` (cast by Stygian Shadows).
- `Diffusive-force Particle Beam` / `Chaos-condensed Particle Beam` — `40464` / `40461`.
- `Looming Chaos` — `41674`.
- Stygian Shadow `Flood of Darkness` — `40503`, explicitly marked interruptible by BossMod.

No arena visual is published. The arena transformations and PF position maps are real mechanics, but
the safe coordinates, north convention, and player assignments vary with data center and raidplan.
Encoding one layout would falsely present it as universal.

## PF assignment variance

Before pull, the alliance needs a shared light-party split, A/B/C grouping, tile roles and movement
priority, tower fill priority, and Looming Chaos positions. The commonly documented Raidplan layout
puts Alliance B plus selected A/C tank-healer players on the tiles and the remaining A/C players on
the outer platforms, but the exact markers and role ordering are community conventions, not invariant
encounter geometry. The guide therefore says to follow the advertised PF layout and omits fixed
cardinals, tile diagrams, and swap pair mapping.

## Editorial decisions

- Blade of Darkness is the lead: it is immediate, repeats, and its safe location changes from a visual
  body pose rather than a conventional ground telegraph.
- Deluge, stored displacement, and towers are support because each can quickly cause individual or
  alliance failure and is not safely reduced to generic raid advice.
- Curse and the two Particle Beam casts are support because they change player action inside the more
  coordination-heavy tiles phase.
- Looming Chaos and Shadow Flood are reference material: both are costly, role-sensitive coordination
  checks, but a player needs the already-agreed PF layout rather than an invented universal solution.
- Ordinary raidwides, routine add damage, and repeated mechanics are omitted from the primary surface.

## Sources

- [Chaotic Alliance Raid: The Cloud of Darkness Raid Guide — Icy Veins](https://www.icy-veins.com/ffxiv/chaotic-alliance-raid-cloud-of-darkness-guide)
- [The Cloud of Darkness (Chaotic) — Console Games Wiki](<https://ffxiv.consolegameswiki.com/wiki/The_Cloud_of_Darkness_(Chaotic)>)
- [BossMod CFC 1010 encounter module](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Chaotic/Ch01CloudOfDarkness)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm the bridge reports `BNpcName` 13624 for the live target and advances to the encounter once.
- Confirm `40449` is received by the bridge at the second Deluge and advances the phase state without
  changing pages away from manual browsing.
- Confirm the current English client exposes every listed cast name as written, particularly the
  punctuation and hyphenation of `Diffusive-force` and `Chaos-condensed Particle Beam`.
- Test the guide with at least two current PF advertisements to confirm the assignment warning is clear
  without imposing the wrong data-center convention.
- Confirm duty completion and objective behavior through a live 24-player run; no objective index is
  claimed pending that check.
