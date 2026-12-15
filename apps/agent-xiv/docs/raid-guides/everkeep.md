# Everkeep

**Scope:** CFC 995, normal difficulty only. Researched 2026-08-09.

## Stable identity

- **Duty:** Everkeep; CFC 995; level 99 normal trial; territory 1200; banner image 112564.
- **Encounter:** Zoraal Ja, `BNpcName` 12881. BossMod's CFC 995 module uses this `NameID` for the
  primary actor. Its phase-two actor is replaced mid-fight, but the authoring packet does not verify
  a separate `BNpcName` row, so the guide tracks one phased boss and uses cast triggers for later
  phases.
- **Tracking:** `phased-single-boss`; initial target trigger is Zoraal Ja / 12881. Smiting Circuit
  (37731) identifies the Vollok form, and Dawn of an Age (37716) identifies the distorted-grid
  state. Duty Information objective indexes remain unverified.

## Prioritized claims

| Card                               | Player-visible tell                                 | Action                                                                              | Evidence                                     | Confidence |
| ---------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------- | ---------- |
| Vollok → Sync                      | Outer sword tiles, then the central platform lights | Project the outer marked squares into the central grid and take the empty quadrant. | Icy Veins; Thonky; BossMod 37719/37721       | High       |
| Vorpal Trail → Double-edged Swords | Sword lines converge, then two half-room cleaves    | Leave center, return on the fan-out, then swap safe halves.                         | Icy Veins; Thonky; BossMod 37710/37713       | High       |
| Smiting Circuit                    | Floating blades are inside or outside the hitbox    | Inside means out for point-blank; outside means in for donut.                       | Icy Veins; Thonky; BossMod 37731/37734/37735 | High       |
| Dawn of an Age                     | Marked outer floor during the cast                  | Enter the small center before the outer floor disappears.                           | Icy Veins; Thonky; BossMod 37716             | High       |
| Duty's Edge                        | Linear stack marker                                 | Line up behind the target and remain stacked for four hits.                         | Icy Veins; Thonky; BossMod 37748/37750       | High       |
| Half Circuit                       | Floating in/out blade plus raised half-cleave blade | Solve in/out and safe half together, then spread.                                   | Icy Veins; Thonky; BossMod 37739–37743       | High       |

## Cast audit

`Action.csv` confirms cast times for the presentation casts: Double-edged Swords (37713, 4.4s),
Dawn of an Age (37716, 7.0s), Smiting Circuit (37731, 7.0s), Half Circuit (37739/37740, 7.0s),
and Duty's Edge (37748, 4.9s). Cast-bar treatment is intentionally limited to Double-edged Swords,
Dawn of an Age, Duty's Edge, and Half Circuit: practitioner guides identify each as a usable player
cue. Smiting Circuit is intentionally plain text because both practitioner sources direct players to
read the blade position instead. Vollok → Sync is keyed to the sword-tile visual, not its casts.

## Conflicts and exclusions

- Some guides use **Blade Sync** for the normal-mode Gateway / Forged Track sequence; local code
  calls its boss casts Gateway, Blade Warp, and Forged Track. This guide omits it rather than
  risk collapsing uncertain portal geometry into a misleading card.
- No arena visual: north/boss-facing orientation and tile-coordinate frame were not verified from a
  video or screenshot.
- The CFC packet reports no verified phase-two BNpcName or Duty Information objective rows. No
  fabricated target ID or objective index is used.

## Sources

- Local FFXIV data, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`:
  `ContentFinderCondition.csv`, `BNpcName.csv`, `Action.csv`.
- Local BossMod, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`:
  `Modules/Dawntrail/Trial/T03Everkeep/`.
- [Icy Veins — Everkeep Trial Guide](https://www.icy-veins.com/ffxiv/everkeep-trial-guide), Lyra,
  updated 2024-07-01; retrieved 2026-08-09.
- [Thonky — Everkeep Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/everkeep),
  retrieved 2026-08-09.

## Still to check in the game

- Confirm whether the phase-two actor reports `BNpcName` 12881 or a distinct row.
- Confirm cast triggers advance exactly once across the cutscene and actor respawn.
- Confirm no Duty Information objectives are surfaced for this trial.
- Recheck portal-to-grid geometry before adding Forged Track advice or any arena diagram.
