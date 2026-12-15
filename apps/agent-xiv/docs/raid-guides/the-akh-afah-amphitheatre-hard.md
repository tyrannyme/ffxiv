# The Akh Afah Amphitheatre (Hard)

Retrieved 2026-08-09. Scope is exactly CFC 79, the level 50 story trial; it excludes The Akh Afah
Amphitheatre (Extreme) (CFC 80) and Unreal.

## Identity and tracking

- The local CFC packet verifies CFC `79`, territory `377`, trial/hard, level `50`, item level `80`,
  and banner `112073`. AutoDuty's territory-377 route has one encounter, Shiva.
- `BNpcName` candidates for Shiva are `2994` and `9353`; target tracking uses both defensively.
  `2994` is the section's primary legacy identity.
- Tracking is `single-boss`: the add phase does not replace Shiva with a distinct targetable boss,
  and the packet cannot establish stable action/phase signals. Duty completion closes the run.

## Evidence matrix

| Priority | Tell                                    | Reaction                                      | Consequence                                                                                        | Evidence                                                | Confidence |
| -------- | --------------------------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------- |
| Lead     | Shiva equips sword and shield           | Tank faces her away and mitigates immediately | The uncast Icebrand cone can kill party members; Hard does not use the Extreme shared-hit solution | ConsoleGamesWiki, Thonky, Eorzean Tavern, Action 2454   | High       |
| Support  | Shiva centers; four Ice Soldiers appear | Gather and kill all four                      | A living soldier at Diamond Dust causes a wipe; surviving adds leave a heavy raidwide to heal      | ConsoleGamesWiki, Thonky, Eorzean Tavern, BNpcName 2995 | High       |
| Support  | Frozen floor and Thin Ice               | Stop moving                                   | Movement slides players into the post-Diamond-Dust ice wall, which imprisons them in a boulder     | ConsoleGamesWiki, Thonky, Eorzean Tavern, Action 2457   | High       |

## Cast audit and editorial decisions

- **Glacier Bash** has a confirmed player-visible 2.4-second cast and a frontal-stun response, but is
  omitted from the surface as conventional frontal avoidance that does not outrank the stance,
  soldier, and Thin Ice traps.
- **Icebrand**, **Absolute Zero**, **Heavenly Strike**, and both **Icicle Impact** patterns are
  explicitly documented as having no cast bar. Icebrand is published from its sword-and-shield
  stance tell instead.
- **Permafrost** is intentionally not given a `castBar`: practitioner sources establish its cast and
  floor/Thin-Ice result, but the player-visible floor change is the more reliable reaction cue and
  no source explicitly confirms its cast-bar presentation.
- Generic Hailstorm and Icicle Impact telegraphs are omitted from this sparse guide. The first
  has an ordinary spread response, and the latter's variant geometry is not needed for the highest
  consequence advice requested here.
- No arena visual: available sources establish a circular arena and dangerous edge but not an
  orientation frame suitable for a normalized diagram.

## Still to check in the game

- Confirm which of Shiva's two BNpcName rows is emitted in the live Hard duty; tracking accepts both
  until then.
- Confirm that targeting Shiva alone enters the guide once across the add transition and duty
  completion reliably closes it.

## Sources

- [ConsoleGamesWiki: The Akh Afah Amphitheatre (Hard)](<https://ffxiv.consolegameswiki.com/wiki/The_Akh_Afah_Amphitheatre_(Hard)>)
- [Thonky: Akh Afah Amphitheatre (Hard) Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/akh-afah-amphitheatre-hard)
- [Eorzean Tavern: The Akh Afah Amphitheatre (Hard) Trial Guide](https://eorzeantavern.com/the-akh-afah-amphitheatre-hard/)
- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining), local revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`
- [AutoDuty](https://github.com/erdelf/AutoDuty), local revision `b0547001a582587ded977d08cb4c54fce7d42df7`
