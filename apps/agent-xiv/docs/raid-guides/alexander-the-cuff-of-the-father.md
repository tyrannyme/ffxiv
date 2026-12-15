# Alexander - The Cuff of the Father

## Stable identity

- **CFC 113** — Alexander - The Cuff of the Father; territory **443**; Normal raid; level 60; minimum iLvl 170; CFC banner image 112096.
- This is **A2 / Gordias 2**, a four-objective duty whose final objective is “Slay the machinists.” It is an eight-player **add gauntlet**, not a conventional boss encounter. Savage CFC 117 is expressly out of scope.
- Local `BNpcName` confirms `jagd doll` is row **3759**. It is used as the final-section target trigger, with normalized name fallback. Gamer Escape's objective list verifies final objective index **3** (zero-based).
- Tracking is `sequence`: an authored prep surface plus Hangar 12. The route has no separately verified target identity that makes a safe earlier transition, so only the final Hangar objective is mapped.

## Prioritized, published claims

| Priority | Recognition                                     | Action                                           | Evidence                                                            | Confidence           |
| -------- | ----------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------- | -------------------- |
| Lead     | A bomb appears near a player from wave 4 onward | Gobwalker pilot pulls it to the empty side       | Gamer Escape, Console Games Wiki, Final Fantasy Wiki                | High, corroborated   |
| Support  | Jagd Doll / its ground circle                   | Tanks face it away; all players leave the circle | Gamer Escape, Console Games Wiki, Square Enix forum practice report | High, corroborated   |
| Support  | Hardhelm or Hardmind joins a pack               | Kill or disable it early                         | Gamer Escape, Square Enix forum practice report                     | Medium, corroborated |

Bombs are the lead because their wide detonation, stacking Fire Resistance Down, and the unusual vehicle interaction are both high-consequence and easily missed. The guide deliberately does not turn the full wave table into cards: the mob list alone does not change a player's immediate reaction.

## Cast and geometry audit

- No published card uses `castBar`. The useful bomb cue is the bomb's appearance, Jagd Doll advice is keyed to its model or placed ground circle, and the add-priority cue is an add spawn. Those are reaction cues, not verified useful cast bars.
- Local Action data contains `Blitzstrahl` (AID 4054, Cast100ms 30), `Boomcannon` (4056, Cast100ms 30), and the player Gobwalker actions `Heavydoom`, `Cracklyplume`, `Meltyspume`, `Stickyloom`, and `Recharge`. A timed action alone does not establish a visible, useful cast-bar cue, so no action IDs or cast bars are published.
- No arena visual: sources establish the high-level “fight on one side / pull bombs to the other” plan but do not verify a north edge, player entry, coordinate frame, or a complete safe geometry.

## Sources

1. [Gamer Escape — Alexander - The Cuff of the Father](https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Cuff_of_the_Father) — Normal duty identity, objectives, Gobwalker actions, bomb behavior, add effects, and eight-wave table. Retrieved 2026-08-09.
2. [Console Games Wiki — Alexander - The Cuff of the Father](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Father) — independent Normal-mode confirmation of the gauntlet, vehicle, and bomb-pull strategy. Retrieved 2026-08-09.
3. [Final Fantasy Wiki — Alexander - The Cuff of the Father](https://finalfantasy.fandom.com/wiki/Alexander_-_The_Cuff_of_the_Father) — independent overview of Hangar 12, bomb-side positioning, and Normal wave order. Retrieved 2026-08-09.
4. [Square Enix forum — Cuff of the Father kill order discussion](https://forum.square-enix.com/ffxiv/threads/264957-Gordias-Cuff-of-the-Father-what-s-a-kill-order) — practitioner corroboration that dolls are dangerous, and Gobwalker pilots pull bombs, stun packs, and apply vulnerability. Retrieved 2026-08-09.
5. Local `ffxiv-datamining` at revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc` — CFC identity, territory, banner, `BNpcName` IDs, Action names and cast durations.
6. Local AutoDuty route at revision `b0547001a582587ded977d08cb4c54fce7d42df7` — territory 443 route only; not used as mechanic authority.

## Conflicts and checks left

- Gamer Escape lists eight Hangar waves; Final Fantasy Wiki lists nine. The guide intentionally avoids a wave-count claim and only uses the shared, stable fact that bombs start with the later waves (wave 4 in Gamer Escape).
- The Savage guide has more detailed kill priorities, enemy actions, and a nine-wave enrage. None of those Savage-specific values were carried into this Normal guide.
- Still to check live: confirm that `jagd doll` (BNpcName 3759) first appears only in Hangar 12 in
  the current Normal duty, and confirm objective row 3 is exposed by the bridge. If either fails,
  remove the target/objective tracking signal rather than substitute an unverified identity.
- Still to check live: confirm whether vehicle availability and bomb timing remain unchanged in the
  current client. No live run was performed.
