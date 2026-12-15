# The Whorleater (Hard)

Retrieved 2026-08-09. This note covers exactly the level 50 Hard trial, CFC 72, and excludes The
Whorleater (Extreme), Unreal, and Normal-mode Leviathan.

## Identity and tracking

- Game data packet: CFC 72 is `The Whorleater (Hard)`, territory 281, level 50, minimum item level
  60, trial/hard, banner 112051.
- BossMod's `T09WhorleaterH` module maps CFC 72 to Leviathan `BNpcName` 2505. The packet's other
  Leviathan name candidates (2550 and 8486) are not used without a current hard-mode module mapping.
- This is a stable `single-boss` guide: target Leviathan (2505) to advance from Prep. No objective
  indexes or later phase transition identities have been live-verified.
- Duty completion, rather than an assumed Duty Information row, closes the run.

## Evidence matrix

| Priority  | Tell                                           | Reaction                                        | Consequence                                                   | Evidence                                                  | Confidence |
| --------- | ---------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------- | ---------- |
| Lead      | Repeated Spinning Dives; converter is operable | Interact with the converter before Tidal Wave   | Unshielded Tidal Wave wipes                                   | ConsoleGamesWiki, Thonky, Raven's, BossMod converter hint | High       |
| Support   | Water plume at an end or side of the ship      | Move to the opposite end                        | Body Slam or Spinning Dive hits and displaces the party       | ConsoleGamesWiki, Thonky, Eorzean Tavern, BossMod         | High       |
| Support   | Four Gyre Spumes or a Wavetooth Sahagin appear | Kill Spumes, then Wavetooths, before Wavespines | Spumes drain the converter; Dreadstorm puddles cause Hysteria | ConsoleGamesWiki, Thonky, Eorzean Tavern, BossMod         | High       |
| Reference | Head and Tail emerge at opposite ends          | Attack the non-reflecting side                  | Reflected damage harms the attacker                           | ConsoleGamesWiki, Thonky, Raven's, BossMod status hints   | High       |

## Cast audit and editorial decisions

- `Dreadstorm` (AID 1865) is a 3-second Wavetooth cast in the current BossMod module. Two current
  practitioner guides identify it as the puddle/Hysteria source, so it is the only cast-bar aid.
- `Hydroshot` and `Grand Fall` have timed casts in local code but are not surfaced: their circles are
  generic telegraphs and neither changes the lead reaction more than the published add and ship cues.
- Body Slam, Spinning Dive, Tidal Wave, Head/Tail barriers, and the converter interaction are uncast
  or interaction/movement cues. They deliberately have no cast-bar presentation.
- The converter leads because missing it wipes the party. The plume card uses only relative language
  (opposite the plume), not north/south geometry.
- No arena visual is authored. While BossMod confirms a narrow rectangular arena, no reviewed
  screenshot establishes the renderer's north, player-entry, or coordinate frame.
- Current pages and broad search results often blend Hard, Extreme, and Unreal. Extreme-only rail
  breakage, extra add variants, and detailed converter timing were excluded unless Hard-specific
  current sources and the CFC 72 encounter module supported the claim.

## Sources

- [ConsoleGamesWiki: The Whorleater (Hard)](<https://ffxiv.consolegameswiki.com/wiki/The_Whorleater_(Hard)>)
- [Thonky: The Whorleater (Hard) Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-whorleater-hard)
- [Raven's Reminders: Whorleater, The (Hard)](https://ravensreminders.com/tldrguide/whorleater-the-hard/)
- [Eorzean Tavern: The Whorleater (Hard) Trial Guide](https://eorzeantavern.com/the-whorleater-hard/)
- [BossMod T09WhorleaterH](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T09WhorleaterH/T09WhorleaterH.cs)
