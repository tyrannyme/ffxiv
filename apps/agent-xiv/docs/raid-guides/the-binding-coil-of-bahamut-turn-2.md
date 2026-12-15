# The Binding Coil of Bahamut - Turn 2

## Stable identity and tracking

- CFC `94`; territory `242`; normal raid; level 50; minimum item level 73; banner `112044`.
- Final ADS is `BNpcName` `1459`. Route-node target identities are Quarantine `1468`, Attack `1469`, Sanitary `1470`, Monitoring `1471`, Defense `1472`, and Disposal `1473`, verified in the current local BossMod CFC module.
- Tracking is `sequence`: one **Route nodes** surface matches every branch node, then a separate ADS target match advances to the final surface. This avoids falsely encoding a fixed order for a player-chosen route. No objective index: current external duty information only confirms the final ADS objective, not bridge row behavior.

## Prioritized claims

| Priority     | Claim / tell                                                          | Player action                                                                     | Consequence                                                                                            | Confidence and evidence                                                                                                                                                                           |
| ------------ | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead (ADS)   | At 75%, ADS gives a player Allagan Rot when Quarantine is alive       | Use a planned contact handoff before expiry; respect the prior carrier's immunity | Expiry or carrier death can produce the raidwide lethal explosion                                      | High, corroborated — Console Games Wiki, Eorzean Tavern, FFXIV Info, Tales of Binding Coil; action `1218` verified locally.                                                                       |
| Lead (route) | Route selection leaves some node abilities for ADS and removes others | Plan the final kit before committing                                              | ADS gains surviving-node abilities as it loses health; Monitoring's Vacuum Wave remains even if killed | High, corroborated — Console Games Wiki, Eorzean Tavern, Tales; local BossMod verifies the ability set.                                                                                           |
| Support      | `High Voltage` is a 3-second interruptible cast on every node and ADS | Assign and use the interrupt rotation                                             | Uninterrupted cast is raidwide Paralysis                                                               | High, verified — current BossMod plus Console Games Wiki and Eorzean Tavern.                                                                                                                      |
| Support      | The route timer begins at Monitoring; audible clicks continue         | Finish ADS before expiry                                                          | Enrage uses unavoidable raidwide damage and wipes                                                      | High, corroborated — Console Games Wiki and Eorzean Tavern. Current sources say 10 minutes; older FFXIV Info and a Lodestone account say 12, so the guide intentionally gives no exact countdown. |
| Reference    | Uncast frontal cleaves add Vulnerability Up                           | Tanks face enemies away and swap before stacks become unsafe                      | Tank damage escalates, endangering the party                                                           | Medium, corroborated — Console Games Wiki, Eorzean Tavern, Tales; local BossMod confirms uncast cleave and stacking status.                                                                       |

## Route abilities retained as route knowledge

- Quarantine: Allagan Rot; defeating it grants Haste, but leaving it alive makes ADS gain Rot at 75%.
- Attack: Gravity Field; Sanitary: Ballast; Defense: Chain Lightning; Disposal: Firestream. Their exact inherited order depends on the nodes left alive, so this guide does not publish conditional geometry cards.
- Monitoring: Vacuum Wave; this is the documented exception to normal ability removal and is retained by ADS after Monitoring dies.

## Cast-bar audit

- `High Voltage` (AID `1216`, 3.0 s) is published with `castBar`: all practitioner sources identify it as an interrupt priority, and BossMod identifies it as interruptible.
- Allagan Rot (AID `1218`, 3.0 s) is intentionally plain: the player reaction is to the received debuff/countdown and positional handoff, not merely the cast.
- No cast-bar treatment for Repelling Cannons, Piercing Laser, Firestream, Ballast, Gravity Field, or inherited ability geometry. Timed actions are locally known, but this research pass did not establish a route-independent, player-visible cast cue that clears the strict presentation policy.
- No arena visual: the branch layout is documented, but not enough verified orientation/entry/frame evidence was gathered for a safe diagram.

## Sources

1. [Console Games Wiki — The Binding Coil of Bahamut - Turn 2](https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_2), retrieved 2026-08-09 — current node abilities, inheritance, timer, and ADS conditions.
2. [Eorzean Tavern — Turn 2: ADS Raid Guide](https://eorzeantavern.com/turn-2/), retrieved 2026-08-09 — independent current route, inherited-mechanic, interrupt, tank, and enrage account.
3. [FFXIV Info — Binding Coil of Bahamut Turn 2 Raid](https://www.ffxivinfo.com/raids/binding-coil-of-bahamut-turn2), retrieved 2026-08-09 — independent Rot transfer/immunity and tank-stack account; timer conflicts with current sources.
4. [Tales of Binding Coil — Analysis: Turn 2 ADS and Nodes](https://talesofbindingcoil.wordpress.com/2013/10/22/analysis-turn-2-ads/), retrieved 2026-08-09 — ability-removal exception, Rot operational detail, conditional thresholds, and tank positioning account.
5. Local [BossMod Turn 2 module](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T02MultiADS/T02MultiADS.cs), revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` — CFC/BNpcName identities, exact action IDs, cast times, interruptibility, uncast cleaves, and target shapes.

## Still to check in the game

- Confirm the current live timer duration and whether it begins exactly on Monitoring pull; older evidence says 12 minutes whereas recent sources say 10.
- Confirm bridge behavior with a route node that is targeted after another branch node, and that ADS target acquisition advances precisely once.
- Confirm whether the route's node names are returned with title casing matching the defensive fallback names; IDs are authoritative.
- Confirm current level-synced tank-swap threshold and whether route buffs materially alter a practical threshold; the guide deliberately avoids a fixed stack number.
