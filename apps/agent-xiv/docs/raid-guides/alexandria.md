# Alexandria

## Stable identity

- Content Finder Condition: 827 — Alexandria; normal dungeon, level 100, minimum item level 670, territory 1199, banner image 112559.
- Tracking mode: `sequence`. Duty Information objective indexes were not verified, so tracking advances only through boss targets.
- Verified `BNpcName` identities: Antivirus X 12844; Amalgam 12864; Eliminator 12729.
- Local data revisions: `ffxiv-datamining` `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized cards

| Encounter          | Player-visible cue                          | Action                                                                      | Evidence                      | Confidence |
| ------------------ | ------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------- | ---------- |
| Second route trash | Protocol B8 begins Laserblade               | Move behind it or stun; prepare for Thunder Beam tank damage                | Icy Veins; Console Games Wiki | High       |
| Antivirus X        | Ordered plus/circle Interferons             | Resolve plus-crosses and donuts in spawn order; account for Immune Response | Thonky; Icy Veins; BossMod    | High       |
| Antivirus X        | Tankbuster and stack markers together       | Tank separates; remaining party stacks                                      | Thonky; Icy Veins; BossMod    | High       |
| Amalgam            | Diagonal lightning triangle after splitting | Use the half not traced by the triangle                                     | Thonky; Icy Veins; BossMod    | High       |
| Amalgam            | Concentric rings around the boss            | Move through their safe bands in order                                      | Thonky; Icy Veins; BossMod    | Medium     |
| Eliminator         | Six Lightning Generators                    | Kill them before Charge reaches 100%                                        | Thonky; Icy Veins; BossMod    | High       |
| Eliminator         | Sword held over one arena half              | Take the half away from the sword; combine with Subroutine                  | Thonky; Icy Veins; BossMod    | High       |

## Cast audit

- **Foreign Entity Removal:** no `castBar`. The reaction cue is the visible Interferon spawn order and symbols; `Pathocircuit Purge` / `Pathocross Purge` are follow-through casts by the nodes, not the useful initial cue.
- **Quarantine:** no `castBar`. The concurrent tankbuster and stack markers are the immediate cue.
- **Disassembly:** `castBar: Disassembly`. Both practitioner evidence and BossMod identify the cast as the start of the split/triangle mechanic (AID 36323; 5.0s).
- **Ternary Charge:** `castBar: Ternary Charge`. The cast starts the concentric sequence (AIDs 39253–39256; 4.0s, 4.0s, 6.0s, 8.0s).
- **Final Attack Sequence:** no `castBar`. The useful cue is the untargetable transition and generator spawn; the local module’s `Subroutine 3` name does not establish a player-facing cast label for this event.
- **Partition:** no `castBar`. The sword side is the reaction cue; its named cast variants and instant follow-ups do not improve the immediate read.

## Sources

1. [Icy Veins — Alexandria Dungeon Guide](https://www.icy-veins.com/ffxiv/alexandria-full-dungeon-guide), retrieved 2026-08-09. Confirms B4 tank damage, boss mechanic families, generators/Charge, and major trash hazards.
2. [Thonky — Alexandria Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/alexandria), retrieved 2026-08-09. Independent player-facing descriptions of ordering, safe regions, stacks, adds, and late combinations.
3. [Console Games Wiki — Alexandria](https://ffxiv.consolegameswiki.com/wiki/Alexandria), retrieved 2026-08-09. Confirms duty objectives, enemies, bosses, and B8 tank-damage context.
4. Local [BossMod Alexandria modules](https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Dungeon/D06Alexandria) at `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. Verifies NameIDs, action IDs, cast times, and documented shape/sequence behavior.
5. Local `ContentFinderCondition`, `TerritoryType`, `BNpcName`, and `Action` sheets from `ffxiv-datamining` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.

## Conflicts and checks left

- No verified Duty Information objective rows: do not add `objectiveIndex` until tested in a live run.
- No arena visual: no verified north/entry coordinate frame or screenshot review for any encounter.
- A live test should confirm whether `Disassembly` and `Ternary Charge` are consistently visible
  cast-bar cues in the current client, boss trigger timing, and the precise post-generator `Holo
  Ark` gauge behavior.
