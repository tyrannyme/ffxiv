# The Swallow's Compass

## Stable identity

- CFC 536: **The Swallow's Compass**; territory 768; normal dungeon; level 70; minimum item level 330; ContentFinderCondition image 112283.
- Local BNpcName identities: Otengu 7200, Daidarabotchi 7202, and Qitian Dasheng 7203.
- Tracking is `sequence` with those verified target names and IDs. Duty Information objective indexes were not locally verified, so they are intentionally omitted.
- Authoring packet: `pnpm guides:packet -- --cfc 536 --format md` on 2026-08-09. It confirms the
  duty identity and AutoDuty route, but has no BossMod CFC module or parsed encounter actions.

## Prioritized reaction claims

| Encounter      | Tell                              | Player action                                            | Evidence                                                          | Confidence |
| -------------- | --------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------- | ---------- |
| Otengu         | **Wile of the Tengu** cast        | Turn away before resolution.                             | FFXIV Pocket Guide; Eorzean Tavern; local Action row 11159        | High       |
| Otengu         | Spiraling Tengu Embers            | Weave around flames and their later explosions.          | FFXIV Pocket Guide; Eorzean Tavern                                | High       |
| Daidarabotchi  | Raised arm / no cast bar          | Move to the opposite side before the slam.               | FFXIV Pocket Guide; Eorzean Tavern                                | High       |
| Daidarabotchi  | Central shimmering lake expands   | Move early to the outer edge and wait for it to recede.  | FFXIV Pocket Guide; Eorzean Tavern                                | High       |
| Qitian Dasheng | **Both Ends** and staff state     | Normal staff: move out; enlarged glowing staff: move in. | FFXIV Pocket Guide; Eorzean Tavern; local Action rows 11176–11177 | High       |
| Qitian Dasheng | Servants and Monkey Magicks gauge | Prioritize and burn the adds so Second Heaven is weak.   | FFXIV Pocket Guide; Eorzean Tavern                                | High       |
| Qitian Dasheng | Splits into Shadows of the Sage   | Balance damage and finish both nearly together.          | FFXIV Pocket Guide; Eorzean Tavern                                | High       |

## Cast audit

- **Wile of the Tengu** is published as a cast-bar cue: both practitioner sources identify the named gaze/cast, and local Action data verifies the exact English name and action ID 11159.
- **Both Ends** is published as a cast-bar cue: local Action rows 11176–11177 verify the two named variants, while both practitioner sources establish the staff-state response.
- Daidarabotchi's arm slam deliberately has no `castBar`: current sources explicitly describe it as a no-cast-bar animation cue.
- All other cards use a visible event or state as their useful cue. No cast bar was claimed merely from an Action ID.

## Conflicts and editorial choices

- The lake is labeled **Mythmaker** by the Pocket Guide, while Eorzean Tavern names the surrounding event **Swallow You, Consume You!**. The guide calls it “Expanding lake” and relies on the shared visible tell and action, avoiding an unsupported exact cast label.
- No arena visual is included: reliable north, entry orientation, and normalized geometry were not verified.
- Trash advice is omitted: the local route establishes progression only and no two-source, current high-consequence trash claim was found.

## Sources

1. Local `ffxiv-datamining` CSVs: `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. [The Swallow's Compass (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/sb/swallows-compass), retrieved 2026-08-09.
3. [The Swallow's Compass Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/the-swallows-compass/), retrieved 2026-08-09.
4. Local AutoDuty route `(768) The Swallow's Compass.json`, revision `b0547001a582587ded977d08cb4c54fce7d42df7`.

## Still to check in the game

- Confirm live Duty Information objective order and target timing before adding objective indexes.
- Confirm the actual live cast presentation and timing of Wile of the Tengu and Both Ends.
- Verify target spawning and tracking advancement in Raid Mode during a live duty.
