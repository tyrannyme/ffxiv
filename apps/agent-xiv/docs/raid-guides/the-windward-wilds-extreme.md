# The Windward Wilds (Extreme)

## Stable identity

- CFC 1044: **the Windward Wilds (Extreme)**; territory 1306; level 100 Extreme trial; minimum item level 740; CFC banner image 112628.
- The only encounter is **Guardian Arkveld**, BNpcName 14237. BossMod maps CFC 1044 to `NameID = 14237`; this is the tracker identity. Its OID (`0x48E5`) is not used as a tracker ID.
- Tracking: `single-boss`; no verified Duty Information objective index or phase actor exists.

## Prioritized claims

| Card                 | Player-visible cue                        | Action                                                                          | Confidence | Evidence                                                    |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------- |
| Chainblade Blow      | Arkveld raises one chained arm            | Dodge that side, then cross for the follow-up arm.                              | High       | Icy Veins; Hector; BossMod Chainblade shapes/state machine  |
| Wyvern's Siegeflight | Edge jump with red or white ground cracks | Read middle versus sides and resolve light-party stacks.                        | High       | Icy Veins; Hector; BossMod Siegeflight shapes/state machine |
| Aetheric Resonance   | Puddles, then six towers                  | Bait puddles; tanks soak the two large towers.                                  | High       | Icy Veins; Hector; BossMod tower components                 |
| Clamorous Chase      | 1–8 markers and wind-up                   | Follow the agreed number order at the edge and bait the forward-arm cleave out. | High       | Icy Veins; Hector; BossMod Chase state/component            |
| Wyvern's Weal        | Marked player and rotating laser          | Bait toward the large-tower spike side, then rejoin.                            | Medium     | Icy Veins; Hector; BossMod laser component                  |
| Wrathful Rattle      | Advancing horizontal/vertical lines       | Move through cleared space and account for the edge rebound.                    | High       | Icy Veins; Hector; BossMod exaflare component               |

## Cast audit

Do **not** publish `castBar` metadata. Although encounter code records action timing, the current practitioner guide explicitly says Arkveld's player-facing cues are animations and that the fight has no cast bars. Each included card is therefore keyed to an animation, ground tell, marker, or spawn sequence. The action IDs retained on cards are identification evidence only.

## Conflicts and scope

- Icy Veins documents a clockwise/counter-clockwise Clamorous Chase solution based on the forward arm. Exact party positions and regional raidplan conventions vary, so the card intentionally requires the party's agreed plan rather than presenting a single fixed diagram.
- Arena orientation and a player entry reference were not verified against video. No arena visual is published.
- The guide is deliberately sparse: routine raidwides, ordinary spreads, and the repeating Rush/Steeltail package are not independent cards.

## Sources

1. [Square Enix: FINAL FANTASY XIV & MONSTER HUNTER WILDS Crossover Duty](https://na.finalfantasyxiv.com/lodestone/special/monsterhunterwilds/) — official duty context.
2. [Icy Veins: The Windward Wilds (Extreme) Trial Guide](https://www.icy-veins.com/ffxiv/the-windward-wilds-extreme-trial-guide) — detailed mechanic tells, reactions, and no-cast-bar observation; retrieved 2026-08-09.
3. [Hector Lectures: Arkveld Extreme Guide](https://www.youtube.com/watch?v=6q-si8edSTg) — independent video guide; retrieved 2026-08-09.
4. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`, `Modules/Dawntrail/Extreme/Ex6GuardianArkveld/` — action IDs, timing, geometry, and sequence.
5. Local FFXIV datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — `ContentFinderCondition` 1044 and `BNpcName` 14237.

## Still to check in the game

- Confirm live tracker transition from the Guardian Arkveld target and duty-complete behavior.
- Confirm whether the bridge exposes no Duty Information objectives for this trial.
- Confirm the in-client wording/animation visibility of each cue after future patches.
