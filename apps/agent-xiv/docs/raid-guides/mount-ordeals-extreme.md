# Mount Ordeals (Extreme)

## Stable identity

- CFC 924: **Mount Ordeals (Extreme)**; territory 1096; Endwalker level-90 Extreme trial; minimum item level 610; banner image 112504.
- Single encounter: Rubicante, `BNpcName` 12054. This is the verified target identity; BossMod's module `NameID` is also 12057 only because that framework uses its own name-id indexing convention.
- Tracking: `single-boss`; target trigger is `Rubicante` / BNpcName 12054. Duty Information objective index is unknown and deliberately omitted.
- No arena visual: although the boss arena is circular and local encounter code gives a centre of `(100,100)` with radius 20, player orientation and a consistently useful normalized layout were not verified for every published mechanic.

## Evidence and priority

| Priority | Claim / player tell                                             | Action                                                                       | Evidence                                          | Confidence |
| -------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------- | ---------- |
| Lead     | **Ordeal of Purgation** cast; rings, fuses, runes, arrows       | Apply rotations, trace fireball, move to the safe slice before shackles      | Icy Veins; Console Games Wiki; BossMod            | High       |
| Support  | **Arch Inferno** cast; centre hazard and rotating outer circles | Split light parties and rotate; resolve the visible stack/pair/spread marker | Icy Veins; Console Games Wiki; Aether PF; BossMod | High       |
| Support  | Five Flamesent plus Greater Flamesent                           | Kill Greater first; tanks take north tethers; face south tethers out         | Console Games Wiki; BossMod                       | High       |
| Support  | **Flamespire Brand** then spinning-arrow **Flamerake**          | Resolve flare/stack through crosses, then spread                             | Icy Veins; Console Games Wiki; BossMod            | High       |
| Support  | **Sweeping Immolation**; one big or many small wing stars       | Go behind the cleave; one star stack, many stars spread                      | Icy Veins; Console Games Wiki; Aether PF; BossMod | High       |
| Support  | **Flamespire Claw** cast; 1–8 icons and two tethers             | Cleave by number away from party; hand tethers forward                       | Icy Veins; Console Games Wiki; Aether PF; BossMod | High       |

## Cast audit

Every reaction card tied to an ability uses a cast bar only where both the exact English action name and a timed player-visible cast are corroborated by Action data and BossMod:

| Card                         | Cast / action ID                                 | Cast-bar evidence                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ordeal of Purgation          | `Ordeal of Purgation` / 33001                    | Action sheet name; BossMod identifies a 12-second boss cast and begins its player movement model on cast start.                                                               |
| Arch Inferno                 | `Arch Inferno` / 31993                           | Action sheet name; BossMod identifies a six-second boss cast.                                                                                                                 |
| Flamespire Brand → Flamerake | `Flamespire Brand` / 32019 → `Flamerake` / 32023 | Action sheet names; BossMod identifies both as four- and six-second boss casts.                                                                                               |
| Sweeping Immolation          | `Sweeping Immolation` / 32032, 32033             | BossMod separates spread and stack variants, each a seven-second boss cast. The shared English cast cue is used without claiming the variant's name distinguishes the result. |
| Flamespire Claw              | `Flamespire Claw` / 32040                        | Action sheet name; BossMod identifies a six-second boss cast.                                                                                                                 |

The add card intentionally has no `castBar`: its useful cue is the add spawn and tether assignment, not one player reaction cast.

## Conflicts and scope

- Icy Veins uses east/west light-party positioning for Arch Inferno; the current Console Games Wiki and Aether PF use north/south priority. The guide intentionally says to use preassigned light parties and rotate, without encoding an orientation-specific PF strat.
- Icy Veins describes the first post-add Inferno as a raidwide; Console Games Wiki distinguishes cloaked raidwide Inferno from winged personal AoEs. Neither is a lead card because the response is standard mitigation/healing or assigned clock positions, respectively.
- Ordeal patterns are numerous, and their exact safe slice depends on live ring state. The guide gives the reusable tracing rule rather than static diagrams or version-specific memorization.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 924 --format md` (generated 2026-08-09), from
   ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` and BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [FFXIV Datamining Action sheet](https://github.com/xivapi/ffxiv-datamining/blob/master/csv/en/Action.csv) (local revision above), for names and action IDs.
3. [BossMod Ex5Rubicante module](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Extreme/Ex5Rubicante), for casts, phase sequencing, shapes, and tether/add behavior.
4. [Icy Veins: Mount Ordeals Extreme Trial Guide](https://www.icy-veins.com/ffxiv/mount-ordeals-extreme-trial-guide), retrieved 2026-08-09.
5. [Console Games Wiki: Mount Ordeals (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Mount_Ordeals_(Extreme)>), retrieved 2026-08-09.
6. [Aether PF Strats: Mount Ordeals](https://www.thepfstrat.com/ex/rubicante), retrieved 2026-08-09.

## Still to check in the game

- Test that the `Rubicante` target and BNpcName 12054 are exposed by the Agent Bridge at pull; no objective index is asserted.
- Confirm the client exposes every listed cast name in English exactly as Action data. The guide treats BossMod's timed casts as supporting evidence, not a live UI observation.
- No live verification was done for duty completion, cast-driven tracking, or phase transition behavior.
