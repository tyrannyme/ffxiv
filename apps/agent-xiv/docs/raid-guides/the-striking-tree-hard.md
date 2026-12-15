# The Striking Tree (Hard)

Researched 2026-08-09 for the level-50 **hard-mode** Ramuh trial only. This is
not The Striking Tree (Extreme) (CFC 79).

## Stable identity and tracking

- CFC 77: **The Striking Tree (Hard)**; trial, hard, level 50; minimum item
  level 65; territory 374; `ContentFinderCondition.Image` 112062.
- The authoring packet identifies Ramuh as BNpcName candidates 2832 and 9281 but cannot attribute
  either candidate to this exact CFC. The guide deliberately tracks the verified display name
  `Ramuh` and does not publish an uncertain name ID.
- Use `single-boss`: this is one encounter and no verified live target, cast,
  or objective signal separates its add and orb portions into stable phases.

## Prioritized claims

| Priority | Visible tell                                   | Player action                                                    | Evidence / confidence                                                                                                                                     |
| -------- | ---------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lead     | Three Grey Arbiters appear                     | Swap immediately and kill all three before Judgment Bolt.        | Gamer Escape, FFXIV Info, Eorzean Tavern, and Thonky agree that a surviving Arbiter makes the ultimate fatal. High.                                       |
| Support  | Two players gain a lightning tether            | Stop actions; one tethered player collects three Lightning Orbs. | All four practitioner sources agree that three orbs grant Surge Protection and break Rolling Thunder; retained orbs are therefore a party resource. High. |
| Support  | Terror player and a Thunderstorm-circle player | Put the circle on the Terror player.                             | Gamer Escape, FFXIV Info, Eorzean Tavern, and Thonky agree Thunderstorm frees Chaotic Strike/Terror, which healers cannot simply cleanse. High.           |

## Cast audit and deliberate omissions

- `Judgment Bolt` is the one published cast-bar cue. Eorzean Tavern expressly
  describes Ramuh beginning its cast, and Thonky identifies that completed cast
  as the add failure point. It is a useful last-chance cue to finish Grey
  Arbiters, not the primary reaction tell (their spawn is).
- No action IDs are attached: the CFC 77 packet reports no action-to-duty
  mapping, and action identity alone would not prove cast-bar presentation.
- `Rolling Thunder`, `Chaotic Strike`, and `Shock Strike` intentionally have no
  `castBar`: their useful cues are respectively the player tether, Terror plus
  Thunderstorm circle, and an uncasted tank target. Shock Strike is omitted from the surface as
  ordinary tank-spacing and mitigation advice. This follows the useful-visible-cast policy rather
  than treating action names as cast evidence.
- Generic Thunderstorm spread/ground telegraphs and Thunderspark's point-blank
  circle are omitted: their normal move-out response is lower value than the
  required orb, tether, rescue, add, and failure interactions.
- No arena visual: sources establish relative tells but not a verified,
  reproducible orientation or coordinate frame.

## Conflicts and checks left

- Sources vary between `Judgment` and `Judgement` in prose. The guide uses
  `Judgment Bolt`, the spelling used by the current focused source that
  explicitly describes its cast. Confirm the live English cast text before a
  reviewed pass.
- Verify in a synced run that the `Ramuh` name trigger advances once; then map
  the encounter's actual actor to one of the two packet BNpcName candidates.
- Confirm whether the later single Grey Arbiter remains a meaningful damage
  reduction at modern synchronization; the guide's lead covers the fatal
  three-Arbiter check without overclaiming its timing.
- Confirm current Shock Strike splash radius and whether tank mitigation needs
  Surge Protection in this hard-mode version before making the tank advice more
  specific.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 77 --format md` (generated 2026-08-09); game-data
   revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
2. [The Striking Tree (Hard) — Gamer Escape](https://ffxiv.gamerescape.com/wiki/The_Striking_Tree_%28Hard%29), retrieved 2026-08-09.
3. [Ramuh (Hard) Trial — FFXIV Info](https://www.ffxivinfo.com/trials/ramuh-hard), retrieved 2026-08-09.
4. [The Striking Tree (Hard) Trial Guide — Eorzean Tavern](https://eorzeantavern.com/the-striking-tree-hard/), retrieved 2026-08-09.
5. [The Striking Tree (Hard) — Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-striking-tree-hard), retrieved 2026-08-09.
6. [Shock Strike — FFXIV Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Shock_Strike), oldid 1501734, retrieved 2026-08-09.
