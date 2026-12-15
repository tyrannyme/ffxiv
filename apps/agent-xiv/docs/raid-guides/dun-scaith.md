# Dun Scaith

## Stable identity

- CFC 220: **Dun Scaith** — normal alliance raid, level 60, minimum item level 235, territory 627, banner 112203.
- Tracking mode: `sequence`. Current Duty Information order is Deathgaze Hollow (objective 0), Ferdiad Hollow (2), Scathach (4), Diabolos (5), then Diabolos Hollow (6); objectives 1 and 3 are transit objectives.
- Verified BNpcName identities: Deathgaze Hollow 5507, Ferdiad Hollow 5509, Scathach 5515, Diabolos 2564, Diabolos Hollow 5526. These are BNpcName rows, not OIDs.
- The deterministic CFC packet has no AutoDuty route, BossMod module, action mapping, or target/objective live-tracking proof for territory 627.

## Prioritized claims

| Encounter       | Player-visible cue             | Command                            | Consequence                              | Confidence |
| --------------- | ------------------------------ | ---------------------------------- | ---------------------------------------- | ---------- |
| Deathgaze       | Void Death / central void      | Run from center through both pulls | Central detonation kills                 | High       |
| Deathgaze       | Ice crystals then Void Aero IV | Use a crystal as knockback cover   | Knocked from ship                        | High       |
| Deathgaze       | Dark squares and Void Death IV | Leave dark squares                 | Instant death                            | High       |
| Ferdiad         | Fire/water debuff and puddles  | Flip puddles to opposite color     | Flameflow damage scales per wrong puddle | High       |
| Ferdiad         | Blue ball/yellow ring tether   | Blue away; yellow underneath       | Large damage / vulnerability             | High       |
| Scathach        | Dark floor and shadow message  | Stop moving                        | Hands slow and bleed                     | High       |
| Scathach        | Connla spawns                  | Tank it away and kill it           | Tether buffs boss; add can wipe          | High       |
| Scathach        | Cocoon, adds, and towers       | Kill adds; fill towers             | Emergence wipe / raid damage             | High       |
| Diabolos        | Lifegate and Deathgates        | Burn Lifegate; kill Deathgates     | Lifegate wipe / add pressure             | High       |
| Diabolos Hollow | Glowing Diabolic Gate          | Enter and kill Shadow Dahak        | Wipe if failed                           | High       |
| Diabolos Hollow | Shielded Hollow Camisado       | Mitigate and heal tank             | Guaranteed-crit busters                  | High       |

## Cast audit

- `Void Death`, `Void Aero IV`, `Void Death IV`, `Debilitator` → `Flameflow`, and `Hollow Camisado` are published with `castBar`: Console Games Wiki identifies its italicized ability names as displayed casts; Pocket Guide independently supplies the named sequence and response.
- Shadow Links, Connla, Cocoon of Light, Lifegate, Deathgates, and Diabolic Gate are event/add or system-message cues, so no cast bar is claimed.
- Action-sheet names/durations were inspected only as identity leads. No `castActionIds` are published because the packet could not tie the relevant action rows to this duty's live actor/cast presentation.

## Sources and conflicts

- [Dun Scaith, Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Dun_Scaith)
- [Dun Scaith (Normal), FFXIV Pocket Guide](https://ffxiv.guide/hw/dun-scaith)
- [Dun Scaith, Raven's Reminders](https://ravensreminders.com/tldrguide/dun-scaith/)
- Console Games Wiki's recently updated Dun Scaith page is the main current-practitioner source. FFXIV Pocket Guide and Raven's Reminders independently corroborate the selected response calls.
- Console Games Wiki says Lifegate is killed five times, while Pocket Guide and Raven's Reminders say four. The guide deliberately says **repeatedly** because the required action and wipe consequence agree, while the count is not reaction-critical.
- External guide prose is supplemented by local `ContentFinderCondition.csv`, `BNpcName.csv`, and `InstanceContentTextData.csv` at datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm Raid Mode advances at objective indexes 0/2/4/5/6, and whether the Diabolos-to-Hollow checkpoint emits a distinct target lifecycle.
- Confirm published cast-bar display for every named cast under the current client; no live game capture was available.
- Confirm Diabolos Hollow group split behavior for Diabolic Gate and portal boundary behavior in a current normal alliance run.
- No arena visuals: north, entry orientation, and coordinate frame were not independently verified.
