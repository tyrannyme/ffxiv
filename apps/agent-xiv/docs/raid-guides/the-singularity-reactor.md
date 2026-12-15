# The Singularity Reactor

## Scope and stable identity

- CFC 90 — **The Singularity Reactor**; territory 437; normal level-60 trial; minimum item level 142; `ContentFinderCondition.Image` 112106.
- This is the normal, eight-player **King Thordan** trial, not The Minstrel's Ballad: Thordan's Reign (Extreme), an Unreal incarnation, or Dragonsong's Reprise (Ultimate). Current Console Games Wiki duty data still lists an 8-player full party.
- `King Thordan` is BNpcName 3632 in the local sheet. The guide uses `single-boss` target tracking with that name and ID only. The packet provides no safe phase action IDs or Duty Information objective index.
- No arena visual: no orientation or coordinate frame was verified.

## Current-version boundary

- The current duty listing and two normal-duty guides agree on the three-phase normal encounter and its regular-trial mechanics. No source establishes a later encounter rework that would replace this normal CFC's mechanics.
- Extreme, Unreal, and Ultimate material was excluded. In particular, their tank swaps, party assignments, and expanded Knight patterns are not advice for CFC 90.

## Prioritized claims

| Tell → action                                                                                    | Consequence                                                               | Evidence                                       | Confidence |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ---------------------------------------------- | ---------- |
| Lightning markers and simultaneous floor circles → spread from every circle                      | Overlapping either simultaneous hit damages multiple players              | Console Games Wiki, Thonky, local Action sheet | High       |
| Dragon's Eye then a gaze → turn away from Thordan                                                | Looking at the gaze inflicts Terror                                       | Console Games Wiki, Thonky                     | High       |
| Comet Circles at the edge plus Meteor Circle → destroy all circles                               | Unresolved circles make the Knight sequence costly                        | Console Games Wiki, Thonky                     | High       |
| Thordan returns, repeatedly knocks back, then raises Ascalon → group, mitigate, shield, and heal | Ultimate End is a heavy raidwide whose damage depends on the Knight phase | Console Games Wiki, Thonky                     | High       |

## Cast-bar audit

The local Action sheet has matching named actions and timed-cast candidates, but neither it nor the packet proves a player-visible cast bar. The practitioner sources identify the useful reaction tells but do not independently establish exact cast-bar presentation. Therefore this guide publishes **no `castBar` fields and no `castActionIds`**. The visual/sequence tells above are deliberate.

## Sources

1. [Console Games Wiki — The Singularity Reactor](https://ffxiv.consolegameswiki.com/wiki/The_Singularity_Reactor), revision `1439430`, retrieved 2026-08-09. Current normal-duty identity, party size, phase structure, and mechanic descriptions.
2. [Thonky — The Singularity Reactor Trial Guide](https://www.thonky.com/final-fantasy-xiv/duties/the-singularity-reactor), retrieved 2026-08-09. Independent normal-duty mechanic sequence and final-hit preparation.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`, `BNpcName`, and `Action` sheets. CFC/territory/banner identity, King Thordan BNpcName 3632, and named-action cross-check only.

## Still to check in the game

- Confirm the King Thordan target trigger and one-time advancement in a current client run.
- Verify Duty Information before adding an `objectiveIndex`.
- Verify which normal-trial action instances show useful in-client cast bars before adding `castBar` or action-ID data.
