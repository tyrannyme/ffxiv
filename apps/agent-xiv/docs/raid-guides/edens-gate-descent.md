# Eden's Gate: Descent

## Stable identity

- **Scope:** CFC 684, **Eden's Gate: Descent** only; normal raid, level 80, minimum item level 425, territory 850. CFC 685 is the separate Savage row and was excluded.
- **Boss tracking:** `Voidwalker`, BNpcName **8382**. Use `single-boss` tracking with a target trigger; no Duty Information objective index was established.
- **Packet:** `pnpm guides:packet -- --cfc 684 --format md` (2026-08-09). It found no AutoDuty route, BossMod CFC module, or action mapping, so no encounter-code geometry or action identity is asserted.
- **Local revisions:** ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized, player-visible claims

| Claim / tell                                                     | Action                                                                          | Evidence                                       | Confidence |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------- | ---------- |
| Spell-In-Waiting changes a familiar marker to a clock/countdown. | Keep its assignment, then resolve it on the countdown.                          | Console Games Wiki, Game8, Prima Games.        | High       |
| Doomvoid line or donut resolves, then Nyx start moving.          | Clear the first AoE and do not step into the demons' path.                      | Console Games Wiki, Game8, Prima Games.        | High       |
| Hand of Erebos and directional arrows appear.                    | Stand beside the Hand or use knockback immunity.                                | Console Games Wiki, Game8, Prima Games.        | High       |
| Purple meteor circles appear.                                    | Assign one player to each circle before any delayed stack.                      | Game8, Prima Games, Lodestone community guide. | High       |
| One player has an eye/gaze marker.                               | The marked player and party face apart; use the delayed countdown when present. | Console Games Wiki, Game8, Prima Games.        | High       |

This is deliberately sparse: routine stack/spread markers and raidwide healing are not cards. The lead is the delayed-resolution rule because sources identify it as the encounter's recurring failure point.

## Cast-bar audit

No `castBar` is published. Public sources identify named abilities, and local Action rows include similarly named entries, but the packet supplies neither normal-mode action mappings nor evidence that a particular cast bar is the best live reaction cue. Every included card instead uses a corroborated visible marker, telegraph, hand, or arena state.

## Conflicts and boundaries

- Sources phrase Hand positioning differently (beside/near the Hand versus the relevant edge). The published command uses the common consequence-safe rule and omits a directional diagram.
- No arena visual: cardinal orientation, exact hand/meteor locations, and a stable player-entry frame were not independently verified.
- No objective index, phase trigger, cast action ID, or target identity beyond BNpcName 8382 is claimed.

## Sources

1. [Console Games Wiki — Eden's Gate: Descent](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Descent) — normal-mode identity and the Doomvoid, delayed marker, Hand, and gaze sequence; retrieved 2026-08-09.
2. [Game8 — E2 Raid Guide (Normal)](https://game8.co/games/Final-Fantasy-XIV/archives/468236) — current normal-mode marker, circles, knockback, and gaze summaries; updated 2024-08-20; retrieved 2026-08-09.
3. [Prima Games — Eden's Gate: Descent Guide](https://primagames.com/gaming/final-fantasy-14-shadowbringers-eden-descent-guide) — independent reaction-oriented account of delayed mechanics, Hand, and meteor circles; retrieved 2026-08-09.
4. [The Lodestone — Condensed Raid Guides VIII: YoRHa + Eden](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4293081) — community corroboration for countdowns, knockback, purple circles, and gaze; retrieved 2026-08-09.
5. Local `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC/territory and BNpcName identity. Public mirror: [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en).

## Still to check in the game

- Confirm the live target trigger and whether a one-time target acquisition advances Raid Mode exactly once.
- Confirm that no cast bar should supplement the visible cue cards, especially Spell-In-Waiting and Punishing Ray.
- Verify normal-mode hand overlap timing, meteor circle count, and current edge lethality in a synced run.
