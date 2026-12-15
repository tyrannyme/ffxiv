# The Binding Coil of Bahamut - Turn 3

## Stable identity

- CFC 95: **The Binding Coil of Bahamut - Turn 3**; territory 243; normal raid; level 50; minimum item level 70; banner image 112045.
- The current official Eorzea Database entry confirms the duty identity, The Ragnarok location, level, item level, and 90-minute time limit.
- Local CFC source: `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Tracking choice

This is a traversal-only duty, not a conventional encounter. The CFC 95 packet has no BossMod module, no exact `BNpcName` candidates, no parsed action data, and no verified Duty Information objective indices. The guide therefore has one untracked `prep` section and deliberately has no `tracking`, `watch`, `bossNameId`, phase, target fallback, or cast trigger. No identity is invented from OIDs or display names.

Completion remains a open question: confirm whether the bridge exposes an appropriate completion
signal for a guide with no targetable boss before adding any automatic progression.

## Evidence matrix and editorial result

| Claim                                             | Visible cue                       | Player action                             | Evidence                                                                                        | Confidence |
| ------------------------------------------------- | --------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------- |
| The blue-ring pad route leads downward.           | Jump pad and nearby blue ring.    | Aim the pad toward its ring, then use it. | Current wiki; 2013 practitioner guide; AutoDuty route's successive descent positions.           | High       |
| Silent Terminals enable the next platform.        | Silent Terminal beside the route. | Interact, regroup, continue.              | 2013 practitioner guide; AutoDuty explicitly interacts with `Silent Terminal` (object 2001132). | High       |
| Dark Matter Golems merit space for weaker groups. | Golem near the route.             | Avoid accidental engagement.              | Current wiki calls out keeping distance; historical guide describes Golems guarding terminals.  | Medium     |
| The duty has no final boss.                       | N/A.                              | Do not wait for a boss encounter.         | Current wiki; official forum clarification quoted by community discussion.                      | High       |

The lead is the pad routing rule because it is the only repeated, player-visible action that blocks completion. The guide intentionally omits loot routes, enemy packs, specific Golem attacks, exact pad geometry, and an arena visual: they are either secondary, unsupported by current data, or orientation-dependent.

## Cast audit

No card uses `castBar` or `castActionIds`. The authoring packet parsed no actions, and none of the
selected reactions depends on a player-visible enemy cast. Historical reports of Golem attacks are
not sufficient evidence for exact current cast names or useful cast-bar presentation.

## Sources

1. [Eorzea Database: The Binding Coil of Bahamut - Turn 3](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e67a875fc85/) — official current identity and duty description; retrieved 2026-08-09.
2. [The Binding Coil of Bahamut - Turn 3 — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_3) — current traversal overview, blue rings, terminals, no final boss, and Golem caution; retrieved 2026-08-09.
3. [Turn 3 Trash and Trampolines — Tales of Binding Coil](https://talesofbindingcoil.wordpress.com/) — historical practitioner description of terminals, platform progression, and Golem context; retrieved 2026-08-09.
4. Local AutoDuty route: `.repos/AutoDuty/AutoDuty/Paths/(243) The Binding Coil of Bahamut - Turn 3.json`, revision `b0547001a582587ded977d08cb4c54fce7d42df7`.
5. Authoring packet: `pnpm guides:packet -- --cfc 95 --format md`; generated 2026-08-09.

## Still to check in the game

- Verify the blue-circle interaction and whether pads visibly retain their selected direction in the current client.
- Verify terminal object identity, activation timing, and whether party members can be separated by a pad jump.
- Verify which mobs are unavoidable on a minimum-item-level synced run and whether the Golem warning is still proportionate.
- Verify Duty Information rows, bridge completion behavior, and whether a safe non-boss progression signal exists.
- Verify the route and pad orientation before considering an arena visual.
