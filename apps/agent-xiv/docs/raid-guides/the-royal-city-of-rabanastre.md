# The Royal City of Rabanastre

## Stable identity

- CFC 281, `the Royal City of Rabanastre`; territory 734; normal alliance raid; level 70; minimum iLvl 305; CFC banner image 112256.
- Targetable boss `BNpcName` identities: Mateus, the Corrupt 6929; Hashmal, Bringer of Order 6922; Rofocale 6941; Argath Thadalfus 6925.
- Tracking is `sequence`. The verified Duty Information ordering maps the boss pages to zero-based objective indices 1, 3, 6, and 8. The other rows are travel/trash objectives, so there are no speculative trash triggers.

## Prioritized claims

| Encounter | Tell                                                      | Action                                                       | Consequence                                            | Evidence                                    |
| --------- | --------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------- |
| Mateus    | Aqua Spheres, water pillars, and ice dancer during Unbind | Clear sphere, take blue orbs, avoid ice; soak frozen pillars | Frozen/snowman failures and unsafe Blizzard resolution | Pocket Guide; Console Games Wiki; Cavendish |
| Hashmal   | Three Sand Spheres                                        | One alliance kills each before To Dust                       | To Dust wipes                                          | Pocket Guide; Console Games Wiki; Cavendish |
| Hashmal   | Boss reappears at edge with a burning arm                 | Cross to the non-burning-arm side                            | Charge burns its glowing-arm side                      | Pocket Guide; Console Games Wiki; Cavendish |
| Rofocale  | Dark arena and interactable circles                       | Click every circle                                           | Escalating bleed can wipe                              | Pocket Guide; Console Games Wiki; Cavendish |
| Rofocale  | Three isolated Archaeodemmons and rising gauge            | Kill assigned add while dodging laps                         | Full gauge makes Heavenly Subjugation wipe             | Pocket Guide; Console Games Wiki            |
| Argath    | Angel/demon mask plus gaze/movement marker                | Angel obeys; demon reverses                                  | Repeated failures force a player out                   | Pocket Guide; Console Games Wiki            |
| Argath    | Shards of Emptiness and rising gauge                      | Kill shards                                                  | Full gauge makes Empty Soul wipe                       | Pocket Guide; Console Games Wiki            |

## Cast and geometry audit

- No `castBar` metadata: available evidence identifies mechanics but does not establish an exact, player-visible cast bar as the best reaction cue. The retained cards are keyed to visible add, mask, arm, and interactable tells.
- No arena visuals: no verified shared coordinate frame, north/boss-facing orientation, and lane layout were available.
- Current duty context: the current Console Games Wiki page notes that no iLvl sync means several long phases, notably Mateus's ultimate, are often skipped. Retained add checks remain conditional cards rather than assumed every-run sequences.

## Sources

1. Local `ffxiv-datamining` sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC identity, territory/banner, and `BNpcName` rows.
2. [The Royal City of Rabanastre — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Royal_City_of_Rabanastre), retrieved 2026-08-09: objective order, current unsynced-ilvl context, Mateus and Hashmal details.
3. [The Royal City of Rabanastre (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/sb/the-royal-city-of-rabanastre), retrieved 2026-08-09: all retained mechanic interactions and wipe conditions.
4. [Return to Ivalice — Cavendish Quests](https://cavendishquests.wordpress.com/instances/alliance-raids/return-to-ivalice/), retrieved 2026-08-09: independent concise confirmation of Mateus, Hashmal, and Rofocale reactions.

## Still to check in the game

- Confirm objective rows and their indices from a live Agent Bridge run; game-data/third-party objective ordering is strong but not a Bridge capture.
- Confirm target `BNpcName` IDs and one-time page advancement in a live run.
- Re-audit which add checks remain reachable in a current full 24-player roulette run and whether any retained visual tells have a useful exact cast bar.
