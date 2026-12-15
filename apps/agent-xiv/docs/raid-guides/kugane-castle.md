# Kugane Castle

Status: generated and unreviewed, 2026-08-09. Scope is exactly the Stormblood normal dungeon
**Kugane Castle**, CFC `262`.

## Stable identity and tracking

The local duty packet establishes CFC `262`, territory `662`, dungeon/normal, level `70`, minimum
item level `280`, and banner `112232`. AutoDuty's current route lists the three boss surfaces in
order: Zuiko-maru, Dojun-maru, then Yojimbo. Exact local English `BNpcName` rows are Zuiko-maru
`6085`, Dojun-maru `6087`, and Yojimbo `6089`; two additional Yojimbo candidates (`7570`, `9066`)
are accepted defensively.

The guide uses target-only `sequence` tracking. The current Console Games Wiki lists six Duty
Information objectives, but their zero-based live row mapping has not been verified, so it publishes
no `objectiveIndex` values. There is no CFC-specific BossMod module or parsed action binding in the
packet; no action or cast trigger is guessed.

## Prioritized evidence matrix

| Encounter  | Visible tell and response                                                                     | Consequence                                                                                 | Evidence                                   | Decision      |
| ---------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------- |
| Zuiko-maru | A Harakiri Kosho tether chases a player; kite it to one side and kill it away from the party. | Reaching its target stuns them; its death leaves a large ground AoE.                        | Pocket Guide, Console Games Wiki           | High; lead    |
| Zuiko-maru | Orange share marker; stack.                                                                   | The marked hit must be shared.                                                              | Pocket Guide, Console Games Wiki, Gameranx | High; support |
| Dojun-maru | Inner Joi Onmitsu clones appear; kill them.                                                   | Surviving clones explode for heavy party-wide damage.                                       | Pocket Guide, Console Games Wiki, Gameranx | High; lead    |
| Dojun-maru | Exterior clones make end-to-end tatami lanes; leave the lanes.                                | The columns launch players.                                                                 | Pocket Guide, Console Games Wiki           | High; support |
| Dojun-maru | A lightning circle marks a player; spread it.                                                 | Overlaps hit other players.                                                                 | Pocket Guide, Console Games Wiki, Gameranx | High; support |
| Yojimbo    | Payday gold appears and Daigoro lunges for it; interact with gold first.                      | Daigoro fills the gauge, increasing following Zanmato damage; his path knocks players back. | Pocket Guide, Console Games Wiki, Gameranx | High; lead    |
| Yojimbo    | Butterflies land center, then edge; leave center and return.                                  | The two circle-AoE sets cover alternating space.                                            | Pocket Guide, Console Games Wiki, Gameranx | High; support |
| Yojimbo    | Dragon's Heads appear; kill them while avoiding their player-targeted columns.                | Their long columns constrain movement, including during Payday.                             | Pocket Guide, Console Games Wiki           | High; support |

## Cast audit and geometry

No `castBar`, `castActionIds`, or cast-based tracking is published. The local Action sheet contains
similarly named actions, but the CFC packet cannot bind them to this duty's actors; timed action data
alone is not enough to assert a player-visible cast cue. Every card instead keys from an evidenced
visible add, marker, ground pattern, or duty interaction.

No arena visual is authored. The published movements are relative to immediately visible center,
edge, lane, or Daigoro path; a compass frame, entry direction, and full geometry have not received a
video or live-client verification pass.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 262 --format md`; datamining
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [FFXIV Pocket Guide: Kugane Castle](https://ffxiv.guide/sb/kugane-castle) — detailed player-facing
  tells and responses for all three fights.
- [Console Games Wiki: Kugane Castle](https://ffxiv.consolegameswiki.com/wiki/Kugane_Castle) —
  current objectives plus independent mechanics confirmation.
- [Gameranx Stormblood dungeon boss guide](https://gameranx.com/features/id/111109/article/final-fantasy-xiv-stormblood-dungeon-boss-guide/)
  — independent confirmation of the core stack, clone, spread, Payday, and Yojimbo responses.
- Local [BNpcName sheet](https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv)
  — exact English target identities.

## Still to check in the game

- Confirm each target watch advances exactly once in territory `662`, including which Yojimbo
  `BNpcName` row the current client emits; map objective indices only after that pass.
- Verify the exact live timing of the Harakiri Kosho tether/death AoE, Dojun clone pattern, Payday
  gold priority, and Dragon's Head overlap at current item-level sync.
- Confirm whether the guide's evidence-derived visible cues correspond to named cast bars before
  adding any `castBar` fields or action IDs.
- No live-game or UI visual pass was available while authoring.
