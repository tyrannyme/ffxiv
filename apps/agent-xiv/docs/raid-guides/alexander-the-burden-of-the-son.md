# Alexander - The Burden of the Son

Researched 2026-08-09 for **Alexander - The Burden of the Son** / A8N only.
This guide deliberately excludes Alexander - The Burden of the Son (Savage).

## Stable identity and tracking

- CFC 139: **Alexander - The Burden of the Son**; normal raid; level 60;
  minimum item level 200; territory 523; banner image 112131.
- Local `BNpcName` rows provide the target tracking identities: Onslaughter 4707,
  Brawler 4703, Vortexer 4706, Blaster 4699, Swindler 4705, and Brute Justice 4708. The target-name fallbacks accompany those IDs defensively.
- `sequence` tracking reflects the four successive encounter surfaces. No Duty
  Information objective index is claimed: the packet cannot establish one.

## Prioritized reaction cards

| Priority  | Visible tell                                     | Action                                       | Consequence                                                    | Evidence / confidence                    |
| --------- | ------------------------------------------------ | -------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------- |
| Lead      | Four Steam Regulators appear                     | Kill all four before their explosion.        | A surviving regulator wipes the party.                         | Gamer Escape; Lodestone guide — high.    |
| Lead      | High or Low debuff appears                       | Use the opposite-height floor.               | Matching height causes heavy damage.                           | Gamer Escape; Raven's Reminders — high.  |
| Lead      | Brute Justice begins Apocalyptic Ray             | Get behind him.                              | The frontal cone rapidly damages and applies Vulnerability Up. | Gamer Escape; Raven's; Lodestone — high. |
| Support   | Brawler and Vortexer engage                      | Give each guardian a separate tank and side. | Overlapping attacks create avoidable party damage.             | Raven's; Lodestone — high.               |
| Support   | Double Blaster targets Brawler's tank            | Stack with that tank to share it.            | Treating the shared hit as solo damage is dangerous.           | Raven's; Lodestone — medium.             |
| Support   | Double Rocket Punch targets Brute Justice's tank | Both tanks stack in front.                   | It is shared tank damage.                                      | Gamer Escape; Lodestone — high.          |
| Support   | Brute Justice chooses the farthest player        | Bait Super Jump away from the party.         | The landing is a heavy area attack.                            | Gamer Escape; Raven's; Lodestone — high. |
| Reference | Brute Justice jumps toward center                | Move away for J Kick.                        | Proximity damage on landing.                                   | Gamer Escape; Raven's — high.            |

The guide omits routine raidwides, ordinary tankbusters, exact kill order, and
the split-after-J-Kick rehash. They either have less immediate death/wipe value
than the cards above or lack a precise enough current normal-mode source.

## Cast audit and geometry gate

- Only **Apocalyptic Ray** receives `castBar` treatment. Gamer Escape explicitly
  describes Brute Justice beginning its cast before the frontal cone; Raven's
  key identifies italicized ability names as casts. Local `Action.csv` has a
  two-second row named Apocalyptic Ray in the adjacent A8 action block, but the
  CFC packet cannot safely attribute that row to this normal encounter, so no
  action ID is published.
- Double Rocket Punch, Long Needle, Super Jump, J Kick, Megabeam, and the other
  named abilities have no `castBar` or action IDs in this guide. A global
  Action row or a guide's ability label alone is not enough to present a cast.
- No arena visual: local route data does not establish north, player entry,
  coordinate frame, or the orientations needed for the beam, jump, and height
  mechanics.

## Conflicts and checks left

- Sources agree that Double Rocket Punch is shared tank damage, but differ in
  shorthand about whether the rest of the party should group immediately after
  it. The published instruction is limited to the two tanks.
- Verify the individual pair's live target timing and that these BNpcName rows
  are emitted by the bridge, then confirm each sequence transition advances once.
- Verify the regulator explosion, height-floor colors, and Super Jump's farthest
  target rule in a minimum-item-level synced normal run.
- Verify Apocalyptic Ray's live cast bar and its normal-mode action ID before
  adding `castActionIds`; also verify whether any omitted named ability is a
  better reaction cue.
- Verify Duty Information rows, phase re-entry after J Kick, and arena
  orientation before adding objective indexes, phases, or a visual.

## Sources

1. Authoring packet: `pnpm guides:packet -- --cfc 139 --format md` (generated 2026-08-09);
   ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; AutoDuty revision
   `b0547001a582587ded977d08cb4c54fce7d42df7`; BossMod revision
   `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
2. [Alexander - The Burden of the Son — Gamer Escape](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Burden_of_the_Son)
   — normal-mode encounter and mechanic descriptions; retrieved 2026-08-09.
3. [Alexander – The Burden of the Son (A8) — Raven's Reminders](https://ravensreminders.com/tldrguide/alexander-the-burden-of-the-son/)
   — independent normal-mode concise mechanic summary; retrieved 2026-08-09.
4. [Alexander Midas Floor 4 - The Burden of the Son — Sad Senpai](https://na.finalfantasyxiv.com/lodestone/character/11790367/blog/2802800)
   — independent player guide; retrieved 2026-08-09.
5. Local sheets: `.repos/ffxiv-datamining/csv/en/ContentFinderCondition.csv`,
   `BNpcName.csv`, and `Action.csv`, revision
   `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
