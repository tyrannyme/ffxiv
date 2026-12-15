# The Howling Eye

Retrieved 2026-08-09. This note is scoped exactly to CFC 58, the level 44 normal story trial;
it excludes The Howling Eye (Hard), Extreme, Unreal, and The Weapon's Refrain.

## Identity and tracking

- Authoring packet: CFC 58 is **The Howling Eye**, territory 1047, trial/normal, level 44, with
  banner image 112019. No minimum item level was present in the packet.
- Local `ContentFinderCondition` data independently names CFC 58 `the Howling Eye`; its normal
  row is distinct from CFC 61 (Hard) and CFC 65 (Extreme).
- Garuda's verified `BNpcName` identity is 1644. BossMod's `T03GarudaN` module maps CFC 58 to
  that name ID; 7893 and 9287 were packet candidates but are not used as tracking identities.
- Track as `single-boss`: the AutoDuty route has only Garuda; no Duty Information objective index
  was verified. Duty completion closes the run.

## Evidence matrix

| Priority | Tell                                               | Reaction                          | Consequence                                                                          | Evidence                                             | Confidence |
| -------- | -------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------- | ---------- |
| Lead     | Razor Plumes appear and head for the rocks         | Kill them before they reach cover | They destroy the monolith cover required for the encounter's large attacks           | Thonky, Final Fantasy Insider, BossMod add priority  | High       |
| Support  | Garuda vanishes and reappears at an arena side     | Hide behind a remaining rock      | Mistral Song hits line of sight; after the rocks are gone, use her side/back instead | Thonky, BossMod AIDs 667/660                         | High       |
| Support  | The `Slipstream` cast begins toward Garuda's front | Sidestep or interrupt it          | The frontal hit stuns its targets                                                    | Thonky, Final Fantasy Insider, BossMod AID 659       | High       |
| Support  | Purple wind surrounds the arena after Aerial Blast | Stay in the center safe area      | The outer storm damages players and the monoliths are gone                           | Thonky, Final Fantasy Insider, BossMod AID 664 donut | High       |

## Cast audit

- **Slipstream** is the sole published `castBar`. Thonky explicitly identifies it as an
  interruptible cast and describes its frontal line; BossMod confirms the exact English action name,
  AID 659, and a 2.5-second cast. It is therefore a useful visible reaction cue.
- **Mistral Song** has AIDs 667 and 660 with four-second casts in local data, but its useful player
  cue is Garuda's vanish/reappearance and cover state. No cast bar is published.
- **Eye of the Storm** has a three-second helper cast (AID 664), but the actionable cue is the
  purple arena edge after Aerial Blast, not the helper's cast. No cast bar is published.
- Friction, Downburst, Wicked Wheel, and Featherlance are uncast in local data; they are omitted
  from the guide because preserving cover, Mistral Song, Slipstream, and the post-blast arena
  are the higher-value reactions.

## Editorial decisions and checks left

- The guide leads with Razor Plumes because they directly protect the limited cover needed by the
  party and their target priority is clear. It intentionally does not prescribe a cardinal position
  for Garuda or the party.
- No arena visual is authored. The circular arena and BossMod geometry are known, but a reviewed
  player-entry/north frame and safe-area orientation were not established.
- Current sources agree that cover protects against early Mistral Song and the post-Aerial Blast
  purple edge is unsafe. A lower-quality source ambiguously labels a teleport sequence as Aerial
  Blast; no teleport-specific advice from it is used.
- A live test should confirm the exact transition timing of Aerial Blast/Eye of the Storm, the
  boss-facing visual used by the client for Slipstream, and whether an interrupt is consistently
  available under current level-sync conditions.

## Sources

- [Thonky: The Howling Eye — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-howling-eye)
- [Final Fantasy Insider: Garuda FFXIV Guide](https://finalfaninsider.com/game-guides/garuda-ffxiv-guide/)
- [BossMod T03GarudaN](https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T03GarudaN/T03GarudaN.cs)
- Local FFXIV data snapshot `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`,
  `BNpcName`, and `Action` sheets.
