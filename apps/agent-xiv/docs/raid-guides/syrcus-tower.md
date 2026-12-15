# Syrcus Tower

## Stable identity

| Field                    | Value                                                | Evidence                                                   |
| ------------------------ | ---------------------------------------------------- | ---------------------------------------------------------- |
| Content Finder Condition | `102`                                                | Authoring packet; `ContentFinderCondition.csv`            |
| Territory                | `372`                                                | Authoring packet; CFC row                                 |
| English name             | Syrcus Tower                                         | CFC row; ConsoleGamesWiki; Gamer Escape                    |
| Content                  | Level 50 normal alliance raid; minimum item level 70 | CFC row; ConsoleGamesWiki                                  |
| Tracking                 | `sequence`                                           | Four targetable boss surfaces and seven ordered objectives |

Verified `BNpcName` rows: Scylla `2809`, Glasya Labolas `2815`, Amon `2821`, and Xande `2824`.
They come from the local `BNpcName` sheet; no BossMod CFC module exists for this duty, so no OID or
BNpcBase identity was substituted.

The current rendered objective order is: Clear the Ladder of Ascension; defeat Scylla; clear the
Braid; defeat Glasya Labolas; clear the Golden Sacristy; defeat Amon; defeat Xande. The guide uses
the corresponding zero-based boss rows `1`, `3`, `5`, and `6`. This is corroborated by
ConsoleGamesWiki and needs live Agent Bridge confirmation.

## Published claims

| Surface        | Player-visible tell                            | Command                            | Consequence                                            | Evidence                                            | Confidence |
| -------------- | ---------------------------------------------- | ---------------------------------- | ------------------------------------------------------ | --------------------------------------------------- | ---------- |
| Scylla         | Purple lightning orb tether                    | Drag it through a lightning pillar | Uncharged pads fail Daybreak; ignored orb damages raid | ConsoleGamesWiki, Gamer Escape, Thonky              | High       |
| Scylla         | `Daybreak` cast                                | Stack on the charged alliance pad  | Raid petrification / likely wipe                       | Action 2326, ConsoleGamesWiki, Gamer Escape         | High       |
| Glasya Labolas | Wright tether and shaded circle                | Intercept, then kill the Wright    | Boss-power / phase stall risk                          | ConsoleGamesWiki, GameFAQs                          | Medium     |
| Amon           | `Curtain Call` cast and large ice blocks       | Hide behind an outer block         | Alliance wipe                                          | Action 2441, ConsoleGamesWiki, Gamer Escape, Thonky | High       |
| Amon           | Flame Toad transformation                      | Preserve the large ice blocks      | Removes Curtain Call cover                             | ConsoleGamesWiki, Gamer Escape, Thonky              | High       |
| Xande          | Party stack marker followed by `Ancient Quaga` | Stack, then stand in gravity       | Lethal raidwide on grounded players                    | Action 2361, ConsoleGamesWiki, Thonky               | High       |

## Cast audit

`Daybreak` (action `2326`, 15-second cast), `Curtain Call` (`2441`, 15-second cast), and
`Ancient Quaga` (`2361`, 5-second cast) are exact names in the current local Action sheet and are
independently described as player reaction cues. Each therefore has a `castBar`; no other action IDs
are published. This avoids treating an action ID alone as proof of a useful cast-bar cue.

## Current-content and editorial decisions

- The 2024 Dawntrail ice-block regression at Amon was hotfixed the next day. The guide reflects the
  normal current resolution and does not publish obsolete survival workarounds.
- Scylla's charged-pad and Glasya's Wright phases are frequently skipped at current Duty Finder
  damage. They remain because a first-time player can otherwise cause a wipe or stall if the phase
  appears; their caveats keep the surface reaction-first rather than legacy-complete.
- Ordinary circular/conal telegraphs, trash packs, tank positioning, and routine raidwides are
  deliberately omitted.
- No arena visual is included: rotated route frames and the positional/orientation prerequisites have
  not been verified from current video.

## Conflicts and checks left

- Modern sources agree on the four high-consequence resolutions. Glasya guidance conflicts on whether
  Clockwork Wrights should be intercepted or simply burned; it is retained at medium confidence and
  needs a live minimum-item-level check.
- Verify all four Duty Information indexes through Agent Bridge, target acquisition timing for every
  BNpcName trigger, and whether `Daybreak`, `Curtain Call`, and `Ancient Quaga` cast events use the
  published action IDs in live duty telemetry.
- Confirm that Amon's current ice blocks remain valid line-of-sight cover after the hotfix, including
  the edge case of a block inside Amon's hitbox.

## Sources

- [XIVAPI: ContentFinderCondition 102](https://v2.xivapi.com/api/sheet/ContentFinderCondition/102?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType)
- [ConsoleGamesWiki: Syrcus Tower](https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower)
- [Gamer Escape: Syrcus Tower](https://ffxiv.gamerescape.com/wiki/Syrcus_Tower)
- [Thonky: Syrcus Tower Alliance Raid Guide](https://www.thonky.com/final-fantasy-xiv/duties/syrcus-tower-duty)
- [Local FFXIV datamining sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`](https://github.com/xivapi/ffxiv-datamining)
