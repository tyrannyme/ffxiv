# The Abyssal Fracture (Extreme)

Research date: 2026-08-09. Scope is strictly CFC `965`, _the Abyssal Fracture (Extreme)_; it does
not reuse normal-mode CFC `964` advice or action IDs.

## Stable identity and tracking

| Field                    | Value                                       | Evidence                                        |
| ------------------------ | ------------------------------------------- | ----------------------------------------------- |
| Content Finder Condition | `965`                                       | Local CFC packet / current data row             |
| Duty / territory         | the Abyssal Fracture (Extreme) / `1169`     | Local CFC packet                                |
| Content                  | Endwalker Extreme trial, level 90, iLvl 640 | Local CFC packet; Icy Veins                     |
| Banner                   | `112545`                                    | Exact CFC row's `Image`                         |
| Boss                     | Zeromus, `BNpcName` `12586`                 | Current `BNpcName`; BossMod CFC module `NameID` |

The guide uses `single-boss` tracking with a defensive name-and-ID target trigger. It intentionally
has no Duty Information objective index or phase trigger: the target does not reliably distinguish
the HP transition, and no live cast-signal observation was available.

## Prioritized reaction claims

| Priority | Tell                                                             | Action                                                             | Evidence                                                   | Confidence |
| -------- | ---------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------- | ---------- |
| Lead     | Abyssal Nox leaves the party at 1 HP; rays mark two circle waves | Heal to full, then take each unlit gap                             | Icy Veins; Console Games Wiki; local encounter code        | High       |
| Support  | Claws, then X marks, telegraph perpendicular and diagonal lines  | Take a triangular safe spot, then read the new pair                | Icy Veins; Console Games Wiki; local encounter code        | High       |
| Support  | Two successive sets of comet tethers                             | Use assigned lanes; stretch without crossing                       | Aether PF Strats; Console Games Wiki; local encounter code | High       |
| Support  | A tethered side fissure and stack/spread/pair markers            | Dodge the line, then resolve the marker in the assigned quadrant   | Icy Veins; Console Games Wiki; local encounter code        | High       |
| Support  | Five sequential cones                                            | Move into an early cleared wedge while retaining the other hazards | Icy Veins; Console Games Wiki; local encounter code        | High       |

`Sable Thread`, `Dark Matter`, towers, and ordinary raidwides are omitted from this sparse surface.
They matter, but the above mechanics combine greater wipe risk, ambiguity, or coordination demand.

## Cast and geometry audit

Every reaction card names an exact, visible cast supported by practitioner material and local
BossMod encounter code: Abyssal Nox `35647`; Visceral Whirl `35651` / `35654`; Meteor Impact
`35670`; Flow of the Abyss `36090`; and Chasmic Nails `35704`. The action IDs are Extreme-specific
from the local CFC 965 module, not copied from the normal CFC 964 guide.

No arena visual is shipped. Although the local module uses a square arena centered at `(100, 100)`,
no screenshot/video pass independently established a player-entry edge, north orientation, or a
safe normalized layout for the overlapping mechanics.

## Sources

1. [Icy Veins — The Abyssal Fracture Extreme Trial Guide](https://www.icy-veins.com/ffxiv/the-abyssal-fracture-extreme-trial-guide), retrieved 2026-08-09. Independent cast names, reactions, and late-phase combinations.
2. [Console Games Wiki — The Abyssal Fracture (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Abyssal_Fracture_(Extreme)>), retrieved 2026-08-09. Independent mechanic descriptions and current duty scope.
3. [Aether PF Strats — The Abyssal Fracture](https://www.thepfstrat.com/ex/zeromus), retrieved 2026-08-09. Meteor tether ordering and separation context.
4. Local `.repos/BossMod/BossMod/Modules/Endwalker/Extreme/Ex7Zeromus/`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Extreme CFC binding, `NameID`, cast IDs, shapes, and sequence corroboration.
5. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv` and `BNpcName.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. CFC identity, banner, territory, and Zeromus name row.

## Still to check in the game

- Verify live Agent Bridge acquisition of Zeromus `BNpcName` `12586` and that the target trigger advances once and clears on duty completion.
- Verify each named cast bar is visible in the current synced Extreme duty and confirm the exact HP transition behavior before authoring phased tracking.
- Validate the deployed Party Finder meteor order; the guide deliberately says to use the party's agreed order rather than imposing one regional strat.
