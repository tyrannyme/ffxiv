# Aglaia

## Stable identity

- **CFC 866:** Aglaia; Endwalker normal alliance raid, level 90, minimum item level 565; territory 1054; CFC banner image 112466.
- Four encounter surface: Byregot, Rhalgr, Azeyma, and Nald'thal. The two minor encounters are intentionally omitted from this sparse guide.
- Tracking uses `sequence`. Verified Duty Information ordering supports objectives 0 / 2 / 3 / 5 for
  the four boss sections. BossMod `NameID` values (which the authoring packet establishes map to
  `BNpcName`) are Byregot 11281, Rhalgr 11273, Azeyma 11277, and Nald'thal 11286.

## Prioritized claims and cast audit

| Encounter | Visible cue and action                                                                                                                        | Consequence                         | Evidence / confidence                                                                                                                                                                         |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Byregot   | During **Byregot's Spire**, read which rows hammers will slide; leave its middle three columns and do not let floor move from beneath you.    | Fall death                          | CGWiki describes row movement and the Spire-safe row; BossMod verifies 29040 is a 11s cast. High.                                                                                             |
| Rhalgr    | For **Rhalgr's Beacon**, choose an un-orbed finger lane so the knockback lands on its ground.                                                 | Fall death                          | CGWiki; BossMod verifies 28842 and the 50-yalm knockback. High.                                                                                                                               |
| Rhalgr    | For **Advent of the Eighth**, identify the portal/hand that will be punched and use the opposite half; with the punched comet, go beneath it. | Lethal half-arena hit / fall        | CGWiki and PCGamesN independently explain the color/hand response; BossMod verifies 28839 then the hand actions. High.                                                                        |
| Azeyma    | For **Wildfire Ward**, retain the three knockback-line order and use the long edge of the central triangle.                                   | Burning floor / repeated knockbacks | CGWiki and PCGamesN independently describe its safe triangle and ordered pushes; BossMod verifies 28826. High.                                                                                |
| Nald'thal | After Soul's Measure, cross opposite your tethered add to balance Tipped Scales.                                                              | Alliance wipe if unbalanced         | CGWiki explicitly gives the weight rule, petrification, and wipe; Lodestone independently identifies balance as a wipe condition; BossMod confirms the Soul's Measure-to-Balance state. High. |

All included action-name cards received cast-bar treatment only where the exact cast is a useful reaction cue and local code confirms a timed cast: Byregot's Spire (29040), Rhalgr's Beacon (28842), Advent of the Eighth (28839), and Wildfire Ward (28826). Tipped Scales is deliberately plain text: the actionable cue is the add/tether and split arena rather than a selected cast bar.

No arena diagrams are published. The sources establish safe geometry but do not sufficiently establish a normalized north/player-entry coordinate frame.

## Sources

1. [Aglaia — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/Aglaia), retrieved 2026-08-09. Current detailed mechanic and objective evidence.
2. [Condensed Raid Guides X: Twelve and Pandæmonium](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/5340624/), Tiercel Noire, retrieved 2026-08-09. Independent concise player guidance for hammer rows, Rhalgr's tethered half, Azeyma pushes, and the balance wipe.
3. [FFXIV Aglaia Alliance Raid: how to defeat every boss](https://www.pcgamesn.com/final-fantasy-xiv-a-realm-reborn/ffxiv-aglaia-raid), retrieved 2026-08-09. Independent portal/hand, Azeyma, and balance-mechanic explanation.
4. Local `.repos/BossMod`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: CFC 866 modules and exact action IDs/cast durations.
5. FFXIV datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm bridge target `BNpcName` values and every objective transition in a live CFC 866 run, including behavior if Rhalgr's target becomes available after the Emissary interlude.
- Confirm the current non-sync damage pace: current sources note that Tipped Scales can be skipped.
