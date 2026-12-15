# The Crown of the Immaculate

## Stable identity

- CFC 666, **The Crown of the Immaculate**; territory 846; normal trial; level 79; item level 0; banner image 112360.
- The local CFC row and AutoDuty route identify one encounter, Innocence. Local `BNpcName` candidates are 8297, 8298, and 8353, all named Innocence. The authored watch defensively accepts all three.
- Tracking is `phased-single-boss`. The opening phase tracks target name ID 8297. Local `Action` 16067 is `Shadowreaver`, used as the conservative cast transition for the ascended phase; live verification is still needed because the local sheets do not establish exactly which target identity appears at the transformation.
- No Duty Information objective index is published: normal trials may not expose objective rows.

## Prioritized claims

| Claim                   | Player-visible tell                           | Action                                         | Evidence                   | Confidence |
| ----------------------- | --------------------------------------------- | ---------------------------------------------- | -------------------------- | ---------- |
| Flaming Sword add check | Shielded Venery, four Shames, Authority meter | Kill the currently tethered Shame, then Venery | Console Games Wiki, Thonky | High       |
| Sinsphere with Enthrall | Orb circles plus gaze cast                    | Soak a circle and face away                    | Console Games Wiki, Thonky | High       |
| God Ray sequence        | Expanding center cones                        | Take a gap and move to the next safe gap       | Console Games Wiki, Thonky | High       |
| Light Pillar            | Line-stack marker                             | Stack in line through marked player            | Console Games Wiki, Thonky | High       |
| Beatific Vision         | Untargetable charge-line marker               | Take the far arena edge                        | Console Games Wiki, Thonky | High       |

`Flaming Sword` is the lead because missing tethered add priority can fill the Authority meter and wipe. This remains sparse: raidwides and self-evident ground circles are omitted.

## Cast audit

Local `Action` data confirms these timed casts and IDs: `Enthrall` 16025 (4.0s), `God Ray` 16060 (4.5s), `Light Pillar` 16070 (5.0s), and `Beatific Vision` 16071 (5.0s). Both practitioner sources make each a useful recognition cue, so they receive cast-bar treatment. `Flaming Sword` is intentionally plain: local action data gives it no cast time and the actionable cue is the add/meter state.

## Sources

- Console Games Wiki, [The Crown of the Immaculate](https://ffxiv.consolegameswiki.com/wiki/The_Crown_of_the_Immaculate), oldid 1439258, retrieved 2026-08-09.
- Thonky, [The Crown of the Immaculate — Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-crown-of-the-immaculate), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets.

## Conflicts and checks left

- Source vocabulary differs slightly (`Exalted Wing`/`Exalted Wings`; `Sinsphere`/`Sinspheres`) but agrees on the published reactions.
- Verify a live normal run's exact `BNpcName` transition at transformation, phase timing for the `Shadowreaver` trigger, Duty Information objectives, and all action IDs observed from the live bridge.
- No arena visual: source text establishes patterns but not a sufficiently verified north, entry point, or coordinate frame.
