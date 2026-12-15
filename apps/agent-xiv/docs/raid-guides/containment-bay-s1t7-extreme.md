# Containment Bay S1T7 (Extreme)

## Stable identity

- CFC 135: **Containment Bay S1T7 (Extreme)**; territory 524; Extreme trial; level 60; minimum item level 205; exact CFC banner image 112127.
- The verified English `BNpcName` row for Sephirot is 4776. The CFC 135 packet has no BossMod module, action rows, or additional verified `BNpcName` candidates; no action IDs are published.
- Tracking is `single-boss`: Sephirot name + ID 4776 is the only verified live entry signal. The phases cannot be safely distinguished with a stable target or cast signal, and objective indexes are unverified.

## Scope and evidence

This is a **synced Extreme** guide, deliberately separate from CFC 134 normal mode and from level-90 Unreal. The official listing says level sync applies at entry; the current practitioner source explicitly distinguishes normal, Extreme, and Unreal, and says unrestricted parties are commonly used for easy clears. The lead explains that unsynced groups can skip the coordination-heavy phases rather than presenting skip behavior as synced advice.

| Placement | Claim / visible tell                                              | Reaction                                                                             | Evidence                                        | Confidence |
| --------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------- | ---------- |
| Lead      | Force Against Magic/Might debuffs, then green/orange arena halves | Magic takes green; Might takes orange                                                | ConsoleGamesWiki; MTQcapture video linked there | High       |
| Support   | East/west Fiendish Wail towers after the split                    | Fill each with a Might player; assigned tanks take them after buffs expire           | ConsoleGamesWiki; MTQcapture video              | High       |
| Support   | Yellow floor flash                                                | Move away from the positions occupied at the flash                                   | ConsoleGamesWiki; MTQcapture video              | High       |
| Support   | Storm of Words starts Revelation                                  | Kill it before the cast resolves; then stack on its marked corpse to clear the sweep | ConsoleGamesWiki; MTQcapture video              | High       |
| Support   | Sephirot untargetable; Cochma and Binah appear                    | Clear all adds; tanks split Cochma from Binah                                        | ConsoleGamesWiki; MTQcapture video              | High       |
| Reference | Purple + green Ratzon circles while Sephirot faces a player       | Keep the groups separate and aim Ain away from the safe side                         | ConsoleGamesWiki; MTQcapture video              | High       |

The guide intentionally omits tether routing, the multi-hit Pillar of Mercy solution, and an arena diagram. Their safe execution depends on group assignments and orientation not verified from local data or a reviewed visual pass. It also omits routine raidwides and tank damage to preserve reaction speed.

## Cast and geometry audit

- `Revelation` is the sole `castBar`: the current source explicitly describes Storm of Words beginning a slow cast whose completion knocks the party off. It is visible and the immediate kill cue.
- No other card gets a cast bar. The included reactions are keyed to debuff icons, towers, floor flashes, spawn state, and player markers; local action data is absent and no source verified an exact useful cast-bar presentation.
- No `castActionIds`, phase cast triggers, or visual are emitted. The packet confirms neither action IDs nor arena orientation; named abilities from an Unreal BossMod module are not evidence for CFC 135.

## Local evidence boundaries

- AutoDuty has only a generic boss route and contributes no mechanic truth.
- BossMod contains an **Unreal** Sephirot module (not CFC 135); it was not used to infer Extreme actions, geometry, or timing.
- Current local game sheets establish the CFC row, territory, level/item level/banner, and Sephirot `BNpcName`, but not encounter action mapping.

## Sources

1. Square Enix, [Eorzea Database: Containment Bay S1T7 (Extreme)](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e05c982993d/) (Patch 7.55; retrieved 2026-08-09) — official identity, 8-player composition, level sync, and item level.
2. ConsoleGamesWiki, [Containment Bay S1T7 (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_S1T7_(Extreme)>) (oldid 1486343; retrieved 2026-08-09) — phase mechanics, visible tells, roles, synced versus unrestricted context, and linked encounter videos.
3. MTQcapture, [Sephirot Extreme video guide](https://www.youtube.com/watch?v=AWsvth8E_Pk) (retrieved 2026-08-09) — independent visual demonstration linked from the current practitioner source.
4. Local `ffxiv-datamining` `ContentFinderCondition.csv`, `ContentFinderConditionTransient.csv`, and `BNpcName.csv` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — stable identity and target-name verification.

## Still to check in the game

1. Confirm target observation reports Sephirot `BNpcName` 4776 in each targetable form.
2. Confirm whether any phase can advance through a stable, exact live cast after a synced run; retain target-only tracking unless verified.
3. Replay the linked video or a synced run before adding tether routing, Pillar of Mercy geometry, or an arena visual.
4. Verify current Party Finder assignments for the Force Field / Fiendish Wail sequence before making the shorthand more prescriptive.
