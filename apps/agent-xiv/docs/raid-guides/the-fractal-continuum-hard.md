# The Fractal Continuum (Hard)

## Stable identity

- CFC 285: **The Fractal Continuum (Hard)**; territory 743; Stormblood hard dungeon; level 70; minimum item level 310; CFC image 112263.
- Tracking mode: `sequence`. The deterministic AutoDuty route confirms three encounters; no live Duty Information objective indexes were verified, so the guide deliberately omits them.
- Target identities from local `BNpcName.csv`: Motherbit 7056; the Ultima Warrior 7055; the Ultima Beast 7058. These are BNpcName row IDs, not OIDs or BNpcBase IDs.

## Prioritized, reaction-first claims

| Encounter      | Tell                                                                         | Action                                                                                  | Consequence / confidence                                                                                       | Evidence                                 |
| -------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chimera trash  | The Dragon's Voice before boss 1; The Ram's Voice after boss 2               | Interrupt the Voice cast; stay clear of Lion's Breath                                   | Paralysis or Frostbite, plus an instant cleave; high                                                           | CGWiki; local Action rows                |
| Motherbit      | Even-pattern Bits line up, tether, and face one direction for Citadel Buster | Read their facing and cross to the safe half before the floor locks                     | Barrier crossing can cause knockback, Vulnerability Up, and likely death to the half-arena hit; high           | CGWiki; Pocket Guide; local Action 10149 |
| Motherbit      | Large circle and remaining black puddle                                      | Place it away and do not touch it                                                       | Pull-in, heavy damage, and Heavy make the following movement check harder; medium                              | CGWiki; Pocket Guide                     |
| Ultima Warrior | Tether to Sephirot, Sophia, or Zurvan projection                             | Spread green markers; black/white pairs stack; fire/ice use matching meteor, then stack | Incorrect primal resolution causes debuffs, damage, or a missed meteor; Mass Aetheroplasm always follows; high | CGWiki; Pocket Guide; local Action 10134 |
| Ultima Warrior | Boss turns at a random player                                                | Sidestep its facing line                                                                | Untargeted ground telegraph and long Vulnerability Up; high                                                    | CGWiki; Pocket Guide                     |
| Ultima Beast   | Right claw raised / boss rears upright                                       | Move out / move into hitbox                                                             | These have no cast bar and later occur randomly; missed hit grants long Vulnerability Up; high                 | CGWiki; Pocket Guide; Lodestone          |
| Ultima Beast   | Edge fireball with proximity marker                                          | Run from the fireball and stay out of its puddle                                        | Proximity damage and persistent burning ground; medium                                                         | CGWiki; Pocket Guide                     |
| Ultima Beast   | Long low-health Demi Ultima                                                  | Kill before it completes                                                                | Enrage wipe; high                                                                                              | CGWiki; Pocket Guide; local Action 10163 |

## Cast audit

- **the Dragon's Voice / the Ram's Voice:** included with a cast bar. Current practitioner evidence calls these casts interruptible; local Action data confirms timed casts. The card groups the two contextual variants.
- **Motherbit Citadel Buster (10149):** included with a cast bar. Sources explicitly describe the charging sequence, and it gives time to read facing before the barrier appears.
- **Primordial Aether (10134):** included with a cast bar. The tether is the primary visual reaction cue, while the named cast is a useful recognition aid. `Mass Aetheroplasm` is recorded as a sequential follow-up, not an alternate.
- **Death Spin / Aether Bend:** deliberately plain text. Sources state both lack a cast bar; the body animation is the reaction cue.
- **Demi Ultima (10163):** included only as reference. Sources identify the distinct long final cast as enrage; local action data distinguishes its 40-second cast from the regular 6-second cast.

## Conflicts and omitted content

- Pocket Guide calls the enrage threshold 5%; CGWiki says below 10%. The guide omits a percentage and keys off the unmistakably longer cast.
- No arena visual: north, entry point, coordinate frame, and the exact Bits-line orientation were not verified against a video/screenshot.
- No objective indexes: the public objective list establishes ordering but does not verify the bridge's live index values.
- No BossMod module matched CFC 285 and AutoDuty boss labels were generic; target IDs are therefore established directly from local BNpcName data.

## Sources and local revisions

- Authoring packet: `pnpm guides:packet -- --cfc 285 --format md`.
- Local revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d` (no module for this CFC).
- Practitioner sources retrieved 2026-08-09: [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Fractal_Continuum_%28Hard%29), [FFXIV Pocket Guide](https://ffxiv.guide/sb/the-fractal-continuum-hard), and [Tiercel Noire's Lodestone notes](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/3628798/).

## Still to check in the game

- Confirm each BNpcName ID from a live target and that the three target watches advance once in the intended route order.
- Confirm Duty Information objective indexes before adding them.
- Verify Citadel Buster and Primordial Aether cast-bar visibility in the current client.
- Verify the final enrage's current threshold (conflicting 5% vs. 10% sources); no percentage is displayed in the guide.
