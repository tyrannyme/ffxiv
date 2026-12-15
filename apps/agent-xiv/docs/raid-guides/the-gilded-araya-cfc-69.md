# The Gilded Araya

## Stable identity and duplicate boundary

- **CFC 69** — **The Gilded Araya**; territory **509**; `InstanceContent` **20014**; level 90 normal trial; banner image 112536; no minimum item level in the current sheet.
- This is the archived **Fan Festival Special Battle** record, not the retail Duty Finder trial. Square Enix described the Fan Festival encounter as a special battle available before implementation on live servers.
- **CFC 944** has the same localized duty name and banner, but is a separate record: territory **1136**, `InstanceContent` **20088**, item level **625**, active Trial and Mentor roulette flags, and different content/territory short codes (`m5fb` versus CFC 69's `z1z4`).
- The artifact is deliberately bound only to `dutyId: "cfc:69"`. It must not be used as an alias for CFC 944 or inherit its Asura mechanics.

## Tracking identities

- Tracking: `single-boss`, with no target, cast, phase, or objective watcher.
- The CFC 69 packet finds no `BNpcName` candidates, BossMod CFC module, AutoDuty route, parsed actions, or verified Duty Information objective index.
- No boss name or ID is manufactured from CFC 944's retail encounter.

## Prioritized claim

| Tell                       | Player action                                         | Consequence                                                                                  | Evidence                                               | Confidence |
| -------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------- |
| Raid Mode selects `cfc:69` | Use the CFC 944 guide for the live Duty Finder trial. | Importing retail mechanics would attach advice and live signals to the wrong content record. | Local game data; Square Enix Fan Festival announcement | High       |

## Cast and geometry audit

- No `Action` IDs or timed casts were supplied for CFC 69. No `castBar` or cast watcher is published.
- No player-visible CFC 69 mechanic source establishes a safe reaction cue. Retail Asura guides are explicitly excluded because they concern CFC 944.
- No objective index or arena visual is published: the packet cannot establish objectives, arena orientation, coordinate frame, or safe geometry for this archived record.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition.csv`, `TerritoryType.csv`, and `InstanceContent.csv`. Confirms the independently keyed CFC rows, their territories/content IDs, level/iLvl fields, finder flags, and shared banner.
2. [Square Enix — Letter from the Producer LIVE Part LXXVIII](https://forum.square-enix.com/ffxiv/threads/487344-Letter-from-the-Producer-LIVE-Part-LXXVIII-%2808-14-2023%29?goto=nextoldest), retrieved 2026-08-09. States that Fan Festival attendees could play The Gilded Araya before its live-server implementation.
3. [Square Enix — November 14, 2023 hotfixes](https://na.finalfantasyxiv.com/lodestone/news/detail/17cf27c8f591c11932fd72ebba9a12818b6384e4), retrieved 2026-08-09. Calls it the “Special Battle – The Gilded Araya” Fan Festival duty.

## Still to check in the game

- CFC 69 is an archived special-battle record; validate whether it remains selectable in any local development/test environment before adding any watcher.
- If such an environment exists, verify its exact boss `BNpcName`, objective list, cast presentation, and arena orientation independently. Do not reuse CFC 944 data.
