# The Crown of the Immaculate (Extreme)

## Stable identity and tracking

- CFC 667, **The Crown of the Immaculate (Extreme)**; territory 848; Extreme trial; level 80; minimum item level 430; banner image 112361.
- The authoring packet supplies no Extreme-specific `BNpcName` candidate or encounter-code module.
  The guide therefore tracks the target name `Innocence` only; it deliberately has no `bossNameId`,
  action trigger, or Duty Information objective index.
- Tracking is `single-boss`. The encounter has three gameplay phases, but the packet cannot safely establish phase-transition signals.

## Prioritized claims

| Claim                  | Player-visible tell                     | Action                                                      | Evidence                                     | Confidence |
| ---------------------- | --------------------------------------- | ----------------------------------------------------------- | -------------------------------------------- | ---------- |
| Starbirth preservation | Three or four shining orbs              | Move the boss to the orb-free space and avoid clipping orbs | Console Games Wiki, PCGamesN                 | High       |
| Returning sword lanes  | Swords fire fan or concentric lines     | Avoid the guide and their delayed return               | Console Games Wiki, Eorzean Tavern           | High       |
| Duel Descent tethers   | A sword tethers to a player             | Take it to an edge away from the party                      | Console Games Wiki, PCGamesN, Eorzean Tavern | High       |
| Add DPS check          | Two Forgiven Venery plus Forgiven Shame | Separate Venery and kill Shame first                        | Console Games Wiki, PCGamesN, Eorzean Tavern | High       |
| Four-orb solve         | Four orbs then a line stack             | Intentionally clear an opposite orb with Light Pillar       | Console Games Wiki, PCGamesN                 | High       |
| Beatific Vision        | Innocence moves to the edge to charge   | Take the far side edge off the center line                  | Console Games Wiki, PCGamesN                 | High       |

`Starbirth` leads because clipping an orb creates a large damaging blast with Damage Down and Vulnerability Up, and orb placement constrains later mechanics. The four-orb Light Pillar solution is retained because it is a mandatory safe-space creation pattern; otherwise the guide keeps routine raidwides, spreads, and self-evident stack handling out of the guide.

## Cast audit

- `Starbirth` (local Action 16111, 3.0s), `Rightful Reprobation` (16052/16053 and 16092/16093, 3.0s), and `Beatific Vision` (16071/16110, 5.0s) are timed casts in local `Action` data. Console Games Wiki identifies each exact ability and its reaction, so all three receive cast-bar treatment.
- `Winged Reprobation`, `Light Pillar`, `Drop of Light`, the add check, and `Righteous Bolt` are intentionally plain. The more immediate and useful cues are their tether/marker/add states, and this guide does not claim that their cast bars are useful live reaction cues.
- The packet does not map this Action set to CFC 667. Action IDs are recorded as corroborating lookup data only and are not used as tracking triggers or card `castActionIds`.

## Sources

- Console Games Wiki, [The Crown of the Immaculate (Extreme)](<https://ffxiv.consolegameswiki.com/wiki/The_Crown_of_the_Immaculate_(Extreme)>), oldid 1512737, retrieved 2026-08-09.
- Harry Shepherd, [FFXIV Innocence EX guide](https://www.pcgamesn.com/final-fantasy-xiv/ffxiv-innocence-crown-of-the-immaculate-ex-lightwarden-guide), retrieved 2026-08-09.
- Eorzean Tavern, [The Crown of the Immaculate (Extreme) Guide – Innocence Mechanics](https://eorzeantavern.com/crown-of-the-immaculate-extreme/), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` and `Action` sheets.

## Conflicts and checks left

- The sources agree on the core reactions. They differ in incidental orientation language and detailed timing; no arena diagram or fixed-position instruction is published.
- In a synced live run, verify the exact target `BNpcName` row(s), all phase/transition signals, and whether the three published cast bars are visible and useful as written.
- Confirm the four-orb Light Pillar sequence against current live timing, including whether a party's strategy needs an explicit pre-assignment. No such assignment is prescribed in this unreviewed guide.
