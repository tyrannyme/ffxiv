# The Aery

## Stable identity

- CFC 39 — The Aery; territory 1065; normal level 55 dungeon; minimum item level 110; duty banner 112089.
- Tracking mode: `sequence`. No `objectiveIndex` values are published: the CFC packet explicitly cannot establish them. Each boss uses its verified `BNpcName` row and target-name fallback.
- Boss `BNpcName` IDs from the local client sheet: Rangda 3452, Gyascutus 3455, Nidhogg 3458.

## Prioritized, published reactions

| Encounter | Claim and player-visible tell                                                                               | Action / consequence                                                         | Evidence                          | Confidence |
| --------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------- | ---------- |
| Rangda    | `Ionospheric Charge` tethers a player while circles appear.                                                 | Touch a statue to transfer it; failing to do so causes damage and Paralysis. | ConsoleGamesWiki, Thonky, BossMod | High       |
| Rangda    | Long `Electric Cachexia` cast.                                                                              | Move into melee range; it is a large donut.                                  | ConsoleGamesWiki, Thonky, BossMod | High       |
| Gyascutus | `Inflammable Fumes` creates an unsafe edge and rotating fumes before `Proximity Pyre` or `Ashen Ouroboros`. | Find a fume gap that is also safe from the follow-up AoE.                    | ConsoleGamesWiki, Thonky, BossMod | High       |
| Gyascutus | `Body Slam` is a center-origin knockback.                                                                   | Start near center or use knockback immunity; the outside ring is unsafe.     | ConsoleGamesWiki, Thonky, BossMod | High       |
| Nidhogg   | A captive orb, The Sable Price, begins `Sable Weave`.                                                       | Destroy it immediately or its captive dies.                                  | ConsoleGamesWiki, Thonky, BossMod | High       |
| Nidhogg   | `Hot Tail` faces down the arena; `Hot Wing` covers the flanks.                                              | Move out of facing for Tail; move under Nidhogg for Wing.                    | ConsoleGamesWiki, Thonky, BossMod | High       |
| Nidhogg   | `Cauterize` leaves the arena and overlaps player circles from `Horrid Roar`.                                | Enter its safe lane and spread within it.                                    | ConsoleGamesWiki, Thonky, BossMod | High       |

## Cast-bar audit

- Published cast bars: Ionospheric Charge, Electric Cachexia, Inflammable Fumes (with Proximity Pyre / Ashen Ouroboros follow-ups), Body Slam, Hot Tail / Hot Wing, and Cauterize / Horrid Roar. Each is named by current practitioner sources and has a positive timed-cast entry in local BossMod.
- The Sable Price card deliberately has no cast bar: the useful reaction cue is the visible captive orb, not a confirmed player-readable cast. `Sable Weave` is mentioned only as the death consequence.
- No arena visual: the route packet provides coordinates but not a verified north/boss-facing orientation for the relevant hazards.

## Excluded / checks left

- No objective indices: current public objective order confirms bosses occur second, fourth, and sixth, but it does not establish the in-game Duty Information index values for tracking.
- Nidhogg's add phase is intentionally omitted. Current sources disagree about its exact
  progression/threshold and success condition after the 6.2 rework. A live test should verify the
  add order, Rancor / NPC interaction if any, and whether it warrants a card.
- A live test should also confirm all three name-ID target triggers, the post-6.2 cast-bar
  presentation, and that progression advances once per boss.

## Sources

- [Console Games Wiki — The Aery](https://ffxiv.consolegameswiki.com/wiki/The_Aery), updated for the 6.2 Duty Support rework; retrieved 2026-08-09.
- [Thonky — The Aery dungeon guide](https://www.thonky.com/final-fantasy-xiv/duties/the-aery); retrieved 2026-08-09.
- Local `.repos/BossMod` modules `D031Rangda.cs`, `D032Gyascutus.cs`, and `D033Nidhogg.cs` at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- Local `.repos/ffxiv-datamining` client sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
