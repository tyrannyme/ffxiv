# The Clyteum

## Stable identity

- Content Finder Condition: **1011**, The Clyteum; territory **1345**; normal level 100 dungeon; minimum item level 750; banner image 112657.
- Current-content check: Patch 7.5 sources published or updated April–May 2026 agree on the three-boss sequence. No evidence of a mechanic rework was found.
- Exact `BNpcName` IDs: Eye of the Scorpion **14716**; Chort **14734**; Malphas **14758**.
- Tracking is `sequence`, with target triggers only. Objective indexes are deliberately omitted: the packet does not establish Duty Information values.

## Prioritized claims

| Encounter           | Reaction cue → action                                                                    | Evidence                                                                                                                                                                                              | Confidence |
| ------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Eye of the Scorpion | Scanner sweep / Motion Tracker → stop moving and taking actions until it fades.          | ConsoleGamesWiki, Icy Veins, Eorzean Tavern; BossMod verifies `MotionScanner` action 48893 and Launch behavior.                                                                                       | High       |
| Eye of the Scorpion | Petrifying Beam tracking cone → read its final head turn and take the opposite side.     | ConsoleGamesWiki and Eorzean Tavern explicitly describe the cone locking as the cast fills; BossMod verifies action family 50175–50178.                                                               | High       |
| Chort               | Spin then outer roll → clear the facing line and later center dash(es).                  | ConsoleGamesWiki, Icy Veins, and Eorzean Tavern agree on the spin/late line/outer roll sequence; BossMod verifies the line actions.                                                                   | High       |
| Chort               | Four sequential towers → stack as a light party and move together.                       | ConsoleGamesWiki, Icy Veins, and Eorzean Tavern agree; BossMod verifies four-person cast towers.                                                                                                      | High       |
| Malphas             | Puppets rotate during Puppet Mastery → predict their endpoints, take a gap, then spread. | ConsoleGamesWiki and Eorzean Tavern explicitly describe rotation until cast completion and Wrathful Wire after it; Icy Veins corroborates the add attack types; BossMod verifies actions 48925/48928. | High       |
| Malphas             | String Up cast → keep moving through resolution.                                         | ConsoleGamesWiki, Icy Veins, and Eorzean Tavern agree; BossMod verifies action 48931 and a movement requirement.                                                                                      | High       |

## Cast-bar audit

- **Petrifying Beam**: published as a cast that locks when the bar fills; published with `castBar` and action IDs 50175–50178.
- **Puppet Mastery**: published as a cast during which puppets rotate; published with `castBar` and action ID 48925.
- **String Up**: published as a cast whose resolution checks player movement; published with `castBar` and action ID 48931.
- **Motion Scanner**, **Mortifying Flesh**, and the tower form of **Bodyweight Exorcism** are reaction-relevant but the reviewed sources establish the on-screen effect rather than a reliable player-facing cast-bar cue. No `castBar` is claimed for them. Action IDs are also intentionally omitted from those cards.
- **Wrathful Wire**, Penetrator Missile, and Anti-personnel Missile are expressly described as no-cast-bar marker mechanics, so they are not represented as cast cues.

## Sources

1. [ConsoleGamesWiki: The Clyteum](https://ffxiv.consolegameswiki.com/wiki/The_Clyteum), retrieved 2026-08-09. Current mechanic list and encounter identity.
2. [Icy Veins: The Clyteum Full Dungeon Guide](https://www.icy-veins.com/ffxiv/the-clyteum-full-dungeon-guide), Lyra, updated 2026-04-29; retrieved 2026-08-09. Independent current practitioner guide.
3. [Eorzean Tavern: The Clyteum Dungeon Guide](https://eorzeantavern.com/the-clyteum/), retrieved 2026-08-09. Independent current mechanic and failure-mode guide.
4. Local BossMod modules: `.repos/BossMod/BossMod/Modules/Dawntrail/Dungeon/D13Clyteum/`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Action identity, shapes, and targetability fallback only.

## Still to check in the game

- Verify target acquisition, sequence progression, and duty-completion behavior in Agent Bridge/live duty.
- Verify Duty Information objective indexes before adding any to the guide.
