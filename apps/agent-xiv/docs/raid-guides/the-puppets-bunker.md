# The Puppets' Bunker

## Stable identity

- CFC 736: **The Puppets' Bunker**; territory 917; normal alliance raid; level 80; item level 465; banner image 112400.
- Tracking: `sequence`. Objective indexes deliberately omitted: the deterministic packet cannot verify Duty Information rows.
- Verified `BNpcName` identities: 813P-operated aegis unit 9642; light artillery unit 9652; 724P-operated superior flight unit (A-lpha) 9364; 905P-operated heavy artillery unit 9650; the Compound 9646; Compound 2P 9644. The final section watches both identities so it appears before the phase change.

## Prioritized claims

| Encounter             | Tell                                                          | Action                                                      | Consequence                                                              | Confidence          |
| --------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------- |
| Aegis Unit            | Targetable Flight Unit casts **Maneuver: Saturation Bombing** | Kill the alliance-assigned add before completion.           | Unresolved cast deals heavy alliance-wide damage.                        | High / verified     |
| Light artillery units | **Maneuver: Volt Array** cast                                 | Interrupt every unit.                                       | Missed cast applies alliance-wide Paralysis.                             | High / corroborated |
| Superior Flight Units | Shield Protocol A/B/C status                                  | Attack the matching Flight Unit, then assist after it dies. | Other parties deal drastically reduced damage until their own unit dies. | High / verified     |
| Superior Flight Units | Three orange line-stack markers                               | Stack only with own party; keep lines separate.             | A second hit during Magic Vulnerability Up kills players.                | High / corroborated |
| Heavy Artillery Unit  | Yellow towers tethered to screens                             | Place at least three players in every tower.                | Any underfilled tower damages the entire alliance.                       | High / corroborated |
| Compound 2P           | Six Energy Compression towers                                 | One player per tower, then repeat for the next set.         | An empty tower triggers the raidwide failure explosion.                  | High / corroborated |

## Cast audit

- Published `castBar`: **Maneuver: Saturation Bombing** (AID 20631). Its 25-second visible cast is a direct add-kill deadline; Console Games Wiki and BossMod agree.
- Published `castBar`: **Maneuver: Volt Array** (AID 21009) on light artillery units. Gamer Escape identifies the interrupt requirement; BossMod confirms the exact interruptable cast.
- No other cast bar is published. The remaining cards react faster to status icons, markers, screen/tower links, or tower spawns than to a boss cast name.

## Evidence and conflicts

- Console Games Wiki provides the broad current encounter walkthrough, including assigned Flight Units, line-stack crossfire, heavy-artillery tower requirements, and Aegis add deadline.
- Gamer Escape independently identifies light-artillery Volt Array as the alliance-wide interrupt. Its page is currently protected from automated retrieval, so this remains corroborated rather than treated as sole verification.
- Twinfinite independently corroborates the Flight Unit line-stack, Synthesize Compound, and Energy Compression calls. It describes five Synthesize Compound pads while Console Games Wiki documents yellow towers with a three-player minimum; the guide preserves only the common actionable requirement and omits a count.
- BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d` verifies exact actor/action identities and shapes, but is not used to infer player-visible cast bars by itself.
- Local game data revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` verifies CFC, territory, item level, banner, and `BNpcName` IDs.

## Still to check in the game

- Confirm the live Duty Information objective order before adding `objectiveIndex` values.
- Confirm the current client still presents the two published casts as readable cast bars in normal alliance-raid play.
- Confirm whether Synthesize Compound's displayed tower count changes by occurrence; no count is shown in the guide.
- No arena visual: orientation and all safe geometry were intentionally left unasserted.

## Sources

- [Console Games Wiki — The Puppets' Bunker](https://ffxiv.consolegameswiki.com/wiki/The_Puppets%27_Bunker) (retrieved 2026-08-09).
- [Gamer Escape — FFXIV Shadowbringers Guide: The Puppets' Bunker](https://gamerescape.com/2020/08/14/ffxiv-shadowbringers-guide-the-puppets-bunker/) (2020-08-14).
- [Twinfinite — FFXIV Puppets' Bunker Alliance Raid Guide](https://twinfinite.net/guides/ffxiv-puppets-bunker-alliance-raid-guide/) (2020-08-28).
- Local `ffxiv-datamining` CSV sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Local BossMod modules at revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
