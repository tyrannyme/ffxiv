# The Striking Tree (Extreme)

Scope: **The Striking Tree (Extreme)** only: the level-50, eight-player ARR Extreme trial. This excludes
The Striking Tree (Hard) (CFC 77) and all Unreal content.

## Stable identity and tracking

- The local CFC 78 packet identifies territory **375**, trial/extreme, level **50**, minimum iLvl
  **85**, and banner **112063**. The live Console Games Wiki duty page independently matches the
  Extreme difficulty and iLvl.
- The packet's Ramuh BNpcName candidates are **2832** and **9281**. Neither is sufficiently tied to
  this encounter instance to publish as a name-ID trigger, so the guide deliberately uses only the
  stable displayed target name `Ramuh`.
- Tracking is `single-boss`. No verified objective index or durable phase transition target/cast signal
  is available. The Grey Arbiter check stays in Ramuh's single encounter surface rather than creating
  an unstable phase.

## Prioritized claims

| Placement | Visible cue                                        | Player action                                               | Consequence                                                                                                        | Evidence                                                        | Confidence |
| --------- | -------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ---------- |
| Lead      | Lightning Orbs after Thunderstorm                  | Off-tank takes three, gains Surge Protection, then Provokes | The enmity leader without Surge dies to Shock Strike; over-consuming leaves no three-orb set for the tethered pair | Console Games Wiki, FFXIV Info, FFXIV Guild, local Status sheet | High       |
| Support   | Orange crosshairs then immobilized Chaos players   | One Thunderstorm circle hits the trapped pair               | They walk into fatal Thunderspark if not cleared; overlapping circles can kill them                                | Console Games Wiki, FFXIV Info, FFXIV Guild                     | High       |
| Support   | Six Grey Arbiters appear                           | Kill all before Judgment Bolt                               | Any survivor turns Judgment Bolt into a party wipe                                                                 | Console Games Wiki, FFXIV Info, FFXIV Guild                     | High       |
| Support   | Lightning tether between two non-main-tank players | Stop actions; exactly one tethered player takes three orbs  | Action damage escalates until Surge breaks the tether; poor allocation strands the next tank swap                  | Console Games Wiki, FFXIV Info, FFXIV Guild                     | High       |

The guide does not publish a generic Thunderstorm-dodge card. Thunderstorm matters here only as the
source of the required orb resource and as the precise rescue tool; the cards surface those interactions.
It also does not prescribe a clockwise add route, a waymark position, or any arena drawing: sources give
strategy-specific positioning and it was not independently verified.

## Cast-bar audit

| Card / mechanic               | Local action row(s) | Publish `castBar`? | Rationale                                                                                                                                                    |
| ----------------------------- | ------------------: | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Shock Strike / Surge swap     | `2274`, cast time 0 | No                 | The tankbuster is uncast. The useful cue is fresh orbs and the current Surge timer, not an ability bar.                                                      |
| Chaotic Strike rescue         |       `2280`, 3.0 s | No                 | Sources establish crosshairs and the immobilized player as the reaction cue, but do not independently establish the client-visible cast bar as a useful cue. |
| Grey Arbiters / Judgment Bolt |       `2279`, 3.0 s | No                 | The required response begins at add appearance, before the named fatal cast; a cast-bar warning would be too late and is unsupported as a reaction cue.      |
| Rolling Thunder break         |       `2281`, 2.0 s | No                 | Sources establish the visible tether and debuffs as the reaction cue, not an exact useful cast presentation.                                                 |
| Thunderstorm                  |       `2276`–`2278` | No                 | Its ordinary circles are intentionally omitted; the relevant cards key on orbs or the rescue state.                                                          |

## Sources and conflict notes

- [Console Games Wiki: The Striking Tree (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Striking_Tree_(Extreme)>)
  retrieved 2026-08-09 confirms the current duty identity and corroborates the Surge/ Shock Strike loop,
  six-add wipe check, Chaos rescue, and Rolling Thunder break.
- [FFXIV Info: Ramuh (Extreme) Trial](https://www.ffxivinfo.com/trials/ramuh-extreme), retrieved
  2026-08-09, independently corroborates the three-orb tank swap, shared orb budget, trapped-player
  rescue, six-add check, and tether action penalty.
- [FFXIV Guild: Ramuh Extreme](https://ffxivguild.com/ffxiv-ramuh-ex-extreme-mode-the-striking-tree/),
  retrieved 2026-08-09, independently corroborates the orb cadence, one-circle Chaos rescue, six-add
  failure, and one-player tether break.
- Local game data at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` verifies CFC 78, the two
  unresolved Ramuh candidate identities, relevant action names/cast durations, and that three stacks of
  Electroconductivity grant Surge Protection. It does not prove player-visible cast-bar presentation.

## Still to check in the game

- Confirm which of BNpcName 2832 or 9281 occurs in CFC 78; add a name-ID trigger only after that
  instance-specific verification.
- Verify the name-only Ramuh trigger advances once through the add check and never resets.
- At level sync, verify Surge duration and whether the current off-tank can consistently acquire the
  next three-orb set before the active tank loses protection.
- Verify the exact status progression at level sync (local data and current sources identify Chaos then
  Seduced); the guide intentionally avoids calling it Terror.
