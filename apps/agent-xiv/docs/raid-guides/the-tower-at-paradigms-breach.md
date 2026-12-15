# The Tower at Paradigm's Breach

## Stable identity

- Content Finder Condition: 779 — The Tower at Paradigm's Breach; territory 966; normal alliance raid; level 80; minimum item level 495; banner image 112431.
- Tracking: `sequence`; Duty Information objective indexes were not verified, so sections advance by target identity only.
- Verified `BNpcName` IDs: Knave of Hearts 9955; Gretel 9989 (Hansel & Gretel encounter); 2P 9918; Red Girl 9950; Xun-Zi 9921; False Idol 9948.

## Prioritized claims

| Encounter       | Tell                             | Reaction                                       | Consequence                                              | Confidence |
| --------------- | -------------------------------- | ---------------------------------------------- | -------------------------------------------------------- | ---------- |
| Knave of Hearts | Copies charge after blocks spawn | Put a block between yourself and the charge    | Knockback can remove players from the platform           | Medium     |
| Hansel & Gretel | The twins tether                 | Tanks separate them                            | Shared upgrades prolong and intensify the fight          | High       |
| Hansel & Gretel | One twin dies                    | Finish the survivor quickly                    | Repeated Lamentation strains the whole alliance          | High       |
| Red Girl        | Hacking program / Wave cast      | Match Wave color; use opposite color on pylons | Failed party hack can wipe that party and delay recovery | High       |
| False Idol      | Two pillars appear               | Use the first knockback to reach the second    | Falling from phase two is fatal                          | High       |

## Cast audit

- `Wave: White` (24973) / `Wave: Black` (24974): published as a cast-bar cue. Both practitioner sources identify the exact names and color-match response; local BossMod confirms 8-second casts.
- No other cast bars published. Local action data confirms timed casts for many mechanics, but this alone does not establish that their bars are a useful visible reaction cue.

## Sources

- Local `ContentFinderCondition`, `BNpcName`, and `Action` sheets from ffxiv-datamining revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`.
- Local BossMod encounter modules, revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`.
- [Console Games Wiki: The Tower at Paradigm's Breach](https://ffxiv.consolegameswiki.com/wiki/Tower_at_Paradigm%27s_Breach), retrieved 2026-08-09.
- [Gamer Escape: The Tower at Paradigm's Breach](https://ffxiv.gamerescape.com/wiki/The_Tower_at_Paradigm%27s_Breach), retrieved 2026-08-09.

## Still to check in the game

- Confirm live target order and any hidden Duty Information objective rows.
- Confirm the Knave's block placement and Lunge timing from a current client; no arena visual was included.
- Confirm whether a failed Red Sphere hack kills only the failing party under current duty behavior and whether it affects the encounter timer.
- Verify all narrow-lane advice in a live instance before elevating it above support-level coverage.
