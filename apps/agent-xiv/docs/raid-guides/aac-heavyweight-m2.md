# AAC Heavyweight M2

## Stable identity and scope

- **CFC 1070** is **AAC Heavyweight M2**: Dawntrail normal raid, level 100, minimum item level 745, territory 1322, and ContentFinderCondition image 112639.
- Scope is M10N only. CFC 1071 / territory 1323, **AAC Heavyweight M2 (Savage)**, is excluded. No Savage strategies, role assignments, or mechanics informed this guide.
- BossMod's normal-CFC module is `RM10TheXtremes`, grouped to CFC 1070 and `NameID` 14470. The current English `BNpcName` sheet calls row 14470 `the Xtremes`; this is the sole target tracking identity selected.
- Tracking is `single-boss`. The duty has one completion objective, but no live Duty Information index or alternate target signal was verified.

## Prioritized reaction cards

| Priority | Claim and player-visible tell                                                                                                                                                                                 | Player action                                             | Evidence                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Lead     | Firesnaking / Watersnaking gives matching colored tethers and debuffs, then each brother attacks its color's players with cones. Fire leaves puddles; water and fire intersections make large exploding orbs. | Go to the matching brother and aim the cone outward.      | Icy Veins; Console Games Wiki; normal CFC code corroborates the action identities and persistent fire/cone handling. |
| Support  | Sickest Take-off begins with Deep Blue riding a giant edge wave, a knockback, and a central line; later uses can add a side cleave.                                                                           | Use a side lane and keep reading Deep Blue's position.    | Icy Veins; Console Games Wiki; normal CFC code corroborates the knockback and line hit.                              |
| Support  | Deep Varial shows an arrow under Deep Blue before he travels to an edge and sweeps a broad cone toward the arena.                                                                                             | Move to the arrow's edge.                                 | Icy Veins; Console Games Wiki; normal CFC code corroborates the conal resolution.                                    |
| Support  | Xtreme Spectacular creates a glowing central proximity line followed by raidwide pulses.                                                                                                                      | Take the far edge away from the line, then heal/mitigate. | Icy Veins; Console Games Wiki; normal CFC code corroborates the line hit.                                            |

## Strict visible-cast audit

The local Action sheet confirms timed actions for every published name: Firesnaking 46462 (5.0 s), Watersnaking 46463 (5.0 s), Sickest Take-off 46482 (4.0 s) with its resolving line 46483 (7.0 s), Deep Varial 47247 (5.3 s) / 46488 (6.8 s), and Xtreme Spectacular 46497/46498 (4.0 s) / 46499 (7.4 s).

No `castBar` is published. The practitioner sources establish the useful reaction cues as colored tethers/debuffs, wave and position, ground arrow, and glowing arena line; they do not establish that the named initiating casts are dependable client-facing warnings for these cards. `castActionIds` are tracking/evidence metadata only, never proof of cast-bar presentation.

The normal CFC module additionally contains Hot Impact, Alley-oop Inferno, Cutback Blaze, Divers' Dare, Sick Swell, Deep Impact, Hot Aerial, Pyrotation, Alley-oop Maelstrom, and follow-up snap actions. They are deliberately omitted from this sparse guide: the sources either present ordinary marker resolution, or the card's most useful cue is not established more strongly than the four higher-consequence cards above.

## Deliberate omissions and checks left

- No arena visual: neither a reliable north/entry frame nor a fixed safe geometry was verified; each published mechanism is dynamic.
- The guide makes no tank positioning instruction beyond resolving the selected colored-cone mechanic, and no party-finder assignments are imported from Savage.
- In a live normal run, confirm target entry as `the Xtremes` / BNpcName 14470 advances once; if initial and tag target identities are distinct, amend the watch with verified normal-only IDs.
- Confirm the client-facing cast names/action IDs and that the selected lead remains the clearest
  high-consequence warning at current Duty Finder pacing.

## Sources

1. [Icy Veins — AAC Heavyweight M2 Normal Raid Guide](https://www.icy-veins.com/ffxiv/aac-heavyweight-m2-normal-raid-guide), Lyra, updated 2025-12-19; retrieved 2026-08-09.
2. [FFXIV / FF14 Online Community Wiki — AAC Heavyweight M2](https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M2), edited 2026-07-17; retrieved 2026-08-09.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.
4. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `RM10TheXtremes.cs`, CFC 1070 normal encounter module.
