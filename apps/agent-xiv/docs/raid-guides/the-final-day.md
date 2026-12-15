# The Final Day

Research date: 2026-08-09. Scope is CFC `796`, _the Final Day_: the normal, eight-player
level-90 Endwalker trial only. This does not describe _the Minstrel's Ballad: Endsinger's Aria_.

## Stable identity and tracking

| Field                    | Verified value                   | Evidence                                          |
| ------------------------ | -------------------------------- | ------------------------------------------------- |
| Content Finder Condition | `796`                            | Current CFC packet / local ContentFinderCondition |
| Duty / territory         | the Final Day / `997`            | Current CFC packet                                |
| Content                  | Normal trial, level 90, iLvl 540 | Current CFC packet; Console Games Wiki            |
| Party                    | Eight players                    | Console Games Wiki; Eorzean Tavern                |
| Banner                   | `112447`                         | Current CFC packet                                |
| The Endsinger            | BNpcName `10448`                 | Local BNpcName sheet                              |
| Kakodaimon               | BNpcName `10447`                 | Local BNpcName sheet                              |

Tracking uses `phased-single-boss`: this is one fight, with a targetable Kakodaimon add phase and
a later, materially simpler Endsinger phase. The first phase enters on the Endsinger target, the
add phase on verified Kakodaimon, and the final phase on the verified `Telos` action `26206`.
No Duty Information objective index is published because the packet cannot establish one.

## Prioritized claims

| Claim                                                        | Visible tell                         | Action                             | Evidence                                 | Confidence |
| ------------------------------------------------------------ | ------------------------------------ | ---------------------------------- | ---------------------------------------- | ---------- |
| The slower Elegeia planet marks the enormous collision blast | Two planets orbit after the raidwide | Stay opposite the slower planet    | Console Games Wiki, Thonky, Gamer Guides | High       |
| Galaxias can knock players off                               | Center meteor                        | Move to center or negate knockback | Console Games Wiki, Thonky, Gamer Guides | High       |
| Elenchos's face effect selects the safe lane                 | Purple mouth or purple tears         | Mouth: sides; tears: center        | Console Games Wiki, Thonky, Gamer Guides | High       |
| Meteor Radiant tethers mark repeated planet impacts          | Rainbow tethers from planets         | Move to each tether's opposite end | Thonky, Gamer Guides                     | High       |
| Ultimate Fate requires timely Tank LB3                       | Add dies; Oblivion countdown         | Tank LB3 near five seconds         | Console Games Wiki, Thonky, Gamer Guides | High       |
| Ekstasis leaves outer cardinal safe spaces                   | Heads' dark pools grow               | Take an outer cardinal             | Console Games Wiki, Thonky, Gamer Guides | High       |

Standard spreads (Death's Embrace, Meteor Outburst, Nemesis), the double-tankbuster Hubris,
Aporrhoia lines, Interstellar, ordinary raidwides, and the final Telomania puddles are corroborated
but omitted from this sparse guide. They do not displace the high-consequence planet,
knockback, add-phase LB, and visual-read responses. No trash, interrupt, stun, Sleep, or pre-pull
role trap exists in this trial.

## Cast audit

Local Action timing supports action identity only; it does not alone establish a publishable cast
bar. Each included card's named cast is explicitly used by two or more current mechanic guides as
the player cue, except Ultimate Fate: its useful cue is the post-add countdown, so no `castBar` is
published.

| Included mechanic             |         Action ID | Cast-bar decision                                            |
| ----------------------------- | ----------------: | ------------------------------------------------------------ |
| Elegeia / Elegeia Unforgotten | `26156` / `26242` | Present; published as named cast plus planet visual.         |
| Galaxias                      |           `27753` | Present; sources name it as the center-meteor knockback.     |
| Elenchos                      |           `26174` | Present; the cast calls attention to the required face read. |
| Meteor Radiant                |           `26198` | Present; sources name the tether sequence.                   |
| Ultimate Fate                 |           `27481` | Omitted; the countdown, not a cast bar, is the reaction cue. |
| Ekstasis                      |           `26181` | Present; sources name the growing-pool sequence.             |

No arena visual is included. Sources establish local safe positions but not a verified entry edge,
north, or stable player-facing coordinate frame.

## Sources

- [The Final Day — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Final_Day)
- [The Final Day — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-final-day)
- [The Endsinger Trial — The Final Day](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/trials/story/the-endsinger-trial-the-final-day)
- Authoring packet: `pnpm guides:packet -- --cfc 796 --format md`; local FFXIV client sheets at
  revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm target changes make the three phases advance exactly once in Raid Mode, especially the
  post-cutscene return to the Endsinger.
- Confirm the final phase's first observable `Telos` action is consistently `26206` in the current
  client.
- Confirm the exact English cast-bar presentation of all five published cast cues in a synced run.
