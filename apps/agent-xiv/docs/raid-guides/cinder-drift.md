# Cinder Drift

## Stable identity

- CFC 717, **Cinder Drift**; territory 897; normal trial; level 80; minimum item level 455; banner image 112379.
- Local `BNpcName` row 9250 is `the Ruby Weapon`. It is the guide's verified acquisition target and phase-one identity.
- Tracking is `phased-single-boss`. No Duty Information `objectiveIndex` is published. The phase-two transition uses the local `Negative Personae` action 19133 rather than an unverified Nael target identity.
- The local AutoDuty route contains one boss stop, but establishes neither mechanics nor live tracking behavior. No matching CFC module was found in the local BossMod revision.

## Prioritized claims

| Claim                        | Player-visible tell                                 | Action                                                     | Evidence                                | Confidence |
| ---------------------------- | --------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------- | ---------- |
| Liquefaction / Undermine     | Flexiclaw cracks survive Ravensclaw; next cast name | Stand on cracks for Liquefaction; leave them for Undermine | Console Games Wiki, Gamepur, Prima      | High       |
| Ravensflight                 | Edge position plus ordered directional arrows       | Follow the safe space outside each charge path             | Console Games Wiki, Gamepur, Twinfinite | High       |
| Ruby Dynamics → Homing Laser | Huge donut, then personal circles                   | Enter hitbox, then spread                                  | Console Games Wiki, Gamepur, Twinfinite | High       |
| Negative Personae            | Two Raven's Images while Nael is untargetable       | Tanks separate adds; party spreads Meteor Stream           | Console Games Wiki, Twinfinite          | High       |
| Magitek Comet → Meteor       | Four proximity impacts and descending meteor        | Take impacts near center, then shelter behind a comet      | Console Games Wiki, Gamepur, Twinfinite | High       |
| Mark II Magitek Comet        | Four arrowed circles come to rest                   | Catch every comet and destroy caught ones                  | Console Games Wiki, Twinfinite          | High       |

The conditional Flexiclaw follow-up is the lead: choosing the wrong ground state is lethal and the next cast provides a fast, recognizable correction. Self-evident raidwides, ordinary line AoEs, and enrage pressure are deliberately omitted.

## Cast audit

- The one published cast-bar card uses local timed actions plus practitioner evidence that the cast name resolves the ground-state decision: `Liquefaction` 19094 (0.7s) / `Undermine` 19095 (1.3s).
- `Ravensflight`, `Negative Personae`, `Magitek Comet`, `Ruby Dynamics`, and `Mark II Magitek Comet` are intentionally plain. Their useful cues are arrows, targetable adds, or ground markers; current sources do not sufficiently establish that their exact cast bars improve the reaction.
- Local `Cast100ms` supports a timed action only; it does not establish a publishable cast bar. Confirm the client presentation of even the Liquefaction/Undermine pair in a live run.

## Sources

- Console Games Wiki, [Cinder Drift](https://ffxiv.consolegameswiki.com/wiki/Cinder_Drift), retrieved 2026-08-09.
- Gamepur, [How to defeat Ruby Weapon in Cinder Drift Normal](https://www.gamepur.com/guides/how-to-defeat-ruby-weapon-in-cinder-drift-normal-in-final-fantasy-xiv), Jen Diaz, 2020-02-28, retrieved 2026-08-09.
- Twinfinite, [FFXIV: Ruby Weapon Cinder Drift Trial Guide](https://twinfinite.net/guides/ffxiv-ruby-weapon-cinder-drift-trial-guide/), Zhiqing Wan, 2020-02-21, retrieved 2026-08-09.
- Prima Games, [The Cinder Drift/Ruby Weapon Guide](https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-cinder-drift-guide-ruby-weapon), Tim McDonald, 2020-02-24, retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets; local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7`.

## Conflicts and checks left

- The normal guides agree on the conditional crack rule and phase-two comet interactions. Gamepur calls `Liquefaction` “Liquification”; the authoritative local Action display name is `Liquefaction` and is used in the guide.
- Verify in a live normal run: the phase-two `Negative Personae` transition reaches exactly once; the exact client-visible cast bars for all published cards; the Ruby Weapon target identity; no Duty Information objective rows; and completion behavior after the phase-two checkpoint.
- No arena visual: source descriptions establish relative safe areas but not a verified north, player entry, or coordinate frame.
