# Worqor Lar Dor

Retrieved 2026-08-09. This note is scoped strictly to CFC 832: the level 93 Normal story trial,
not Worqor Lar Dor (Extreme).

## Identity and tracking

- CFC 832 is `Worqor Lar Dor`, Normal trial, territory 1195, level 93; its exact banner image ID
  is 112562. Local `ContentFinderCondition` data establishes this identity.
- The targetable boss is `BNpcName` 12854, `Valigarmanda`; BossMod's CFC 832 module has the same
  `NameID`. This is a verified target watch identity.
- Use `single-boss` tracking. Valigarmanda is the one encounter; the untargetable Beacon check is
  not a second boss. No Duty Information objective index is published because it has not been
  live-verified.

## Evidence matrix

| Priority  | Tell                                           | Reaction                                                | Consequence                                                                | Evidence                                                            | Confidence |
| --------- | ---------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------- |
| Lead      | Wind spin / raised claws / charged open beak   | Center / leave melee / use a front corner               | Avoidable damage applies Trauma; repeated hits can cause Concussion        | ConsoleGamesWiki, Icy Veins, Thonky, BossMod AIDs 36160/36158/36156 | High       |
| Support   | `Thunderous Breath` in the tiled thunder arena | Stand on a glowing levitation tile                      | The breath covers the platform; later repeats combine it with line hazards | ConsoleGamesWiki, Icy Veins, Thonky, BossMod AID 36176              | High       |
| Support   | `Freezing Dust` countdown                      | Move continuously through expiry                        | Stopping results in Deep Freeze; later repeats overlap ice-sphere lines    | ConsoleGamesWiki, Icy Veins, Thonky, BossMod AID 36177              | High       |
| Support   | Center towers, north knockback, south circles  | Tanks soak center, then move north before the knockback | Tower damage and knockback can kill or displace players                    | ConsoleGamesWiki, Icy Veins, Thonky, BossMod AIDs 36187/36189/39129 | High       |
| Support   | Beacons and rising Ruinous Power               | Kill Beacons while stacking Calamitous Cry              | Gauge 100 wipes; unstacked line marker and cones cause severe damage       | ConsoleGamesWiki, Icy Veins, Thonky, BossMod AIDs 38545/36194       | High       |
| Reference | Repeated red `Eruption` circles after adds     | Keep moving through each set                            | Overlaps continuous Perpetual Conflagration damage                         | ConsoleGamesWiki, Icy Veins, Thonky, BossMod AID 36191              | Medium     |

## Cast audit and editorial decisions

- `Thunderous Breath` (7.9s), `Freezing Dust` (5.0s), `Ruinfall` components (5.6s/8.0s/9.7s),
  and `Eruption` (3.0s) have positive local `Action.Cast100ms` values. The three practitioner
  guides identify each as a usable reaction cue, so the cards expose exact cast-bar names.
- The opening body attacks intentionally have no `castBar`: their reaction cues are animations and
  duty messages, not a cast. `Calamitous Cry` is likewise retained as a stack-marker response;
  its listed action has no cast time.
- Body tells lead: they arrive before the elemental sequences, apply the encounter's escalation
  debuff, and are explicitly animation-led. The rest stays sparse and focuses on distinct forced
  movement, the tank responsibility, and the raid-wipe check.
- No arena visual is authored. Sources establish relative directions for Ruinfall and avalanche,
  but a reviewed screenshot has not established the renderer's north/entry frame or every combined
  safe lane.

## Still to check in the game

- Confirm bridge behavior for the CFC's Duty Information objectives and trial completion event.
- Confirm the exact order in which thunder and ice begin in a live normal run; the guide is order
  independent.
- Verify target-watch behavior across the untargetable Beacon phase and after a wipe.

## Sources

- [ConsoleGamesWiki: Worqor Lar Dor](https://ffxiv.consolegameswiki.com/wiki/Worqor_Lar_Dor)
- [Icy Veins: Worqor Lar Dor Trial Guide](https://www.icy-veins.com/ffxiv/worqor-lar-dor-trial-guide)
- [Thonky: Worqor Lar Dor Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/worqor-lar-dor)
- [BossMod T01Valigarmanda](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Trial/T01Valigarmanda.cs)
- Local [ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/ContentFinderCondition.csv)
