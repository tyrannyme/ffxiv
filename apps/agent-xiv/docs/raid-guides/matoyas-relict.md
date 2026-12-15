# Matoya's Relict

## Stable identity

- CFC 746: **Matoya's Relict**; territory 933; normal level 80 dungeon; minimum iLvl 470; banner image 112406.
- Tracking: `sequence`. No Duty Information `objectiveIndex` values were published: track the three targetable bosses by verified BNpcName row IDs instead.
- Boss identities: Mudman `9735`, Nixie `9738`, Mother Porxie `9741`. These are BNpcName IDs (not BossMod OIDs).
- Local data revisions: ffxiv-datamining `76998d66d140c7232ea13d753dc602d5d4dd3cbc`; BossMod `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.

## Prioritized, reaction-first claims

| Encounter     | Claim / player cue                                                                                                                           | Action                                                                           | Evidence                                                                                                                     | Confidence |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Mudman        | Peat Pelt tethers each player to a mud ball; corner drains accept it, but later some are blocked.                                            | Aim through yourself into an open drain; avoid other players and blocked drains. | Console Games Wiki, Thonky, Prima; BossMod confirms `Petrified Peat` 21632 / `Peat Pelt` 21634 and drain-aware ball charges. | High       |
| Mudman        | Brittle Breccia is a three-wave, 270-degree expanding arc.                                                                                   | Move into the first cleared wave (or begin behind the boss).                     | Console Games Wiki, Thonky; BossMod confirms sequential 6.5 / 12.5 / 18.5 radius sectors (21646–21648).                      | Medium     |
| Nixie         | During the cloud/add phase, spouts launch players to the cloud and Sea Shanty kills players below; failure to kill adds wipes the cloud too. | Take a nearby spout to the cloud, then kill adds.                                | Console Games Wiki, Prima; BossMod tracks the 40s `Singin' in the Rain` add cast (22921) and Sea Shanty outcome.             | High       |
| Nixie         | Three glowing pipes fire water lanes.                                                                                                        | Take the lane without a glowing pipe.                                            | Console Games Wiki, Thonky; BossMod confirms `Shower Power` 22929 followed by 10-wide Gurgle lanes.                          | High       |
| Mother Porxie | Barbeque pulls toward a frontal kill zone while line/circle AoEs land; actions are unavailable.                                              | Hold away and strafe around AoEs.                                                | Console Games Wiki, Prima; BossMod confirms Barbeque 23331, lane/circle follow-ups, and To a Crisp.                          | High       |
| Mother Porxie | Huff and Puff knocks away while a donut leaves a small center safe zone.                                                                     | Start beside Porxie so the knockback sends you center.                           | Console Games Wiki, Prima; BossMod confirms 15y forward knockback and `Huff and Puff` 22809.                                 | High       |

## Cast audit

- Published cast bars: **Pitter-patter** → **Singin' in the Rain**, **Shower Power**, **Barbeque**, and **Huff and Puff**. Each is named by practitioner evidence and represented as a timed cast in local action/encounter code.
- `Petrified Peat → Peat Pelt` deliberately has no `castBar`: the reaction cue is the player tether plus open or blocked drain state, not a cast bar.
- `Brittle Breccia` deliberately has no `castBar`: the expanding floor arcs are the immediate reaction cue. The 21645 boss visual cast itself does not identify which helper wave a player should move for.

## Conflicts and exclusions

- Sources differ in naming the cloud sequence's initiating event: Console Games Wiki describes it under “Singing in the Rain,” while Prima calls the boss retreat **Pitter-patter** and the add channel **Singin' in the Rain**. The guide names both in order and tracks both actions (22920, 22921).
- No arena diagrams: drain, pipe, cloud, and knockback directions need a live screenshot/orientation check before normalized geometry is safe to publish.
- Trash advice is excluded: no locally corroborated high-consequence interrupt, crowd-control, or role-specific pull trap cleared the sparse guide threshold.

## Sources

1. [Console Games Wiki — Matoya's Relict](https://ffxiv.consolegameswiki.com/wiki/Matoya%27s_Relict) (retrieved 2026-08-09): encounter tells, player actions, and duty objectives.
2. [Thonky — Matoya's Relict Dungeon Guide](https://www.thonky.com/final-fantasy-xiv/duties/matoyas-relict) (retrieved 2026-08-09): independent Mudman and Nixie tell/action corroboration.
3. [Prima Games — Matoya's Relict guide](https://primagames.com/gaming/final-fantasy-xiv-matoyas-relict-guide) (2020-12-09; retrieved 2026-08-09): independent cloud and Mother Porxie sequencing.
4. Local `.repos/BossMod/BossMod/Modules/Shadowbringers/Dungeon/D12MatoyasRelict/` at `9892d815b520f0f9501ac4fee2d3241b7d13e31d`: IDs, cast durations, shapes, follow-ups, and target identities.
5. Local `.repos/ffxiv-datamining/csv/en/BNpcName.csv` at `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: BNpcName row identities.

## Still to check in the game

- Verify target-based tracking advances once at each boss and cloud phase entry does not duplicate the Nixie section.
- Verify the displayed cast labels and whether every selected cast is visible in current live/Duty Support play.
- Verify no post-5.4 changes alter the cloud-spout timing or the blocked-drain count.
