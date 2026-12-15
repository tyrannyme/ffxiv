# The Tower of Zot

## Stable identity

- CFC `783`: **the Tower of Zot**; territory `952`; normal level 81 dungeon; minimum item level 500; ContentFinderCondition image `112435`.
- Sequence tracking; objective indexes are deliberately omitted. The authoring packet cannot verify
  them.
- Target watches: Minduruva BNpcName `10256`; Sanduruva `10257`; final target `the Magus Sisters` `10265` (plus Cinduruva `10259` as a defensive target-name fallback).
- Local route order is Minduruva → Sanduruva → Cinduruva/the Magus Sisters. AutoDuty's first-boss note misspells the name as “Minduruya”; it was not used as identity evidence.

## Prioritized claims

| Encounter     | Claim / visible cue                                                                                                 | Player action                                                                        | Confidence / evidence                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| Minduruva     | A Transmute orb travels to an arrow marker; stored elemental spell resolves there, followed by the boss's own spell | Read both spell origins and take the relevant safe area                              | High; Console Games Wiki, Thonky, BossMod               |
| Minduruva     | Manusya Bio cast targets the tank and applies poison                                                                | Mitigate; cleanse promptly                                                           | High; Console Games Wiki, Icy Veins, Thonky, BossMod    |
| Sanduruva     | Ring of Berserker Spheres, or one non-emoting Confuse clone                                                         | Use the edge gap behind the real/still sister                                        | High; Console Games Wiki, Icy Veins, Thonky, BossMod    |
| Sanduruva     | Stop countdown freezes players before sequential unavoidable lines                                                  | Spread before freezes resolve                                                        | High; Console Games Wiki, Icy Veins, Thonky, BossMod    |
| Magus Sisters | Cinduruva is present with the other sisters                                                                         | Kill Cinduruva first; cleave the others                                              | High; Icy Veins, Thonky, Gamer Guides                   |
| Magus Sisters | On-screen elemental Delta Attack dialogue                                                                           | Fire: donut then spread; thunder: dodge then stack; ice: leave each proximity marker | High; Console Games Wiki, Thonky, Gamer Guides, BossMod |

## Cast audit

- No `castBar` was published. Local action data verifies timed actions, but does not prove a player-facing cast bar is the best reaction surface.
- Transmute is keyed to the travelling orb and stored-element status; Sanduruva's lead uses sphere/clone visuals; final-boss Delta Attack is keyed to spoken on-screen text. Those are stronger immediate cues than cast names.
- Manusya Bio and Stop have visible casts in practitioner descriptions, but their cards are phrased from the recipient/status cue and omit an unverified cast-bar presentation.

## Sources and conflicts

- Authoring packet: `pnpm guides:packet -- --cfc 783 --format md`; ffxiv-datamining revision
  `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod revision
  `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; AutoDuty revision
  `b0547001a582587ded977d08cb4c54fce7d42df7`.
- [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/The_Tower_of_Zot), [Icy Veins](https://www.icy-veins.com/ffxiv/the-tower-of-zot-quick-dungeon-tips-and-guide), [Thonky](https://www.thonky.com/final-fantasy-xiv/duties/the-tower-of-zot), and [Gamer Guides](https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/the-tower-of-zot/the-magus-sisters-boss-tower-of-zot) agree on the published reactions.
- No visual was authored: relative north/boss-facing orientation was not verified from current video/live play.

## Still to check in the game

- Verify real Duty Information objective indices and that target watches advance exactly once in a current client.
- Confirm the current cast-bar visibility and whether any card would be materially faster with a cast-bar cue.
- Check the final target's exact initial targetability and Cinduruva fallback in a live run.
