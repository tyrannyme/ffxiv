# The Lunar Subterrane

## Stable identity

- CFC 823: **The Lunar Subterrane**; territory 1164; normal level 90 dungeon; item level 620; banner image 112543.
- Sequence tracking. Objective indexes are deliberately omitted: the duty packet cannot verify Duty Information rows.
- Boss target identities verified from the current BossMod CFC modules: Dark Elf (`BNpcName` 12500), Damcyan Antlion (12484), and Durante (12584). The names and IDs are target fallbacks; live bridge tracking is still untested.

## Prioritized evidence matrix

| Encounter       | Tell                                                                                    | Action                                     | Consequence / confidence                                               | Evidence                   |
| --------------- | --------------------------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------- | -------------------------- |
| Dark Elf        | Boss and floor tiles display square/triangle symbols; later personal circles overlap it | Take the opposite symbol while spreading   | Matching tiles are unsafe; high                                        | Icy Veins, Thonky, BossMod |
| Dark Elf        | Staves appear, then Sorcerous Shroud makes them invisible                               | Remember a clear row and column            | Staves fire cross lanes on Ruinous Confluence; hits inflict Doom; high | Icy Veins, Thonky, BossMod |
| Damcyan Antlion | March marks pillars, then sand arrows show a push                                       | Choose a push into a clear lane            | Avoid the boundary and a later collapsing pillar row; high             | Icy Veins, Thonky, BossMod |
| Damcyan Antlion | Stack marker, then quicksand                                                            | Stack, then leave the patch                | Quicksand applies Six Fulms Under; high                                | Icy Veins, Thonky, BossMod |
| Durante         | Two spiral waves of small ground circles                                                | Move into the first wave's former path     | The second wave follows it; high                                       | Icy Veins, Thonky, BossMod |
| Durante         | Line stack followed by boss moving to the edge                                          | Share the line, then stand beside the boss | Avoid the follow-up wide cone; high                                    | Icy Veins, Thonky, BossMod |
| Durante         | Curved glowing stakes                                                                   | Stay behind their outward curves           | Stakes fire line AoEs forward; high                                    | Icy Veins, Thonky, BossMod |

## Cast and geometry audit

- Action IDs and shapes are verified against BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`; source guides independently corroborate the visible tells and player actions.
- No `castBar` fields were published. The available sources establish named mechanics and timed actions, but do not confirm that the exact named cast is a consistently visible and useful player cast-bar cue. This follows the strict policy against inferring cast-bar presentation from action IDs.
- No arena visual was published. The Antlion's lateral pillar/knockback geometry and Durante's stake orientation need screenshot or live-video orientation verification before normalized coordinates can be trusted.

## Sources

- FFXIV datamining, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: local CFC packet identity data.
- [Icy Veins — The Lunar Subterrane Full Dungeon Guide](https://www.icy-veins.com/ffxiv/the-lunar-subterrane-full-dungeon-guide), Lyra, retrieved 2026-08-09.
- [Thonky — The Lunar Subterrane Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-lunar-subterrane), retrieved 2026-08-09.
- BossMod `D131DarkElf.cs`, `D132DamcyanAntlion.cs`, and `D133Durante.cs`, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Still to check in the game

- Confirm live target events, objective ordering, and whether the three `BNpcName` target triggers advance exactly once.
- Confirm which reaction-relevant named casts are visibly presented on the player cast bar before adding `castBar` fields.
- Verify Antlion pillar/knockback lane orientation and Durante Twilight Phase stake orientation from a current in-game capture before adding diagrams.
