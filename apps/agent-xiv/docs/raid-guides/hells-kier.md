# Hells' Kier

Retrieved 2026-08-09. Scope is exactly CFC 596, the level 70 Normal trial; it excludes CFC 597,
Hells' Kier (Extreme), and Hells' Kier (Unreal).

## Identity and tracking

- Local CFC data verifies `596`, territory `810`, trial/normal, level `70`, item level `355`, and
  banner image `112321`.
- `BNpcName` row `7702` is `Suzaku`; target tracking uses that verified row and defensive name.
- Tracking is `single-boss`. The authoring packet has no Duty Information objective index or
  dependable phase cast signal. The add and dance sequences remain inside Suzaku's one encounter
  surface; duty completion closes the trial.

## Prioritized evidence matrix

| Priority | Tell                                                | Reaction                                                 | Consequence                                                                                  | Evidence                                                      | Confidence |
| -------- | --------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------- |
| Lead     | Phoenix Down plumes appear; phoenixes revive        | Kill every Scarlet Lady immediately; use AoE if stacked  | `Ashes to Ashes` is a likely wipe; fire effects can revive or strengthen more corpses        | ConsoleGamesWiki; Final Fantasy Insider; Action 12836         | High       |
| Support  | Floor circle, arrow, and incoming orb               | Face the arrow before the orb arrives                    | A miss fills Scarlet Melody; the subsequent Scarlet Fever scales with it and can wipe        | ConsoleGamesWiki; Final Fantasy Insider; Actions 12834, 12844 | High       |
| Support  | Phoenix flies toward a rune on the changed platform | Wait beside that tile, then step into it after it erupts | The matching tile deals heavy damage and debuffs; the central hole and outer edge are lethal | ConsoleGamesWiki; Final Fantasy Insider                       | High       |

## Cast and geometry audit

- The local Action sheet confirms `Phoenix Down` action `12836`, `Eternal Flame` `12834`, and
  `Scarlet Fever` `12844`; these IDs are used only to identify the associated cards. The action
  sheet alone does not prove a player-visible cast-bar cue, so **no `castBar` is published**.
- `Cremate`, `Phantom Flurry`, `Ruthless Refrain`, `Well of Flame`, `Incandescent Interlude`, and
  `Rekindle` are omitted: their Normal-mode solutions are conventional or lower priority than the
  add, dance, and transformed-floor failure points in this sparse guide.
- No arena visual: sources establish changing tiles, a center hole, and a fatal edge, but do not
  establish a north/boss-facing coordinate frame suitable for a normalized diagram.

## Source conflict and boundaries

- ConsoleGamesWiki's Normal strategy says to group the revived birds in the middle for AoE; Final
  Fantasy Insider describes assigned positions while discussing a mixed Normal/Extreme guide. The
  guide preserves only the shared, mode-safe requirement: kill every revived Lady immediately, with
  AoE only when they are already together.
- The same mixed-mode source gives a longer dance sequence than the Normal-specific source. The
  guide therefore publishes the common per-orb facing rule, not an exact wave count or rotation.

## Still to check in the game

- Confirm a live target event reports BNpcName `7702` and enters the guide once across all
  transformations.
- Confirm Phoenix Down, Eternal Flame, and Scarlet Fever have player-visible cast bars before
  adding any `castBar` metadata.

## Sources

- [ConsoleGamesWiki: Hells' Kier](https://ffxiv.consolegameswiki.com/wiki/Hells%27_Kier)
- [Final Fantasy Insider: Suzaku FFXIV Guide](https://finalfaninsider.com/game-guides/suzaku-ffxiv-guide/)
- [FFXIV datamining](https://github.com/xivapi/ffxiv-datamining), local revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`
- Authoring packet: `pnpm guides:packet -- --cfc 596 --format md`
