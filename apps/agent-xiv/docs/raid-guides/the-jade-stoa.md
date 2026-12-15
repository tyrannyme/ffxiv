# The Jade Stoa

## Stable identity

- **Duty:** The Jade Stoa; CFC `290`; Stormblood normal trial; level 70; minimum iLvl 325; territory `746`; banner image `112273`.
- **Tracking:** `single-boss`. The stable entry target is Byakko, `BNpcName` `7092`. Hakutei is `BNpcName` `7093`, but its temporary appearances are mechanic state, not a second encounter.
- **Evidence:** local `ContentFinderCondition` and `BNpcName` rows from ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Prioritized reactions

| Placement | Recognizable cue | Command | Consequence | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| Lead | Byakko grabs a player; a landing stack marker appears | Stack the marker, then run behind Byakko | An unsoaked slam can kill the grabbed player; Sweep the Leg immediately follows | ConsoleGamesWiki; FFXIV Pocket Guide; Gamer Escape | High |
| Support | Byakko leaves and Hakutei appears; later it centers and charges | Burn Hakutei; tank faces it away | Its cleave punishes the party; Roar of Thunder damage scales with remaining HP | ConsoleGamesWiki; FFXIV Pocket Guide | High |
| Support | The party is free-falling | Avoid orbs/line, stay off the rim, enter the donut center | The outer ring kills; no actions or recovery are available until landing | ConsoleGamesWiki; FFXIV Pocket Guide; Gamer Escape | High |
| Support | Two arrow patterns signal outward lightning | Let the guide, then weave into its cleared space | The delayed second wave overlaps the first and can inflict Paralysis | ConsoleGamesWiki; FFXIV Pocket Guide | High |
| Reference | Lightning donut around Byakko | Move into the hitbox | Distant Clap's normal safe space is inside | ConsoleGamesWiki; FFXIV Pocket Guide | High |

## Cast and geometry audit

- No `castBar` is published. The practitioner sources name several abilities, but they do not independently establish exact current normal-mode action IDs and player-visible English cast bars. The local BossMod module is for **Byakko Unreal**, so its revised action IDs are not used for CFC 290.
- No arena visual is published. The free-fall safe geometry is clear in broad terms, but no verified orientation/coordinate frame and screenshot comparison establishes a safe normalized diagram.
- Cards are keyed to visual state—grab plus marker, Hakutei appearance/center charge, falling, ground arrows, and donut—rather than unverified casts.

## Sources

1. [ConsoleGamesWiki: The Jade Stoa](https://ffxiv.consolegameswiki.com/wiki/The_Jade_Stoa), oldid `1439340`, retrieved 2026-08-09. Detailed normal-mode mechanics and phase order.
2. [FFXIV Pocket Guide: The Jade Stoa](https://ffxiv.guide/sb/byakko), retrieved 2026-08-09. Independent concise reaction guide, including stack → behind, Hakutei burn, fall, arrows, and Distant Clap.
3. [Gamer Escape: The Jade Stoa](https://ffxiv.gamerescape.com/wiki/The_Jade_Stoa), retrieved 2026-08-09. Independent account of the stack/slam, Sweep the Leg, and free-fall donut; page could not be fetched directly during authoring, so its search-index extract is supporting rather than sole evidence.
4. Local ffxiv-datamining, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` row 290 and `BNpcName` rows 7092–7095.
5. Local BossMod, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: Unreal Byakko module, consulted only to identify the variant boundary; not treated as normal-mode action evidence.

## Conflicts and checks left

- Sources variously call the duty “normal” and “Hard”; CFC 290’s game-data flags and catalog packet establish normal difficulty.
- A live test should confirm the exact normal-mode English casts/action IDs before adding `castBar`
  or `castActionIds`.
- Confirm whether first-time trial Duty Information has rows; no `objectiveIndex` is asserted.
- Confirm bridge target continuity around Hakutei, free fall, and Byakko’s reappearance. The guide intentionally stays one boss surface.
- Capture a free-fall screenshot only if a future diagram can establish orientation and the normalized frame.
