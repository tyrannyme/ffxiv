# The Dusk Vigil

## Stable identity

- CFC 36: **the Dusk Vigil**; territory 1366; normal dungeon; level 51; item level 100; banner image 112087.
- Verified `BNpcName` identities: Towering Oliphant 3405, Ser Yuhelmeric 3406, Opinicus 3409.
- Tracking is `sequence`, using those target identities only. The packet explicitly cannot establish Duty Information objective indexes, so none are authored.

## Prioritized claims

| Encounter         | Player-visible cue                                                | Action                                    | Why it is included                                                                                                         | Evidence / confidence                                 |
| ----------------- | ----------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Towering Oliphant | A Down for the Count target is lined up by Rout's short rectangle | Intercept Rout between boss and target    | An unusual, easily missed share that prevents concentrated damage on a player who cannot act                               | ConsoleGamesWiki + independent community report; high |
| Ser Yuhelmeric    | Frozen knight/chirurgeon adds rise with Brain Drain               | Keep boss out of add fields and kill adds | Add fields grant stacking Damage Up or Haste if Yuhelmeric touches them                                                    | ConsoleGamesWiki + GameSkinny; high                   |
| Opinicus          | Wind pushes inward / room-wide wind begins                        | Use a rubble pile as line of sight        | Whirling Gaol controls and debuffs players caught at center; Winds of Winter adds the same vulnerability and resets rubble | ConsoleGamesWiki + GameSkinny; high                   |

## Cast audit

- The action sheet maps Rout 3674, Brain Drain 3691, Whirling Gaol 3695, and Winds of Winter 3696.
- No `castBar` is published. Timed Action rows do not prove a player-visible, useful cast-bar cue; the published cues are the target marker/telegraph, add spawns, inward wind, and rubble state.

## Sources and conflicts

- [The Dusk Vigil, Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Dusk_Vigil)
- [Dusk Vigil Dungeon Guide, GameSkinny](https://www.gameskinny.com/tips/ffxiv-heavensward-dusk-vigil-dungeon-guide/)
- [Protect your teammates when they're stunned, r/ffxiv](https://www.reddit.com/r/ffxiv/comments/pv5olz/little_known_dusk_vigil_mechanic_protect_your/)
- Current ConsoleGamesWiki revision 1490396 is the primary practitioner source and documents the patch 7.5 Duty Support changes, including Opinicus's new telegraphs and rubble behavior.
- GameSkinny (2015) independently supports Yuhelmeric's add-control and Opinicus's rubble checks, but predates patch 7.5; it is not used for changed telegraph details.
- A 2021 r/ffxiv post independently describes the Rout interception. It is community evidence, corroborated by the current wiki.
- Authoring packet revision: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm target trigger behavior and objective progression with Agent Bridge or live duty access.
- Confirm exactly when each cast bar is surfaced in the current client before adding a `castBar` field.
- No arena visual: rubble locations and orientation were not verified.
