# Eden's Promise: Litany

## Stable identity

- CFC 747 — **Eden's Promise: Litany**; normal raid, level 80, minimum item level 485.
- Territory: 943. The same CFC row has banner image 112409.
- Encounter: Shadowkeeper, `BNpcName` 9769. This is a direct sheet row, not an OID or BNpcBase ID.
- Tracking: `single-boss`; no Duty Information objective index has been verified.
- Scope: normal mode only. CFC 748 is the separate Savage duty and is excluded.

Authoring packet: `pnpm guides:packet -- --cfc 747 --format md`, generated 2026-08-09 from
`ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Published reaction cards

| Priority | Tell                                                         | Action                                                                             | Evidence                                          | Confidence |
| -------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------- | ---------- |
| Lead     | Forward/Backward Shadow Implosion and the shadow-tail marker | Read the shadow's facing; dodge its named front/back half.                         | Console Games Wiki, HungryChad, Raven's Reminders | High       |
| Support  | One of three clones is tethered before it jumps              | Remember it; after the shuffle, stand behind that clone.                           | Console Games Wiki, HungryChad, Raven's Reminders | High       |
| Support  | Shadowkeeper stands upright to draw the sword                | Run out; this uncast transition has a point-blank AoE.                             | Console Games Wiki, HungryChad, Raven's Reminders | High       |
| Support  | Left/Right Giga Slash cast                                   | Take Shadowkeeper's opposite side; shadow versions use the tail marker for facing. | Console Games Wiki, HungryChad                    | High       |

The cast naming and IDs included in the guide are from the English Action sheet: Forward Shadow
Implosion 22196/22197, Backward Shadow Implosion 22200/22201, Left Giga Slash 22193, and Right Giga
Slash 22190. A player guide explicitly describes waiting for the shadow near the end of the Shadow
Implosion cast; Console Games Wiki explicitly identifies Giga Slash as a cast-bar reaction. Cast-bar
treatment is therefore limited to those two cards. Spawn Shadow's useful cue is its tether, and the
sword transition has explicitly no cast bar, so neither receives `castBar` metadata.

## Conflicts and omissions

- Tankbuster handling conflicts: Console Games Wiki says Umbra Smash's normal-mode vulnerability
  stacks do not require a swap, while HungryChad describes an off-tank provoke before Shadow's Edge.
  No tankbuster card is published until a test in the game resolves the intended instruction.
- Fade to Shadow, Voidgate, Distant Scream, and Shadowy Eruption are corroborated as mechanics but
  omitted for a sparse guide; their safest geometry/assignment wording was not needed for the
  reaction-first surface.
- No arena visual: north, entry/boss-facing convention, and the orientation of combined shadow
  patterns have not been verified against a current video or live run.

## Sources

1. [Console Games Wiki — Eden's Promise: Litany](https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Litany), retrieved 2026-08-09. Normal-mode phase list, shadow-tail facing read, tethered clone, sword transition, and Giga Slash cast guidance.
2. [Raven's Reminders — Eden's Promise: Litany (E10)](https://ravensreminders.com/tldrguide/edens-promise-litany-e10/), retrieved 2026-08-09. Independent terse normal-raid summary for shadows, clone tether, and stand-up transition.
3. [HungryChad — Eden's Promise: Litany (Normal) E10 Guide](https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-litany-e10-guide.html), retrieved 2026-08-09. Independent normal-mode sequence and cast-facing descriptions.
4. Local `ffxiv-datamining` sheets — `ContentFinderCondition.csv`, `BNpcName.csv`, and `Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, accessed 2026-08-09. Stable duty, target, and action identity.

## Still to check in the game

- Confirm the target watcher observes `BNpcName` 9769 in the normal duty and advances exactly once.
- Confirm no Duty Information objective index should be mapped.
- Confirm both listed Shadow Implosion and Giga Slash cast names are visible in the client as the useful reaction cue.
- Validate post-transition tankbuster assignment in normal mode before adding tank advice.
