# Shisui of the Violet Tides

## Stable identity

- Content Finder Condition: **235** — _Shisui of the Violet Tides_; dungeon, normal, level 63, minimum item level 245; territory **1367**; banner image 112227.
- Tracking mode: `sequence`. Objective indexes are deliberately omitted: the authoring packet cannot
  establish them. Each boss uses the verified BNpcName target trigger instead.
- Boss identities: Amikiri **6237**; Ruby Princess **6241**; Shisui Yohi **6243**.
- Local route order confirms Amikiri → Ruby Princess → Shisui Yohi. No BossMod CFC module matched group 235.

## Prioritized claims

| Priority | Claim / player-visible cue                                                                    | Player action                                            | Evidence                                                | Confidence |
| -------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------- | ---------- |
| 1        | Amikiri immobilizes a player and casts **Shuck**; an Amikiri leg becomes targetable.          | Break the leg before the cast finishes.                  | Console Games Wiki; SEAGM; local Action row 8053.       | High       |
| 2        | Ruby Princess moves to center and casts **Seduce**, followed by Coriolis Kick.                | Use a personal outer box for Old before Seduce resolves. | Console Games Wiki; SEAGM; local Action rows 8058/8059. | High       |
| 3        | **Thick Fog** hides Yohi and creates three Churns; moving ripples show her resurfacing route. | Kill Churns and stand clear of the ripple mass.          | Console Games Wiki; SEAGM; local Action row 8064.       | High       |
| 4        | Yohi casts **Mad Stare**.                                                                     | Turn away before the cast completes.                     | Console Games Wiki; SEAGM; local Action row 8066.       | High       |

The guide excludes routine tankbusters, ordinary ground AoEs, and an arena diagram. Their advice is either self-explanatory or lacks orientation evidence. It also excludes the shark add card: the sources agree to kill the adds before _Bite and Run_, but the higher-consequence reaction cards already cover the sparse guide.

## Cast audit

| Published cast bar     | Local Action ID | Why it is a reaction cue                                                                     | Evidence                |
| ---------------------- | --------------: | -------------------------------------------------------------------------------------------- | ----------------------- |
| Shuck                  |            8053 | The cast is the deadline to break the exposed leg and free the immobilized player.           | Wiki; SEAGM; Action.csv |
| Seduce → Coriolis Kick |     8058 → 8059 | Seduce is the deadline to enter an unused box; its named follow-up explains the consequence. | Wiki; SEAGM; Action.csv |
| Thick Fog              |            8064 | Announces Churn priority and Yohi's concealed, moving resurfacing hazard.                    | Wiki; SEAGM; Action.csv |
| Mad Stare              |            8066 | A standard cast-timed gaze reaction.                                                         | Wiki; SEAGM; Action.csv |

`Cast100ms` in local game data confirms a timed action row, not cast-bar presentation by itself. The practitioner sources explicitly describe these casts as the player cues, so each published cast bar is corroborated rather than inferred from an ID.

## Current-version and conflict notes

- The current Console Games Wiki records the 7.5 Duty Support changes: tankbuster telegraphs were added; Mucal Glob no longer creates a puddle; Kamikiri no longer creates puddles when it survives; Abyssal Volcano now uses standard chasing markers; and Mad Stare occurs earlier. The guide avoids obsolete puddle advice and does not elevate tankbusters.
- The older SEAGM guide calls the first-boss targeted puddle mechanic **Digest**, while the current guide calls it **Mucal Glob**. Neither is published because it is not a high-consequence unique reaction after the current revision.
- No arena visual is published: north, entry orientation, and reliable normalized geometry were not independently verified.

## Sources

1. [Shisui of the Violet Tides — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/Shisui_of_the_Violet_Tides), retrieved 2026-08-09. Current encounter text and 7.5 change notes.
2. [Shisui of the Violet Tides Dungeon Guide — FFXIV Stormblood](https://news.seagm.com/shisui-violet-tides-dungeon-guide-ffxiv-stormblood/), Yong Chi Winn, 2017-06-20, retrieved 2026-08-09. Independent mechanic and cast-sequence descriptions.
3. Local `.repos/ffxiv-datamining/csv/en/Action.csv` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: action rows 8053, 8058, 8059, 8064, 8066; local `BNpcName.csv`: rows 6237, 6241, 6243; `ContentFinderCondition.csv`: row 235.
4. Local `.repos/AutoDuty/AutoDuty/Paths/(1367) Shisui of the Violet Tides.json` at `b0547001a582587ded977d08cb4c54fce7d42df7`: route/encounter order only.

## Still to check in the game

- Verify the three target triggers and tracking transitions in a live duty; objective indexes remain intentionally unknown.
- Confirm cast-bar visibility and exact timing in the current client, especially the post-7.5 ordering of Mad Stare.
- Confirm whether add-target behavior is sufficiently consistent to add a future _Bite and Run_ support card.
- If a visual is desired later, capture an oriented arena reference and verify the ripple route before authoring geometry.
