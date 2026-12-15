# Sigmascape V1.0

Research date: 2026-08-09. Scope: normal mode only (O5N), not Sigmascape V1.0 (Savage).

## Stable identity

- Content Finder Condition: `286` (`Sigmascape V1.0`)
- Territory: `748`
- Content type: normal raid; level 70; minimum item level 325; 90-minute limit; banner image `112265`
- Encounter: Phantom Train, `BNpcName` row `7127`
- Tracking: `single-boss`, advancing on target name/ID. No objective index is authored: the packet cannot verify Duty Information rows.

The CFC, territory, banner, boss identity, and Action entries were checked in the local English game sheets at `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Evidence matrix

| Claim                                          | Player-visible tell                                            | Action                                                        | Consequence                                           | Evidence                                                  | Confidence |
| ---------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------- | ---------- |
| Throttle reverses the earlier ghost rule       | Smoke fills the arena after Doom Chimney dies and ghosts spawn | Deliberately touch a ghost, then defeat the Passenger Car add | Remaining outside suffocates the player               | FFXIV Pocket Guide, Console Games Wiki, Square Enix forum | High       |
| Tethered ghosts can be destroyed by spotlights | A ghost tethers to a player while spotlights follow players    | Bring the tethered ghost into a spotlight detonation          | Capture sends the player to a Passenger Car           | FFXIV Pocket Guide, Console Games Wiki, Square Enix forum | High       |
| Ghost March ghosts must be avoided             | Ghost rows cross from both sides of the car                    | Weave through the lanes                                       | Contact sends the player to a Passenger Car           | FFXIV Pocket Guide, Console Games Wiki, SEAGM             | High       |
| Head On is a proximity knockback               | Purple impact/proximity telegraph at the front of the car      | Move to the opposite end                                      | Taking it close increases damage before the knockback | FFXIV Pocket Guide, Square Enix forum, SEAGM              | High       |
| Diabolic Light is dropped proximity damage     | Two pulsing red/orange markers                                 | Use separate back corners, then retreat                       | Nearby players take more damage                       | FFXIV Pocket Guide, Console Games Wiki, Square Enix forum | High       |
| Diabolic Headlamp is a line stack              | Orange line-stack marker on a player                           | Stand between the boss and marked player                      | Failing to share the beam is dangerous                | FFXIV Pocket Guide, Console Games Wiki, Square Enix forum | High       |

## Action and cast audit

The local Action sheet maps the normal encounter’s relevant names to these entries:

- `10403` — Doom Strike
- `10404` — Head On
- `10405` — Diabolic Whistle
- `10406` — Diabolic Headlamp (`Cast100ms` 50)
- `10413` — All in the Mind (`Cast100ms` 25)
- `10425` — Diabolic Wind
- `10426` — Diabolic Light (`Cast100ms` 50)

No card uses `castBar`. Practitioner sources make the marker, ghost, spotlight, smoke, or proximity telegraph—not the cast bar—the immediate reaction cue. The positive cast times identify a cast but do not by themselves establish that its bar is a useful player-facing cue.

## Editorial decisions

- Throttle is the lead because it requires the counterintuitive, fast reversal of the prior ghost rule and failure is fatal.
- Tethered ghosts/spotlights, Ghost March, and Head On are retained as support because they have fast visible tells and can remove a player from the fight or cause major damage.
- Diabolic Light and Diabolic Headlamp remain reference cards: both require distinct positioning, but their visual markers are conventional enough not to displace the ghost mechanics.
- Doom Strike, Diabolic Wind, Acid Rain, Ghost Blocks, static opening spotlights, Putrid Passenger adds, and the Doom Chimney jump are omitted from the primary surface. Their conventional response is either self-evident or is covered by the focused Throttle card.
- No arena visual is published. Sources agree on front/back positioning but do not establish north, player entry, or a stable unrotated coordinate frame.
- No phase model is used. The add/roof/Throttle sequence changes mechanics briefly but retains the same boss encounter surface; a targetable phase actor has not been verified.

## Sources

- [Sigmascape V1.0 — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V1.0)
- [Omega: Sigmascape V1.0 (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/sb/o5)
- [Dancing Mad — Some Quick Tips For Sigmascape Normal — Square Enix forum](https://forum.square-enix.com/ffxiv/threads/357801)
- [FFXIV: Sigmascape V1.0 Normal Text Guide — SEAGM](https://news.seagm.com/ffxiv-sigmascape-v1-0-normal-text-guide/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm that hard-targeting Phantom Train advances the guide once with `BNpcName` `7127`.
- Confirm the absence or ordering of Duty Information objectives before adding an objective index.
- Confirm the exact current English labels and whether Diabolic Headlamp or Diabolic Light's cast bar is sufficiently prominent to deserve cast-bar treatment.
- Confirm that the Throttle ghost window and the Passenger Car return behavior match the stated action on a live normal-mode run.
