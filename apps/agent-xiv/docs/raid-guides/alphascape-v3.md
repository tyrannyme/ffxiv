# Alphascape V3.0

Research date: 2026-08-09. Scope: normal mode only (O11N); this is not Alphascape V3.0 (Savage).

## Stable identity

- Content Finder Condition: `589` (`Alphascape V3.0`)
- Territory: `800`; normal raid; level 70; minimum item level 355; banner image `112314`
- Encounter: Omega. The English `BNpcName` sheet has several rows named Omega (`7635`, `7636`,
  `7666`, and `7695`), but the authoring packet cannot map one uniquely to CFC 589. Tracking
  therefore uses the verified name fallback only.
- Tracking: `single-boss`. Omega is the encounter surface; Level Checker is a temporary add, not a separately numbered raid encounter. No Duty Information objective index is asserted.

The CFC, territory, actor-name candidates, and action identities were checked against the English sheets at `xivapi/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. The generated packet found no AutoDuty route or BossMod CFC module for 589.

## Evidence matrix

| Claim                                                                       | Player-visible tell                                         | Action                                                      | Consequence                                                           | Evidence                                    | Confidence |
| --------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------- | ---------- |
| Delta Attack requires the duty action on Conductive Focus to build a shield | Omega begins charging Delta Attack; Focus appears in center | Target Focus and repeatedly use Omega Jammer                | An incomplete meter causes a raid wipe                                | Console Games Wiki, Gamer Escape, Cavendish | High       |
| Wave Cannon hits the named side of Omega and repeats after a turn           | Starboard or Larboard Wave Cannon cast; Omega rotates       | Move off the named side, then re-evaluate its new facing    | High damage and Vulnerability Up                                      | Console Games Wiki, Cavendish, Action sheet | High       |
| Small Rocket Punch wall requires a Jammer-made gap                          | Rocket Punches spawn along an edge                          | Jam one small fist; pass through the opening                | Wall hit deals heavy damage, knockback, and Vulnerability Up          | Console Games Wiki, Cavendish               | High       |
| Level Checker's circles clear Looper and must be occupied                   | Yellow circles during Executable                            | Soak the first set; on the second go out, then in and share | Looper becomes Memory Loss; missed circles damage and weaken the raid | Console Games Wiki, Gamer Escape            | High       |
| Tethered Mustard Bomb must leave the party                                  | Tether appears after the upgraded tankbuster                | Off-tank intercepts and separates it                        | Large hit and paralysis on nearby players                             | Console Games Wiki                          | High       |

## Cast audit

- `12898` — Starboard Wave Cannon — 5.0-second cast. Published with cast-bar treatment: its exact name and side-relative response are the reaction cue.
- `12900` — Larboard Wave Cannon — 5.0-second cast. Published as the alternate exact name on the same card.
- `12912` — Peripheral Synthesis — 0 cast time. The card is keyed to the visible Rocket Punch wall, not a cast bar.
- `12907` — Electric Slide — 5.0-second cast, but omitted: its stack marker is conventional and lower priority than the selected unique mechanics.
- `12909` — Mustard Bomb — 5.0-second cast. The published tether card is keyed to the post-cast tether, not the ordinary cast, because the tether requires the distinct response.
- `12891` / `12923` — Delta Attack — 0 cast time. The card is keyed to the charge and Conductive Focus spawn.
- Executable is described as a cast by practitioner sources, but the local sheet has multiple
  identically named records without enough duty linkage for a safe action ID. It is intentionally
  plain text pending a test in the game.

## Editorial decisions

- Delta Attack is the lead: it is an immediate, raid-wide fail condition using a duty action that can be missed by players who only target the boss.
- Wave Cannon, the Rocket Punch wall, and Program Loop are support because their response applies broadly and their combination of side/facing, duty action, or movement sequence is less obvious than their visuals suggest.
- The tethered Mustard Bomb card is reference-only because the actionable response is tank-specific.
- Ballistic Impact, Flame Thrower, Electric Slide, Atomic Ray, and large enhanced fists are omitted. Their markers/telegraphs are conventional or their advice is already represented by the selected high-consequence cards.
- No arena visual is published: sources describe relative hazards but do not establish north, entry, or a reliable coordinate frame.

## Sources

- [Alphascape V3.0 — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/Alphascape_V3.0)
- [Alphascape V3.0 — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Alphascape_V3.0)
- [Omega – Normal — Cavendish Quests](https://cavendishquests.wordpress.com/instances/raids/omega-normal/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm which Omega `BNpcName` row is emitted in CFC 589, then replace the name-only watch with that ID.
- Confirm that targeting Omega advances Raid Mode once and that the temporary Level Checker does not cause a false encounter transition.
- Confirm the exact English duty-action wording, Focus target name, and the visible charge timing for Delta Attack.
- Confirm the two Executable patterns and whether each exact cast name/action ID is safely linkable to this duty.
- Confirm the absence or ordering of Duty Information objectives and completion through the bridge duty-complete event.
