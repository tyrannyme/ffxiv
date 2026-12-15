# Deltascape V4.0

## Scope and stable identity

- **Duty:** Deltascape V4.0 / O4N, Content Finder Condition **255**; normal raid, level 70, minimum item level 295, territory 694, banner image 112237. The separate Savage CFC is 259 and is out of scope.
- **Tracking:** `single-boss`. `BNpcName` 6052 is **Exdeath**. `BNpcName` 6055 is Neo Exdeath, but no reliable normal-mode source establishes it as a targetable tracking transition, so it is deliberately not added as a phase.
- **No objective indexes or arena visual:** the duty packet could not establish Duty Information rows, arena coordinate frame, entry orientation, or safe-lane geometry.

## Prioritized evidence matrix

| Card                             | Player-visible tell                             | Action                                                             | Consequence                                                      | Evidence                                        | Confidence |
| -------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------- | ----------------------------------------------- | ---------- |
| Void-tethered Element III (lead) | Exdeath faces and tethers the exterior void orb | Blizzard: keep moving; Thunder: leave boss; Fire: stop all actions | Freeze/vulnerability, paralysis/vulnerability, or Pyretic damage | ConsoleGamesWiki, The Comfy Wizard, FFXIV Guild | High       |
| the Decisive Battle              | Exdeath vanishes; central meteor marker         | Take the far edge, then go behind the head                         | Proximity damage, Heavy/DoT or Zombification                     | ConsoleGamesWiki, The Comfy Wizard, FFXIV Guild | High       |
| Flare                            | Three white outward-arrow markers               | Marked players spread from party and each other                    | Proximity damage overlaps                                        | ConsoleGamesWiki, The Comfy Wizard              | High       |
| Vacuum Wave                      | Its cast after rails break                      | Move inward; then stack behind boss for Holy                       | Knocked off platform; missed stack damage                        | ConsoleGamesWiki, The Comfy Wizard              | High       |
| Doom                             | Two targets at pull                             | Healers Esuna                                                      | Death if uncleansed                                              | ConsoleGamesWiki, The Comfy Wizard              | Medium     |

## Cast audit

The Action sheet maps this normal encounter's actions to `Fire III` 9205/9211, `Blizzard III` 9207/9212, `Thunder III` 9209/9213, `Vacuum Wave` 9214, `Flare` 9216/9217, `Holy` 9218/9219, `the Decisive Battle` 9224, and `Doom` 9203. Positive `Cast100ms` values verify cast timing for the published cast bars: the Decisive Battle (40), Flare (50), and Vacuum Wave (40). Practitioner sources additionally establish each as a usable reaction cue. The Element III lead intentionally has no `castBar`: its response depends on the visible void tether and spell variant, not on a single cast name.

## Conflicts and exclusions

- The primary conflict is presentation: FFXIV Guild's article calls the spells “Element III” in its text, while other sources name Fire/Blizzard/Thunder III. The game Action sheet confirms the individual names. The guide names the shared mechanic descriptively and puts the tether-dependent responses in detail.
- Some sources say a tank swap is appropriate at two Thunder III stacks; ConsoleGamesWiki says no swap is needed. This normal-mode, gear- and party-dependent tank guidance is omitted.
- Black Holes and Meteor are documented but excluded from the sparse surface: avoiding spawned holes and healing raidwide damage are insufficiently specific compared with the prioritized reaction traps.

## Sources

1. [ConsoleGamesWiki: Deltascape V4.0](https://ffxiv.consolegameswiki.com/wiki/Deltascape_V4.0), retrieved 2026-08-09.
2. [The Comfy Wizard: Omega Deltascape Guide (Normal)](https://www.thecomfywizard.com/posts/omega-deltascape-guide-normal), retrieved 2026-08-09.
3. [FFXIV Guild: Omega Deltascape (NORMAL) Quick Guide](https://ffxivguild.com/ffxiv-current-raid-normal-difficulty/), dated 2018-04-15.
4. Local `ffxiv-datamining` sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action`.

## Still to check in the game

- Confirm target and phase behavior in a live CFC 255 run; specifically whether Neo Exdeath ever appears as a targetable actor in normal mode.
- Confirm the normal Duty Information objective list before adding `objectiveIndex`.
- Confirm cast-bar usability and exact name capitalization in the current client, especially `the Decisive Battle`.
- Verify the first and second Decisive Battle timing and the later vine-gap geometry before publishing any arena visual.
