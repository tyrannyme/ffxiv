# Hullbreaker Isle

Research date: 2026-08-09. This is a sparse, AI-authored current-version pass for CFC 23.

## Stable identity

| Field                      | Verified value   |
| -------------------------- | ---------------- |
| Content Finder Condition   | 23               |
| Territory                  | 361              |
| English name               | Hullbreaker Isle |
| Content / difficulty       | Dungeon / normal |
| Level / minimum item level | 50 / 70          |
| Duty banner                | 112058           |
| Tracking                   | `sequence`       |

The exact CFC row is verified in `ContentFinderCondition.csv` at xivapi/ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Current Duty Information lists six objectives. The boss objective rows are therefore Sasquatch index 1, Sjoorm index 3, and the Kraken limb objective index 5 (zero-based).

## Tracking identities

`BNpcName.csv` at the same revision supplies the live name-row identities, not BNpcBase or encounter OIDs:

| Actor             | BNpcName row |
| ----------------- | -----------: |
| Cieldalaes hornet |         2888 |
| Sasquatch         |         2901 |
| Sjoorm            |         2903 |
| Kraken            |         2904 |
| Kraken's Arm      |         2905 |
| Tentacle          |         2906 |

Kraken may not be the player's practical hard target, so the final encounter trigger accepts the Kraken, its arms, and its tentacles. Live target and objective advancement still need testing.

## Evidence matrix

| Claim / tell                                                                                                   | Player action                                                  | Evidence                               | Confidence / decision                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cieldalaes hornets use potentially deadly Final Sting                                                          | Kill hornets first                                             | Gamer Escape; Cieldalaes Hornet wiki   | Corroborated. Included without an action ID or cast bar because sources conflict on whether this enemy action presents a cast.                        |
| Chest Thump repeatedly damages the party and applies Vulnerability Up; small sifakas can steal dropped bananas | Kill adds or pull them away, then activate one tree            | Current CGWiki; FFXIV Info; GameSkinny | Corroborated across three practitioner sources. One banana prevents unnecessary boss damage-up stacks.                                                |
| Fake treasure coffers must be opened until three stone tablets drop                                            | Open coffers, collect tablets, use the pedestals               | Gamer Escape; current AutoDuty route   | Verified routing. AutoDuty explicitly branches through coffer objects until tablet key-item counts are satisfied.                                     |
| Whirlpool is survived by entering a Watery Grave bubble after the center begins pulsing                        | Wait for Whirlpool, then touch a bubble                        | Current CGWiki; FFXIV Info; GameSkinny | Corroborated. Early bubble contact immobilizes and damages, so the timing distinction is important.                                                   |
| World's End green markers leave delayed, very large tornado explosions                                         | Drop the marker at a far edge on another platform, then return | Current CGWiki; FFXIV Info; GameSkinny | Corroborated and the final-boss lead. Avoid unnecessary waterspout use because Suppuration stacks.                                                    |
| The objective is eight arms plus two tentacles; tentacles seize/throw and current guides prioritize them       | Focus tentacles when present, then finish arms                 | Current CGWiki; FFXIV Info             | Corroborated. GameSkinny records an older arms-first preference, so the guide follows the two mutually agreeing sources and notes the conflict below. |
| Clearout is a cast donut around a Kraken's Arm and knocks players outward                                      | Move inside the arm hitbox                                     | Current CGWiki; Action sheet           | Verified action names/cast times and practitioner response.                                                                                           |

## Cast audit

Action data is from `Action.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

| Included mechanic | Action ID(s) | `Cast100ms` | Presentation                                                                                                                                                                            |
| ----------------- | ------------ | ----------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chest Thump       | 2207         |           0 | Plain text. The useful cue is repeated chest pounding; no cast bar exists.                                                                                                              |
| Whirlpool         | 2236         |           0 | Plain text. React to the pulsing center and bubbles, not a cast.                                                                                                                        |
| World's End       | 2220         |           0 | Plain text. React to the green player marker; the action has no cast.                                                                                                                   |
| Clearout          | 2210, 2218   |      40, 40 | `castBar` required and included as exact English **Clearout**. Both duty variants have a 4.0-second cast.                                                                               |
| Final Sting       | not asserted | conflicting | No `castActionIds` or `castBar`. Practitioner evidence verifies the enemy risk, but available records do not safely identify this hornet's exact Final Sting variant/cast presentation. |

Other researched duty actions were deliberately omitted from the reaction surface: Stool Pelt (2206, cast), Ink Blot (2212, cast), Upwell (2228, cast), and Spittle Splatter (2230, cast) are conventional telegraphs or lower-priority than the selected mechanics. Instant or non-cast follow-ups such as Surface Breach are also omitted.

## Conflicts and exclusions

- GameSkinny's launch-era route recommends killing all eight arms before tentacles. Current CGWiki and FFXIV Info instead prioritize targetable tentacles because their seize/throw behavior is disruptive. The current two-source agreement controls the support card.
- Old advice sometimes describes a strict Sjoorm Tunnel/Whirlpool alternation. The reaction card does not rely on sequence prediction; it keys only to the visible pulsing Whirlpool.
- No arena visual is shipped. Kraken platform orientation and travel edges were not verified against a current video, and the text does not need uncertain geometry.
- Ninki Nanka's Hatch and camouflaged leg traps were found in only one practitioner source or route artifact during this bounded pass. They remain research leads rather than cards.

## Sources

- [Hullbreaker Isle, CGWiki oldid 1488112](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Hullbreaker_Isle&oldid=1488112)
- [Cieldalaes Hornet, CGWiki oldid 1011149](https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Cieldalaes_Hornet&oldid=1011149)
- [Hullbreaker Isle, Gamer Escape](https://ffxiv.gamerescape.com/wiki/Hullbreaker_Isle)
- [Hullbreaker Isle Dungeon, FFXIV Info](https://www.ffxivinfo.com/dungeons/hullbreaker-isle)
- [FFXIV: Hullbreaker Isle Dungeon Guide, GameSkinny](https://www.gameskinny.com/tips/ffxiv-hullbreaker-isle-dungeon-guide/)
- [xivapi/ffxiv-datamining English sheets at 76998d6](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [AutoDuty Hullbreaker Isle path at b054700](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28361%29%20Hullbreaker%20Isle.json)

## Still to check in the game

- Confirm the rendered six-objective order and zero-based mapping in a synced duty.
- Confirm Sasquatch, Sjoorm, and Kraken limb target triggers advance exactly once.
- Confirm the Kraken itself ever becomes a hard target; the arm/tentacle aliases should make entry robust regardless.
- Confirm both Clearout action variants occur in this duty and render the exact English cast name.
- Confirm the current Cieldalaes hornet Final Sting action ID and whether the live client exposes a cast bar before adding cast presentation.
