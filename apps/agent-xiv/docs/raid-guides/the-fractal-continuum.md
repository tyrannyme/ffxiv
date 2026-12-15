# The Fractal Continuum

Research date: 2026-08-09

Guide scope: current The Fractal Continuum only; CFC 35

Artifact state: schema v3, generated, unreviewed

## Stable identity

| Field                      | Verified value        | Evidence                                |
| -------------------------- | --------------------- | --------------------------------------- |
| Content Finder Condition   | 35 (`cfc:35`)         | Local CFC row and duty packet           |
| English duty name          | The Fractal Continuum | CFC row / packet                        |
| Territory                  | 430                   | CFC row / packet                        |
| Content type / difficulty  | Dungeon / Normal      | CFC row / packet                        |
| Level / minimum item level | 60 / 145              | CFC row / packet                        |
| Banner image               | 112094                | `ContentFinderCondition.Image` / packet |

### Tracking identities

The guide uses `sequence` tracking with target watches only. Objective indices are deliberately
omitted: while practitioner pages list the duty objectives, the packet cannot establish their live
Duty Information mapping.

| Order | Encounter   | `BNpcName` row |
| ----- | ----------- | -------------: |
| 1     | Phantom Ray |           3428 |
| 2     | Minotaur    |           3429 |
| 3     | the Curator |           3434 |

These are verified `BNpcName` rows, never BossMod OIDs or BNpcBase IDs. AutoDuty establishes this
route order, although its second boss action has no name and its final note omits the article.

## Evidence matrix and editorial result

| Claim / tell | Player action | Consequence | Evidence | Confidence | Placement |
| --- | --- | --- | --- | --- |
| Double Sever covers opposite arena quadrants, then the perpendicular pair; later patterns add circular markers | Move through the open quadrants | Repeated avoidable cone and ground damage | Console Games Wiki; FFXIV Pocket Guide | Corroborated, high | Phantom Ray lead |
| Rapid Sever is a severe, multi-hit tankbuster | Mitigate and focus-heal the tank | Lethal or costly tank damage | Console Games Wiki; Gamer Escape | Corroborated, high | Phantom Ray support |
| 1111-tonze Swipe wipes unless a Biomass Incubator summons a Continuum Conservator; Minotaur can consume the add | Use an incubator during the cast, then kill the add | Party wipe or boss damage increase | Console Games Wiki; FFXIV Pocket Guide | Corroborated, high | Minotaur lead |
| Disorienting Groan leads to player rushes then untelegraphed 10-tonze Slash | Move behind after the rushes | Avoidable frontal line hit | Console Games Wiki; FFXIV Pocket Guide; Cavendish Quests | Corroborated, high | Minotaur support |
| Clockwork Alarums make and spread harmful floor squares | Kill them immediately | Safe floor steadily disappears | Console Games Wiki; FFXIV Pocket Guide; Cavendish Quests | Corroborated, high | Curator lead |
| The Educator lights tiles before they explode | Leave every lit tile | Heavy avoidable damage | Console Games Wiki; FFXIV Pocket Guide; Cavendish Quests | Corroborated, high | Curator support |

## Strict visible-cast audit

The authoring packet found no action rows or BossMod CFC module for CFC 35, so no action IDs are
published. FFXIV Pocket Guide explicitly says Minotaur's attacks are read from the cast bar and says
the Biomass Incubator must be used during the 1111-tonze Swipe cast. Console Games Wiki
independently names that same ability and its charge. This is sufficient for one cast-bar treatment
only.

| Included card                       | Usable player-visible cue                   | Cast-bar decision                                          |
| ----------------------------------- | ------------------------------------------- | ---------------------------------------------------------- |
| Double Sever                        | Alternating cones / ground markers          | No independently confirmed useful cast-bar cue; plain card |
| Rapid Sever                         | Enmity target and incoming multi-hit damage | Cast-bar presentation unverified; plain card               |
| 1111-tonze Swipe                    | Exact named cast in the arena center        | `castBar` published; exact English name corroborated       |
| Disorienting Groan → 10-tonze Slash | Rushes ending and boss facing               | Sequence / animation cue, not a confirmed cast-bar cue     |
| Clockwork Alarum                    | Adds entering edge squares                  | Spawn and floor-state cue                                  |
| The Educator                        | Lit floor pattern                           | Floor-state cue, not a confirmed cast-bar cue              |

## Deliberate omissions and conflicts

- No arena visual: player entry, north/boss-facing edge, and floor-grid orientation were not verified
  against current footage or a screenshot.
- No objective indices: requires a live Duty Information check.
- Minotaur's 11-tonze and 111-tonze swipes are important but are conventional positioning advice;
  the mandatory incubator interaction and post-rush line are more time-sensitive in this sparse pass.
- Curator mines are omitted as conventional marker avoidance. Aetherochemical Explosive is also
  omitted: Console Games Wiki says to cleanse it immediately, while FFXIV Pocket Guide instead says
  the affected player should avoid others until it falls off. Live verification is required before
  role-specific advice.
- No trash card: local routing confirms pulls but supplies no supported, duty-unique interrupt or
  crowd-control claim.

## Sources

- [Console Games Wiki: The Fractal Continuum](https://ffxiv.consolegameswiki.com/wiki/The_Fractal_Continuum),
  retrieved 2026-08-09. Current duty page with the boss descriptions, incubator interaction, floor
  hazards, and listed objective order.
- [FFXIV Pocket Guide: The Fractal Continuum (Normal)](https://ffxiv.guide/hw/the-fractal-continuum),
  retrieved 2026-08-09. Independent mechanic guide providing Double Sever sequence, Minotaur
  cast-bar/interact guidance, and Curator add/tile priorities.
- [Gamer Escape: The Fractal Continuum](https://ffxiv.gamerescape.com/wiki/The_Fractal_Continuum),
  retrieved 2026-08-09. Independent confirmation that Rapid Sever is a severe four-hit tankbuster.
- [Cavendish Quests: Heavensward Endgame Dungeons](https://cavendishquests.wordpress.com/instances/dungeons/heavensward-endgame-dungeons/),
  retrieved 2026-08-09. Compact, independent practitioner corroboration for the three selected
  priorities.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC identity,
  territory, banner, and BNpcName rows.
- Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7`: route order only.

## Still to check in the game

1. Confirm CFC 35 and territory 430 in a live duty snapshot.
2. Confirm target watches expose BNpcName rows 3428, 3429, and 3434 and advance only once.
3. Confirm live Duty Information mapping before assigning any `objectiveIndex`.
4. Observe 1111-tonze Swipe in the live target UI and confirm the exact English cast and incubator
   window; add action IDs only when game data can establish them.
5. Resolve Aetherochemical Explosive's current handling (immediate cleanse versus separation) in a
   synced live run before adding it.
6. Verify Curator floor-grid orientation against current footage before considering an arena visual.
