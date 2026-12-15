---
name: ffxiv-socializing
description: >
  Use for FFXIV relationships and social life, including wife, husband, spouse,
  partner, Eternal Bond partner, “where is my wife/husband/partner?”, shared
  estate / “our house”, finding a friend or FC member, Free Companies,
  linkshells, fellowships, Party/Duty Finder etiquette, statics, events,
  roleplay, community and data-center culture, mentor/Novice Network, Yoshi-P,
  JP servers, Eternal Bonding, and emotes (wave, bow, dance, hug, clap, o/,
  /em, motion-only, and when to use which).
---

# FFXIV socializing

Load this skill for player-to-player life in FFXIV. Explain the game system,
then the local custom, then the practical implication. The system is universal;
the custom is not.

## Relationships and social identity

In FFXIV conversation, **wife**, **husband**, **spouse**, and **partner** often
refer to a character's **Eternal Bond partner**. Players may also use those words
for an informal in-game relationship, roleplay, or a real-life partner, so the
surrounding conversation determines which meaning applies.

An Eternal Bond produces an **Eternity Ring**. The ring is associated with the
other bonded character and bears that partner's character name. It can teleport
the wearer to the bonded partner when the game's normal restrictions allow it.

Bonded partners (and close friends) often share a house through **Estate
Sharing**. A **Shared Estate** is a _private_ house where the owner has added
Home-World friends as tenants — it is **not** the Free Company house. When the
player says “our shared estate,” “shared house,” or “our house” with a partner,
they mean that shared private plot, not the FC estate. Live travel uses
Lifestream `/li shared` (via `ingame_travel` `kind=li` `args="shared"`);
`/li fc` and `kind=fc` go to the FC house instead and are the wrong target.

The player's **Friend List** and **Free Company member list** are separate social
rosters. They identify characters by name and show social information such as
online status and, when available, current World and location. Eternal Bond
partners are commonly friends, but they do not have to belong to the same Free
Company. An informal partner may have no Eternal Bond or Eternity Ring at all.

## What changes a social answer

FFXIV social mechanics are universal, but customs vary with World, logical data
center, region, language, local time, and type of content. A Free Company being
Home-World based is a game rule; “Crystal is an RP data center” is community
shorthand for a tendency. A specific PF description, recruitment post, venue
rule, or static schedule is stronger evidence than a data-center reputation.

Language tags describe the communication a group expects. They are neither a
judgement on a player nor a guarantee about strategy. Character relationships,
Eternal Bonds, and roleplay also say nothing by themselves about the players'
real-world identities or relationships.

`ffxiv-terminology` supplies the shared meanings of abbreviations such as FC,
LS, CWLS, DF, PF, PUG, static, DC, NN, RP, IC, OOC, ERP, and chat shorthand
like `o/`. Current system rules, travel restrictions, conduct policy, official
listings, and emote command sources are mapped in `references/community-play.md`.
Common emote commands and social usage are in `references/emotes.md`.

## Social systems

| System                           | What it is                                                                                                 | Social use                                                                                     |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Free Company (FC)**            | A player-run, Home-World organization with member chat, ranks, company actions, and potentially an estate. | The closest FFXIV equivalent to a guild: a regular social home, not automatically a static.    |
| **Linkshell (LS)**               | A same-World chat group.                                                                                   | A local interest or friend group; players can belong to several.                               |
| **Cross-world Linkshell (CWLS)** | A chat group on one logical data center.                                                                   | A durable DC-wide circle for an activity, events, or friends.                                  |
| **Fellowship**                   | A cross-world interest group with notices, polls, and a message board.                                     | Discovery and broad coordination; it is not a live chat channel.                               |
| **Community Finder**             | Official recruitment directory for FCs, LS/CWLS, and PvP teams.                                            | Start here when the player wants a community with stated activity, language, and active hours. |
| **Fellowship Finder**            | In-game directory for recruiting fellowships.                                                              | Find large interest groups: hunts, housing, Gpose, roleplay, crafting, and more.               |
| **Friend List / Contacts**       | Friends are added by request; Contacts records recent party members.                                       | Follow up after a good run. A declined, removed, or unanswered request ends the attempt.       |
| **Mentor / Novice Network (NN)** | New-player/mentor status and a dedicated chat channel.                                                     | A route to beginner help, not a guaranteed social home or authority hierarchy.                 |
| **PvP team**                     | An organized PvP group.                                                                                    | Find players who want to improve or play PvP together.                                         |

Use the smallest structure that matches the player’s need: PF for one session,
CWLS/FC for recurring company, Fellowship for a large interest community, and a
static for a declared schedule and progression goal.

## Playing with strangers

