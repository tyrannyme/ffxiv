# Sohr Khai

## Stable identity

- **Duty:** Sohr Khai; CFC 171; territory 1112; normal dungeon; level 60; minimum item level 200; ContentFinderCondition image 112163.
- **Tracking:** `sequence`, target driven. Current BNpcName rows are Chieftain Moglin 4943, Poqhiraj
  4952, and Hraesvelgr 4954. Objective indexes are deliberately omitted: the authoring packet cannot
  establish Duty Information indexes.
- **Current-version boundary:** The 6.3 Duty Support rework changed progression and the final arena. Do not import the old multi-platform Hraesvelgr guide.

## Prioritized claims

| Encounter        | Tell                                 | Action                                        | Consequence                                                   | Evidence                                    | Confidence |
| ---------------- | ------------------------------------ | --------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------- | ---------- |
| Chieftain Moglin | Purple circles beneath defeated adds | Hit corpses toward centre                     | Adds revive at full health; edge corpses become hard to move  | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Chieftain Moglin | Captain Mogsun appears / is revived  | Kill him first                                | His tether grants Moglin invincibility                        | Console Games Wiki, Eorzean Tavern          | High       |
| Poqhiraj         | Purple player marker                 | Put cloud beside an already-broken wall       | Pulses hurt, add Vulnerability Up, and destroy adjacent walls | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Poqhiraj         | Landing at corridor end              | Use an intact wall to stop the knockback      | Exposed sides lead to damaging electrified pools              | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Hraesvelgr       | Frozen floor and red circles         | Do not move unless sliding out of your circle | Movement slides into hazards or edge                          | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Hraesvelgr       | One wing glows                       | Go to the other side                          | The glowing side cleaves                                      | Console Games Wiki, Eorzean Tavern, BossMod | High       |
| Hraesvelgr       | Multi-hit stack marker               | Stack on the marked player                    | Repeated hits require the party to share damage               | Console Games Wiki, Eorzean Tavern, BossMod | High       |

## Cast audit

No `castBar` objects are published. The useful cues here are visible state changes or markers (revive circles, player marker, landing, frozen floor, glowing wing, and stack marker), not a confirmed cast-bar cue. BossMod confirms current action identities and timed casts where available, but that alone does not prove the cast bar is the player-useful signal.

## Conflicts and omissions

- The current practitioner sources call Poqhiraj's corridor line/charge mechanics **Quasar** and **Charge**, while local current action data uses names including **Burning Bright** and **Gallop**. The guide keeps the player-facing landing/knockback cue, assigns no action ID, and does not publish uncertain naming.
- No objective indexes or arena visuals are included. The packet explicitly does not establish objective indexes or visual orientation.
- Generic raidwides, tankbusters, and self-explanatory trash are omitted for reaction speed.

## Sources

- Authoring packet: `pnpm guides:packet -- --cfc 171 --format md` (generated 2026-08-09); local
  revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`, AutoDuty
  `b0547001a582587ded977d08cb4c54fce7d42df7`, BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Sohr Khai — Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Sohr_Khai), retrieved 2026-08-09.
- [Sohr Khai Dungeon Guide — Eorzean Tavern](https://eorzeantavern.com/dungeons/heavensward/sohr-khai/), retrieved 2026-08-09.
- Local BossMod modules: `.repos/BossMod/BossMod/Modules/Heavensward/Dungeon/D13SohrKhai/`.

## Still to check in the game

- Confirm live target events match the three verified BNpcName rows and sequence advancement occurs once per boss.
- Confirm contemporary client cast-bar visibility; add a cast bar only if it is a useful reaction cue.
- Confirm Poqhiraj's current named cast presentation and exact knockback timing.
