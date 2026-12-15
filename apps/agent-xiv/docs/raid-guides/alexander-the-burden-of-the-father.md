# Alexander - The Burden of the Father

## Stable identity

- **Duty:** Alexander - The Burden of the Father (normal), CFC 115; level 60; item level 170; territory 445; banner 112098.
- **Encounter:** The Manipulator, verified `BNpcName` row **3772**.
- **Tracking:** `single-boss`. The verified core target is sufficient to enter this one encounter surface. Leg names/IDs were not present in the packet, so they are intentionally not inferred. Objective index is omitted pending live bridge verification.

## Prioritized reaction cards

| Priority  | Visible tell                                     | Action                                          | Consequence                                                                | Evidence                                      | Confidence |
| --------- | ------------------------------------------------ | ----------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------- | ---------- |
| Lead      | Two legs are active and the core is invulnerable | Focus one leg; burst the exposed core           | Damage split across legs is lost when the other leg fully heals            | ConsoleGamesWiki, FFXIV Guild, GameRevolution | High       |
| Support   | Blue marker, then orbs travel in from the edge   | Intercept orbs and distribute the splash damage | Letting them reach the target / overloading one player causes heavy damage | ConsoleGamesWiki, FFXIV Guild, GameRevolution | High       |
| Support   | Three Jagd Dolls appear                          | Kill and separate them                          | Four Luminous Aetheroplasm stacks are fatal                                | ConsoleGamesWiki, GameRevolution              | High       |
| Support   | Red and blue hammer debuffs appear on healers    | Keep the healers apart                          | Contact exchanges stacks and kills them                                    | ConsoleGamesWiki, FFXIV Guild, Tiercel Noire  | High       |
| Reference | OT and one DPS are pulled into a pipe            | Kill the side-room add; do not die              | A side-room death cannot be raised                                         | ConsoleGamesWiki, FFXIV Guild, GameRevolution | High       |

## Cast-bar audit

Local `Action.csv` includes names such as Perpetual Ray, Carnage Zero, Discoid, and Emergency Quarantine, but the CFC packet finds neither a BossMod module nor a reliable action-to-actor mapping for CFC 115. The practitioner sources establish visible indicators for the published cards, not that a specific named cast bar is the useful reaction cue. Therefore this guide deliberately publishes **no `castBar` metadata and no cast action IDs**.

## Conflicts and exclusions

- Sources differ on the exact color/name of the orb marker (blue versus purple); the guide describes the mechanic by the visible orb marker without relying on color for the action.
- Laser-tether handling is corroborated as shared damage, but the local/source evidence did not support a clearer, high-value reaction card than the confirmed death-risk mechanics above; omitted for a sparse guide.
- The published guide is **normal only**. Savage’s extra leg phases and Savage-specific Nisi handling are not used as evidence.
- No arena visual: local route data establishes neither orientation nor hazard geometry.

## Still to check in the game

- Confirm live target-name normalization and that BNpcName 3772 is emitted for the core target.
- Confirm when the core first becomes targetable relative to the initial leg phase; the one-section guide must not need an inferred leg ID to be useful.
- Confirm whether any named casts above are player-visible, reaction-useful cast bars before adding cast treatment.
- Confirm Duty Information objective rows and only then add an `objectiveIndex`.

## Sources

- Local `pnpm guides:packet -- --cfc 115 --format md` (ffxiv-datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`).
- [Alexander - The Burden of the Father — ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Father)
- [FFXIV Alexander (Normal): quick strategy guide — FFXIV Guild](https://ffxivguild.com/ffxiv-alexander-normal-quick-strategy-guide/)
- [Alexander: Gordias (Normal) Quick Boss Strategy Guide — GameRevolution](https://www.gamerevolution.com/guides/68420-final-fantasy-xiv-heavensward-alexander-gordias-normal-quick-boss-strategy-guide)
- [Condensed Raid Guides V: Mhach + Alexander — Tiercel Noire](https://eu.finalfantasyxiv.com/lodestone/character/1039312/blog/3939753)