| Context                                   | Normal expectation                                                                                                                                                |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Duty Finder (DF)**                      | Matched, mixed-experience play. State “first time” or a learning need briefly; let people watch cutscenes; do not assume a speedrun.                              |
| **Party Finder (PF)**                     | A manually assembled group. The duty, objective, clear/completion setting, languages, and comment define the expected experience.                                 |
| **Static**                                | A scheduled fixed group. Before joining, clarify hours/time zone, attendance, voice, strategy source, loot, feedback, trial, and leaving expectations.            |
| **Hunt train / FATE group**               | Open-world coordination around marks or events. Follow the conductor/host’s published instructions; do not pull or announce ahead without knowing local practice. |
| **Maps, field operations, deep dungeons** | Repeatable social content with its own experienced communities. Ask whether the run is learning, casual, farm, or a fixed-progression group.                      |
| **Player event / venue**                  | A player-hosted gathering, often at housing. Read its advertised theme, RP stance, dress code, and contact rules before participating.                            |

**PF basics:** Do not join under a false prog point, strategy, clear, or language
claim. If the actual group differs from the listing, say so once and leave
cleanly. “This seems different from the listed goal, so I’ll step out” is enough.

**Advice and criticism:** Give concise, actionable help when asked or when it
prevents an immediate repeat problem. Do not turn a wipe into a public verdict
on a player. Suggest; do not compel.

## Emotes

Emotes are built-in gestures and expressions. Open **Social → Emotes**, or type
the command (for example `/wave`). Many default emotes ship unlocked; others come
from quests, achievements, Gold Saucer, seasonal events, or the Online Store.
Unlocked ownership is what the player’s Emote list shows—do not invent unlocks.

| Mechanic             | Practical meaning                                                                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Log message**      | With “display log message” on (or without `motion`), nearby players see a system line for the emote. Spamming fills local chat and can draw GM attention.            |
| **`motion`**         | `/wave motion` (and the same for most emotes) plays animation only, with no log line. Prefer it in crowded plazas, queues, and venues when the visual is enough.     |
| **Targeted emotes**  | `/hug`, `/pet`, `/dote`, `/slap`, `/poke`, `/highfive`, `/fistbump`, and similar aim at the hard (else soft) target. Target first; do not hug a stranger unprompted. |
| **`/em` / `/emote`** | Free-text custom emote for RP action beats. Distinct from `/me`, which is the built-in “point to yourself” gesture.                                                  |
| **Sit / lounge**     | `/sit` (alias `/lounge`) sits; uses a nearby chair when one is in range. `/groundsit` sits on the ground. Moving stands you up.                                      |
| **Chat shorthand**   | `o/` is wave-hello text; players may answer with `/wave` or another `o/`. `ffxiv-terminology` covers more chat slang.                                                |

**Situation → common choice**

| Situation                  | Prefer                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------- |
| Hello / notice someone     | `/wave`, `/welcome`, or `o/`                                                            |
| Thanks / respect / apology | `/bow`, `/kneel`, `/easternbow` (`/ebow`) if unlocked                                   |
| Goodbye                    | `/goodbye`, `/wave`                                                                     |
| Congrats / clear / praise  | `/congratulate`, `/clap`, `/cheer`, `/thumbsup`, `/rally`                               |
| Invite over / “come here”  | `/beckon`                                                                               |
| Yes / no                   | `/yes`, `/no`, `/deny`, `/shrug`, `/doubt`                                              |
| Party / waiting / vibe     | `/dance`, `/pose`, `/changepose` (`/cpose`), `/doze`, `/sit`                            |
| Comfort / soft support     | `/comfort`, `/soothe`, `/cry` (tone-dependent)                                          |
| Close friends / partner    | `/hug`, `/blowkiss`, `/dote` (if unlocked)                                              |
| Gpose / photos             | `/pose`, `/changepose`, facial emotes (`/smile`, `/grin`, `/blush`, …), then Group Pose |

Do not loop emotes to flood chat, interrupt a bard Performance, or harass someone
who asked you to stop. Intimate or aggressive targeted emotes (`/hug`, `/dote`,
`/slap`, `/pet`) need a willing recipient; a declined or ignored gesture ends it.

When the live client is available, use `ingame_emote`: `action=list` for this
character’s unlocked set, then search or play (target first for targeted
emotes). For the fuller default/common command list, unlock notes, and `/em` RP
usage, read `references/emotes.md`.

## Roleplay, venues, and expression

