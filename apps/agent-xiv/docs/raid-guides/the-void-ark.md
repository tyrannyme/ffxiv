# The Void Ark

## Stable identity

- CFC 120: **The Void Ark**; territory 508; normal level 60 alliance raid; minimum item level 175; banner image 112118.
- Local `BNpcName` rows: Cetus 4613, Cuchulainn 4626, Echidna 4631. These are the three boss target triggers. The CFC 120 packet has no AutoDuty route or BossMod module; no OID or BNpcBase identity is substituted.
- Tracking is `sequence`. ConsoleGamesWiki's current seven objectives establish indexes 0–6: sterncastle deck, Cetus, forward port ventilator, modification cell, central Conveyance unit, Cuchulainn, Echidna.

## Prioritized claims

| Encounter               | Tell                                   | Reaction                                       | Consequence                                          | Evidence                                    |
| ----------------------- | -------------------------------------- | ---------------------------------------------- | ---------------------------------------------------- | ------------------------------------------- |
| Cetus                   | Green crosshair; boss chases a player  | Kite Hydrobombs away from the alliance         | Repeated knockbacks and hits kill a cluster          | ConsoleGamesWiki; FFXIV100; Lodestone guide |
| Forward port ventilator | Poison air after a Knot lives too long | Use the party button to purge it; avoid static | Static kills button occupants                        | ConsoleGamesWiki; Lodestone guide           |
| Irminsul / Sawtooth     | Irminsul shields; Sawtooth charges     | Line-of-sight behind Irminsul                  | Exposed players take lethal stomp damage             | ConsoleGamesWiki; FFXIV100; Lodestone guide |
| Cuchulainn              | Green bile covers the floor            | Stand on a raised platform                     | Bile Below is otherwise lethal/heavily punishing     | ConsoleGamesWiki; FFXIV100; Mmogah          |
| Cuchulainn              | Eight red Black Phlegm orbs            | Defuse them, sharing if needed                 | Unattended orbs explode, bind, and add vulnerability | ConsoleGamesWiki; FFXIV100; Mmogah          |
| Echidna                 | Splits into three targets              | Tanks separate them; alliance kills all three  | Proximity damage reduction stalls the phase          | ConsoleGamesWiki; FFXIV100; Lodestone guide |
| Echidna                 | Petrifaction starts                    | Turn away                                      | Petrification and Vulnerability Up                   | ConsoleGamesWiki; FFXIV100; Lodestone guide |

## Cast and geometry audit

- No `castBar` is published. Current sources name `Petrifaction`, `Bile Below`, and `Shockwave
  Stomp`, but the authoring packet has no action/cast evidence and none was independently
  live-verified as a useful English cast-bar cue. The guide therefore uses visible floor,
  actor-state, marker, and phase cues without action IDs.
- No objective or target identity is inferred beyond the current objective list and local BNpcName rows. All trash triggers are name-only fallbacks.
- No arena visual is emitted: entry orientation, north, and exact hazard geometry were not verified.
- Routine telegraphs, generic tank positioning, and legacy fixed ABC assignments are omitted. The split card remains role-specific only because target separation materially changes tank play.

## Sources and conflicts

- Local authority: `.repos/ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`;
  CFC 120 packet; AutoDuty/BossMod revisions recorded in guide provenance.
- Practitioner sources: [ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/The_Void_Ark), [FFXIV100](https://www.ffxiv100.com/2015/11/16/final-fantasy-xiv-raid-visual-guide-void-ark/), [Lodestone community guide](https://na.finalfantasyxiv.com/lodestone/character/9622634/blog/2650921/), and [Mmogah](https://www.mmogah.com/news/ffxiv/final-fantasy-xiv-trail-strategy-the-void-ark).
- Older sources describe release-era role assignments and obsolete weekly-loot rules. Neither is included. The published advice keeps only reactions corroborated by current ConsoleGamesWiki and at least one independent guide.

## Still to check in the game

- Confirm all seven Duty Information index transitions and each name-only trash target fallback in a current client.
- Verify whether `Petrifaction`, `Bile Below`, and `Shockwave Stomp` have visible English cast bars suitable for future cards; do not add IDs or `castBar` until that is observed.
- Verify the exact gate/button static timing, the Hydrobomb marker behavior, and split-target proximity radius in live duty.
