# Mt. Gulg

## Stable identity

- CFC 659: **Mt. Gulg**; territory 822; normal dungeon; level 79; minimum item level 390; CFC image 112346.
- Sequence tracking: Forgiven Cruelty (`BNpcName` 8260), Forgiven Whimsy (8261), then Forgiven Obscenity (8262). IDs are exact English `BNpcName` sheet rows, verified locally, not OIDs.
- Omitted Duty Information objective indexes: published objective wording has six travel/clear steps rather than a stable three-boss mapping; live bridge verification is needed.

## Prioritized reaction claims

| Section   | Claim / cue                                                                          | Action                                              | Evidence                                                   | Confidence |
| --------- | ------------------------------------------------------------------------------------ | --------------------------------------------------- | ---------------------------------------------------------- | ---------- |
| Trash     | Opening five and final three packs are unusually difficult W2W pulls.                | Mitigate from first contact and cycle cooldowns.    | Console Games Wiki; Thonky.                                | High       |
| Cruelty   | `Typhoon Wing` makes a triangle of cone sources; later casts add boss/orb circles.   | Use a clear triangle edge.                          | Console Games Wiki; Thonky; BossMod actions/shapes.        | High       |
| Cruelty   | `Lumen Infinitum` is an unmarked frontal line after the boss turns.                  | Leave the boss's face.                              | Console Games Wiki; Thonky; BossMod 40×5 rect.             | High       |
| Whimsy    | Lit faces map a 3×3 pattern to exploding floor tiles; later spheres add donuts.      | Choose a blank tile outside donuts.                 | Console Games Wiki; Thonky; BossMod patterns.              | High       |
| Whimsy    | `Judgment Day` creates two sequential towers; one player is sufficient.              | Soak each with one.                                 | Console Games Wiki; Thonky; BossMod tower radius 5.        | High       |
| Obscenity | `Feather Marionette` identifies one glowing clone whose circle is paired with rings. | Stand just beyond that clone's circle.              | Console Games Wiki; Thonky; BossMod circle/donut actions.  | High       |
| Obscenity | `Solitaire Ring` resolves lanes in distance order.                                   | Begin at the furthest ring, then use cleared lanes. | Console Games Wiki; Thonky; BossMod sequential line logic. | High       |

## Cast-bar audit

All guide cast bars are supported by a player-visible exact cast in practitioner evidence and by local Action/BossMod data: `Typhoon Wing` (15614–15618, 17153), `Lumen Infinitum` (16818), `Exegesis` (15622, 16987–16989), `Judgment Day` (15631), `Feather Marionette` (15645, followed by `Divine Diminuendo`), and `Solitaire Ring` (17066, followed by `Gold Chaser`). Cast duration alone was not used as cast-bar evidence.

`Rake`, `Catechism`, and `Sacrament Sforzando` are tankbusters, but were omitted as familiar, low-ambiguity calls. Raidwides are also omitted from the sparse primary surface.

## Conflicts and intentional omissions

- Thonky calls the Whimsy mechanic “Exagenesis/Exagesis”; the game Action sheet, Console Games Wiki, and BossMod call it `Exegesis`, which is used in the guide.
- No arena visual: local encounter coordinates establish shapes but not a player-facing north/entry orientation, and no video/screenshot geometry audit was performed.
- No trash-specific interrupt/CC card: research found difficult pull evidence but no corroborated current interrupt, stun, or sleep interaction worth publishing.

## Sources

1. Console Games Wiki, [Mt. Gulg](https://ffxiv.consolegameswiki.com/wiki/Mt._Gulg), retrieved 2026-08-09.
2. Thonky, [Mt. Gulg — Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/mt-gulg), retrieved 2026-08-09.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` CSVs.
4. Local BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: `D051ForgivenCruelty.cs`, `D053ForgivenWhimsy.cs`, `D055ForgivenObscenity.cs`.

## Still to check in the game

- Verify the three `BNpcName` IDs and one-time sequence advancement against a live run.
- Verify whether any Duty Information rows map safely to the three encounters before adding `objectiveIndex`.