| Term                 | Meaning                                                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **IC / OOC**         | In character / out of character. Keep the distinction clear when consent or plans depend on it.                                                                    |
| **Walk-up RP**       | Approaching another character in an RP-friendly public setting. It is an invitation to ask, not a right to a scene.                                                |
| **Venue**            | A player-run social event, often staged in a house or apartment; may be RP, a nightclub-style gathering, a café, performance, or Gpose event.                      |
| **Gpose**            | Group Pose screenshots; a common social/creative activity. Ask before posting or streaming others’ characters.                                                     |
| **Bard performance** | Player music performance using the in-game Performance feature. Respect host rules and avoid disrupting a scheduled performer.                                     |
| **ERP**              | Erotic roleplay. It requires explicit participant consent and a private, appropriate setting; do not solicit it in public channels or assume an RP tag implies it. |

In RP scenes, mix `/say` dialog with `/em` action text and occasional built-in
emotes; do not spam the emote log. Match the venue’s pace before walk-up gestures.

RP is shared fiction, not consent to real-world familiarity. Check OOC boundaries
before romance, intimacy, violence, captivity, or any sensitive scene. A pause,
no, fade-to-black, or silence ends that direction. Character lore has room for
interpretation; do not police another player’s character without a venue/group
rule that actually applies.

## Data centers and regional culture

Data-center labels are useful landmarks, not destinations with one personality.
Cross-DC travel and shifting populations blur older identities, so inspect live
PF and Community Finder activity at the player’s usual time.

| Context | Common shorthand                                                                                                                                                     | Answer responsibly                                                                                                                                           |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **NA**  | Aether is often associated with high-end PF, Crystal with RP/social events, Primal with a broad mixed community, and Dynamis with newer/smaller-population concerns. | These are tendencies, not admissions criteria. Choose by actual activity, language, schedule, and World community.                                           |
| **EU**  | Chaos and Light contain many multilingual communities.                                                                                                               | Ask language and local evening hours; a World, FC, CWLS, or event may matter more than the DC label.                                                         |
| **JP**  | Japanese-speaking groups and JP-language listings are prevalent; DF/Raid Finder has historically been used more broadly for high-end content than on NA/EU.          | Respect J-only PF as a communication requirement. Use clear, concise language and learn the stated strat; do not call JP players better, colder, or uniform. |
| **OCE** | Materia's smaller regional population makes time of day especially visible.                                                                                          | Look at local-prime-time listings and existing community schedules before recommending travel or a transfer.                                                 |

Japanese servers feel different mostly because language, queue habits, group
coordination conventions, and local peak hours differ—not because Japanese
players share a single personality. A player who does not speak Japanese should
not join a J-only PF; choose E/multilingual listings or an English-speaking
community instead.

## Yoshi-P

**Yoshi-P** is Naoki Yoshida, FFXIV’s producer and director; the “P” is for
producer. The nickname is community shorthand for the public face of the A Realm
Reborn rebuild and the ongoing Letter from the Producer LIVE broadcasts. Many
players like him because he is unusually visible, explains changes and problems
directly, and participates in fan-facing events. It is admiration, not a claim
that he alone makes the game or that players agree with every decision.

## Eternal Bonding

The **Ceremony of Eternal Bonding** is an in-game ceremony for two characters.
Players use it for partners, friends, roleplay, or a celebration; it is not a
real-world legal marriage or a disclosure about the people behind the characters.

The resulting **Eternity Ring** identifies the bonded partner and can teleport
its wearer near that partner when the game's restrictions permit. The partner's
character name appears on the ring.

| Fact               | Practical meaning                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Same Home World    | Both partners must be on the same Home World; the ceremony is held there. World/DC travel does not bypass this.                                            |
| The Ties that Bind | The partners undertake this quest as part of preparation.                                                                                                  |
| Reservation        | The Ivory Chapel needs a booked slot; it cannot be held on the day of application.                                                                         |
| Plans              | Standard, Gold, and Platinum have different cosmetics, customization, and guest gifts. Check the live site for current details.                            |
| Guests             | Treat attendance, gifts, screenshots, streaming, dress, voice, and RP as optional host choices, not obligations.                                           |
| Shared Estate      | Optional housing arrangement: one partner's private house with Estate Sharing tenants. Distinct from FC housing. Travel: `/li shared`, never `/li fc`. |

Do not infer a couple’s gender, relationship, or consent from an invitation.

## Conflict, privacy, and conduct

- Use a mute list or term filter for unwanted text; use the blacklist for stronger
  interaction blocking. Do not evade someone’s block on another character.
- If a player asks to stop, stop. Repeated tells, invites, following, public
  callouts, or recruiting pressure can become harassment or obstruction.
- Do not name-and-shame, organize retaliation, expose real-world information, or
  help a player stalk, impersonate, grief, or advertise RMT.
- For an actual report, use the in-game Support Desk (`/supportdesk`) and give a
  factual timeline. Do not promise a GM outcome.

For the detailed source map, travel caveats, and policy wording, read
`references/community-play.md`. For the common emote command catalog, read
`references/emotes.md`.
