# The Porta Decumana

Research date: 2026-08-09. Scope: CFC `830`, the current normal, four-player level-50 trial.
The guide intentionally rejects the retired eight-player Praetorium Ultima Weapon encounter, all
old-Praetorium-only mechanics, and the separate challenge duty _The Minstrel's Ballad: Ultima's
Bane_.

## Stable identity and tracking

| Field                    | Verified value                     | Evidence                                   |
| ------------------------ | ---------------------------------- | ------------------------------------------ |
| Content Finder Condition | `830`                              | Current CFC packet                         |
| Duty / territory         | The Porta Decumana / `1048`        | Current CFC packet and Lodestone           |
| Content                  | Normal trial, level 50, iLvl 42    | Current CFC packet and Lodestone           |
| Party size               | Four players                       | Lodestone and current practitioner sources |
| Banner                   | `112468`                           | Current CFC packet                         |
| Target                   | The Ultima Weapon, BNpcName `2137` | Current CFC packet and BossMod NameID      |

Tracking deliberately uses `phased-single-boss`: this is one Ultima Weapon fight, but the
post-cutscene second encounter surface has materially different advice. The section enters on the
verified `BNpcName` target. Phase 2 enters on `Tank Purge` action `29022`, the first verified
post-cutscene boss cast. No Duty Information objective index is published because the packet cannot
verify one.

Official Patch 6.1 notes say that the Ultima Weapon battle was removed from The Praetorium and
reinstated as The Porta Decumana. Current sources agree it is a four-player, patch-6.1 trial. This
is the explicit current-version boundary for the artifact.

## Prioritized claims

| Claim                                                   | Visible tell                                  | Action                            | Evidence                                                | Confidence |
| ------------------------------------------------------- | --------------------------------------------- | --------------------------------- | ------------------------------------------------------- | ---------- |
| Titan's landing, line, and circles overlap              | Proximity marker, then line and floor circles | Leave landing, line, then circles | Console Games Wiki, Thonky, BossMod                     | High       |
| Garuda combines edge donut with a later point-blank hit | Edge donut; Garuda relocates                  | Center, then run away from Garuda | Console Games Wiki, Thonky, BossMod                     | High       |
| Ifrit knockback is followed by edge circles             | Center knockback then edge circles            | Return center after the push      | Console Games Wiki, Thonky, BossMod                     | High       |
| Tethered Aetheroplasm pairs must not merge              | Paired tethers draw together after knockback  | Soak one orb in each pair         | Console Games Wiki, Thonky, Final Fantasy Wiki, BossMod | High       |
| Citadel Buster has a front-facing, untelegraphed line   | Green glow / Citadel Buster cast              | Move to a flank                   | Console Games Wiki, Thonky, Final Fantasy Wiki, BossMod | High       |
| Ultima is a hard enrage with a granted LB3              | Long Ultima cast and filled Limit Break       | DPS uses LB3 immediately          | Console Games Wiki, Thonky, Final Fantasy Wiki, BossMod | High       |

Standard Phase 2 spread, stack, tankbuster, raidwide, Magitek Ray, Magitek Bits, and proximity
damage are corroborated but omitted from this sparse guide. They do not displace the orb,
untelegraphed line, and enrage responses. No trash, interrupt, stun, Sleep, or role trap exists in
this single-boss trial.

## Cast audit

`Cast100ms` is local Action-data timing, not proof that a player-visible cast bar is useful.

| Included mechanic                 | Action IDs                | Cast-bar decision                                                                                                               |
| --------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Titan landing / line / circles    | `28999`, `29000`, `29001` | No cast bar; the published reaction cues are the landing marker and visible AoEs.                                               |
| Eye of the Storm → Mistral Shriek | `28980`, `28997`          | No cast bar; the donut and Garuda's relocation are sufficient visible cues.                                                     |
| Vulcan Burst → Radiant Plume      | `29003`, `28983`          | No cast bar; reaction keys on the resolved knockback and edge circles.                                                          |
| Aetheric Boom → Aetheroplasm      | `29015`, `29016`, `29017` | No cast bar; reaction keys on the knockback resolution and tethered orbs.                                                       |
| Citadel Buster                    | `29020`                   | Present. Current guides explicitly identify the cast / green front cue as the warning for its otherwise absent floor telegraph. |
| Ultima                            | `29024`                   | Present. The long, named cast is the necessary hard-enrage cue.                                                                 |

No cast bar is inferred merely from action IDs. No arena visual is included: current sources verify
local hazards but not the entry edge, north, or a reliable player-facing coordinate frame.

## Sources

- [Eorzea Database: The Porta Decumana](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f369418dbf8/)
- [Patch 6.1 Notes](https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4)
- [The Porta Decumana — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Porta_Decumana)
- [The Porta Decumana — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-porta-decumana)
- [The Porta Decumana — Final Fantasy Wiki](https://finalfantasy.fandom.com/wiki/The_Porta_Decumana)
- [Current BossMod Porta Decumana modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T04PortaDecumana)
- [Current AutoDuty territory-1048 route](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281048%29%20The%20Porta%20Decumana.json)

## Still to check in the game

- Confirm the exact English cast presentation for `Citadel Buster` and `Ultima` in a synced run.
- Confirm `Tank Purge` is consistently the first post-cutscene cast before retaining it as the Phase 2 tracker.
- Confirm targeting The Ultima Weapon does not make the phase tracker enter twice across the cutscene.
- Confirm each tethered Aetheroplasm pair accepts one player soak as described in the current client.
