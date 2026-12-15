# The World of Darkness

## Stable identity

- CFC 111: **The World of Darkness**; territory 151; normal level 50 alliance raid; minimum item level 90; banner image 112079.
- Local `BNpcName` rows: Angra Mainyu 3231, five-headed dragon 3227, Cerberus 3234, Cloud of Darkness 3240. These are used as target triggers; no BossMod CFC module exists for this duty.
- Tracking is `sequence`. The seven Duty Information objectives are independently listed in current practitioner material: Clear the Eye, Angra Mainyu, Clear the Nape, five-headed dragon, Clear the Jaws, Cerberus, Cloud of Darkness. Guide objective indexes therefore run 0–6 in that order.

## Prioritized claims

| Encounter          | Tell                                | Reaction                                                      | Consequence                                 | Evidence                                         |
| ------------------ | ----------------------------------- | ------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------ |
| The Eye            | Garm casts either Voice             | Interrupt; otherwise leave Ram's Voice / enter Dragon's Voice | Heavy untelegraphed AoE                     | Local Action 3343/3344; ConsoleGamesWiki; Thonky |
| Angra Mainyu       | Mortal Gaze cast                    | Look away; cleanse Doom on a lit pad if hit                   | Doom death                                  | Local Action 3281; ConsoleGamesWiki; Thonky      |
| Angra Mainyu       | Orange/purple tether circle         | Tethered players leave the marked player's circle             | Lethal or heavy count check                 | ConsoleGamesWiki; Thonky                         |
| Five-headed Dragon | Discordance cast, five heads        | AoE all heads before completion                               | Raid wipe                                   | Local Action 3282; ConsoleGamesWiki; Thonky      |
| The Jaws           | Alliance players fall to lower ring | Retain one player on upper glowing pad                        | All players below resets encounter          | ConsoleGamesWiki; Thonky; Final Fantasy Insider  |
| Cerberus           | Thrashing, Gastric Juice, slime     | Mini → slime → Stomach Walls                                  | Belly phase fails; Cerberus cannot collapse | ConsoleGamesWiki; Thonky; Final Fantasy Insider  |
| Cerberus           | Boss collapses                      | Attach both chains                                            | Haste/Damage Up stacks become wipe          | ConsoleGamesWiki; Thonky; Final Fantasy Insider  |
| Cloud of Darkness  | Three closing hexagons              | Enter one and kill its cloud                                  | Uncleared clouds explode                    | ConsoleGamesWiki; Thonky; Final Fantasy Insider  |
| Cloud of Darkness  | Clouds drift toward boss            | Kill/intercept them                                           | Consumed adds amplify following raidwide    | ConsoleGamesWiki; Thonky; Final Fantasy Insider  |

## Cast audit

- Published `castBar`: **the Ram's Voice** (Action 3343), **the Dragon's Voice** (3344 alternate), **Mortal Gaze** (3281), **Discordance** (3282), and **Particle Beam** for Hypercharged Clouds. Current sources specifically present each as a readable reaction cue.
- No cast bar is claimed for the Cerberus chain interaction, stomach entry, platform recovery, floor/add state, tether circles, or drifting clouds: these are visual/objective cues rather than verified useful cast-bar reactions.
- `Ancient Flare`, legacy ABC assignments, generic tank positioning, and routine avoidable telegraphs are intentionally omitted. The guide instead describes current DPS-first belly practice without making a fixed alliance assignment.

## Sources and conflicts

- Local authority: `.repos/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`;
  AutoDuty territory 151 route.
- Current practitioner sources: [ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/World_of_Darkness), [Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-world-of-darkness-duty), [Final Fantasy Insider](https://finalfaninsider.com/game-guides/world-of-darkness-guide/).
- Conflict: older ABC (Adds/Belly/Chains) convention remains documented, but ConsoleGamesWiki identifies DPS-first belly as the current common strategy. The guide deliberately uses role-neutral execution instead of a fixed A/B/C assignment.

## Still to check in the game

- Confirm the game’s live Duty Information row advances exactly at the listed indexes and that target-name fallback works for every intermission.
- Verify party-facing, cast-bar visibility, and timing for the selected casts in a current client; local `Cast100ms` proves timing, not UI presentation.
- Confirm whether the final Cloud phase's relevant cast bar is exactly `Particle Beam` in current English UI and whether it needs an action ID.
- No arena visual is emitted: north, entry edge, and hazard orientation were not live-verified.
