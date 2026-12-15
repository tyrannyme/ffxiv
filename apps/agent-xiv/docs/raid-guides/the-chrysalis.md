# The Chrysalis

## Stable identity

- CFC 84 — **The Chrysalis**; territory 426; normal eight-player trial; level 50; item level 90; `ContentFinderCondition.Image` 112081.
- Main target: `Nabriales`, `BNpcName` 3287. Intermission target: `aetherial tear`, `BNpcName` 3293. Both names and IDs come from the local `ffxiv-datamining` sheets at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Tracking choice: `phased-single-boss`. One Nabriales fight, but a targetable Tear introduces a distinctly tracked hard-DPS-check phase. No Duty Information objective index was established.

## Prioritized evidence matrix

| Priority | Visible cue                                                                                | Player action                                               | Consequence                                                                       | Evidence                                                         | Confidence |
| -------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------- |
| Lead     | Meteor-room entry; Tear appears where the first meteor hits; giant central meteor descends | Save DPS LB; all DPS burn the Tear                          | Tear surviving is a full-party wipe                                               | Console Games Wiki; GameSkinny; official-forum community reports | High       |
| High     | Repeating small meteor circles                                                             | Tanks soak one each; everyone else stays on Tear            | Missed meteor heavily damages party; non-tank soak can kill                       | Console Games Wiki; GameSkinny; official-forum community reports | High       |
| High     | Red floor/portal pull before meteor room                                                   | Use burst, mitigation, Sprint, and tank regens before entry | Existing durations are extended in the meteor room                                | Console Games Wiki; GameSkinny; official-forum community reports | High       |
| Support  | Nabriales channels centrally; red and black orbs move inward                               | Absorb orbs, alternating colors; kill sprites               | Repeating a color stacks the matching vulnerability; missed orbs empower the boss | Console Games Wiki; GameSkinny                                   | High       |

## Cast audit

Local action-sheet names include `Dark IV`, `End of Days`, `Spark`, `Triple`, and `Quake III`, but the packet found no encounter module or action-to-Nabriales binding. The practitioner sources name several casts but do not sufficiently confirm their in-client cast-bar presentation as a reaction cue. **No `castBar` or `castActionIds` are published**; cards use visible events instead. End of Days is also omitted as conventional line avoidance that does not clear the sparse threshold.

## Conflicts and editorial resolution

- A 2015 forum thread contains conflicting meteor assignments (tanks only versus healers/ranged assisting, and even ignoring meteors with enough damage). Current Console Games Wiki guidance explicitly says one tank should take each meteor and warns non-tanks may die. The guide chooses this conservative, role-clear plan.
- Sources disagree on the exact intermission health threshold (roughly 10%, 15%, or 20%). The guide intentionally omits the threshold and keys off the red-floor pull and Tear target.
- Older sources call the incoming objects comets while newer guidance calls them meteors. The guide uses “meteor” consistently and does not depend on the ability name.

## Sources

1. Square Enix, [Eorzea Database: The Chrysalis](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/2fac3746c16/) — identity corroboration.
2. [FFXIV Console Games Wiki: The Chrysalis](https://ffxiv.consolegameswiki.com/wiki/The_Chrysalis), current revision `oldid=1439250`, retrieved 2026-08-09 — current mechanic and intermission strategy.
3. GabrielKross, [FFXIV: The Chrysalis Trial Fight Guide](https://www.gameskinny.com/tips/ffxiv-the-chrysalis-trial-fight-guide/), 2015-01-23 — independent mechanics and Tear timing.
4. [Square Enix Official Forums: The Chrysalis Help](https://forum.square-enix.com/ffxiv/threads/241181-The-Chrysalis-Help), 2015-06-23 — player-reported failure modes and resource plan.
5. Local [`xivapi/ffxiv-datamining`](https://github.com/xivapi/ffxiv-datamining), revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC, territory, banner, and BNpcName identities.

## Still to check in the game

- Verify in live Duty Information that the trial has no useful objective index.
- Verify the target display casing for `aetherial tear` and whether name-ID tracking detects the intermission reliably.
- Confirm whether `Dark IV`, `End of Days`, `Triple`, and related names are visible cast bars; add `castBar` only after direct confirmation.
- Test the conservative tank-only meteor assignment at current level sync and confirm whether a live group needs a backup-soak rule.
- No arena visual: neither north nor a stable coordinate frame was verified.
