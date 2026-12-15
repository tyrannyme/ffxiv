# Cinder Drift (Extreme)

**Scope:** CFC 718 only: the synced, level 80 Extreme trial. This generated guide is unreviewed and deliberately excludes normal CFC 717 and unsynced-farm advice.

## Stable identity and tracking

- `ContentFinderCondition` 718 is **Cinder Drift (Extreme)**: territory 912; trial/extreme; level 80; minimum iLvl 470; banner image 112380. Local game-data revision: `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- The local `BNpcName` row for **the Ruby Weapon** is 9250. This is a sheet-row identity, not an OID or BNpcBase ID.
- Tracking is `single-boss`, entering on target name/ID `the Ruby Weapon` / 9250. The authoring
  packet contains no verified phase signal or Duty Information objective index, so this guide does
  not invent one.

## Synced-Extreme priorities

| Card                         | Player-facing tell → action                                                                                       | Evidence                                                                                                                                                                        | Confidence |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Ravensclaw + Ruby Sphere     | Glowing cracks, then every player gets circles → take a safe lane and place all three mines without overlap.      | Console Games Wiki details the crack blasts, three mine drops, and the distinct Liquefaction/Undermine safe ground; HungryChad independently describes the three-drop movement. | High       |
| Ravensflight                 | Ground arrows, claw, and quicksand icons → follow arrows, stay away from the claw, then move with the floor swap. | Console Games Wiki and HungryChad agree that arrows give the charge order, the claw expands one side, and Liquefaction changes the safe floor.                                  | High       |
| Stamp                        | Main tank takes the hit → mitigate, then swap.                                                                    | Console Games Wiki, GameSkinny, and Attack of the Fanboy identify the resistance-down buster and mandatory swap.                                                                | High       |
| Homing Lasers                | Two healer stack markers or individual circles → resolve two light parties or spread.                             | GameSkinny and Attack of the Fanboy independently describe both marker variants.                                                                                                | High       |
| Negative Personae            | Orange/blue Images and player color debuffs → hit the opposite color and separate the Images.                     | Console Games Wiki and Attack of the Fanboy agree that matching color cannot be damaged, Images must stay apart, and they must die before Dalamud Impact.                       | High       |
| Meteor Mine → Magitek Meteor | Ordered numbered markers, then a falling meteor → spread meteors apart and line-of-sight behind the final one.    | Console Games Wiki and Attack of the Fanboy describe the lethal overlap, final meteor cover, and Screech positioning.                                                           | High       |

## Cast-bar audit

- No `castBar` is published. The useful reactions are better cued by cracks, ground arrows, claw/quicksand icons, party markers, color debuffs, and numbered meteor markers.
- Local Action rows confirm the exact names/identities attached to cards (including Ravensclaw 19148, Liquefaction 19151, Undermine 19152, Ravensflight 19105, Stamp 19143, and Negative Personae 19133). These IDs alone do not establish a publishable visible cast-bar cue.

## Conflict and geometry handling

- Older practitioner guides differ in cardinal assignments and Ravenclaw lane nomenclature. The published instructions retain the stable visual reaction and intentionally do not prescribe a particular marker plan.
- No arena visual is published: entry orientation and all safe-region coordinates have not been verified against current video or live play.
- Phase 2 is represented in the one encounter section, rather than as a tracker phase. The
  practitioner sources call it Nael van Darnus, but the authoring packet does not provide a stable
  target or cast transition identity.

## Sources

1. [FFXIV Online Wiki — Cinder Drift (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/Cinder_Drift_(Extreme)>), retrieved 2026-08-09.
2. [HungryChad — The Ruby Weapon (Extreme) Guide](https://www.hungrychad.com/2020/02/final-fantasy-xiv-ruby-weapon-extreme-guide.html), retrieved 2026-08-09.
3. [GameSkinny — Cinder Drift (Extreme) Raid Guide](https://www.gameskinny.com/tips/ffxiv-cinder-drift-extreme-raid-guide/), retrieved 2026-08-09.
4. [Attack of the Fanboy — Phase 1](https://attackofthefanboy.com/guides/final-fantasy-xiv-ruby-weapon-extreme-phase-1-guide/) and [Phase 2](https://attackofthefanboy.com/guides/final-fantasy-xiv-ruby-weapon-extreme-phase-2-guide/), retrieved 2026-08-09.
5. Local `.repos/ffxiv-datamining/csv/en/` sheets, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Still to check in the game

- Confirm Agent Bridge observes `the Ruby Weapon` as BNpcName 9250 for CFC 718 and that the section activates once.
- Establish a stable phase-2 target/cast signal before changing tracking to `phased-single-boss`.
- Confirm all included marker and floor-tell wording against current-client footage.
